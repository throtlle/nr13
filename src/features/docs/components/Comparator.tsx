import { useState } from 'react'

export function Comparator() {
  const [fields, set] = useState<Record<string, string>>({})
  const labels = [
    'Indicação do padrão',
    'Correção do padrão (com sinal)',
    'Indicação do manômetro avaliado',
  ]
  const [known, correction, read] = labels.map((k) =>
    /^[+-]?\d+([.,]\d+)?$/.test(fields[k]) ? Number(fields[k].replace(',', '.')) : NaN,
  )
  const ref = known + correction
  const error = read - ref
  const format = (x: number) => x.toLocaleString('pt-BR', { maximumFractionDigits: 8 })
  return (
    <details className="my-4 rounded-xl border border-petrol/20 bg-teal-50 p-4 text-sm">
      <summary className="cursor-pointer font-semibold text-petrol">
        Bomba tipo marinheiro e manômetro padrão · comparar indicações
      </summary>
      <p className="my-3">
        Neste exemplo a bomba manual hidráulica gera pressão. O padrão fornece a referência
        corrigida. Compare indicações na mesma unidade e no mesmo plano, com o mesmo tipo de
        pressão. Essa conta isolada não calibra o instrumento nem comprova abertura ou vazão da
        válvula.
      </p>
      <div className="grid gap-3 sm:grid-cols-3">
        {labels.map((k) => (
          <label key={k}>
            {k}
            <input
              className="mt-2 block w-full rounded border p-2"
              value={fields[k] || ''}
              onChange={(e) => set({ ...fields, [k]: e.target.value })}
            />
          </label>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-4 font-semibold text-petrol">
        <button
          onClick={() =>
            set(Object.fromEntries(labels.map((k, i) => [k, ['9,98', '+0,02', '10,08'][i]])))
          }
        >
          Usar exemplo em bar
        </button>
        <button onClick={() => set({})}>Limpar comparação</button>
      </div>
      {Number.isFinite(error) && (
        <p className="my-3" role="status">
          Referência corrigida = {format(ref)} · Erro do avaliado = {format(error)} · Correção neste
          ponto = {format(-error)}
        </p>
      )}
      <p className="mt-3">
        Conta auxiliar sem transferência ao certificado. Veja as páginas 29–32 da apostila.
      </p>
    </details>
  )
}
