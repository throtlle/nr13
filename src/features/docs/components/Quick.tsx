import { type Report, type Values } from '../types'
import { reportPoint as point, fmt, component, methods } from '../engineering'
import { Fields } from './DocsStepFields'
import { Button } from '@/components/ui/button'
import { Trash2, Plus } from 'lucide-react'
export function Quick({
  data,
  field,
  update,
  go,
}: {
  data: Report
  field: (key: string, value: string) => void
  update: (a: Values[]) => void
  go: (s: number) => void
}) {
  const items = data.rows.Pontos ?? []
  const visible = items.length ? items : [{}]
  const options = methods[data.fields.Equipamento] ?? []
  function nextId() {
    let id = visible.length + 1
    while (visible.some((r) => r['ID do ponto'] === 'P' + id)) id++
    return 'P' + id
  }
  const set = (j: number, key: string, v: string) =>
    update(visible.map((r, i) => (i === j ? { 'ID do ponto': 'P' + (i + 1), ...r, [key]: v } : r)))
  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-bold text-navy">Identificação</h2>
        <button className="text-sm font-semibold text-petrol underline" onClick={() => go(1)}>
          Empresa e logotipo
        </button>
      </div>
      <Fields
        keysList={['Equipamento', 'Tag', 'Cliente', 'Localização na planta', 'Início', 'Fim']}
        values={data.fields}
        change={field}
      />
      <div className="mb-4 mt-7 flex flex-wrap items-center justify-between gap-2 border-t pt-6">
        <h2 className="text-xl font-bold text-navy">
          Espessuras <span className="text-sm font-normal">(mm)</span>
        </h2>
        <button
          className="rounded-lg bg-orange-500 p-3 font-bold text-slate-950"
          onClick={() => go(5)}
        >
          Memorial de cálculo e mapa
        </button>
      </div>
      {visible.map((r, j) => {
        const result = point(data.fields, r, j)
        return (
          <div
            key={j}
            className="mb-3 grid grid-cols-2 items-end gap-3 rounded-xl bg-slate-50 p-3 sm:grid-cols-[1fr_1fr_2fr_1fr_1fr_6rem_2rem]"
          >
            {[
              'ID do ponto',
              'Componente e coordenadas',
              'Nominal (mm)',
              'Medida (mm)',
              'Mínima de referência (mm)',
            ].map((k, x) => (
              <label key={k} className="min-w-0 text-xs font-semibold text-slate-700">
                {['Ponto', 'Local', 'Nominal', 'Medida', 'Mínima'][x]}
                <input
                  aria-label={k + ' ' + (j + 1)}
                  autoComplete="off"
                  inputMode={x >= 2 ? 'decimal' : 'text'}
                  placeholder={
                    [
                      'P' + (j + 1),
                      'Ex. Costado',
                      '0,00',
                      '0,00',
                      result.limit ? fmt(result.limit) : '0,00',
                    ][x]
                  }
                  value={r[k] ?? ''}
                  onChange={(e) => set(j, k, e.target.value)}
                  className="mt-1 block w-full rounded-lg border p-2 text-base font-normal"
                />
              </label>
            ))}
            <div
              className={
                result.alerts.length && r['Medida (mm)'] ? 'text-orange-900' : 'text-petrol'
              }
            >
              <small>Margem</small>
              <p className="py-2 font-bold">
                {Number.isFinite(result.margin) ? fmt(result.margin) : '—'}
              </p>
            </div>
            <button
              aria-label={'Excluir ponto ' + (j + 1)}
              className="mb-2 justify-self-end p-1"
              onClick={() => {
                if (items.length && confirm('Excluir ponto?'))
                  update(items.filter((_, i) => i !== j))
              }}
            >
              <Trash2 size={17} />
            </button>
            {options.length > 0 && (
              <details className="col-span-full text-sm">
                <summary className="cursor-pointer font-semibold text-petrol">
                  {r[component] && r[component] !== 'Memorial externo'
                    ? r[component] +
                      ' • ' +
                      (result.limit
                        ? 'limite usado ' + fmt(result.limit) + ' mm'
                        : 'conferir parâmetros')
                    : 'Calcular mínima'}
                </summary>
                <label className="mt-3 block">
                  Modelo do ponto
                  <select
                    className="mt-1 block w-full rounded border bg-white p-2"
                    value={r[component] ?? ''}
                    onChange={(e) => set(j, component, e.target.value)}
                  >
                    <option value="">Usar mínima informada</option>
                    {options.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </label>
                <p className="mt-2">
                  Preencha os parâmetros de cálculo uma vez por conjunto compatível. Vale o maior
                  limite disponível. Confirme a aplicação com o PLH.
                </p>
              </details>
            )}
            {r['Medida (mm)'] && result.alerts.length > 0 && (
              <p className="col-span-full text-sm text-orange-900">{result.alerts.join(' • ')}</p>
            )}
          </div>
        )
      })}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
        <Button
          variant="outline"
          onClick={() =>
            update([
              ...visible.map((r, i) => ({ 'ID do ponto': 'P' + (i + 1), ...r })),
              { 'ID do ponto': nextId() },
            ])
          }
        >
          <Plus size={16} />
          Ponto
        </Button>
        <button className="text-sm font-semibold text-petrol underline" onClick={() => go(3)}>
          Parâmetros de cálculo
        </button>
      </div>
      <label className="text-sm font-semibold text-navy">
        O que foi observado e o que fazer?
        <textarea
          className="mt-1 block w-full rounded-lg border p-3 font-normal"
          rows={2}
          value={data.fields['Recomendações, responsáveis e prazos'] ?? ''}
          onChange={(e) => field('Recomendações, responsáveis e prazos', e.target.value)}
          placeholder="Registre a ação, o responsável e o prazo."
        />
      </label>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <button className="font-semibold text-petrol underline" onClick={() => go(6)}>
          Adicionar fotos
        </button>
        <Button onClick={() => go(8)}>Gerar relatório</Button>
      </div>
    </>
  )
}
