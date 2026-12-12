import { Link } from 'react-router-dom'
import { ArrowRight, Download, FilePenLine, LockKeyhole, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Seo } from '@/components/Seo'
import { EquipmentArt } from '@/features/docs/components/EquipmentArt'
import { scenarios } from '@/features/docs/training'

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
              Use seus dados, logotipo e medições. Revise o documento e baixe em PDF ou Word para
              assinatura.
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
        <section className="mt-9">
          <h2 className="font-display text-2xl font-bold text-navy">Simulador de inspeção</h2>
          <p className="mt-1 text-slate-600">
            Escolha um caso fictício. Pratique em cinco etapas e baixe o relatório de treinamento.
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {scenarios.map((s) => (
              <article
                key={s.slug}
                className="flex flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:border-petrol"
              >
                <Link to={'/docs/simulador/' + s.slug} className="group flex flex-1 flex-col">
                  <div className="bg-[#e8f2f6] px-6 py-4">
                    <EquipmentArt item={s} />
                  </div>
                  <div className="flex-1 px-5 pt-5">
                    <p className="overline text-petrol">{s.tag}</p>
                    <h3 className="mt-1 text-xl font-bold text-navy">{s.type}</h3>
                    <p className="mt-1 text-sm text-slate-600">{s.name}</p>
                  </div>
                  <span className="mx-5 mb-4 mt-6 flex items-center justify-between font-bold text-petrol group-hover:underline">
                    Iniciar simulação <ArrowRight size={18} />
                  </span>
                </Link>
                <a
                  className="flex items-center gap-2 border-t px-5 py-3 text-sm text-slate-600 hover:underline"
                  href={'/caderno-' + s.slug + '.pdf'}
                  download
                >
                  <Download size={15} />
                  Apostila em PDF
                </a>
              </article>
            ))}
          </div>
        </section>
        <p className="mt-6 text-sm text-slate-600">
          Nenhuma inspeção é salva no servidor. Baixe seu rascunho antes de sair.
        </p>
      </div>
    </div>
  )
}
