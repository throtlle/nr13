import type { Report, Values } from './types'
import {
  boiler,
  component,
  head,
  shell,
  parts,
  partOf,
  partKeys,
  inputsFor,
  vessel,
  n,
  fmt,
  reportPoint,
  zone,
} from './engineering.ts'

export const records = [
  'Premissas de projeto e condições de serviço',
  'Fabricação, montagem e inspeção final',
  'Desenhos, revisões e referências dimensionais',
  'Teste hidrostático de fabricação · registro e fonte',
  'Cargas, aberturas, reforços e demais verificações',
  'Dispositivos de segurança · identificação, ajuste e capacidade',
  'Metodologia e referência da memória integral da PMTA',
  'Registro de segurança, histórico de reparos e inspeções',
]
export const geometry = [
  'Perímetro externo (mm)',
  'Espessura radial representativa (mm)',
  'Comprimento entre tangências (mm)',
]
export const reference = [
  'Menor limite dos demais componentes e cargas na referência (MPa)',
  'Fonte dos limites e cota de referência',
]
export const extra = ['Nominal de projeto (mm)', 'Coluna estática local (MPa)']
export const dossierKeys = [
  ...records,
  ...geometry,
  ...reference,
  'Projeto de instalação',
  ...parts.flatMap((p) => [...partKeys(p), ...extra].map((k) => p + ' · ' + k)),
]
export function dimensions(f: Values) {
  const [perimeter, wall, length] = geometry.map((k) => n(f[k]))
  const lines: string[] = []
  const outside = perimeter / Math.PI
  const inside = outside - 2 * wall
  if (f.Equipamento !== vessel || !['Horizontal', 'Vertical'].includes(f['Tipo do vaso'])) return []
  if (perimeter > 0 && Number.isFinite(outside)) {
    lines.push(
      'Diâmetro externo = perímetro / pi = ' + fmt(perimeter) + ' / pi = ' + fmt(outside) + ' mm.',
    )
    if (wall > 0 && inside > 0)
      lines.push(
        'Diâmetro interno atual aproximado = ' +
          fmt(outside) +
          ' − 2 × ' +
          fmt(wall) +
          ' = ' +
          fmt(inside) +
          ' mm. Conferir ovalização e espessuras opostas. Não substitui o diâmetro corroído de cálculo.',
      )
  }
  if (
    length > 0 &&
    inside > 0 &&
    Number.isFinite(inside * length) &&
    wall > 0 &&
    f['Tampo 1'] === 'Elipsoidal 2:1' &&
    f['Tampo 2'] === 'Elipsoidal 2:1'
  ) {
    const d = inside / 1000
    const l = length / 1000
    const vol = (Math.PI * d * d * l) / 4 + (Math.PI * d * d * d) / 12
    lines.push(
      'Volume geométrico aproximado com dois tampos 2:1 = pi D² L / 4 + pi D³ / 12 = pi × ' +
        fmt(d) +
        '² × ' +
        fmt(l) +
        ' / 4 + pi × ' +
        fmt(d) +
        '³ / 12 = ' +
        fmt(vol) +
        ' m³. Sem descontar internos. Confirmar a capacidade documental.',
    )
  }
  return lines
}

export function dossier(data: Report) {
  const f = data.fields
  const vp = f.Equipamento === vessel
  const rows = data.rows.Pontos || []
  const results = rows.map((row, i) => ({ row, part: partOf(row), result: reportPoint(f, row, i) }))
  const groups = (vp ? parts.slice(0, 3) : parts.slice(3)).map((part, index) => {
    const name =
      vp && index
        ? part +
          ' · ' +
          (f['Tipo do vaso'] === 'Vertical'
            ? index === 1
              ? 'superior'
              : 'inferior'
            : index === 1
              ? 'esquerdo'
              : 'direito')
        : part
    const basis = inputsFor(f, part)
    const model = vp ? (index ? head : shell) : boiler
    const design = reportPoint(f, { [component]: model, [zone]: part }, index, true)
    const items = results.filter((i) => i.part === part)
    const measured = items
      .filter((i) => i.result.read > 0)
      .sort((a, b) => a.result.read - b.result.read)
    const critical = measured[0]?.result
    const nominalValues = [...new Set(items.map((i) => i.result.nominal).filter((t) => t > 0))]
    const declared = f[part + ' · ' + extra[0]]
    const nominal = declared ? n(declared) : nominalValues.length === 1 ? nominalValues[0] : NaN
    const delta = n(f[part + ' · ' + extra[1]])
    const errors: string[] = []
    if (!Number.isFinite(design.calculated))
      errors.push(
        ...design.alerts.filter((a) => !a.startsWith('Leitura') && !a.startsWith('Sem limite')),
      )
    if (!critical) errors.push('Sem medição válida.')
    if (!(nominal > 0) || nominalValues.some((v) => v !== nominal))
      errors.push('Conferir espessura nominal e divergências entre pontos.')
    if (items.some((i) => i.row[component] !== model || !Number.isFinite(i.result.pressure)))
      errors.push('Existem pontos sem cálculo de pressão compatível.')
    if (!Number.isFinite(delta))
      errors.push('Informe a coluna na cota do componente, inclusive se zero.')
    const pressure = critical?.pressure - delta
    if (pressure <= 0) errors.push('A coluna consome a pressão calculada.')
    return { part, name, basis, model, design, nominal, items, critical, delta, pressure, errors }
  })
  const other = n(f[reference[0]])
  const reasons = groups.flatMap((g) => g.errors.map((e) => g.name + ' · ' + e))
  if (results.some((i) => !i.row['ID do ponto']?.trim()))
    reasons.push('Identificar todos os pontos.')
  if (
    results.some((i) =>
      i.result.alerts.some((a) => a.includes('inválida') || a.includes('Temperatura acima')),
    )
  )
    reasons.push('Conferir dados inválidos ou temperatura fora do projeto.')
  if (!(other > 0 && Number.isFinite(other)) || !f[reference[1]]?.trim())
    reasons.push('Documentar o menor limite das demais partes e cargas na mesma referência.')
  if (results.some((i) => !groups.some((g) => g.part === i.part)))
    reasons.push('Existem pontos sem região representada.')
  if (new Set(results.map((i) => i.result.id)).size !== results.length)
    reasons.push('Identificações de pontos repetidas.')
  const limits = [
    ...groups.map((g) => ({ name: g.name, value: g.pressure })),
    { name: 'Demais componentes e cargas', value: other },
  ]
  const governing = !reasons.length
    ? limits.reduce((a, b) => (a.value <= b.value ? a : b))
    : undefined
  return { groups, limits, governing, reasons, results }
}
