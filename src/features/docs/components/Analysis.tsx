import { Comparison } from './Comparison'
import { equipment, local, n, reportPoint as point, fmt } from '../engineering'
import type { Report } from '../types'
export const books = ['vasos', 'caldeiras', 'tubulacoes', 'tanques']
export function Analysis({
  data,
  place,
  compact = false,
}: {
  compact?: boolean
  data: Report
  place?: (index: number, x: number, y: number) => void
}) {
  const rows = data.rows.Pontos ?? [],
    results = rows.map((r, i) => point(data.fields, r, i))
  const ordered = results
    .filter((r) => Number.isFinite(r.margin))
    .sort((a, b) => a.margin - b.margin)
  const critical = ordered[0]
  const flags = results.filter((r) => r.alerts.length)
  const type = data.fields.Equipamento
  const rated = n(data.fields['PMTA de placa (MPa)'])
  const operating = n(data.fields['Pressão local de trabalho (MPa)'])
  const weakest = results
    .filter((r) => Number.isFinite(r.pressure))
    .sort((a, b) => a.pressure - b.pressure)[0]
  return (
    <div className="my-6 rounded-xl border border-teal-700/30 p-4 text-sm">
      <h2 className="text-lg font-bold text-petrol">
        {compact ? 'Resumo das medições' : 'Memorial de cálculo • conferência'}
      </h2>
      {(!compact ||
        equipment(data.fields).includes(' = ') ||
        equipment(data.fields).includes('Categoria preliminar')) && <p>{equipment(data.fields)}</p>}
      <p>
        {type || 'Equipamento'} {data.fields.Tag} • {rows.length} pontos registrados,{' '}
        {ordered.length} com comparação e {flags.length} com ressalvas.{' '}
        {critical && 'Menor margem em ' + critical.id + ' (' + fmt(critical.margin) + ' mm).'}
      </p>
      {weakest && (
        <div data-warning={weakest.pressure < rated || weakest.pressure < operating}>
          <h3>Pressão calculada por componente</h3>
          <p>
            Menor valor entre os pontos calculados · {weakest.id} · {fmt(weakest.pressure)} MPa.
            Comparação válida para a mesma base de pressão e elevação.
          </p>
          {rated > 0 && (
            <p>
              Pressão calculada menos PMTA de placa = {fmt(weakest.pressure)} − {fmt(rated)} ={' '}
              {fmt(weakest.pressure - rated)} MPa.{' '}
              {weakest.pressure < rated
                ? 'A parede considerada não demonstra capacidade para a PMTA informada. Avaliar a restrição.'
                : 'A comparação local não comprova integridade global.'}
            </p>
          )}
          {operating > 0 && (
            <p>
              Pressão calculada menos trabalho = {fmt(weakest.pressure)} − {fmt(operating)} ={' '}
              {fmt(weakest.pressure - operating)} MPa.
            </p>
          )}
          <p>
            Não altera a pressão máxima de trabalho admissível (PMTA). Conferir temperatura, coluna
            estática, cargas e componentes não avaliados.
          </p>
        </div>
      )}
      <p>
        {flags.length
          ? 'Ação proposta • revisar os pontos sinalizados, verificar instrumentos e fontes, delimitar o dano, avaliar a integridade e registrar restrições, prazos e evidências para encerramento.'
          : 'Confrontar resultados com histórico, incerteza e exames complementares. A comparação isolada não autoriza operação.'}
      </p>
      {rows.length > 0 && (
        <>
          {(place || rows.some((r) => n(r[local[0]]) <= 100 && n(r[local[1]]) <= 100)) && (
            <div className="record">
              <h3>Mapa esquemático • sem escala</h3>
              {place && (
                <p>
                  Selecione o ponto e clique no esquema ou digite X e Y em %. Origem no canto
                  superior esquerdo. Descreva a posição física no croqui.
                </p>
              )}
              {place && (
                <select
                  id="plot-target"
                  aria-label="Ponto para posicionar"
                  className="my-2 w-full rounded border p-2"
                >
                  {results.map((r, i) => (
                    <option key={i} value={i}>
                      {r.id}
                    </option>
                  ))}
                </select>
              )}
              <svg
                role="button"
                aria-label="Posicionar no mapa com setas"
                tabIndex={place ? 0 : -1}
                onKeyDown={(event) => {
                  if (
                    !place ||
                    !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)
                  )
                    return
                  event.preventDefault()
                  const i = Number(
                    (document.getElementById('plot-target') as HTMLSelectElement).value,
                  )
                  const move = (k: number, delta: number) =>
                    Math.max(0, Math.min(100, Number(rows[i][local[k]] ?? 50) + delta))
                  place(
                    i,
                    move(0, Number(event.key === 'ArrowRight') - Number(event.key === 'ArrowLeft')),
                    move(1, Number(event.key === 'ArrowDown') - Number(event.key === 'ArrowUp')),
                  )
                }}
                viewBox="0 0 500 220"
                className="w-full bg-slate-50"
                onClick={(e) => {
                  if (!place) return
                  const box = e.currentTarget.getBoundingClientRect()
                  place(
                    Number((document.getElementById('plot-target') as HTMLSelectElement).value),
                    Math.round(((e.clientX - box.left) / box.width) * 100),
                    Math.round(((e.clientY - box.top) / box.height) * 100),
                  )
                }}
              >
                <g fill="#e1f2f1" stroke="#39767a" strokeWidth="2">
                  {type === 'Tubulação' ? (
                    <path d="M30 30 H360 Q440 30 440 110 V200 H370 V120 Q370 100 350 100 H30 Z" />
                  ) : type === 'Tanque metálico' ? (
                    <path d="M70 195V48L250 16L430 48V195Z M70 48H430 M70 95H430 M70 145H430" />
                  ) : type === 'Vaso de pressão' && data.fields['Tipo do vaso'] === 'Vertical' ? (
                    <path d="M190 55Q250 -25 310 55V165Q250 245 190 165Z M190 55H310 M190 165H310" />
                  ) : (
                    <>
                      <rect x="32" y="30" width="436" height="160" rx="80" />
                      <path d="M112 30V190M388 30V190" />
                      {type === 'Caldeira' && (
                        <path d="M112 65H388 M112 95H388 M112 125H388 M112 155H388" />
                      )}
                    </>
                  )}
                </g>
                {results.map((r, i) => {
                  const x = n(rows[i][local[0]]),
                    y = n(rows[i][local[1]])
                  if (!(x <= 100 && y <= 100) || (!place && !(r.read > 0))) return null
                  return (
                    <g key={i} transform={`translate(${x * 5} ${y * 2.2})`}>
                      <circle r="7" fill={r.alerts.length ? '#bd4529' : '#096965'} />
                      <text
                        x={x > 80 ? -11 : 11}
                        textAnchor={x > 80 ? 'end' : 'start'}
                        y={y < 10 ? 18 : -6}
                        fontSize="15"
                      >
                        {i + 1}
                      </text>
                    </g>
                  )
                })}
              </svg>
              {place && (
                <p>
                  Numeração pela ordem dos pontos. Sem coordenadas, o ponto aparece apenas na lista.
                </p>
              )}
            </div>
          )}
          {results.map((r, i) => (
            <div className="record mt-4" key={i}>
              <h3 className="font-bold">
                {i + 1} · {r.id}
              </h3>
              <Comparison result={r} />
              {compact && (
                <p>
                  {rows[i]['Componente e coordenadas']} · Medida{' '}
                  {Number.isFinite(r.read) ? fmt(r.read) : 'pendente'} mm · Limite{' '}
                  {r.limit ? fmt(r.limit) + ' mm' : 'pendente'} · Margem{' '}
                  {Number.isFinite(r.margin) ? fmt(r.margin) + ' mm' : 'pendente'}
                  {rows[i]['Instrumento / ID'] && ' · Instrumento ' + rows[i]['Instrumento / ID']}
                  {rows[i]['Modelo de cálculo'] && ' · ' + rows[i]['Modelo de cálculo']}
                  {rows[i]['Fonte e observação'] && ' · ' + rows[i]['Fonte e observação']}
                </p>
              )}
              {!compact && r.lines.map((s) => <p key={s}>{s}</p>)}
              {r.alerts.map((s) => (
                <p className="font-semibold text-orange-900" key={s}>
                  {s}
                </p>
              ))}
            </div>
          ))}
        </>
      )}
      {!compact && (
        <p className="mt-4">
          Base de estudo • NR-13 retificada em 2022. Confirmar vigência, edição do código, limites
          geométricos, cargas, juntas, mecanismos de dano e hipóteses com o PLH. Resultados
          arredondados para exibição.
        </p>
      )}
    </div>
  )
}
