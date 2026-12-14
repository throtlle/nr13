import { Link } from 'react-router-dom'
import { ArrowRight, Download } from 'lucide-react'
import { scenarios } from '../training'
import { EquipmentArt } from './EquipmentArt'
import { ValveDrawing } from './ValveDrawing'
export const categories = [
  'Vasos de pressão',
  'Caldeiras',
  'Tubulações industriais',
  'Tanques metálicos',
  'Válvulas de segurança',
]
const courses = [
  ...scenarios,
  {
    slug: 'valvulas',
    tag: 'VS',
    name: 'Verificação e calibração em bancada',
    type: 'Válvula de segurança',
  },
]
export function CourseCards({ category }: { category?: string }) {
  return (
    <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      {courses
        .filter((_, i) => [undefined, 'Todos', 'NR-13', categories[i]].includes(category))
        .map((s) => (
          <article
            key={s.slug}
            className="flex flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:border-petrol"
          >
            <Link to={'/docs/simulador/' + s.slug} className="group flex flex-1 flex-col">
              <div className="bg-[#e8f2f6] px-6 py-4">
                {s.slug === 'valvulas' ? (
                  <ValveDrawing />
                ) : (
                  <EquipmentArt item={scenarios.find((a) => a.slug === s.slug)!} />
                )}
              </div>
              <div className="flex-1 px-5 pt-5">
                <p className="overline text-petrol">3 casos · {s.tag}</p>
                <h3 className="mt-1 text-xl font-bold text-navy">{s.type}</h3>
                <p className="mt-1 text-sm text-slate-600">{s.name}</p>
              </div>
              <span className="mx-5 mb-4 mt-6 flex items-center justify-between font-bold text-petrol group-hover:underline">
                Iniciar simulação <ArrowRight size={18} />
              </span>
            </Link>
            <details className="border-t px-5 py-3 text-sm">
              <summary className="cursor-pointer font-semibold text-petrol">Plano do curso</summary>
              <ol className="mt-2 list-decimal space-y-2 pl-4">
                <li>Fundamentos · finalidade, componentes e tipos</li>
                {(s.slug === 'valvulas'
                  ? [
                      'Identificação e bancada',
                      'Referência, incerteza e decisão',
                      'Abertura, sede e certificado',
                    ]
                  : [
                      'Planejamento e inspeção visual',
                      s.slug === 'vasos'
                        ? 'Costado e dois tampos · 34 leituras de exemplo'
                        : 'Pontos, medições e cálculos',
                      'Parecer e fechamento',
                    ]
                ).map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ol>
              <p className="mt-3">
                Estude a apostila e conclua os três casos. Compare o relatório ao gabarito. Prática
                supervisionada, sem habilitação profissional.
              </p>
            </details>
            <a
              className="flex items-center gap-2 border-t px-5 py-3 text-sm text-slate-600 hover:underline"
              href={'/caderno-' + s.slug + '.pdf?ed=04'}
              download
            >
              <Download size={15} />
              Apostila em PDF <span className="ml-auto text-xs">Edição 04</span>
            </a>
          </article>
        ))}
    </div>
  )
}
