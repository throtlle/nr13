import { lock, unlock } from './secure'
import { useState } from 'react'
import { decode, profile, type Report, type Section, type Values } from './types'
import { toast } from 'sonner'

export function useReport(initial?: string) {
  const [data, set] = useState<Report>({
    fields: initial ? { Equipamento: initial } : {},
    rows: {},
  })
  function field(key: string, value: string) {
    set((d) => ({ ...d, fields: { ...d.fields, [key]: value } }))
  }
  function rows(key: Section, update: (items: Values[]) => Values[]) {
    set((d) => ({ ...d, rows: { ...d.rows, [key]: update(d.rows[key] ?? []) } }))
  }
  async function save(company: boolean, password = '') {
    const fields = company
      ? Object.fromEntries([...profile, 'imagem'].map((k) => [k, data.fields[k]]))
      : data.fields
    const body = JSON.stringify({
      format: company ? 'empresa-1' : 'inspressao-1',
      fields,
      rows: company ? undefined : data.rows,
    })
    if (new Blob([body]).size > 60000000) {
      toast.error('Arquivo acima de 60 MB. Reduza o número de imagens antes de salvar.')
      return
    }
    const a = document.createElement('a')
    try {
      a.href = URL.createObjectURL(
        password ? await lock(body, password) : new Blob([body], { type: 'application/json' }),
      )
    } catch {
      toast.error('Proteção indisponível. Use HTTPS e senha com 12 caracteres ou mais.')
      return
    }
    a.download = password
      ? 'inspecao.ip13'
      : company
        ? 'perfil-emissora.json'
        : 'inspecao-local.json'
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 30000)
  }
  async function open(file: File, company: boolean, password = '') {
    try {
      if (file.size > 60000100) throw Error()
      const next = decode(
        file.name.endsWith('.ip13')
          ? await unlock(await file.arrayBuffer(), password)
          : await file.text(),
        company,
      )
      if (
        !confirm(
          company
            ? 'Substituir os dados da emissora e do RT?'
            : 'Substituir todo o relatório atual pelo arquivo local?',
        )
      )
        return
      set((d) =>
        company
          ? {
              ...d,
              fields: {
                ...Object.fromEntries(
                  Object.entries(d.fields).filter(([k]) => ![...profile, 'imagem'].includes(k)),
                ),
                ...next.fields,
              },
            }
          : next,
      )
    } catch {
      toast.error('Senha incorreta, arquivo inválido ou acima de 60 MB.')
    }
  }
  function resetType(type: string) {
    set((d) => ({
      fields: {
        ...Object.fromEntries(
          [...profile, 'imagem', 'Cliente', 'CNPJ do cliente', 'Unidade e endereço'].map((k) => [
            k,
            d.fields[k],
          ]),
        ),
        Equipamento: type,
      },
      rows: {},
    }))
  }
  function startFromTemplate(fields: Values) {
    set({ fields, rows: {} })
  }
  return { data, field, rows, save, open, resetType, startFromTemplate }
}
