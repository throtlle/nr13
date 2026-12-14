import { useState } from 'react'
import { toast } from 'sonner'
import { CopyPlus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { Values } from '../types'
import { templateFields, templateGroups, parseTemplate, type Template } from '../templates'

const prefix = 'inspressao.modelo.1.'
const storageKey = (t: Template) =>
  prefix + t.fields.Equipamento + '.' + t.name.trim().toLocaleLowerCase('pt-BR')
function library() {
  const items: Template[] = []
  try {
    for (const key of Object.keys(localStorage).filter((k) => k.startsWith(prefix))) {
      try {
        const item = parseTemplate(localStorage.getItem(key) || '')
        if (key === storageKey(item)) items.push(item)
      } catch {
        /* Um registro inválido não deve ocultar os demais. */
      }
    }
  } catch {
    return null
  }
  return items.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'))
}
function Choices({
  fields,
  chosen,
  update,
}: {
  fields: Values
  chosen: string[]
  update: (s: string[]) => void
}) {
  return (
    <>
      {templateGroups(fields.Equipamento).map(({ name, keys }) => {
        const filled = keys.filter((k) => fields[k]?.trim())
        if (!filled.length) return null
        return (
          <fieldset key={name} className="mt-3 border-t pt-1">
            <legend className="pr-2 font-bold text-navy">{name}</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {filled.map((k) => (
                <label
                  key={k}
                  className="flex min-w-0 cursor-pointer items-start gap-2 rounded-lg bg-white p-2"
                >
                  <input
                    type="checkbox"
                    className="mt-1 shrink-0 accent-teal-700"
                    checked={chosen.includes(k)}
                    onChange={(e) =>
                      update(e.target.checked ? [...chosen, k] : chosen.filter((x) => x !== k))
                    }
                  />
                  {['imagem', 'logoCliente'].includes(k) ? (
                    <img
                      alt={k === 'imagem' ? 'Logo da emissora' : 'Logo do cliente'}
                      className="h-12 max-w-[75%] object-contain"
                      src={fields[k]}
                    />
                  ) : (
                    <div className="min-w-0 break-words">
                      <strong>{k}</strong>
                      <div>{fields[k]}</div>
                    </div>
                  )}
                </label>
              ))}
            </div>
          </fieldset>
        )
      })}
    </>
  )
}

export function ReportTemplates({ fields, apply }: { fields: Values; apply: (f: Values) => void }) {
  const [items, list] = useState(library)
  const [source, choose] = useState<Template | null>(null)
  const [name, rename] = useState('')
  const [chosen, select] = useState<string[] | null>(null)
  const asset = fields.Equipamento
  const active = source?.fields ?? fields
  const groups = templateGroups(active.Equipamento)
  const keys = groups.flatMap((g) => g.keys).filter((k) => active[k]?.trim())
  const selected = keys.filter((k) =>
    chosen ? chosen.includes(k) : source || groups[0].keys.includes(k),
  )
  function switchTo(t: Template | null) {
    choose(t)
    select(null)
    rename('')
  }
  function save() {
    const t = { name: name.trim(), fields: templateFields(fields, selected) }
    try {
      if (
        localStorage.getItem(storageKey(t)) !== null &&
        !confirm('Substituir o modelo “' + t.name + '” deste equipamento?')
      )
        return
      localStorage.setItem(storageKey(t), JSON.stringify({ ...t, format: 'modelo-ip-1' }))
      list(library())
      switchTo(t)
      toast.success('Modelo salvo neste navegador.')
    } catch {
      toast.error(
        'Não foi possível salvar. Confira o espaço e as permissões do navegador ou retire os logos.',
      )
    }
  }
  function remove(t: Template) {
    if (!confirm('Excluir “' + t.name + '” deste navegador? O relatório aberto será mantido.'))
      return
    try {
      localStorage.removeItem(storageKey(t))
      list(library())
      switchTo(null)
    } catch {
      toast.error('Não foi possível apagar o modelo.')
    }
  }
  return (
    <details className="my-3 rounded-xl border border-teal-700/20 bg-teal-50/50 p-3 text-sm text-navy">
      <summary className="cursor-pointer font-semibold text-petrol">
        <CopyPlus className="mx-1 inline h-4 w-4" /> Meus modelos ({items?.length ?? 0}) · salvar ou
        reutilizar
      </summary>
      <p className="my-3">
        Salve apenas os campos que quiser repetir. Os modelos ficam neste navegador, sem senha, até
        serem excluídos ou os dados do site serem apagados. Evite computadores compartilhados.
      </p>
      {items === null && (
        <p role="alert">Armazenamento bloqueado. Use o arquivo de rascunho local.</p>
      )}
      {items && items.length > 0 && (
        <label className="block font-semibold">
          Escolha um modelo
          <select
            className="mt-1 block w-full rounded-lg border bg-white p-2"
            value={source ? storageKey(source) : ''}
            onChange={(e) => switchTo(items.find((t) => storageKey(t) === e.target.value) ?? null)}
          >
            <option value="">Salvar a partir do formulário atual</option>
            {items.map((t) => (
              <option key={storageKey(t)} value={storageKey(t)}>
                {t.name} · {t.fields.Equipamento}
              </option>
            ))}
          </select>
        </label>
      )}
      {source ? (
        <p className="mt-3">
          Marque os campos para a nova ficha. Confira cada valor com a placa e o projeto do novo
          equipamento.
        </p>
      ) : keys.length ? (
        <label className="mt-3 block font-semibold">
          Nome do modelo · {asset}
          <input
            value={name}
            onChange={(e) => rename(e.target.value)}
            maxLength={80}
            placeholder="Ex. Compressor de 500 L"
            className="mt-1 block w-full rounded-lg border bg-white p-2"
          />
        </label>
      ) : (
        <p className="mt-3 font-semibold">
          Escolha o equipamento e preencha os dados que se repetem, como fabricante e modelo. Volte
          aqui para salvá-los.
        </p>
      )}
      <Choices fields={active} chosen={selected} update={select} />
      {!!keys.length && (
        <p className="my-3">
          {selected.length} de {keys.length} campos selecionados. Tag, série do ativo, datas, ART,
          leituras, anexos e parecer ficam de fora.
        </p>
      )}
      {source ? (
        <div className="flex flex-wrap gap-3">
          <Button
            disabled={!selected.length}
            onClick={() => {
              if (
                !confirm(
                  'Iniciar uma nova ficha com os campos selecionados? O relatório aberto será substituído. Baixe o rascunho antes se quiser mantê-lo.',
                )
              )
                return
              apply(templateFields(active, selected))
              toast.success('Nova ficha criada. Confira os dados antes de continuar.')
            }}
          >
            Usar em nova ficha
          </Button>
          <Button variant="outline" onClick={() => switchTo(null)}>
            Voltar ao formulário atual
          </Button>
          <button className="text-red-800 underline" onClick={() => remove(source)}>
            Excluir modelo
          </button>
        </div>
      ) : (
        !!keys.length && (
          <Button disabled={!items || !selected.length || !name.trim()} onClick={save}>
            Salvar modelo neste navegador
          </Button>
        )
      )}
    </details>
  )
}
