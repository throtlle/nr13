import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  GraduationCap,
  ShieldAlert,
  Target,
  Users,
} from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { PageHero } from '@/components/PageHero'
import { SectionHeading } from '@/components/SectionHeading'
import { Seo } from '@/components/Seo'

const categories = [
  'NR-13',
  'Vasos de pressão',
  'Caldeiras',
  'Tubulações industriais',
  'Tanques metálicos',
  'Inspeção visual',
  'Ensaios não destrutivos',
  'Medição de espessura',
  'Corrosão',
  'Integridade estrutural',
  'Segurança operacional',
  'Elaboração de relatórios técnicos',
]
const benefits = [
  {
    icon: Target,
    title: 'Aplicação profissional',
    text: 'Conteúdos estruturados para conectar fundamentos, análise e situações recorrentes da inspeção industrial.',
  },
  {
    icon: BookOpen,
    title: 'Aprendizagem organizada',
    text: 'Trilhas com módulos, materiais de apoio e critérios claros de conclusão.',
  },
  {
    icon: Clock3,
    title: 'Ritmo flexível',
    text: 'Estude online com acesso compatível com a rotina de campo e de escritório.',
  },
  {
    icon: ClipboardCheck,
    title: 'Avaliação do aprendizado',
    text: 'Atividades planejadas para verificar a compreensão, sem prometer habilitação que dependa de outros requisitos.',
  },
]

export default function Academia() {
  return (
    <>
      <Seo
        title="Academia"
        description="Cursos técnicos para inspeção, integridade e segurança industrial, desenvolvidos para a prática profissional."
        path="/academia"
      />
      <PageHero
        overline="Academia INSPRESSÃO"
        title="Conhecimento técnico para decisões mais seguras."
        description="Uma experiência educacional planejada para profissionais que desejam compreender melhor equipamentos, mecanismos de dano, inspeção e documentação técnica."
        actions={
          <>
            <Button asChild size="lg" className="bg-orange text-white hover:bg-orange-dark">
              <Link to="/academia/cursos">
                Explorar catálogo <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/40 bg-white/5 text-white hover:bg-white/10 hover:text-white"
            >
              <Link to="/sobre">Conhecer a INSPRESSÃO</Link>
            </Button>
          </>
        }
        aside={
          <div className="relative mx-auto max-w-md rounded-3xl border border-white/15 bg-white/5 p-8 backdrop-blur">
            <GraduationCap className="size-10 text-orange" />
            <p className="overline mt-8 text-orange-300">Formação contínua</p>
            <p className="mt-3 font-display text-2xl font-bold">
              Engenharia exige atualização constante.
            </p>
            <div className="mt-7 space-y-3">
              {['Fundamentos bem construídos', 'Contexto industrial', 'Comunicação técnica'].map(
                (item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3 text-sm"
                  >
                    <CheckCircle2 className="size-4 text-orange" />
                    {item}
                  </div>
                ),
              )}
            </div>
          </div>
        }
      />

      <section className="section-space bg-white">
        <div className="container-industrial">
          <SectionHeading
            overline="Proposta educacional"
            title="Aprender com profundidade e clareza"
            description="A Academia nasce para organizar temas complexos em experiências digitais acessíveis, sem perder a precisão que a engenharia exige."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {benefits.map(({ icon: Icon, title, text }) => (
              <article key={title} className="premium-card p-7">
                <Icon className="size-6 text-petrol" />
                <h3 className="mt-5 font-display text-xl font-bold text-navy">{title}</h3>
                <p className="mt-3 leading-7 text-muted-foreground">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-muted/55">
        <div className="container-industrial">
          <SectionHeading
            overline="Catálogo planejado"
            title="Áreas de conhecimento"
            description="O catálogo será publicado progressivamente conforme os cursos forem revisados e disponibilizados."
          />
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" role="list">
            {categories.map((category, index) => (
              <li key={category} className="flex items-center gap-3 rounded-xl border bg-white p-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-petrol/10 text-xs font-bold text-petrol">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="font-semibold text-graphite">{category}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-industrial">
          <SectionHeading overline="Jornada de aprendizagem" title="Como funciona" align="center" />
          <ol className="mx-auto mt-12 grid max-w-5xl gap-4 md:grid-cols-5" role="list">
            {['Criar conta', 'Escolher curso', 'Estudar', 'Avaliar', 'Concluir'].map(
              (step, index) => (
                <li key={step} className="relative rounded-2xl border bg-card p-5 text-center">
                  <span className="mx-auto grid size-9 place-items-center rounded-full bg-navy text-sm font-bold text-white">
                    {index + 1}
                  </span>
                  <p className="mt-4 font-semibold text-navy">{step}</p>
                  {index < 4 && (
                    <ArrowRight className="absolute -right-3 top-8 z-10 hidden size-5 text-orange md:block" />
                  )}
                </li>
              ),
            )}
          </ol>
          <Alert
            role="note"
            className="mx-auto mt-12 max-w-4xl border-amber-300 bg-amber-50 text-amber-950"
          >
            <ShieldAlert className="size-5" />
            <AlertTitle>Responsabilidade e requisitos da NR-13</AlertTitle>
            <AlertDescription>
              Um curso online isoladamente não atende a todos os requisitos de capacitação,
              experiência, prática supervisionada ou habilitação previstos na NR-13 e em outras
              normas aplicáveis. Cabe ao profissional e à organização verificar os requisitos
              vigentes para cada atividade.
            </AlertDescription>
          </Alert>
        </div>
      </section>

      <section className="bg-navy py-16 text-white">
        <div className="container-industrial flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
          <div>
            <p className="overline text-orange">Próximos conteúdos</p>
            <h2 className="mt-3 font-display text-3xl font-bold">
              Acompanhe a construção do catálogo.
            </h2>
            <p className="mt-3 text-slate-300">
              Cursos só aparecem como disponíveis quando forem efetivamente publicados.
            </p>
          </div>
          <Button asChild size="lg" className="bg-orange text-white hover:bg-orange-dark">
            <Link to="/academia/cursos">
              Ver catálogo <ArrowRight className="ml-2 size-4" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  )
}
