import type { Values } from './types'
export const vessel = 'Vaso de pressão'
export const local = [
  'Posição X (%)',
  'Posição Y (%)',
  'Leitura anterior (mm)',
  'Intervalo comparável (anos)',
  'Taxa histórica validada (mm/ano)',
]
export const component = 'Modelo de cálculo'
export const shell = 'Costado cilíndrico • UG-27'
export const head = 'Tampo elipsoidal 2:1 • UG-32'
export const pipe = 'Tubo reto • B31.3'
export const boiler = 'Cilindro sob pressão interna • PG-27.2.2'
export const tank = 'Anel completo • API 653'
export const methods: Record<string, string[]> = {
  [vessel]: [shell, head],
  Tubulação: [pipe],
  Caldeira: [boiler],
  'Tanque metálico': [tank],
}
export const geo = [
  'P local de projeto (MPa)',
  'D interno corroído (mm)',
  'S admissível (MPa)',
  'E longitudinal',
  'E circunferencial',
  'Reserva futura (mm)',
]
export const params: Record<string, string[]> = {
  [vessel]: [
    'Pressão máxima de operação em módulo (MPa)',
    'Diâmetro interno de enquadramento (mm)',
    ...geo,
    'E do tampo',
    'Pressão local de trabalho (MPa)',
    'PMTA de placa (MPa)',
    'Temperatura de trabalho (°C)',
    'Temperatura de projeto (°C)',
    'Fonte de S e E, edição e tabela',
  ],
  Tubulação: [
    geo[0],
    'D externo (mm)',
    geo[2],
    'E de qualidade',
    'W de solda',
    'Y do código',
    geo[5],
    'Pressão local de trabalho (MPa)',
    'Temperatura de projeto (°C)',
    'Fonte de S e E, edição e tabela',
  ],
  Caldeira: [
    'Pressão de operação (kPa)',
    'Volume (L)',
    'Vazão de água (kg/h)',
    'Entalpia de entrada (kJ/kg)',
    'Entalpia de saída (kJ/kg)',
    geo[0],
    'D externo (mm)',
    geo[2],
    'E de qualidade',
    'Y do código',
    geo[5],
    'Pressão local de trabalho (MPa)',
    'Temperatura de projeto (°C)',
    'Fonte de S e E, edição e tabela',
  ],
  'Tanque metálico': [
    'Massa específica (kg/m³)',
    'Altura líquida acima do ponto (m)',
    'D nominal do tanque (m)',
    'H de projeto acima da base do anel (m)',
    'Densidade relativa G',
    geo[2],
    'E de qualidade',
    geo[5],
    'Temperatura de projeto (°C)',
    'Fonte de S e E, edição e tabela',
    'Ano da edição da API 653',
  ],
}
export const n = (s?: string) =>
  /^\d+([.,]\d+)?$/.test(s?.trim() ?? '') ? Number(s!.trim().replace(',', '.')) : NaN
export const fmt = (x: number) =>
  x.toLocaleString('pt-BR', { maximumFractionDigits: 6, useGrouping: false })
const pos = (v: number) => Number.isFinite(v) && v > 0
const factor = (v: number) => pos(v) && v <= 1
export function equipment(f: Values) {
  const type = f.Equipamento,
    v = params[type]?.map((k) => n(f[k])) ?? []
  if (type === vessel) {
    const p = v[0],
      vol = n(f['Volume (m³)'])
    if (!pos(p) || !pos(vol) || !pos(p * vol))
      return 'Para obter P×V, informe pressão máxima de operação em MPa e volume em m³.'
    const pv = Number((p * vol).toPrecision(14))
    const fluid = f['Classe do fluido']?.trim().toUpperCase()
    const intro =
      'NR-13 • 13.2.1 e 13.5.1.1.3, tabela 1 (2022). P×V = ' +
      fmt(p) +
      ' × ' +
      fmt(vol) +
      ' = ' +
      fmt(pv) +
      ' MPa·m³ (' +
      fmt(pv * 1000) +
      ' kPa·m³). '
    if (!/^[ABCD]$/.test(fluid || '') || !pos(v[1]))
      return intro + 'Confirmar classe A–D e diâmetro.'
    if (v[1] < 150 || (fluid !== 'A' && pv <= 0.008))
      return intro + 'Fora do critério dimensional ou de P×V. Conferir 13.2.'
    if ([1, 2.5, 30, 100].includes(pv))
      return intro + 'Valor de fronteira • conferir retificação antes de classificar.'
    const group = pv > 100 ? 1 : pv > 30 ? 2 : pv > 2.5 ? 3 : pv > 1 ? 4 : 5
    const row = { A: 'I I II III III', B: 'I II III IV IV', C: 'I II III IV V', D: 'II III IV V V' }
    const cat = row[fluid].split(' ')[group - 1]
    return (
      intro +
      'Classe ' +
      fluid +
      ', grupo de potencial de risco ' +
      group +
      ', categoria preliminar ' +
      cat +
      '. Confirmar exclusões de 13.2.2 e vigência.'
    )
  }
  if (type === 'Caldeira') {
    const [p, vol, m, h1, h2] = v
    const label =
      !pos(p) || !pos(vol)
        ? 'Conferir pressão e volume.'
        : p <= 60 || vol < 100
          ? 'Fora do critério de pressão ou volume.'
          : 'Categoria preliminar ' + (p >= 1960 ? 'A' : 'B') + '.'
    return (
      'NR-13 • 13.2 e 13.4.1.1 (2022). ' +
      label +
      ([m, h1, h2].every(pos) && h2 > h1
        ? ' Potência útil sem purga = ' +
          fmt(m) +
          ' × (' +
          fmt(h2) +
          ' − ' +
          fmt(h1) +
          ') / 3600 = ' +
          fmt((m * (h2 - h1)) / 3600) +
          ' kW.'
        : '')
    )
  }
  if (type === 'Tanque metálico' && v.every(pos))
    return (
      'Carga hidrostática = ρgh = ' +
      fmt(v[0]) +
      ' × 9,80665 × ' +
      fmt(v[1]) +
      ' / 1000 = ' +
      fmt((v[0] * 9.80665 * v[1]) / 1000) +
      ' kPa. Exclui pressão do espaço de vapor.'
    )
  return ''
}
export function point(f: Values, r: Values, index: number, sizing = false) {
  const id = r['ID do ponto']?.trim() || '#' + (index + 1)
  const read = n(r['Medida (mm)']),
    manual = n(r['Mínima de referência (mm)'])
  const method = r[component]
  const lines: string[] = [],
    alerts: string[] = []
  let calculated = NaN,
    pressure = NaN
  if (!sizing && !pos(read)) alerts.push('Leitura ausente ou inválida')
  if (method && method !== 'Memorial externo') {
    const tube = method === pipe && f.Equipamento === 'Tubulação'
    const cap = method === head && f.Equipamento === vessel
    const cyl = method === shell && f.Equipamento === vessel
    const [p, d, s, el, b, c] = geo.map((k) => n(f[k]))
    const e = cap ? n(f['E do tampo']) : el
    const [, , , et, w, y] = params.Tubulação.map((k) => n(f[k]))
    const R = d / 2,
      D = n(f['D externo (mm)']),
      t = read - c
    const basic =
      (sizing || (pos(read) && t > 0)) && pos(p) && pos(s) && Number.isFinite(c) && c >= 0
    if (
      method === boiler &&
      f.Equipamento === 'Caldeira' &&
      basic &&
      pos(D) &&
      D > 127 &&
      factor(et) &&
      y >= 0 &&
      y <= 1 &&
      (sizing || t < D / 6) &&
      p / (2 * (s * et + p * y)) < 1 / 6
    ) {
      calculated = (p * D) / (2 * (s * et + p * y)) + c
      lines.push(
        'ASME I PG-27.2.2 • cilindro sob pressão interna. PD/[2(SE + yP)] = ' +
          fmt(p) +
          ' × ' +
          fmt(D) +
          ' / [2 × (' +
          fmt(s) +
          ' × ' +
          fmt(et) +
          ' + ' +
          fmt(y) +
          ' × ' +
          fmt(p) +
          ')] = ' +
          fmt(calculated - c) +
          ' mm. Reserva representa C total. Exclui espelhos, fornalhas e feixes.',
      )
    } else if (
      method === tank &&
      f.Equipamento === 'Tanque metálico' &&
      pos(read) &&
      pos(s) &&
      factor(et) &&
      c >= 0 &&
      Number.isFinite(c)
    ) {
      const [, , diam, h, g] = params['Tanque metálico'].map((k) => n(f[k]))
      if (pos(diam) && pos(h) && h > 0.3 && pos(g)) {
        calculated = (4.9 * diam * (h - 0.3) * g) / (s * et) + c
        lines.push(
          'API 653 §4.3 • anel completo. 4,9D(H − 0,3)G/(SE) = 4,9 × ' +
            fmt(diam) +
            ' × (' +
            fmt(h) +
            ' − 0,3) × ' +
            fmt(g) +
            ' / (' +
            fmt(s) +
            ' × ' +
            fmt(et) +
            ') = ' +
            fmt(calculated - c) +
            ' mm. Conferir mínimos, perdas locais e cargas adicionais.',
        )
      } else alerts.push('Conferir diâmetro, altura acima de 0,3 m e densidade relativa')
    } else if (
      basic &&
      cyl &&
      pos(d) &&
      factor(e) &&
      factor(b) &&
      p <= 0.385 * s * e &&
      p <= 1.25 * s * b &&
      (sizing || t <= R / 2)
    ) {
      const hoop = (p * R) / (s * e - 0.6 * p),
        axial = (p * R) / (2 * s * b + 0.4 * p)
      calculated = Math.max(hoop, axial) + c
      const pa = (s * e * t) / (R + 0.6 * t),
        pb = (2 * s * b * t) / (R - 0.4 * t)
      pressure = Math.min(pa, pb)
      lines.push(
        'ASME VIII-1 UG-27 • R = ' +
          fmt(R) +
          ' mm. Circunferencial PR/(SE(L) − 0,6P) = ' +
          fmt(p) +
          ' × ' +
          fmt(R) +
          ' / (' +
          fmt(s) +
          ' × ' +
          fmt(e) +
          ' − 0,6 × ' +
          fmt(p) +
          ') = ' +
          fmt(hoop) +
          ' mm.',
        'Longitudinal PR/(2SE(C) + 0,4P) = ' +
          fmt(p) +
          ' × ' +
          fmt(R) +
          ' / (2 × ' +
          fmt(s) +
          ' × ' +
          fmt(b) +
          ' + 0,4 × ' +
          fmt(p) +
          ') = ' +
          fmt(axial) +
          ' mm.',
      )
      if (!sizing)
        lines.push(
          't útil = ' +
            fmt(t) +
            ' mm. Pressão local teórica min[SE(L)t/(R + 0,6t), 2SE(C)t/(R − 0,4t)] = min(' +
            fmt(pa) +
            ', ' +
            fmt(pb) +
            ') = ' +
            fmt(Math.min(pa, pb)) +
            ' MPa.',
        )
    } else if (
      basic &&
      cap &&
      pos(d) &&
      factor(e) &&
      2 * s * e > 0.2 * p &&
      (sizing || (t / d >= 0.002 && t / d < 0.25)) &&
      p / (2 * s * e - 0.2 * p) >= 0.002 &&
      p / (2 * s * e - 0.2 * p) < 0.25
    ) {
      calculated = (p * d) / (2 * s * e - 0.2 * p) + c
      pressure = (2 * s * e * t) / (d + 0.2 * t)
      lines.push(
        'ASME VIII-1 UG-32 • PD/(2SE − 0,2P) = ' +
          fmt(p) +
          ' × ' +
          fmt(d) +
          ' / (2 × ' +
          fmt(s) +
          ' × ' +
          fmt(e) +
          ' − 0,2 × ' +
          fmt(p) +
          ') = ' +
          fmt(calculated - c) +
          ' mm.',
      )
      if (!sizing)
        lines.push(
          't útil = ' +
            fmt(t) +
            ' mm. 2SEt/(D + 0,2t) = ' +
            fmt((2 * s * e * t) / (d + 0.2 * t)) +
            ' MPa.',
        )
    } else if (
      basic &&
      tube &&
      pos(D) &&
      factor(et) &&
      factor(w) &&
      y >= 0 &&
      y <= 1 &&
      p / (s * et) <= 0.385 &&
      (sizing || t < D / 6) &&
      p / (2 * (s * et * w + p * y)) < 1 / 6
    ) {
      calculated = (p * D) / (2 * (s * et * w + p * y)) + c
      lines.push(
        'ASME B31.3 304.1.2 • PD/[2(SEW + PY)] = ' +
          fmt(p) +
          ' × ' +
          fmt(D) +
          ' / [2 × (' +
          fmt(s) +
          ' × ' +
          fmt(et) +
          ' × ' +
          fmt(w) +
          ' + ' +
          fmt(p) +
          ' × ' +
          fmt(y) +
          ')] = ' +
          fmt(calculated - c) +
          ' mm.',
      )
    } else
      alerts.push(
        'Cálculo suspenso • conferir classe, geometria, entradas, reserva e limites do método',
      )
    if (pos(calculated))
      lines.push(
        'Parcela governante + reserva = ' +
          fmt(calculated - c) +
          ' + ' +
          fmt(c) +
          ' = ' +
          fmt(calculated) +
          ' mm. Parcela isolada. Não determina aptidão nem PMTA global.',
      )
  }
  if (method && method !== 'Memorial externo' && !pos(calculated) && !alerts.length)
    alerts.push('Cálculo inválido')
  const limit = Math.max(pos(manual) ? manual : 0, pos(calculated) ? calculated : 0)
  if (!limit) alerts.push('Sem limite válido')
  if (r['Mínima de referência (mm)']?.trim() && !pos(manual))
    alerts.push('Referência documental inválida')
  let margin = NaN
  if (limit && pos(read)) {
    margin = read - limit
    lines.push(
      'Margem sobre o maior limite disponível = ' +
        fmt(read) +
        ' − ' +
        fmt(limit) +
        ' = ' +
        fmt(margin) +
        ' mm.',
    )
    if (margin <= 1e-9)
      alerts.push(
        'Espessura igual ou abaixo da referência • registrar a restrição, avaliar extensão e decidir a condição de operação',
      )
    const [prev, years, history] = local.slice(2).map((k) => n(r[k]))
    if (local.slice(2).some((k) => r[k]?.trim())) {
      if (!pos(prev) || !pos(years) || (r[local[4]]?.trim() && !pos(history)))
        alerts.push('Rever campanha anterior, intervalo ou taxa histórica')
      else {
        const rate = (prev - read) / years
        lines.push(
          'Taxa recente = (' +
            fmt(prev) +
            ' − ' +
            fmt(read) +
            ') / ' +
            fmt(years) +
            ' = ' +
            fmt(rate) +
            ' mm/ano.',
        )
        const gov = Math.max(rate, pos(history) ? history : 0)
        if (rate <= 0)
          alerts.push('Sem perda positiva recente • revisar comparabilidade e incerteza')
        if (!alerts.length && gov > 0 && margin > 1e-9 && Number.isFinite(margin / gov))
          lines.push(
            'Projeção linear até a referência = ' +
              fmt(margin) +
              ' / ' +
              fmt(gov) +
              ' = ' +
              fmt(margin / gov) +
              ' anos. Maior taxa positiva disponível. Não define prazo de inspeção.',
          )
      }
    }
  }
  const nominal = n(r['Nominal (mm)'])
  if (r['Nominal (mm)']?.trim() && !pos(nominal)) alerts.push('Espessura nominal inválida')
  if (pos(nominal) && pos(read))
    lines.unshift(
      'Nominal menos medida = ' +
        fmt(nominal) +
        ' − ' +
        fmt(read) +
        ' = ' +
        fmt(nominal - read) +
        ' mm. Diferença dimensional, sem inferir corrosão.',
    )
  if (pos(manual) && pos(read))
    lines.push(
      'Medida menos mínima do memorial = ' +
        fmt(read) +
        ' − ' +
        fmt(manual) +
        ' = ' +
        fmt(read - manual) +
        ' mm.',
    )
  let height = NaN
  if (!sizing && pos(calculated)) {
    const net = read - n(f[geo[5]])
    const [, , allow, quality, w, y] = params.Tubulação.map((k) => n(f[k]))
    const diameter = n(f['D externo (mm)'])
    if (method === pipe || method === boiler) {
      const factor = method === pipe ? w : 1
      const inverse = (2 * allow * quality * factor * net) / (diameter - 2 * y * net)
      if (
        pos(inverse) &&
        net < diameter / 6 &&
        (method !== pipe || inverse / (allow * quality) <= 0.385)
      ) {
        pressure = inverse
        lines.push(
          'Pressão teórica da parede = 2 × ' +
            fmt(allow) +
            ' × ' +
            fmt(quality) +
            ' × ' +
            fmt(factor) +
            ' × ' +
            fmt(net) +
            ' / (' +
            fmt(diameter) +
            ' − 2 × ' +
            fmt(y) +
            ' × ' +
            fmt(net) +
            ') = ' +
            fmt(pressure) +
            ' MPa. Espessura útil descontada da parcela adicional.',
        )
      } else lines.push('Inversão fora do domínio. Requer avaliação específica.')
    }
    if (method === tank && margin <= 1e-9 && pos(net)) {
      const [, , d, , g, s, e] = params['Tanque metálico'].map((k) => n(f[k]))
      height = 0.3 + (net * s * e) / (4.9 * d * g)
      lines.push(
        'Coluna teórica acima da base do anel = 0,3 + ' +
          fmt(net) +
          ' × ' +
          fmt(s) +
          ' × ' +
          fmt(e) +
          ' / (4,9 × ' +
          fmt(d) +
          ' × ' +
          fmt(g) +
          ') = ' +
          fmt(height) +
          ' m. Não define nível autorizado de enchimento.',
      )
    }
  }
  if (pos(pressure)) {
    lines.push(
      'Pressão teórica local menos projeto = ' +
        fmt(pressure) +
        ' − ' +
        fmt(n(f[geo[0]])) +
        ' = ' +
        fmt(pressure - n(f[geo[0]])) +
        ' MPa. Não altera a PMTA.',
    )

    const [work, rating, actual, design] = params[vessel].slice(9, 13).map((k) => n(f[k]))
    if (pos(work)) {
      lines.push(
        'Pressão local teórica menos trabalho = ' +
          fmt(pressure) +
          ' − ' +
          fmt(work) +
          ' = ' +
          fmt(pressure - work) +
          ' MPa.',
      )
      if (work > pressure) alerts.push('Trabalho acima da pressão local teórica')
      if (pos(rating)) lines.push('PMTA de placa menos trabalho = ' + fmt(rating - work) + ' MPa.')
      if (work > rating || work > n(f[geo[0]])) alerts.push('Trabalho acima da PMTA ou do projeto')
    }
    if (Number.isFinite(actual) && Number.isFinite(design)) {
      lines.push(
        'Temperatura de projeto menos trabalho = ' +
          fmt(design) +
          ' − ' +
          fmt(actual) +
          ' = ' +
          fmt(design - actual) +
          ' °C. Confirmar S na temperatura aplicável e limites inferiores.',
      )
      if (actual > design) alerts.push('Temperatura acima do projeto')
    }
  }
  if (margin <= 1e-9 && !pos(pressure) && !pos(height))
    lines.push('Sem modelo de inversão aplicável. Reavaliar o memorial e as condições de serviço.')
  return { id, read, limit, margin, alerts, lines, pressure, calculated, manual, nominal, height }
}

export const zone = 'Região do cálculo'
export const materialSource = 'Fonte de S e E, edição e tabela'
export const parts = ['Costado', 'Tampo 1', 'Tampo 2', 'Cilindro']
export function partOf(row: Values) {
  const id = row['ID do ponto']?.trim() || ''
  if (row[zone]) return row[zone]
  if (row[component] === boiler) return parts[3]
  if (/^TE(C|[0-9]+)$/.test(id)) return parts[1]
  if (/^TD(C|[0-9]+)$/.test(id)) return parts[2]
  if (row[component] === shell || /^[A-D](03|06|09|12)$/.test(id)) return parts[0]
  return ''
}
export function partKeys(part: string) {
  return [
    'Material',
    geo[2],
    materialSource,
    geo[5],
    ...(part.startsWith('Tampo') ? ['E do tampo'] : []),
  ]
}
export function inputsFor(f: Values, part: string) {
  if (!part || !parts.includes(part)) return f
  const specific = { ...f }
  for (const k of partKeys(part)) {
    const v = f[part + ' · ' + k]?.trim()
    if (v) specific[k] = v
  }
  // A different material cannot silently inherit another plate's allowable stress.
  if (f[part + ' · Material']?.trim() || f[part + ' · ' + geo[2]]?.trim()) {
    specific[geo[2]] = f[part + ' · ' + geo[2]] || ''
    specific[materialSource] = f[part + ' · ' + materialSource] || ''
  }
  return specific
}

// The training datasets use point directly. Reports must identify their design basis.
export function reportPoint(f: Values, r: Values, index: number, sizing = false) {
  const part = partOf(r)
  f = inputsFor(f, part)
  const model = r[component]
  if (!model || model === 'Memorial externo') return point(f, r, index)
  const codes: Record<string, string> = {
    [shell]: 'ASME VIII-1',
    [head]: 'ASME VIII-1',
    [pipe]: 'ASME B31.3',
    [boiler]: 'ASME I',
    [tank]: 'API 650',
  }
  const code = codes[model]
  const basis = f['Código de projeto e edição']?.trim() || ''
  const source = f['Fonte de S e E, edição e tabela']?.trim()
  const year = (s: string) =>
    /^\d{4}$/.test(s) && Number(s) >= 1900 && Number(s) <= new Date().getFullYear()
  const api = f['Ano da edição da API 653']?.trim() || ''
  const missing: string[] = []
  if (
    (model === shell || model === head) &&
    f['Tipo do vaso'] &&
    !['Horizontal', 'Vertical'].includes(f['Tipo do vaso'])
  )
    missing.push('Geometria fora do modelo cilíndrico. Use memorial específico.')
  if ((model === head || model === shell || model === boiler) && !f.Material?.trim())
    missing.push('Identifique o material do componente.')
  if ((model === head || model === shell) && !f['Tipo do vaso'])
    missing.push('Identifique o tipo do vaso.')
  const fixedPart = r['Mapa de origem'] ? partOf({ ...r, [zone]: '', [component]: '' }) : ''
  if (
    (f.Equipamento === vessel && fixedPart && fixedPart !== part) ||
    (model === shell && part !== parts[0]) ||
    (model === head && ![parts[1], parts[2]].includes(part))
  )
    missing.push('Confira a região do ponto e a geometria selecionada.')
  if (model === head) {
    const key = part
    if (
      key
        ? f[key] !== 'Elipsoidal 2:1'
        : ['Tampo 1', 'Tampo 2'].some((k) => f[k] !== 'Elipsoidal 2:1')
    )
      missing.push(
        'UG-32 disponível somente para tampo elipsoidal 2:1 identificado. Confira a geometria.',
      )
  }
  if (
    !code ||
    !methods[f.Equipamento]?.includes(model) ||
    !basis.startsWith(code + ' · edição ') ||
    !year(basis.slice((code + ' · edição ').length))
  )
    missing.push(
      'Modelo restrito a ' +
        (code || 'código suportado') +
        ' com edição informada. Confira o prontuário ou use memorial externo.',
    )
  if (model === tank && !year(api))
    missing.push('Informe a edição da API 653 para avaliação em serviço.')
  if (!source) missing.push('Informe a fonte de S e E, edição e tabela.')
  const temp = f['Temperatura de projeto (°C)']
  if (!Number.isFinite(n(temp)))
    missing.push(
      'Informe a temperatura de projeto. Para temperatura negativa use memorial externo.',
    )
  if (missing.length) {
    const result = point(f, { ...r, [component]: 'Memorial externo' }, index)
    result.alerts.unshift(...missing)
    result.lines.unshift('Cálculo suspenso. ' + missing.join(' '))
    return result
  }
  const result = point(f, r, index, sizing)
  if (part)
    result.lines.unshift(
      part +
        ' · ' +
        (f.Material || 'Material não informado') +
        ' · S = ' +
        (f[geo[2]] || 'pendente') +
        ' MPa.',
    )
  result.lines.unshift(
    'Base informada • ' +
      basis +
      (model === tank ? ' • API 653 edição ' + api : '') +
      ' • ' +
      model +
      ' • ' +
      temp +
      ' °C • ' +
      source +
      '. Confirmar aplicabilidade, limites e fatores na edição indicada.',
  )
  return result
}

// Material and design temperature determine the allowable stress. On a change,
// don't carry the previous stress and its reference into a new calculation.
export function invalidateStress(
  f: Values,
  key: string,
  value: string,
  change: (k: string, v: string) => void,
) {
  if (f[key] === value) return
  const prefix = parts.find((p) => key === p + ' · Material')
  if (
    !prefix &&
    !['Temperatura de projeto (°C)', 'Código de projeto e edição', 'Material'].includes(key)
  )
    return
  const prefixes = prefix ? [prefix + ' · '] : ['', ...parts.map((p) => p + ' · ')]
  for (const p of prefixes) {
    if (f[p + geo[2]]) change(p + geo[2], '')
    if (f[p + materialSource]) change(p + materialSource, '')
  }
}
