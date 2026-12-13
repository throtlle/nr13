import { component, shell, head } from '../engineering'
import atlas from '../atlas.json'
import { useState } from 'react'
import type { Values } from '../types'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'

export type Plate = (typeof atlas.vasos)[number]
export function MapDrawing({
  plate,
  active = '',
  focus,
}: {
  plate: Plate
  active?: string
  focus?: (id: string) => void
}) {
  return (
    <svg
      viewBox="0 0 660 330"
      className="w-full rounded-lg bg-slate-50"
      aria-label={plate.title}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Traços estáticos gerados por atlas.py. Nunca inserir dados do formulário neste grupo. */}
      <g dangerouslySetInnerHTML={{ __html: plate.art }} />
      {plate.points.map((p) => (
        <g
          key={p.id}
          transform={'translate(' + p.x + ' ' + p.y + ')'}
          role={focus ? 'button' : undefined}
          tabIndex={focus ? 0 : undefined}
          aria-label={p.id + ' · ' + p.where}
          onClick={() => focus?.(p.id)}
          onKeyDown={(e) => {
            if (focus && ['Enter', ' '].includes(e.key)) {
              e.preventDefault()
              focus(p.id)
            }
          }}
          className={focus ? 'cursor-pointer' : ''}
        >
          <title>{p.where}</title>
          <circle
            r="15"
            fill={active === p.id ? '#ba3d0b' : '#07566e'}
            stroke="white"
            strokeWidth="1.5"
          />
          <text
            y="4"
            fontFamily="Arial"
            fontWeight="bold"
            fontSize={p.id.length > 3 ? 10 : 12}
            textAnchor="middle"
            fill="#fff"
          >
            {p.id}
          </text>
        </g>
      ))}
    </svg>
  )
}
export function PlanPicker({
  plates,
  items,
  add,
}: {
  plates: Plate[]
  items: Values[]
  add: (v: Values[]) => void
}) {
  const [index, set] = useState(0)
  const [confirmed, confirm] = useState(false)
  const plate = plates[index]
  function insert(id?: string) {
    const points = plate.points.filter(
      (p) => (!id || p.id === id) && !items.some((r) => r['ID do ponto'] === p.id),
    )
    if (!points.length) {
      toast.info('Estes códigos já existem na ficha.')
      return
    }
    add(
      points.map((p) => ({
        'ID do ponto': p.id,
        'Componente e coordenadas': p.where,
        'Mapa de origem': plate.title,
      })),
    )
    toast.success(points.length + ' ponto(s) inserido(s) sem leituras. Confira e adapte as cotas.')
  }
  return (
    <details className="my-5 rounded-xl border p-4">
      <summary className="cursor-pointer font-semibold text-petrol">
        Planejar pontos pelo desenho
      </summary>
      {plates === atlas.vasos && (
        <div className="my-3 rounded-lg bg-teal-50 p-3 text-sm">
          <label>
            <input
              type="checkbox"
              checked={confirmed}
              onChange={(e) => confirm(e.target.checked)}
            />{' '}
            Confirmei costado cilíndrico e dois tampos elipsoidais 2:1 sob pressão interna, com
            parâmetros de projeto compatíveis.
          </label>
          <button
            disabled={!confirmed}
            className="mt-3 block font-semibold text-petrol underline disabled:text-slate-500"
            onClick={() => {
              const batch = plates
                .slice(0, 2)
                .flatMap((a, i) =>
                  a.points
                    .filter((p) => !items.some((r) => r['ID do ponto'] === p.id))
                    .map((p) => ({
                      'ID do ponto': p.id,
                      'Componente e coordenadas': p.where,
                      'Mapa de origem': a.title,
                      [component]: i ? head : shell,
                    })),
                )
              add(batch)
              toast.success(
                batch.length + ' novos pontos sem leituras. Confira coordenadas e modelos.',
              )
            }}
          >
            Inserir costado e dois tampos com modelos de cálculo
          </button>
        </div>
      )}
      <select
        className="my-3 w-full rounded border p-2"
        aria-label="Mapa de referência"
        value={index}
        onChange={(e) => set(+e.target.value)}
      >
        {plates.map((p, i) => (
          <option value={i} key={p.title}>
            {p.title}
          </option>
        ))}
      </select>
      <MapDrawing plate={plate} focus={insert} />
      <p className="my-3 text-sm">
        {plate.origin} {plate.more}
      </p>
      <p className="mb-3 text-sm">
        Exemplo sem escala. Clique em um ponto ou inclua o grupo. Adapte a posição ao desenho
        aprovado e indique eventuais áreas inacessíveis.
      </p>
      <Button variant="outline" onClick={() => insert()}>
        Inserir grupo sem leituras
      </Button>
    </details>
  )
}
