import { Link } from 'react-router-dom'
import { ArrowRight, FilePenLine, LockKeyhole, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Seo } from '@/components/Seo'
import { CourseCards } from '@/features/docs/components/CourseCards'

export default function Platform() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 pb-16 pt-36 sm:pt-40">
      <Seo
        title="Plataforma de inspeção NR-13"
        description="Simule inspeções e prepare relatórios locais em PDF."
        path="/docs"
      />
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="overline text-petrol">INSPRESSÃO Docs</p>
            <h1 className="mt-1 font-display text-3xl font-bold text-navy sm:text-4xl">
              Inspeção NR-13
            </h1>
          </div>
          <p className="flex items-center gap-2 text-sm text-petrol">
            <LockKeyhole size={16} />
            Sem cadastro · Dados no seu navegador
          </p>
        </div>
        <section className="relative flex flex-wrap items-center justify-between gap-5 overflow-hidden rounded-2xl bg-navy p-6 text-white sm:p-8">
          <div className="blueprint-grid absolute inset-0 opacity-10" aria-hidden="true" />
          <div className="relative">
            <h2 className="flex items-center gap-3 text-xl font-bold sm:text-2xl">
              <FilePenLine className="text-orange" />
              Relatório profissional
            </h2>
            <p className="mt-2 max-w-lg text-sm leading-6 text-slate-200">
              Comece pela placa. Registre exames e certificados, marque os pontos no desenho e
              confira o memorial. Exporte em PDF ou Word com os logotipos da emissora e do cliente.
            </p>
          </div>
          <div className="relative flex flex-wrap gap-3">
            <Button asChild className="bg-orange text-navy hover:bg-orange-dark">
              <Link to="/docs/gerador?modo=guiado">
                Criar relatório <ArrowRight />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-white/40 text-white hover:text-white"
            >
              <Link to="/docs/gerador">
                <Zap /> Ficha rápida
              </Link>
            </Button>
          </div>
        </section>
        <Link
          to="/docs/gerador?exemplo=prontuario"
          className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-orange-100 p-5 font-bold text-orange-950"
        >
          <span>
            Ver prontuário calculado · VP-034
            <span className="mt-1 block text-sm font-normal">
              Altere as espessuras do vaso de pressão e baixe o exemplo em PDF ou Word.
            </span>
          </span>
          <ArrowRight className="shrink-0" size={18} />
        </Link>
        <Link
          className="mt-4 flex items-center justify-between rounded-xl border border-petrol/30 bg-teal-50 p-5 font-bold text-petrol"
          to="/docs/gerador?equipamento=valvula"
        >
          Emitir certificado de válvula de segurança <ArrowRight />
        </Link>
        <section className="mt-9">
          <h2 className="font-display text-2xl font-bold text-navy">Simulador de inspeção</h2>
          <p className="mt-1 text-slate-600">
            Cinco cursos com três casos cada. Escolha uma missão e complete as nove etapas para
            gerar seu relatório de treinamento.
          </p>
          <CourseCards />
        </section>
        <p className="mt-6 text-sm text-slate-600">
          Nenhuma inspeção é salva no servidor. Baixe seu rascunho antes de sair.
        </p>
      </div>
    </div>
  )
}
