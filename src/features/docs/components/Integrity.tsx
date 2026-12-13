import type { Values } from '../types'
import { FileBox } from '../attachments'
import { Fields } from './DocsStepFields'

export function Integrity({ f, change }: { f: Values; change: (k: string, v: string) => void }) {
  const boiler = f.Equipamento === 'Caldeira'
  const age = Number(f['Anos de uso comprovados'])
  const alert = boiler && age >= 25
  return (
    <details open={boiler} className="mb-5 rounded-xl border p-4">
      <summary className="cursor-pointer font-bold text-petrol">
        Integridade, mecanismos de dano e vida remanescente
      </summary>
      <p className="my-3 text-sm">
        Considere o tempo de uso documentado. O ano de fabricação, isoladamente, não comprova esse
        tempo.
      </p>
      <label className="my-2 block">
        Anos de uso comprovados
        <select
          className="ml-2 rounded border p-2"
          value={f['Anos de uso comprovados'] || ''}
          aria-label="Anos de uso comprovados"
          onChange={(e) => change('Anos de uso comprovados', e.target.value)}
        >
          <option value="">Não informado</option>
          {Array.from({ length: 151 }, (_, i) => (
            <option key={i}>{i}</option>
          ))}
        </select>
      </label>
      {boiler && (
        <p className={'my-3 rounded-lg p-3 text-sm ' + (alert ? 'bg-amber-100' : 'bg-teal-50')}>
          NR-13 · 13.4.4.6 ·{' '}
          {alert
            ? 'Confirme a avaliação de maior abrangência e identifique o estudo. '
            : 'Planeje a avaliação de maior abrangência para a inspeção subsequente ao marco de 25 anos de uso. '}
          Se houver condições de uso, determine vida remanescente e novos prazos máximos. Selecione
          os ensaios pelos danos previstos. A projeção de um ponto não substitui o estudo.
        </p>
      )}
      <Fields
        keysList={[
          'Mecanismos de dano avaliados',
          'Ensaios e justificativa técnica',
          ...(boiler ? ['Estudo de integridade · 13.4.4.6'] : []),
          'Vida remanescente, limitações e novos prazos',
        ]}
        values={f}
        change={change}
      />
      <FileBox title="Avaliação de integridade" raw={f.pdf} save={(v) => change('pdf', v)} />
    </details>
  )
}
