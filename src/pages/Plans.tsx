import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpenCheck,
  Building2,
  Check,
  GraduationCap,
  UserRound,
  UsersRound,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { PageHero } from '@/components/PageHero'
import { SectionHeading } from '@/components/SectionHeading'
import { Seo } from '@/components/Seo'

const tiers = [
  {
    name: 'PROFISSIONAL',
    icon: UserRound,
    text: 'Para uso individual e organização da rotina documental.',
    benefits: [
      'Acesso individual',
      'Modelos disponíveis no plano',
      'Exportação Word e PDF',
      'Processamento local',
    ],
  },
  {
    name: 'EQUIPE',
    icon: UsersRound,
    text: 'Para times que buscam consistência de método e apresentação.',
    benefits: [
      'Recursos do Profissional',
      'Gestão planejada de acessos',
      'Padronização para equipes',
      'Suporte compatível com o plano',
    ],
  },
  {
    name: 'CORPORATIVO',
    icon: Building2,
    text: 'Para operações com requisitos próprios e escala organizacional.',
    benefits: [
      'Recursos do plano Equipe',
      'Configurações organizacionais',
      'Apoio à implantação',
      'Condições sob consulta',
    ],
  },
]

export default function Plans() {
  return (
    <>
      <Seo
        title="Planos"
        description="Modelos comerciais futuros da Academia e do INSPRESSÃO Docs, sem preços ou cobrança ativa nesta fase."
        path="/planos"
      />
      <PageHero
        overline="Planos e soluções"
        title="Uma estrutura para cada contexto profissional."
        description="Estamos preparando modelos comerciais claros para profissionais, equipes e organizações. Não há cobrança ativa nesta fase."
        aside={
          <div className="mx-auto max-w-md rounded-3xl border border-white/15 bg-white/5 p-7">
            <p className="overline text-orange">Transparência comercial</p>
            <p className="mt-4 font-display text-2xl font-bold">Preços em breve.</p>
            <p className="mt-4 leading-7 text-slate-300">
              Valores, limites e condições só serão divulgados quando os produtos correspondentes
              estiverem disponíveis.
            </p>
          </div>
        }
      />
      <section className="section-space bg-white">
        <div className="container-industrial">
          <SectionHeading
            overline="Academia"
            title="Formação no formato que fizer sentido"
            description="A oferta educacional será organizada sem promessas antecipadas de catálogo ou valores."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <article className="premium-card p-7">
              <BookOpenCheck className="size-7 text-petrol" />
              <h3 className="mt-5 font-display text-2xl font-bold text-navy">Cursos individuais</h3>
              <p className="mt-3 leading-7 text-muted-foreground">
                Aquisição por curso quando houver conteúdo publicado, com escopo, carga horária e
                critérios de conclusão apresentados antes da inscrição.
              </p>
              <Badge variant="outline" className="mt-6 border-petrol text-petrol">
                Valores em breve
              </Badge>
            </article>
            <article className="premium-card p-7">
              <GraduationCap className="size-7 text-orange" />
              <h3 className="mt-5 font-display text-2xl font-bold text-navy">
                Assinatura educacional
              </h3>
              <p className="mt-3 leading-7 text-muted-foreground">
                Modelo eventual para acesso recorrente a uma biblioteca de conteúdos.
                Disponibilidade e condições ainda serão avaliadas.
              </p>
              <Badge variant="outline" className="mt-6 border-orange text-orange-dark">
                Possibilidade futura
              </Badge>
            </article>
          </div>
        </div>
      </section>
      <section className="section-space bg-muted/55">
        <div className="container-industrial">
          <SectionHeading
            overline="INSPRESSÃO Docs"
            title="Modelos planejados"
            description="Nomes e benefícios indicativos, sem preços ou contratação ativa."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {tiers.map(({ name, icon: Icon, text, benefits }) => (
              <article key={name} className="premium-card flex flex-col p-7">
                <div className="flex items-center justify-between">
                  <Icon className="size-7 text-petrol" />
                  <Badge
                    variant="secondary"
                    className="bg-petrol/10 text-petrol hover:bg-petrol/10"
                  >
                    Preços em breve
                  </Badge>
                </div>
                <h3 className="mt-7 font-display text-2xl font-bold text-navy">{name}</h3>
                <p className="mt-3 leading-7 text-muted-foreground">{text}</p>
                <ul className="mt-6 space-y-3" role="list">
                  {benefits.map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-graphite">
                      <Check className="mt-0.5 size-4 shrink-0 text-petrol" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  variant="outline"
                  className="mt-8 border-petrol text-petrol hover:bg-petrol/10"
                >
                  <Link to="/contato">Registrar interesse</Link>
                </Button>
              </article>
            ))}
          </div>
          <p className="mt-8 rounded-xl border bg-white p-5 text-sm leading-6 text-muted-foreground">
            Nenhum plano está sendo comercializado nesta fase. Benefícios finais, limites de uso,
            suporte e condições serão definidos antes da abertura de contratação.
          </p>
        </div>
      </section>
      <section className="bg-navy py-16 text-white">
        <div className="container-industrial flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-3xl font-bold">
              Quer conversar sobre sua necessidade?
            </h2>
            <p className="mt-3 text-slate-300">
              Conte-nos sobre seu contexto, sem compartilhar dados industriais sensíveis.
            </p>
          </div>
          <Button asChild size="lg" className="bg-orange text-white hover:bg-orange-dark">
            <Link to="/contato">
              Falar com a INSPRESSÃO <ArrowRight className="ml-2 size-4" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  )
}
