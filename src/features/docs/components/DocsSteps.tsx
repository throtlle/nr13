import { Check, Pencil } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Progress } from '@/components/ui/progress'
import { DOCS_STEPS } from '@/features/docs/types'

interface DocsStepsProps {
  currentStep: number
  onSelect: (step: number) => void
}

/** Stepper lateral vertical com as 8 etapas do gerador. */
export function DocsSteps({ currentStep, onSelect }: DocsStepsProps) {
  return (
    <nav aria-label="Etapas do relatório" className="rounded-2xl border bg-card p-2">
      <ol className="space-y-1">
        {DOCS_STEPS.map((step) => {
          const isCurrent = step.id === currentStep
          const isDone = step.id < currentStep
          return (
            <li key={step.id}>
              <button
                type="button"
                onClick={() => onSelect(step.id)}
                aria-current={isCurrent ? 'step' : undefined}
                className={cn(
                  'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                  isCurrent
                    ? 'bg-petrol/10 font-semibold text-petrol'
                    : 'text-graphite hover:bg-muted',
                )}
              >
                <span
                  className={cn(
                    'grid size-7 shrink-0 place-items-center rounded-full border text-xs font-bold',
                    isDone ? 'border-petrol bg-petrol/15 text-petrol' : null,
                    isCurrent ? 'border-petrol bg-petrol text-white' : null,
                    !isCurrent && !isDone
                      ? 'border-border bg-background text-muted-foreground'
                      : null,
                  )}
                >
                  {isDone ? <Check aria-hidden="true" className="size-4" /> : step.id}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-medium leading-5">{step.short}</span>
                  <span className="block truncate text-xs text-muted-foreground">{step.title}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

interface DocsHeaderProps {
  stepId: number
  documentName: string
  editingName: boolean
  progress: number
  onEditName: () => void
  onNameChange: (value: string) => void
  onFinishEdit: () => void
}

/** Cabeçalho com nome do documento editável e barra de progresso. */
export function DocsHeader({
  stepId,
  documentName,
  editingName,
  progress,
  onEditName,
  onNameChange,
  onFinishEdit,
}: DocsHeaderProps) {
  return (
    <div className="relative overflow-hidden bg-navy pb-10 pt-32 text-white md:pb-14 md:pt-40">
      <div
        className="blueprint-grid pointer-events-none absolute inset-0 opacity-25"
        aria-hidden="true"
      />
      <div className="container-industrial relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0 flex-1">
          <p className="overline text-orange">INSPRESSÃO Docs — VASOS DE PRESSÃO</p>
          {editingName ? (
            <div className="mt-4 flex max-w-xl items-center gap-2">
              <label htmlFor="document-name" className="sr-only">
                Nome do documento
              </label>
              <input
                id="document-name"
                value={documentName}
                onChange={(event) => onNameChange(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === 'Escape') onFinishEdit()
                }}
                className="w-full rounded-md bg-white/95 px-3 py-2 text-navy outline-none focus:ring-2 focus:ring-orange"
                autoFocus
              />
              <button
                type="button"
                onClick={onFinishEdit}
                aria-label="Concluir edição do nome do documento"
                className="grid size-9 shrink-0 place-items-center rounded-md bg-orange text-white hover:bg-orange-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2"
              >
                <Check aria-hidden="true" className="size-4" />
              </button>
            </div>
          ) : (
            <h1 className="mt-4 flex flex-wrap items-center gap-3 font-display text-2xl font-bold md:text-3xl">
              <span className="break-words">{documentName}</span>
              <button
                type="button"
                onClick={onEditName}
                aria-label="Editar nome do documento"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2"
              >
                <Pencil aria-hidden="true" className="size-3.5" />
                Editar nome
              </button>
            </h1>
          )}
        </div>

        <div className="w-full max-w-sm lg:w-auto">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-300">
              Etapa {stepId} de {DOCS_STEPS.length}
            </span>
            <span className="font-semibold">{Math.round(progress)}%</span>
          </div>
          <Progress
            value={progress}
            aria-label={`Progresso do relatório: etapa ${stepId} de ${DOCS_STEPS.length}`}
            className="mt-2 h-2 bg-white/15"
          />
          <p className="mt-2 text-xs text-slate-400">
            Os dados ficam apenas em memória e são descartados ao encerrar.
          </p>
        </div>
      </div>
    </div>
  )
}
