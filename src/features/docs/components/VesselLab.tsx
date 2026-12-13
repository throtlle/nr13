import { Comparison } from './Comparison'
import { useRef, useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import {
  local,
  component,
  equipment,
  geo,
  head,
  shell,
  vessel,
  n,
  fmt,
  point,
  params,
} from '../engineering'
import atlas from '../atlas.json'
import { MapDrawing } from './Map'
import type { Values } from '../types'

const parts = ['Costado cilíndrico', 'Tampo esquerdo', 'Tampo direito']
const plates = atlas.vasos.slice(0, 2)
const points = plates.flatMap((a) => a.points)
const defaults: Values = {
  'Pressão de trabalho (MPa)': '0,80',
  'Temperatura de trabalho (°C)': '40',
  'Temperatura de projeto (°C)': '100',
  'PMTA de placa (MPa)': '1,55',
  [geo[0]]: '1,55',
  [geo[1]]: '670',
  [geo[2]]: '110',
  [geo[3]]: '0,85',
  [geo[4]]: '0,85',
  'E do tampo': '0,85',
  [geo[5]]: '0,50',
  'Nominal do costado (mm)': '8',
  'Nominal do tampo esquerdo (mm)': '8',
  'Nominal do tampo direito (mm)': '8',
}
const keys = Object.keys(defaults)
const sample = Object.fromEntries(points.map((p) => [p.id, fmt(p.reading)]))
export function VesselLab() {
  const [f, set] = useState(defaults)
  const [previous, prior] = useState<Values>({})
  const [years, interval] = useState('')
  const [read, record] = useState<Values>({})
  const [active, focus] = useState('B06')
  const ref = useRef<HTMLElement>(null)
  const [work, temp, designTemp, plate, p, d, s, el, ec, eh, c] = keys.map((k) => n(f[k]))
  const valid =
    keys.every((k) => Number.isFinite(n(f[k]))) &&
    [p, d, s, work, plate, el, ec, eh].every((a) => a > 0) &&
    Math.max(el, ec, eh) <= 1 &&
    keys.slice(-3).every((k) => n(f[k]) > 0) &&
    d > 540
  const volume = Math.PI * (d / 1000) ** 2 * (1.2 / 4 + d / 1000 / 12)
  const data = {
    ...f,
    Equipamento: vessel,
    [params[vessel][0]]: f[keys[0]],
    [params[vessel][1]]: f[geo[1]],
    'Volume (m³)': String(volume),
    'Classe do fluido': 'C',
    [params[vessel][9]]: f[keys[0]],
  }
  const groups = parts.map((title, i) => {
    const subset = points.filter((a) =>
      i === 0 ? !a.id.startsWith('T') : a.id.startsWith(i === 1 ? 'TE' : 'TD'),
    )
    const rows = subset.map((a) => ({
      ...a,
      ...point(
        data,
        {
          'Nominal (mm)': f[keys[11 + i]],
          [component]: i ? head : shell,
          'ID do ponto': a.id,
          'Medida (mm)': read[a.id],
          [local[2]]: previous[a.id],
          [local[3]]: previous[a.id] ? years : '',
        },
        0,
      ),
    }))
    const worst = rows.reduce((a, b) => (a.read < b.read ? a : b))
    const capacity = worst.pressure
    return { title, rows, worst, capacity }
  })
  const count = points.filter((a) => n(read[a.id]) > 0).length
  const ready =
    valid &&
    groups.every((g) => Number.isFinite(g.capacity)) &&
    groups.every((g) => g.rows.every((r) => r.limit > 0 && Number.isFinite(r.margin))) &&
    Number.isFinite(volume)
  const min = Math.min(...groups.map((g) => g.capacity))
  const blocked =
    work > plate ||
    work > p ||
    temp > designTemp ||
    groups.some((g) => g.worst.margin <= 1e-9) ||
    work > min
  return (
    <section className="rounded-xl border bg-white p-4 sm:p-7">
      <div className="print:hidden">
        <p className="overline text-petrol">Laboratório de cálculo · VP-34</p>
        <h1 className="my-3 text-2xl font-bold">Quanto suporta cada parte do vaso?</h1>
        <p>
          Reservatório horizontal de ar comprimido, aço carbono, dois tampos elipsoidais 2:1 e 1.200
          mm entre tangências. Exemplo independente das missões. Use as 34 leituras de aula ou
          digite uma série.
        </p>
        <h2 className="my-4 font-bold">1 · Condições de serviço e projeto</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {keys.map((k) => (
            <label className="text-sm" key={k}>
              {k}
              <input
                className="mt-1 block w-full rounded border p-2"
                value={f[k]}
                onChange={(e) =>
                  set({ ...f, [k]: e.target.value, ...(k === keys[2] ? { [geo[2]]: '' } : {}) })
                }
              />
            </label>
          ))}
        </div>
        <p className="mt-3 text-sm">
          S é a tensão admissível na temperatura de projeto. E é a eficiência da junta aplicável. Ao
          mudar a temperatura de projeto, confirme S novamente. Hipóteses de aula com temperaturas
          não negativas, diâmetro acima de 540 mm para o mapa e sem outras cargas.
        </p>
        <h2 className="my-4 font-bold">2 · Espessuras em milímetros · {count}/34</h2>
        <Button onClick={() => record(sample)}>Carregar 34 leituras de aula</Button>{' '}
        <button className="p-3 underline" onClick={() => record({})}>
          Limpar leituras
        </button>
        {plates.map((a) => (
          <div className="my-4 border-t pt-4" key={a.title}>
            <h3 className="font-bold">{a.title}</h3>
            <MapDrawing
              plate={a}
              active={active}
              focus={(id) => document.getElementById('vp-' + id)?.focus()}
            />
            <p className="my-3 text-sm">
              {a.origin} {a.why}
            </p>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              {a.points.map((x) => (
                <label key={x.id} className="text-sm font-semibold">
                  {x.id}
                  <input
                    id={'vp-' + x.id}
                    className="block w-full rounded border p-2"
                    title={x.where}
                    value={read[x.id] || ''}
                    onFocus={() => focus(x.id)}
                    onChange={(e) => record({ ...read, [x.id]: e.target.value })}
                  />
                </label>
              ))}
            </div>
          </div>
        ))}
        {!ready && (
          <p className="rounded-lg bg-amber-50 p-4">
            Complete as 34 medidas e confira S, dimensões, eficiências, reserva e domínio dos
            modelos antes de emitir.
          </p>
        )}
      </div>
      {ready && (
        <>
          <div className="mb-4 rounded-lg bg-orange-100 p-4 print:hidden">
            <h2 className="font-bold">3 · Diagnóstico dos três pontos críticos</h2>
            <p>
              Confira a margem de cada peça abaixo. Se houver campanha anterior comparável, informe
              o intervalo e a leitura anterior do mesmo ponto para calcular a taxa. Sem margem
              positiva, não há projeção de vida até esse limite.
            </p>
            <div className="my-3 grid gap-2 sm:grid-cols-2">
              <label>
                Intervalo em anos
                <input
                  className="block w-full rounded border p-2"
                  inputMode="decimal"
                  value={years}
                  onChange={(e) => interval(e.target.value)}
                />
              </label>
              {groups.map(({ worst }) => (
                <label key={worst.id}>
                  {worst.id} · anterior (mm)
                  <input
                    className="block w-full rounded border p-2"
                    inputMode="decimal"
                    value={previous[worst.id] || ''}
                    onChange={(e) => prior({ ...previous, [worst.id]: e.target.value })}
                  />
                </label>
              ))}
            </div>
            {groups.some(
              (g) => previous[g.worst.id] && (!(n(years) > 0) || !(n(previous[g.worst.id]) > 0)),
            ) && <p role="alert">Revise o intervalo e as leituras anteriores.</p>}
          </div>
          <Button
            disabled={groups.some(
              (g) => previous[g.worst.id] && (!(n(years) > 0) || !(n(previous[g.worst.id]) > 0)),
            )}
            className="print:hidden"
            onClick={async () => {
              try {
                await (await import('../pdf')).pdf(ref.current!, { simulation: 'VP-34' })
              } catch {
                toast.error('Falha ao gerar o PDF')
              }
            }}
          >
            Baixar relatório calculado
          </Button>
          <article className="paper" ref={ref}>
            <b>SIMULAÇÃO · SEM VALIDADE TÉCNICA</b>
            <h1>VP-34 · Reservatório horizontal de ar</h1>
            <p>
              Aço carbono, costado de 1.200 mm entre tangências, dois tampos elipsoidais 2:1.
              Pressões manométricas. Valores fictícios. S assumida para todos os componentes na
              temperatura de projeto. Conferir material e edição da ASME II-D.
            </p>
            {keys.map((k) => (
              <p key={k}>
                {k} · {f[k]}
              </p>
            ))}
            <p>
              Volume interno idealizado = pi × D² × (1,2/4 + D/12) = {fmt(volume)} m³, com D em
              metros. Para a classificação, a pressão de trabalho informada representa a máxima de
              operação.
            </p>
            <p>{equipment(data)}</p>
            <h2>Resultado da comparação</h2>
            {groups.map((g) => (
              <Comparison key={g.title} title={g.title} result={g.worst} />
            ))}
            <b>
              {blocked
                ? 'Restrição · referência atingida ou condição excedida. Investigar antes de decidir o retorno.'
                : 'Margens positivas no modelo de pressão interna. Verificar demais mecanismos e componentes.'}
            </b>
            <p>
              Pressão calculada menos PMTA de placa = {fmt(min)} − {fmt(plate)} = {fmt(min - plate)}{' '}
              MPa.{' '}
              {min < plate
                ? 'A espessura útil considerada não sustenta a PMTA de placa no modelo. Rever as premissas e avaliar o conjunto.'
                : 'O modelo local alcança o valor da placa. Confirmar todos os componentes e cargas.'}
            </p>
            <p>
              Menor pressão teórica local das três regiões = {fmt(min)} MPa. Margem para trabalho ={' '}
              {fmt(min)} − {fmt(work)} = {fmt(min - work)} MPa. Não redefine a pressão máxima de
              trabalho admissível (PMTA).
            </p>
            <p>
              PMTA de placa menos trabalho = {fmt(plate - work)} MPa. Projeto menos trabalho ={' '}
              {fmt(p - work)} MPa e {fmt(designTemp - temp)} °C. Fora da temperatura de projeto, a
              comparação de pressão não comprova adequação térmica.
            </p>
            {groups.map(({ title, worst, capacity, rows }, i) => (
              <div key={title}>
                <h2 data-new-page="true">
                  {title} · mínimo em {worst.id}
                </h2>
                <MapDrawing plate={plates[i === 0 ? 0 : 1]} active={worst.id} />
                <p>
                  {worst.where} · {fmt(worst.read)} mm. Espessura útil = {fmt(worst.read)} −{' '}
                  {fmt(c)} = {fmt(worst.read - c)} mm.
                </p>
                {worst.lines.map((l) => (
                  <p key={l}>{l}</p>
                ))}
                <b>
                  {worst.margin <= 1e-9
                    ? 'No limite ou abaixo da referência'
                    : 'Acima da referência'}{' '}
                  · pressão local menos trabalho = {fmt(capacity - work)} MPa
                </b>
                {rows.map((r) => (
                  <p key={r.id}>
                    {r.id} · {r.where} · {fmt(r.read)} − {fmt(r.limit)} = {fmt(r.margin)} mm
                  </p>
                ))}
              </div>
            ))}
            <h2>Limitações e ação</h2>
            <p>
              Confirmar mínimos por varredura e delimitar as perdas nos tampos e no costado. Avaliar
              pites, soldas, bocais, apoios, cargas, incerteza e dispositivos de proteção. Sem
              campanhas comparáveis, a vida remanescente permanece indeterminada. Não autoriza
              operação.
            </p>
          </article>
        </>
      )}
    </section>
  )
}
