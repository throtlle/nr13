import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BrainCircuit,
  Compass,
  Gauge,
  HardHat,
  Microscope,
  ShieldCheck,
  Wrench,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Mascot } from '@/components/Mascot'
import { PageHero } from '@/components/PageHero'
import { SectionHeading } from '@/components/SectionHeading'
import { Seo } from '@/components/Seo'

const values = [
  ['Engenharia', 'Decisões guiadas por método, contexto e responsabilidade.', Wrench],
  ['Pressão', 'Compreensão do ambiente onde equipamentos críticos operam.', Gauge],
  ['Segurança', 'Respeito aos limites da ferramenta e ao papel do profissional.', ShieldCheck],
  ['Precisão', 'Clareza na informação e atenção aos detalhes relevantes.', Microscope],
  [
    'Integridade industrial',
    'Visão sistêmica sobre condição, risco e continuidade operacional.',
    HardHat,
  ],
  [
    'Tecnologia',
    'Recursos digitais aplicados para reduzir atrito, não discernimento.',
    BrainCircuit,
  ],
  ['Conhecimento técnico', 'Aprendizado contínuo como base da boa prática.', Compass],
]

export default function About() {
  return (
    <>
      <Seo
        title="Sobre"
        description="Conheça a história, a missão e os valores da INSPRESSÃO: tecnologia para inspeção e educação industrial."
        path="/sobre"
      />
      <PageHero
        overline="Sobre a INSPRESSÃO"
        title="Tecnologia para Inspeção e Educação Industrial."
        description="A INSPRESSÃO nasce para aproximar conhecimento técnico, organização documental e uma experiência digital à altura da engenharia industrial."
        aside={
          <div className="rounded-3xl border border-white/15 bg-white/5 p-7">
            <p className="font-display text-5xl font-extrabold text-orange">IN</p>
            <p className="mt-3 font-display text-2xl font-bold">
              Inspeção. Informação. Integridade.
            </p>
            <p className="mt-4 leading-7 text-slate-300">
              Três ideias conectadas por um compromisso: apoiar profissionais sem substituir sua
              responsabilidade técnica.
            </p>
          </div>
        }
      />
      <section className="section-space bg-white">
        <div className="container-industrial grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              overline="Nossa história"
              title="Uma plataforma construída a partir de um desafio real"
            />
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              A rotina da inspeção industrial combina conhecimento técnico, leitura normativa,
              evidências de campo, medições e documentação. Quando essas partes estão dispersas, o
              profissional perde tempo organizando o trabalho que deveria estar a serviço da
              análise.
            </p>
            <p className="mt-5 text-lg leading-8 text-muted-foreground">
              A INSPRESSÃO foi concebida para reunir educação e ferramentas digitais em uma base
              coerente. Nesta primeira fase, construímos a identidade, o acesso e os canais
              públicos. Nas próximas, cada produto ganhará profundidade própria.
            </p>
          </div>
          <div className="rounded-3xl bg-muted p-8 md:p-10">
            <p className="overline text-petrol">Nossa missão</p>
            <blockquote className="mt-5 font-display text-2xl font-bold leading-snug text-navy md:text-3xl">
              Transformar rotinas técnicas complexas em experiências mais claras, consistentes e
              profissionais.
            </blockquote>
            <p className="mt-6 leading-7 text-muted-foreground">
              Sem automatizar conclusões técnicas, inventar conformidade ou reduzir o papel do
              Profissional Legalmente Habilitado.
            </p>
          </div>
        </div>
      </section>
      <section className="section-space bg-muted/55">
        <div className="container-industrial">
          <SectionHeading overline="O que nos orienta" title="Valores aplicados ao produto" />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {values.map(([title, text, Icon]) => {
              const ValueIcon = Icon as typeof Wrench
              return (
                <article key={title as string} className="premium-card p-6">
                  <ValueIcon className="size-6 text-petrol" />
                  <h3 className="mt-4 font-display text-lg font-bold text-navy">
                    {title as string}
                  </h3>
                  <p className="mt-3 leading-7 text-muted-foreground">{text as string}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>
      <section className="section-space bg-white">
        <div className="container-industrial grid items-center gap-10 overflow-hidden rounded-3xl bg-navy p-8 text-white md:p-12 lg:grid-cols-[.7fr_1.3fr]">
          <Mascot className="mx-auto w-full max-w-sm rounded-2xl" />
          <div>
            <p className="overline text-orange">Uma presença secundária, um princípio central</p>
            <h2 className="mt-4 font-display text-3xl font-bold">
              Nosso mascote traduz energia, pressão e proximidade.
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-300">
              Inspirado em uma caldeira industrial, ele acompanha momentos de orientação e estados
              vazios. A engenharia continua sendo a protagonista da marca.
            </p>
            <Button asChild className="mt-7 bg-orange text-white hover:bg-orange-dark">
              <Link to="/contato">
                Conhecer a empresa <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
