import {
  zone,
  parts,
  partOf,
  vessel,
  local,
  component,
  fmt,
  methods,
  params,
  reportPoint as point,
} from '../engineering'
import type { Report, Values } from '../types'
import { Fields } from './DocsStepFields'

export function Comparison({
  result: r,
  title = '',
}: {
  result: ReturnType<typeof point>
  title?: string
}) {
  const num = (v: number) => (Number.isFinite(v) ? fmt(v) : '—')
  const bad = r.margin <= 1e-9
  const status = !Number.isFinite(r.margin)
    ? 'Comparação pendente'
    : bad
      ? r.margin < -1e-9
        ? 'Abaixo da referência'
        : 'No limite'
      : 'Acima da referência'
  return (
    <div
      data-warning={bad}
      className={
        'my-3 rounded-xl border-l-4 p-4 text-sm ' +
        (bad
          ? 'border-orange-600 bg-orange-100 text-orange-950'
          : 'border-slate-400 bg-slate-50 text-navy')
      }
    >
      <b className="font-bold">
        {title} {r.id} · {status}
      </b>
      <p className="my-2">
        Nominal {num(r.nominal)} · Medida {num(r.read)} · Mínima documental {num(r.manual)} ·
        Calculada com reserva {num(r.calculated)} · Margem {num(r.margin)} mm
      </p>
      {!Number.isFinite(r.calculated) && Number.isFinite(r.manual) && (
        <p>Comparação apenas documental. Sem cálculo válido do componente.</p>
      )}
      {r.manual > r.calculated && bad && (
        <p>A mínima documental prevalece. A pressão teórica não substitui esse requisito.</p>
      )}
      {bad && (
        <p className="font-bold">
          {Number.isFinite(r.pressure)
            ? 'Pressão teórica local com a parede atual · ' + num(r.pressure) + ' MPa'
            : Number.isFinite(r.height)
              ? 'Coluna líquida teórica · ' + num(r.height) + ' m'
              : 'Recalcular pelo memorial específico. Faltam dados ou modelo válido.'}{' '}
          · Restringir e revisar. Este cálculo não autoriza operação nem altera a PMTA.
        </p>
      )}
    </div>
  )
}

export function Memorial({
  data,
  change,
  update,
}: {
  data: Report
  change: (k: string, v: string) => void
  update: (a: Values[]) => void
}) {
  const rows = data.rows.Pontos || []
  const asset = data.fields.Equipamento
  function append() {
    let num = rows.length + 1
    while (rows.some((r) => r['ID do ponto'] === 'P' + num)) num++
    update([...rows, { 'ID do ponto': 'P' + num }])
    requestAnimationFrame(() =>
      document.getElementById('reading-' + rows.length)?.scrollIntoView({ block: 'center' }),
    )
  }
  return (
    <div className="mb-6 overflow-hidden rounded-xl border border-orange-400">
      <div className="bg-orange-500 p-4 text-slate-950">
        <h3 className="text-xl font-bold">2 · Memorial de cálculo</h3>
        <p>Compare a parede atual com o prontuário e o cálculo por componente.</p>
      </div>
      <div className="p-4">
        <p className="mb-3 text-sm">
          A nominal vem do desenho. Digite a leitura atual do ultrassom e a mínima do memorial
          original. Para recalcular, escolha a geometria e preencha os parâmetros. A margem usa a
          maior mínima disponível. Todas as espessuras estão em mm.
        </p>
        <details className="mb-4 rounded-lg border p-3">
          <summary className="cursor-pointer font-bold">Parâmetros de projeto e material</summary>
          <p className="my-2 text-sm">
            Use um conjunto compatível por relatório. S é a tensão admissível na temperatura de
            projeto. Confira os fatores de junta ou qualidade no código aplicável. Registre a
            tabela, o material, a temperatura e a origem dos fatores. A escolha do código não
            verifica o conteúdo da edição. Informe a reserva, inclusive se zero. Para outras
            condições use memorial externo.
          </p>
          <Fields
            keysList={['Código de projeto e edição', ...params[asset]]}
            values={data.fields}
            change={change}
          />
        </details>
        <button
          className="rounded-lg bg-orange-500 px-4 py-3 font-bold text-slate-950"
          onClick={append}
        >
          + Adicionar ponto
        </button>
        <p className="my-3">
          {rows.filter((r) => Number(r['Medida (mm)']?.replace(',', '.')) > 0).length} de{' '}
          {rows.length} locais com leitura. Preencha uma ficha para cada local. Remova os pontos não
          medidos e registre a limitação.
        </p>
        {rows.length > 1 && (
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
            {rows.map((row, i) => (
              <label key={i} className="rounded-lg bg-teal-50 p-2 text-sm font-semibold">
                {row['ID do ponto'] || i + 1}
                <input
                  aria-label={'Leitura rápida ' + (i + 1)}
                  className="mt-1 w-full rounded border p-2"
                  inputMode="decimal"
                  placeholder="mm"
                  value={row['Medida (mm)'] || ''}
                  onChange={(e) =>
                    update(
                      rows.map((r, j) => (j === i ? { ...r, 'Medida (mm)': e.target.value } : r)),
                    )
                  }
                />
              </label>
            ))}
          </div>
        )}
        {rows.map((row, i) => {
          const edit = (k: string, v: string) =>
            update(rows.map((x, j) => (i === j ? { ...x, [k]: v } : x)))
          const result = point(data.fields, row, i)
          return (
            <details key={i} open={rows.length === 1 || i === rows.length - 1} className="my-2">
              <summary className="cursor-pointer rounded-lg border p-3 font-semibold">
                {result.id} · {row['Componente e coordenadas'] || 'Identificar local'} ·{' '}
                {row['Medida (mm)'] ? row['Medida (mm)'] + ' mm' : 'Sem leitura'}{' '}
                {result.margin <= 0 ? ' · Revisar espessura' : ''}
              </summary>
              <div id={'reading-' + i} className="mt-4 rounded-xl border bg-slate-50 p-3">
                <button
                  className="float-right ml-2 text-sm underline"
                  onClick={() => {
                    if (confirm('Excluir o ponto e sua leitura?'))
                      update(rows.filter((_, j) => j !== i))
                  }}
                >
                  Excluir
                </button>
                <strong>
                  {row['ID do ponto'] || 'Ponto ' + (i + 1)} ·{' '}
                  {row['Componente e coordenadas'] || 'Identifique o local abaixo'}
                </strong>
                {asset === vessel && (
                  <label className="block mt-2 text-sm">
                    Região do cálculo
                    <select
                      aria-label={'Região do cálculo ' + (i + 1)}
                      className="block w-full rounded border p-2"
                      value={partOf(row)}
                      onChange={(e) => edit(zone, e.target.value)}
                    >
                      <option value="">Identificar componente</option>
                      {parts.slice(0, 3).map((k, j) => (
                        <option key={k} value={k}>
                          {!j
                            ? k
                            : k +
                              ' · ' +
                              (data.fields['Tipo do vaso'] === 'Vertical'
                                ? j === 1
                                  ? 'superior'
                                  : 'inferior'
                                : j === 1
                                  ? 'esquerdo'
                                  : 'direito')}
                        </option>
                      ))}
                    </select>
                  </label>
                )}
                <select
                  aria-label={'Cálculo rápido ' + (i + 1)}
                  className="my-2 block w-full rounded border p-2"
                  value={row[component] || ''}
                  onChange={(e) => edit(component, e.target.value)}
                >
                  <option value="">Escolher modelo de cálculo…</option>
                  {['Memorial externo', ...methods[asset]].map((m) => (
                    <option key={m}>{m}</option>
                  ))}
                </select>
                <Fields
                  keysList={[
                    'ID do ponto',
                    'Componente e coordenadas',
                    'Nominal (mm)',
                    'Medida (mm)',
                    'Mínima de referência (mm)',
                    'Fonte e observação',
                  ]}
                  values={row}
                  change={edit}
                />
                <label className="mt-2 block text-sm">
                  Instrumento utilizado
                  <select
                    aria-label="Instrumento / ID"
                    className="mt-1 w-full rounded border p-3"
                    value={row['Instrumento / ID'] || ''}
                    onChange={(e) => edit('Instrumento / ID', e.target.value)}
                  >
                    <option value="">Escolha o instrumento da etapa Inspeção</option>
                    {[
                      ...new Set(
                        [
                          ...(data.rows.Instrumentos || []).map((v) => v['ID / série']),
                          row['Instrumento / ID'],
                        ].filter(Boolean),
                      ),
                    ].map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </label>
                <details className="mt-3">
                  <summary className="cursor-pointer font-semibold">
                    Comparar com a leitura anterior ou marcar no desenho livre
                  </summary>
                  <p className="my-2 text-sm">
                    Use o mesmo ponto e técnica comparável. De maio de 2021 a maio de 2023, informe
                    2 anos. Se for a primeira visita, deixe o histórico vazio. X e Y posicionam o
                    ponto no desenho livre em porcentagem da largura e altura.
                  </p>
                  <Fields keysList={local} values={row} change={edit} />
                </details>
                {rows.length > 1 && row['Instrumento / ID'] && (
                  <button
                    className="my-2 text-sm font-semibold text-petrol underline"
                    onClick={() =>
                      update(
                        rows.map((r) =>
                          r['Instrumento / ID']
                            ? r
                            : { ...r, 'Instrumento / ID': row['Instrumento / ID'] },
                        ),
                      )
                    }
                  >
                    Usar este instrumento nos pontos sem instrumento
                  </button>
                )}
                <Comparison result={result} />
                {result.alerts.map((a) => (
                  <p key={a} className="text-sm text-orange-900">
                    {a}
                  </p>
                ))}
                <details>
                  <summary className="cursor-pointer font-bold text-petrol">
                    Ver contas deste ponto
                  </summary>
                  {result.lines.map((l) => (
                    <p className="my-2 text-sm" key={l}>
                      {l}
                    </p>
                  ))}
                </details>
              </div>
            </details>
          )
        })}
        {rows.length > 0 && (
          <button
            onClick={append}
            className="mt-4 w-full rounded-xl bg-orange-500 p-3 font-bold text-navy"
          >
            + Adicionar outro ponto
          </button>
        )}
      </div>
    </div>
  )
}
