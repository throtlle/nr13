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
  allowBatch,
  items,
  add,
}: {
  allowBatch: boolean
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
        ...(allowBatch && plates[0].title === atlas.vasos[0].title && index < 2
          ? { [component]: index ? head : shell }
          : {}),
      })),
    )
    toast.success(points.length + ' ponto(s) inserido(s) sem leituras. Confira e adapte as cotas.')
  }
  return (
    <details open className="my-5 rounded-xl border p-4">
      <summary className="cursor-pointer font-semibold text-petrol">
        1 · Clique no desenho para adicionar um ponto
      </summary>
      {allowBatch && plates[0].title === atlas.vasos[0].title && (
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
              const batch = plates.slice(0, 2).flatMap((a, i) =>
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
            Adicionar 34 locais vazios · 16 no costado e 9 em cada tampo
          </button>
        </div>
      )}
      {plates[0].title === atlas.vasos[0].title && (
        <div className="mt-3 rounded-lg bg-slate-50 p-3 text-sm">
          <strong>Confira o costado e os dois tampos</strong>
          <p>
            Abra cada vista e marque os locais medidos. Informe as distâncias reais e o raio de cada
            faixa no plano de medição. Registre qualquer região inacessível.
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {['Costado', 'Os dois tampos'].map((name, j) => (
              <button
                key={name}
                aria-pressed={index === j}
                onClick={() => set(j)}
                className="rounded-lg border bg-white px-3 py-2 font-semibold aria-pressed:bg-petrol aria-pressed:text-white"
              >
                {name}
              </button>
            ))}
          </div>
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

// Only static shapes and generated coordinates enter the SVG markup.
export function vesselViews(f: Values): Plate[] {
  const vertical = f['Tipo do vaso'] === 'Vertical'
  const ends = vertical ? ['superior', 'inferior'] : ['esquerdo', 'direito']
  const shape = (name: string) =>
    name === 'Plano'
      ? 'V108'
      : name === 'Cônico'
        ? 'L-34 54 L0 108'
        : name === 'Hemisférico'
          ? 'A54 54 0 0 0 0 108'
          : name === 'Elipsoidal 2:1'
            ? 'A27 54 0 0 0 0 108'
            : 'Q-44 54 0 108'
  const body =
    '<g fill="#ddf2f1" stroke="#155570" stroke-width="2"><rect width="320" height="108"/><path d="M0 0' +
    shape(f['Tampo 1']) +
    'Z"/><path transform="translate(320 0) scale(-1 1)" d="M0 0' +
    shape(f['Tampo 2']) +
    'Z"/></g>' +
    [0, 1, 2, 3]
      .map(
        (i) =>
          '<path stroke="#db570a" stroke-dasharray="5 3" d="M' +
          (40 + 80 * i) +
          ' 0v108"/><text x="' +
          (40 + 80 * i) +
          '" y="-9">' +
          'ABCD'[i] +
          '</text>',
      )
      .join('')
  const spots = [0, 1, 2, 3].map((i) =>
    vertical ? [300 + 205 * (i % 2), 86 + 157 * Math.floor(i / 2)] : [88 + 161 * i, 252],
  )
  const art =
    '<g text-anchor="middle" fill="#143b56" font-family="Arial" font-size="15" font-weight="bold"><g transform="' +
    (vertical ? 'translate(155 51) rotate(90) scale(.71)' : 'translate(170 32)') +
    '">' +
    body +
    '</g>' +
    spots
      .map(
        ([x, y], i) =>
          '<circle cx="' +
          x +
          '" cy="' +
          y +
          '" r="50" stroke="#155570" fill="#ddf2f1"/><text x="' +
          x +
          '" y="' +
          (y + 5) +
          '">' +
          'ABCD'[i] +
          '</text>',
      )
      .join('') +
    '</g>'
  return atlas.vasos.slice(0, vertical ? 2 : 3).map((plate, j) => {
    if (j === 2) return plate
    return {
      ...plate,
      art:
        j === 0
          ? art
          : vertical
            ? plate.art
                .replace('observador à esquerda   →   direita', 'vista de cima para baixo')
                .replace('esquerdo', 'superior')
                .replace('direito', 'inferior')
            : plate.art,
      origin: vertical
        ? 'Vista de cima para baixo. A fica perto do topo. TE identifica o tampo superior e TD o inferior.'
        : 'Vista da esquerda para a direita. A fica perto do tampo esquerdo.',
      more: 'Defina o sentido de 12 h por uma referência fixa e registre as distâncias reais. Os círculos são vistas de frente.',
      points: plate.points.map((p, i) => {
        if (j)
          return {
            ...p,
            where: p.where
              .replace(' · r projetado 270 mm', '')
              .replace('esquerdo', ends[0])
              .replace('direito', ends[1]),
          }
        const [cx, cy] = spots[Math.floor(i / 4)]
        return {
          ...p,
          x: cx + [0, 50, 0, -50][i % 4],
          y: cy + [-50, 0, 50, 0][i % 4],
          where: 'Costado · seção ' + p.id[0] + ' · ' + p.id.slice(1) + ' h',
        }
      }),
    }
  })
}
