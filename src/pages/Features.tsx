import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BarChart3,
  BookOpenCheck,
  CheckCircle2,
  ClipboardList,
  CloudOff,
  FileDown,
  FileText,
  GraduationCap,
  ImagePlus,
  Layers3,
  LockKeyhole,
  Ruler,
  ShieldCheck,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PageHero } from '@/components/PageHero'
import { SectionHeading } from '@/components/SectionHeading'
import { Seo } from '@/components/Seo'

const academy = [
  [
    'Trilhas organizadas',
    'Conteúdos distribuídos em módulos para orientar a progressão do aprendizado.',
    Layers3,
  ],
  [
    'Materiais de apoio',
    'Recursos complementares previstos para consulta durante e após o estudo.',
    BookOpenCheck,
  ],
  [
    'Avaliações',
    'Atividades para acompanhar a compreensão dos conceitos apresentados.',
    CheckCircle2,
  ],
  [
    'Acesso flexível',
    'Experiência digital compatível com diferentes rotinas profissionais.',
    GraduationCap,
  ],
]
const docs = [
  [
    'Modelos estruturados',
    'Organização por classe de equipamento e objetivo documental.',
    ClipboardList,
  ],
  [
    'Medições e gráficos',
    'Tabelas de espessura e representações visuais para apoiar a leitura.',
    BarChart3,
  ],
  [
    'Evidências fotográficas',
    'Imagens, legendas e referências junto às seções relacionadas.',
    ImagePlus,
  ],
  [
    'Revisão orientada',
    'Indicação de campos pendentes antes da preparação do documento.',
    ShieldCheck,
  ],
  [
    'Exportação profissional',
    'Arquivos Word editáveis e PDF para entrega, conforme o recurso futuro.',
    FileDown,
  ],
  [
    'Processamento local',
    'Informações industriais tratadas no navegador, sem envio à nuvem.',
    CloudOff,
  ],
]

function FeatureGroup({ items }: { items: (string | typeof Layers3)[][] }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {items.map(([title, text, Icon]) => {
        const FeatureIcon = Icon as typeof Layers3
        return (
          <article key={title as string} className="premium-card p-6">
            <FeatureIcon className="size-6 text-petrol" />
            <h3 className="mt-4 font-display text-lg font-bold text-navy">{title as string}</h3>
            <p className="mt-3 leading-7 text-muted-foreground">{text as string}</p>
          </article>
        )
      })}
    </div>
  )
}

export default function Features() {
  return (
    <>
      <Seo
        title="Funcionalidades"
        description="Recursos planejados para a Academia INSPRESSÃO e o INSPRESSÃO Docs, com privacidade local."
        path="/funcionalidades"
      />
      <PageHero
        overline="Visão funcional"
        title="Recursos pensados para aprender, inspecionar e documentar melhor."
        description="Do conhecimento técnico à organização de relatórios, a plataforma combina clareza de uso, rigor e privacidade."
        aside={
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-white/15 bg-white/5 p-5">
              <GraduationCap className="size-7 text-orange" />
              <p className="mt-8 font-display text-lg font-bold">Academia</p>
              <p className="mt-2 text-sm text-slate-300">Aprender com estrutura.</p>
            </div>
            <div className="mt-8 rounded-2xl border border-white/15 bg-white/5 p-5">
              <FileText className="size-7 text-orange" />
              <p className="mt-8 font-display text-lg font-bold">Docs</p>
              <p className="mt-2 text-sm text-slate-300">Documentar com método.</p>
            </div>
          </div>
        }
      />
      <section className="section-space bg-white">
        <div className="container-industrial">
          <SectionHeading
            overline="Academia INSPRESSÃO"
            title="Uma experiência educacional aplicada"
            description="Recursos planejados para apoiar a formação continuada sem substituir requisitos legais, práticos ou profissionais específicos."
          />
          <div className="mt-10">
            <FeatureGroup items={academy} />
          </div>
          <Button
            asChild
            variant="outline"
            className="mt-8 border-petrol text-petrol hover:bg-petrol/10"
          >
            <Link to="/academia">
              Conhecer a Academia <ArrowRight className="ml-2 size-4" />
            </Link>
          </Button>
        </div>
      </section>
      <section className="section-space bg-muted/55">
        <div className="container-industrial">
          <SectionHeading
            overline="INSPRESSÃO Docs"
            title="Um fluxo documental completo"
            description="Estrutura, medições, evidências, revisão e exportação reunidas em uma experiência coerente."
          />
          <div className="mt-10">
            <FeatureGroup items={docs} />
          </div>
          <Button
            asChild
            variant="outline"
            className="mt-8 border-petrol text-petrol hover:bg-petrol/10"
          >
            <Link to="/docs">
              Conhecer o Docs <ArrowRight className="ml-2 size-4" />
            </Link>
          </Button>
        </div>
      </section>
      <section className="bg-navy py-16 text-white">
        <div className="container-industrial grid items-center gap-8 md:grid-cols-[auto_1fr]">
          <span className="grid size-16 place-items-center rounded-2xl bg-petrol">
            <LockKeyhole className="size-8" />
          </span>
          <div>
            <h2 className="font-display text-2xl font-bold md:text-3xl">
              Privacidade como requisito de produto
            </h2>
            <p className="mt-3 max-w-4xl leading-7 text-slate-300">
              O Docs foi planejado para processar dados industriais localmente no navegador. Sem
              armazenamento em nuvem, sem histórico de laudos no servidor e sem uso desses dados
              para outros fins. Rascunhos locais dependerão sempre de uma ação explícita.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
