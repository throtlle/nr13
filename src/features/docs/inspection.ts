import { fmt, n } from './engineering.ts'
import type { Values } from './types'

export const nextDate = 'Data prevista da próxima inspeção'
export const validity = 'Validade do parecer até'
export const dates = ['Início', 'Fim', 'Data de emissão', nextDate, validity]
export const photo = 'Foto geral do equipamento'
export const rating = 'PMTA de placa (MPa)'
export function plateFields(asset: string) {
  const common = ['Fabricante', 'Ano', rating, 'Código de projeto e edição']
  if (asset === 'Vaso de pressão') return ['Nº de série', ...common]
  if (asset === 'Caldeira')
    return [
      'Nº de ordem do fabricante',
      ...common,
      'Produção de vapor (kg/h)',
      'Área de aquecimento (m²)',
    ]
  return []
}
export const dateBR = (v?: string) => (v ? v.split('-').reverse().join('/') : 'A definir')
export function validityText(f: Values) {
  const opinion = f['Parecer do profissional habilitado'] || ''
  if (
    opinion.startsWith('Integridade não demonstrada') ||
    f['Síntese e restrições']?.startsWith('Fora de serviço')
  )
    return 'Sem liberação para operar'
  if (opinion.startsWith('Avaliação inconclusiva')) return 'Parecer inconclusivo'
  if (!opinion.trim()) return 'A definir pelo PLH'
  if (f[validity]) return dateBR(f[validity])
  if (opinion.startsWith('Integridade demonstrada até a próxima inspeção'))
    return dateBR(f[nextDate])
  return 'Conforme parecer técnico'
}

export function checkDates(f: Values) {
  const errors: string[] = []
  for (const key of dates) {
    const value = f[key]
    if (!value) continue
    const d = new Date(value)
    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(value) ||
      !Number.isFinite(+d) ||
      d.toISOString().slice(0, 10) !== value
    )
      errors.push(key + ' · data inválida')
  }
  if (f.Início && f.Fim && f.Início > f.Fim) errors.push('Fim anterior ao início')
  if (f.Fim && f['Data de emissão'] && f['Data de emissão'] < f.Fim)
    errors.push('Emissão anterior ao fim')
  if (f.Fim && f[nextDate] && f[nextDate] <= f.Fim)
    errors.push('Próxima inspeção deve ser posterior ao término')
  if (f[validity]) {
    if (f.Fim && f[validity] < f.Fim) errors.push('Validade anterior ao término')
    if (f[nextDate] && f[validity] > f[nextDate])
      errors.push('Validade posterior à próxima inspeção')
    if (
      f['Parecer do profissional habilitado']?.startsWith(
        'Integridade demonstrada até a próxima inspeção',
      ) &&
      f[nextDate] !== f[validity]
    )
      errors.push('Confira a validade e o parecer até a próxima inspeção')
    if (!/^\d{2}\//.test(validityText(f)))
      errors.push('Retire a validade ou confira a conclusão sem liberação')
  }
  return errors
}

export const working = 'Pressão local de trabalho (MPa)'
export function pressureComparison(f: Values) {
  if (!plateFields(f.Equipamento).length) return
  const limit = n(f[rating]),
    work = n(f[working])
  if (!(limit > 0 && work >= 0 && Number.isFinite(limit) && Number.isFinite(work))) return
  const margin = limit - work
  const label =
    margin < 0
      ? 'Pressão de trabalho acima da PMTA de placa.'
      : margin === 0
        ? 'Pressão de trabalho no limite da placa.'
        : 'Pressão de trabalho abaixo da PMTA de placa.'
  return {
    margin,
    text:
      'PMTA de placa − pressão de trabalho = ' +
      fmt(limit) +
      ' − ' +
      fmt(work) +
      ' = ' +
      fmt(margin) +
      ' MPa. ' +
      label +
      ' Confira a mesma cota, temperatura e a capacidade atual da parede.',
  }
}
