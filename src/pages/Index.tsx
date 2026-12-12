import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpenCheck,
  ClipboardCheck,
  FileBarChart,
  FileCheck2,
  Gauge,
  GraduationCap,
  Layers3,
  MousePointer2,
  Ruler,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Mascot } from '@/components/Mascot'
import { SectionHeading } from '@/components/SectionHeading'
import { Seo } from '@/components/Seo'
import { TechnicalVisual } from '@/components/TechnicalVisual'

const reasons = [
  [
    Layers3,
    'Padronização documental',
    'Estruture informações técnicas com consistência, rastreabilidade e apresentação profissional.',
  ],
  [
    Gauge,
    'Eficiência na elaboração',
    'Organize dados, medições e evidências em um fluxo objetivo, pensado para a rotina de inspeção.',
  ],
  [
    MousePointer2,
    'Facilidade de utilização',
    'Interfaces claras reduzem atrito sem simplificar em excesso o trabalho técnico.',
  ],
  [
    FileCheck2,
    'Qualidade visual',
    'Documentos legíveis, hierarquia rigorosa e acabamento compatível com entregas profissionais.',
  ],
  [
    GraduationCap,
    'Aprendizado técnico',
    'Conteúdo aplicado para apoiar a evolução contínua de profissionais da indústria.',
  ],
  [
    ShieldCheck,
    'Feito para a indústria',
    'Ferramentas concebidas a partir das necessidades de inspeção e integridade de equipamentos.',
  ],
] as const
const academySteps = ['Criar conta', 'Escolher curso', 'Estudar', 'Avaliar', 'Certificar']
const docsSteps = [
  'Selecionar equipamento',
  'Preencher dados',
  'Medir',
  'Revisar',
  'Exportar Word/PDF',
]

function Flow({
  title,
  icon: Icon,
  steps,
}: {
  title: string
  icon: typeof GraduationCap
  steps: string[]
}) {
  return (
    <div className="premium-card p-6 md:p-8">
      <div className="flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-xl bg-petrol/10 text-petrol">
          <Icon className="size-5" />
        </span>
        <h3 className="font-display text-xl font-bold text-navy">{title}</h3>
      </div>
      <ol className="mt-7 grid gap-4" role="list">
        {steps.map((step, index) => (
          <li key={step} className="flex items-center gap-4">
            <span className="grid size-8 shrink-0 place-items-center rounded-full border border-petrol/25 bg-petrol/5 text-sm font-bold text-petrol">
              {index + 1}
            </span>
            <span className="font-medium text-graphite">{step}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

function DocsMockup() {
  const rows = [
    ['P-01', 'Costado A', '8,00 mm', '7,82 mm'],
    ['P-02', 'Costado B', '8,00 mm', '7,61 mm'],
    ['P-03', 'Tampo', '9,50 mm', '9,12 mm'],
  ]
  return (
    <div className="overflow-hidden rounded-2xl border border-white/15 bg-slate-950 shadow-2xl shadow-black/20">
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-4 py-3">
        <span className="size-2.5 rounded-full bg-red-400" />
        <span className="size-2.5 rounded-full bg-amber-400" />
        <span className="size-2.5 rounded-full bg-emerald-400" />
        <span className="ml-3 text-xs text-slate-400">
          Prévia de interface · demonstração visual
        </span>
      </div>
      <div className="grid min-h-[430px] md:grid-cols-[180px_1fr]">
        <aside className="hidden border-r border-white/10 bg-navy/70 p-4 md:block">
          <p className="text-xs font-bold uppercase tracking-widest text-orange">Relatório</p>
          {['Identificação', 'Documentação', 'Medições', 'Evidências', 'Revisão'].map(
            (item, index) => (
              <div
                key={item}
                className={`mt-3 flex items-center gap-2 rounded-lg px-3 py-2 text-xs ${index === 2 ? 'bg-petrol text-white' : 'text-slate-400'}`}
              >
                <span className="grid size-5 place-items-center rounded-full border border-current">
                  {index + 1}
                </span>
                {item}
              </div>
            ),
          )}
        </aside>
        <div className="bg-slate-100 p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-petrol">
                Vaso de pressão
              </p>
              <h3 className="mt-1 font-display text-lg font-bold text-navy">
                Medição de espessura
              </h3>
            </div>
            <div className="flex gap-2">
              <span className="rounded-lg border bg-white px-3 py-2 text-xs font-semibold text-navy">
                Salvar revisão
              </span>
              <span className="rounded-lg bg-orange px-3 py-2 text-xs font-semibold text-white">
                Exportar
              </span>
            </div>
          </div>
          <div className="mt-5 overflow-x-auto rounded-xl border bg-white p-4">
            <table className="w-full min-w-[450px] text-left text-xs">
              <caption className="sr-only">
                Exemplo de tabela de pontos e espessuras medidas
              </caption>
              <thead className="text-slate-500">
                <tr>
                  <th className="pb-3">Ponto</th>
                  <th className="pb-3">Região</th>
                  <th className="pb-3">Nominal</th>
                  <th className="pb-3">Medida</th>
                  <th className="pb-3">Estado</th>
                </tr>
              </thead>
              <tbody className="text-navy">
                {rows.map((row) => (
                  <tr key={row[0]} className="border-t">
                    <th scope="row" className="py-3 font-semibold">
                      {row[0]}
                    </th>
                    {row.slice(1).map((cell) => (
                      <td key={cell} className="py-3">
                        {cell}
                      </td>
                    ))}
                    <td>
                      <span className="rounded-full bg-emerald-100 px-2 py-1 font-semibold text-emerald-800">
                        Conferido
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 rounded-xl border bg-white p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-navy">Perfil comparativo de espessura</p>
              <span className="text-xs text-slate-500">mm</span>
            </div>
            <svg
              viewBox="0 0 540 145"
              className="mt-2 w-full"
              role="img"
              aria-label="Gráfico ilustrativo de espessura por ponto de medição"
            >
              <g stroke="#D7DEE5">
                {[25, 55, 85, 115].map((y) => (
                  <line key={y} x1="15" y1={y} x2="525" y2={y} />
                ))}
              </g>
              <polyline
                points="15,103 115,80 220,87 320,58 425,69 525,41"
                fill="none"
                stroke="#165F70"
                strokeWidth="4"
              />
              <polyline
                points="15,116 115,108 220,99 320,104 425,88 525,83"
                fill="none"
                stroke="#F97316"
                strokeWidth="3"
                strokeDasharray="8 6"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Index() {
  return (
    <>
      <Seo
        title="INSPRESSÃO"
        description="Tecnologia para engenharia industrial: cursos técnicos e relatórios profissionais de inspeção NR-13."
        path="/"
      />
      <section className="relative overflow-hidden bg-navy pb-16 pt-40 text-white sm:pt-44 lg:min-h-[850px] lg:pb-24">
        <div className="blueprint-grid absolute inset-0 opacity-25" aria-hidden="true" />
        <div
          className="absolute -right-40 top-32 size-[520px] rounded-full bg-petrol/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-industrial relative grid items-center gap-10 lg:grid-cols-[1.03fr_.97fr]">
          <div>
            <p className="overline text-orange motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-500">
              Tecnologia para engenharia industrial
            </p>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-balance sm:text-5xl lg:text-[3.5rem] motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 motion-safe:duration-500">
              A nova experiência em <span className="text-orange">inspeção</span> e capacitação
              industrial.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-200">
              Aprenda, realize inspeções e prepare relatórios técnicos profissionais com ferramentas
              desenvolvidas para transformar sua rotina de engenharia.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="bg-orange text-white shadow-lg shadow-orange/15 hover:bg-orange-dark"
              >
                <Link to="/docs">
                  Acessar sem cadastro <ArrowRight className="ml-2 size-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/40 bg-white/5 text-white hover:bg-white/10 hover:text-white"
              >
                <Link to="/docs/gerador">Criar relatório técnico</Link>
              </Button>
            </div>
            <ul
              className="mt-8 flex flex-wrap gap-2 text-xs font-semibold text-slate-300"
              role="list"
            >
              {['NR-13', 'Simulador de inspeção', 'Relatórios Word e PDF'].map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <TechnicalVisual />
        </div>
      </section>
      <section className="section-space bg-white">
        <div className="container-industrial">
          <SectionHeading
            overline="Ecossistema INSPRESSÃO"
            title="Duas soluções, uma plataforma"
            description="Conhecimento técnico e documentação profissional conectados por uma experiência precisa, segura e orientada à engenharia."
            align="center"
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <article className="premium-card group p-8 md:p-10">
              <GraduationCap className="size-10 text-petrol" />
              <p className="overline mt-7 text-petrol">Academia INSPRESSÃO</p>
              <h3 className="mt-3 font-display text-2xl font-bold text-navy">
                Capacitação técnica que conversa com a prática.
              </h3>
              <p className="mt-4 leading-7 text-muted-foreground">
                Cursos previstos para profissionais que atuam com inspeção, integridade e segurança
                industrial.
              </p>
              <Link
                to="/academia"
                className="mt-7 inline-flex items-center font-semibold text-petrol"
              >
                Conhecer a Academia <ArrowRight className="ml-2 size-4" />
              </Link>
            </article>
            <article className="premium-card group bg-navy p-8 text-white md:p-10">
              <FileBarChart className="size-10 text-orange" />
              <p className="overline mt-7 text-orange">INSPRESSÃO Docs</p>
              <h3 className="mt-3 font-display text-2xl font-bold">
                Relatórios claros, consistentes e profissionais.
              </h3>
              <p className="mt-4 leading-7 text-slate-300">
                Um fluxo guiado para organizar dados, medições, fotos, gráficos e revisão com
                processamento local.
              </p>
              <Link to="/docs" className="mt-7 inline-flex items-center font-semibold text-orange">
                Conhecer o Docs <ArrowRight className="ml-2 size-4" />
              </Link>
            </article>
          </div>
        </div>
      </section>
      <section className="section-space bg-muted/55">
        <div className="container-industrial">
          <SectionHeading
            overline="Engenharia por princípio"
            title="Por que escolher a INSPRESSÃO?"
            description="Uma plataforma pensada para elevar o padrão das entregas sem afastar o profissional do raciocínio técnico."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {reasons.map(([Icon, title, text]) => (
              <article key={title} className="premium-card reveal p-6">
                <span className="grid size-11 place-items-center rounded-xl bg-petrol/10 text-petrol">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-navy">{title}</h3>
                <p className="mt-3 leading-7 text-muted-foreground">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section-space bg-navy text-white">
        <div className="container-industrial">
          <SectionHeading
            overline="Visão de produto"
            title="Demonstração do Docs"
            description="Uma prévia visual do fluxo planejado. O gerador será entregue em uma fase futura."
            light
          />
          <div className="mt-12">
            <DocsMockup />
          </div>
          <div className="mt-8 text-center">
            <Button
              asChild
              variant="outline"
              className="border-white/30 bg-white/5 text-white hover:bg-white/10 hover:text-white"
            >
              <Link to="/docs">
                Conhecer o Docs <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <section className="section-space bg-white">
        <div className="container-industrial grid items-center gap-10 rounded-3xl border bg-gradient-to-br from-slate-50 to-cyan-50 p-7 md:p-12 lg:grid-cols-[.65fr_1.35fr]">
          <Mascot className="mx-auto w-full max-w-xs rounded-2xl" />
          <div>
            <Badge className="bg-orange text-white">Em breve</Badge>
            <h2 className="mt-5 font-display text-3xl font-bold text-navy">
              Conheça nossos cursos
            </h2>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              Catálogo em construção. Em breve, cursos técnicos em NR-13, vasos de pressão e muito
              mais.
            </p>
            <Button asChild variant="outline" className="mt-7 border-petrol text-petrol">
              <Link to="/academia/cursos">Acompanhar o catálogo</Link>
            </Button>
          </div>
        </div>
      </section>
      <section className="section-space bg-muted/55">
        <div className="container-industrial">
          <SectionHeading overline="Jornadas claras" title="Como funciona" align="center" />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <Flow title="Academia INSPRESSÃO" icon={GraduationCap} steps={academySteps} />
            <Flow title="INSPRESSÃO Docs" icon={ClipboardCheck} steps={docsSteps} />
          </div>
        </div>
      </section>
      <section className="section-space bg-white">
        <div className="container-industrial">
          <SectionHeading
            overline="Modelos comerciais"
            title="Planos e soluções"
            description="Estruturas flexíveis, sem cobrança ativa nesta fase."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <article className="premium-card p-7">
              <BookOpenCheck className="size-7 text-petrol" />
              <h3 className="mt-5 font-display text-2xl font-bold text-navy">Academia</h3>
              <p className="mt-3 text-muted-foreground">
                Cursos individuais e eventual assinatura educacional.
              </p>
              <Badge variant="outline" className="mt-6 border-petrol text-petrol">
                Valores em breve
              </Badge>
            </article>
            <article className="premium-card p-7">
              <UsersRound className="size-7 text-orange" />
              <h3 className="mt-5 font-display text-2xl font-bold text-navy">Docs</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {['PROFISSIONAL', 'EQUIPE', 'CORPORATIVO'].map((tier) => (
                  <Badge key={tier} variant="secondary">
                    {tier}
                  </Badge>
                ))}
              </div>
              <Badge variant="outline" className="mt-6 border-orange text-orange-dark">
                Preços em breve
              </Badge>
            </article>
          </div>
        </div>
      </section>
      <section className="relative overflow-hidden bg-navy py-20 text-white">
        <div className="blueprint-grid absolute inset-0 opacity-20" />
        <div className="container-industrial relative text-center">
          <Sparkles className="mx-auto size-7 text-orange" />
          <h2 className="mt-5 font-display text-3xl font-bold md:text-5xl">
            Sua engenharia pode ir mais longe.
          </h2>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="bg-orange text-white">
              <Link to="/academia">Conhecer a Academia</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/40 bg-white/5 text-white hover:text-white"
            >
              <Link to="/docs/gerador">Gerar relatório</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
