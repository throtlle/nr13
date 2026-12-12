import { docsRequireLogin } from '@/features/docs/access'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BarChart3,
  Check,
  ClipboardList,
  CloudOff,
  FileDown,
  ImagePlus,
  Layers,
  LockKeyhole,
  PencilRuler,
  Ruler,
  ScanSearch,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { PageHero } from '@/components/PageHero'
import { SectionHeading } from '@/components/SectionHeading'
import { Seo } from '@/components/Seo'

const capabilities = [
  {
    icon: Layers,
    title: 'Selecionar a classe',
    text: 'Comece pelo tipo de equipamento e pelas informações pertinentes ao contexto da inspeção.',
  },
  {
    icon: ClipboardList,
    title: 'Escolher o modelo',
    text: 'Comece pela ficha rápida e acrescente detalhes técnicos quando precisar.',
  },
  {
    icon: PencilRuler,
    title: 'Preencher dados técnicos',
    text: 'Registre identificação, documentação consultada, condições e observações.',
  },
  {
    icon: Ruler,
    title: 'Adicionar medições',
    text: 'Organize pontos, regiões, espessuras nominais e valores obtidos em campo.',
  },
  {
    icon: BarChart3,
    title: 'Conferir espessuras',
    text: 'Compare cada leitura à referência indicada pelo profissional.',
  },
  {
    icon: ImagePlus,
    title: 'Inserir fotos',
    text: 'Associe evidências visuais e legendas às seções correspondentes.',
  },
  {
    icon: ScanSearch,
    title: 'Revisar',
    text: 'Confira campos, coerência e pendências antes de preparar o arquivo final.',
  },
  {
    icon: FileDown,
    title: 'Exportar PDF e Word',
    text: 'Baixe o rascunho editável e gere PDF ou Word no próprio navegador.',
  },
]

export default function Docs() {
  return (
    <>
      <Seo
        title="INSPRESSÃO Docs"
        description="Gerador para relatórios profissionais de inspeção com processamento local e exportação PDF e Word."
        path="/docs"
      />
      <PageHero
        overline="INSPRESSÃO Docs"
        title="Do campo ao relatório, com mais método e menos retrabalho."
        description="Uma ferramenta para conduzir a organização de dados, medições, evidências e revisão de relatórios técnicos profissionais."
        actions={
          <>
            <Button asChild size="lg" className="bg-orange text-white hover:bg-orange-dark">
              <Link to="/docs/gerador">
                Abrir o gerador <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/40 bg-white/5 text-white hover:bg-white/10 hover:text-white"
            >
              <Link to="/funcionalidades">Ver funcionalidades</Link>
            </Button>
          </>
        }
        aside={
          <div className="relative mx-auto max-w-md rounded-3xl border border-white/15 bg-white/5 p-7 backdrop-blur">
            <div className="flex items-center justify-between">
              <span className="rounded-lg bg-orange px-3 py-1 text-xs font-bold">PRÉVIA</span>
              <span className="text-xs text-slate-400">
                {docsRequireLogin ? 'Acesso com login' : 'Acesso temporário sem cadastro'}
              </span>
            </div>
            <div className="mt-7 rounded-2xl bg-white p-5 text-navy">
              <p className="text-xs font-bold uppercase tracking-widest text-petrol">
                Relatório técnico
              </p>
              <p className="mt-2 font-display text-xl font-bold">Vaso de pressão</p>
              <div className="mt-5 grid grid-cols-3 gap-2">
                {['Dados', 'Medições', 'Fotos'].map((item, i) => (
                  <div key={item} className="rounded-lg bg-slate-100 p-3 text-center">
                    <p className="font-display text-lg font-bold text-orange">{i + 1}</p>
                    <p className="mt-1 text-xs font-medium">{item}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 space-y-2">
                {[92, 75, 84].map((width, i) => (
                  <div
                    key={i}
                    className="h-2 rounded bg-slate-200"
                    style={{ width: `${width}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        }
      />

      <section className="section-space bg-white">
        <div className="container-industrial">
          <SectionHeading
            overline="Fluxo completo"
            title="Ferramentas do gerador"
            description="Cada recurso foi organizado para apoiar o trabalho técnico, sem substituir a análise, o julgamento e a responsabilidade do profissional."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {capabilities.map(({ icon: Icon, title, text }) => (
              <article key={title} className="premium-card p-6">
                <Icon className="size-6 text-petrol" />
                <h3 className="mt-4 font-display text-lg font-bold text-navy">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-petrol py-14 text-white">
        <div className="container-industrial grid items-center gap-8 lg:grid-cols-[auto_1fr_auto]">
          <span className="grid size-16 place-items-center rounded-2xl bg-white/10">
            <CloudOff className="size-8" />
          </span>
          <div>
            <p className="overline text-orange-200">Privacidade desde a arquitetura</p>
            <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">
              O relatório é processado no seu navegador.
            </h2>
            <p className="mt-3 max-w-3xl leading-7 text-cyan-50">
              Os dados da inspeção ficam temporariamente em memória e descartados ao encerrar a
              sessão. Um rascunho local só será criado por ação explícita do usuário.
            </p>
          </div>
          <LockKeyhole className="hidden size-10 text-orange-200 lg:block" />
        </div>
      </section>

      <section className="section-space bg-muted/55">
        <div className="container-industrial">
          <SectionHeading
            overline="Escopo inicial"
            title="Classes de equipamento"
            description="Selecione a classe e documente o enquadramento com o profissional habilitado."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {['Vasos de pressão', 'Caldeiras', 'Tubulações', 'Tanques metálicos'].map(
              (name, index) => (
                <article key={name} className="premium-card p-6">
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid size-10 place-items-center rounded-xl bg-navy text-white">
                      <PencilRuler className="size-5" />
                    </span>
                    <Badge
                      variant={index === 0 ? 'secondary' : 'outline'}
                      className={index === 0 ? 'bg-petrol/10 text-petrol' : ''}
                    >
                      Modelo local
                    </Badge>
                  </div>
                  <h3 className="mt-6 font-display text-xl font-bold text-navy">{name}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    Campos por classe, mapa de pontos e evidências.
                  </p>
                </article>
              ),
            )}
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-industrial">
          <SectionHeading
            overline="Cinco etapas"
            title="Como funciona o fluxo de uso"
            align="center"
          />
          <ol className="mx-auto mt-12 grid max-w-6xl gap-4 md:grid-cols-5" role="list">
            {[
              'Selecionar equipamento',
              'Preencher dados',
              'Registrar medições',
              'Revisar conteúdo',
              'Exportar PDF e Word',
            ].map((step, index) => (
              <li key={step} className="relative rounded-2xl border bg-card p-5">
                <span className="grid size-9 place-items-center rounded-full bg-orange font-bold text-white">
                  {index + 1}
                </span>
                <p className="mt-4 font-semibold text-navy">{step}</p>
                {index < 4 && (
                  <ArrowRight className="absolute -right-3 top-8 z-10 hidden size-5 text-petrol md:block" />
                )}
              </li>
            ))}
          </ol>
          <div className="mt-12 rounded-2xl border border-petrol/20 bg-petrol/5 p-6">
            <div className="flex gap-4">
              <Check className="mt-1 size-5 shrink-0 text-petrol" />
              <p className="leading-7 text-graphite">
                {docsRequireLogin
                  ? 'Entre para abrir o gerador.'
                  : 'Durante a prévia, você pode gerar relatórios sem usuário ou senha.'}{' '}
                Os dados da inspeção ficam na memória do navegador. Baixe o rascunho antes de sair.
                Os cálculos e o parecer precisam de revisão profissional.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy py-16 text-white">
        <div className="container-industrial flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-3xl font-bold">
              Prepare-se para uma nova rotina documental.
            </h2>
            <p className="mt-3 text-slate-300">
              Abra a ficha, registre as medições e baixe o relatório em PDF ou Word.
            </p>
          </div>
          <Button asChild size="lg" className="bg-orange text-white hover:bg-orange-dark">
            <Link to="/docs/gerador">
              Abrir o gerador <ArrowRight className="ml-2 size-4" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  )
}
