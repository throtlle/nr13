import {
  working,
  pressureComparison,
  plateFields,
  checkDates,
  rating,
  validity,
} from './inspection'
import { columns, groups, models, type Report, type Section } from './types'
import { component, reportPoint as point, vessel, params, n } from './engineering'

export const references: Record<keyof typeof models, string> = {
  'Vaso de pressão': '13.5.4.11',
  Caldeira: '13.4.4.12',
  Tubulação: '13.6.2.5',
  'Tanque metálico': '13.7.3.4',
}

export const sections: Section[][] = [
  [],
  [],
  [],
  ['Instrumentos', 'Verificações', 'Ensaios', 'Dispositivos'],
  ['Pontos'],
  ['Evidências'],
  [],
  [],
]

// Metadados complementares e entradas usadas apenas quando houver medições.
const optional = new Set([
  validity,
  'Modelo',
  'Prontuário, desenhos e histórico',
  'Ano',
  'Fabricante',
  'Nº de série',
  'PMTA ou limite aplicável, unidade e fonte',
  'Volume (m³)',
  'Classe do fluido',
  'Diâmetro, geometria e tampos',
  'Combustível',
  'Diâmetro e classe de linha',
  'Isométrico e revisão',
  'Capacidade (m³)',
  'Produto e densidade',
  'Anéis e geometria',
  'Índice de anexos e certificados',
])

export function validCnpj(raw: string) {
  const digits = raw.toUpperCase().replace(/[.\s/-]/g, '')
  if (!/^[A-Z0-9]{12}\d{2}$/.test(digits) || /^(.)\1+$/.test(digits)) return false
  return [12, 13].every((len) => {
    const sum = Array.from(digits.slice(0, len)).reduce(
      (acc, ch, i) => acc + (ch.charCodeAt(0) - 48) * (((len - i - 1) % 8) + 2),
      0,
    )
    return ((11 - (sum % 11)) % 11) % 10 === Number(digits[len])
  })
}

export function review({ fields: f, rows }: Report) {
  const type = f.Equipamento as keyof typeof models
  const model = models[type]
  const keys = groups.map((g, j) => (j === 2 && model ? [...g, ...model.slice(0, -1)] : g))
  const plate = plateFields(type)
  if (plate.length) {
    keys[1] = keys[1].filter((k) => !plate.includes(k))
    keys[2] = [...plate, working, ...keys[2].filter((k) => !plate.includes(k))]
  }
  const required = keys.map((list, i) =>
    list.filter((k) => {
      if (
        type === vessel &&
        [
          'Fabricante',
          'Ano',
          'Nº de série',
          'PMTA ou limite aplicável, unidade e fonte',
          'Classe do fluido',
          'Volume (m³)',
          'Diâmetro, geometria e tampos',
        ].includes(k)
      )
        return true
      if (type === 'Caldeira' && k === 'Produção de vapor (kg/h)') return true
      if (
        type === vessel &&
        ['Tampo 1', 'Tampo 2'].includes(k) &&
        f['Tipo do vaso']?.startsWith('Outra geometria')
      )
        return false
      if (i === 4 && !rows.Pontos?.length) return false
      if (
        type === 'Caldeira' &&
        ['Fabricante', 'Ano', 'PMTA ou limite aplicável, unidade e fonte'].includes(k)
      )
        return true
      if (type === 'Tanque metálico' && k === 'Índice de anexos e certificados') return true
      return !optional.has(k)
    }),
  )
  const issues = required.map((list) => list.filter((k) => !f[k]?.trim()))
  const warnings: string[] = []
  if (type === vessel || type === 'Caldeira') {
    if (!['Sim', 'Não'].includes(f['Doc Prontuário']))
      issues[2].push('Informe se o cliente forneceu o prontuário')
    if (!/^\d{4}$/.test(f.Ano || '') || Number(f.Ano) > new Date().getFullYear())
      issues[2].push('Confira o ano de fabricação')
    if (f[rating] && !(n(f[rating]) > 0 && Number.isFinite(n(f[rating]))))
      issues[2].push('PMTA de placa deve ser positiva em MPa')
    if (f[working] && !Number.isFinite(n(f[working])))
      issues[2].push('Pressão de trabalho inválida em MPa')
    const check = pressureComparison(f)
    if (check && check.margin <= 0) {
      warnings.push(check.text)
      if (
        check.margin < 0 &&
        f['Parecer do profissional habilitado']?.startsWith('Integridade demonstrada')
      )
        issues[6].push('Reconciliar parecer com pressão acima da PMTA de placa')
    }
    if (!/\b(19|20)\d{2}\b/.test(f['Código de projeto e edição'] || ''))
      issues[2].push('Informe o ano de edição do código')
    if (f['Doc Prontuário'] === 'Não')
      warnings.push(
        'Confirmar disponibilidade no estabelecimento. Se inexistente ou extraviado, organizar reconstituição.',
      )
  }
  if (f['Medição de espessura realizada?'] === 'Sim' && !rows.Pontos?.length)
    issues[4].push('Adicionar as leituras realizadas')
  if (f['Medição de espessura realizada?'] === 'Não' && rows.Pontos?.length)
    issues[3].push('Reconciliar medições registradas com o escopo')
  if (rows.Pontos?.length && rows.Instrumentos?.some((r) => !r.pdf))
    warnings.push('Confira os certificados de calibração dos instrumentos sem PDF vinculado.')

  if (type === 'Caldeira' && Number(f['Anos de uso comprovados']) >= 25) {
    warnings.push(
      'NR-13 · 13.4.4.6 · conferir estudo de maior abrangência e os novos prazos se houver condições de uso.',
    )
    for (const k of [
      'Mecanismos de dano avaliados',
      'Ensaios e justificativa técnica',
      'Estudo de integridade · 13.4.4.6',
      'Vida remanescente, limitações e novos prazos',
    ])
      if (!f[k]?.trim()) issues[3].push(k)
    if (
      f['Parecer do profissional habilitado']?.startsWith('Integridade demonstrada') &&
      (!f['Estudo de integridade · 13.4.4.6']?.trim() ||
        ['Pendente', 'Em revisão', 'Planejado', 'Realizado · informar documento e data'].includes(
          f['Estudo de integridade · 13.4.4.6'],
        ) ||
        f['Vida remanescente, limitações e novos prazos']?.startsWith('Não demonstrada'))
    )
      issues[3].push('Identifique o estudo concluído e concilie o parecer')
  }
  for (const [i, key] of ['CNPJ da emissora', 'CNPJ do cliente'].entries()) {
    if (f[key]?.trim() && !validCnpj(f[key])) issues[i].push(key + ' inválido')
  }
  for (const msg of checkDates(f)) issues[/^(Início|Fim)/.test(msg) ? 1 : 6].push(msg)
  if (type === 'Caldeira' && !rows.Evidências?.length)
    issues[5].push('Fotos do exame interno da caldeira')
  if (
    type === 'Vaso de pressão' &&
    !rows.Evidências?.length &&
    !f['Índice de anexos e certificados']?.trim()
  )
    issues[5].push('Fotos das anomalias ou declaração de ausência no índice')
  if (!rows.Pontos?.length)
    warnings.push('Sem pontos de espessura. Confirme o escopo e as limitações de acesso.')
  if (
    type === vessel &&
    rows.Pontos?.some((r) => r[component] && r[component] !== 'Memorial externo')
  ) {
    for (const key of params[vessel].slice(9, 13))
      if (!Number.isFinite(n(f[key])) || (key.includes('MPa') && !n(f[key]))) issues[2].push(key)
    if (!f['Fonte de S e E, edição e tabela']?.trim())
      issues[2].push('Fonte de S e E, edição e tabela')
  }
  sections.forEach((list, i) =>
    list.forEach((section) => {
      const items = rows[section] || []
      items.forEach((row, j) => {
        if (section === 'Pontos') {
          const result = point(f, row, j)
          for (const msg of result.alerts) {
            if (
              f['Parecer do profissional habilitado']?.startsWith('Integridade demonstrada') &&
              (msg.startsWith('Espessura igual') || msg.includes('acima d'))
            )
              issues[6].push('Reconciliar parecer com o desvio em ' + result.id)
            const note = result.id + ' · ' + msg
            if (
              msg.startsWith('Espessura igual') ||
              msg.startsWith('Sem perda positiva') ||
              msg.includes('acima d')
            )
              warnings.push(note)
            else issues[i].push(note)
          }
          if (
            [
              'ID do ponto',
              'Componente e coordenadas',
              'Instrumento / ID',
              'Fonte e observação',
            ].some((k) => !row[k]?.trim())
          )
            issues[i].push('Identificação, instrumento e fonte do ponto ' + (j + 1))
          if (
            items
              .slice(0, j)
              .some((other) => other['ID do ponto']?.trim() === row['ID do ponto']?.trim())
          )
            issues[i].push('ID duplicado · ' + result.id)
          if (
            !rows.Instrumentos?.some(
              (r) => r['ID / série']?.trim() === row['Instrumento / ID']?.trim(),
            )
          )
            issues[4].push(result.id + ' · Selecione um instrumento cadastrado')
          if (row[component] && row[component] !== 'Memorial externo')
            warnings.push(result.id + ' · Validar modelo, parâmetros e domínio de aplicação.')
        } else if (
          columns[section].some((k) => !row[k]?.trim()) ||
          (section === 'Evidências' && !row.imagem)
        )
          issues[i].push(section + ' #' + (j + 1) + ' incompleto')
        if (['Insatisfatório', 'Inconclusivo', 'Não verificado'].includes(row.Situação))
          warnings.push('Verificação ' + (j + 1) + ' · ' + row.Situação)
      })
    }),
  )
  if (rows.Pontos?.length && !rows.Instrumentos?.length)
    issues[3].push('Identificar instrumentos das medições')
  return { keys, required, issues, warnings, reference: references[type] }
}
