import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  ClipboardCheck,
  FileDown,
  ListChecks,
  PencilRuler,
  Ruler,
  Scale,
  SlidersHorizontal,
  Tags,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { DocsSteps, DocsHeader } from '@/features/docs/components/DocsSteps'
import { StepPlaceholder, StepBody } from '@/features/docs/components/TechnicalPrimitives'
import { useDocs } from '@/features/docs/DocsContext'
import { useUnsavedGuard } from '@/features/docs/useUnsavedGuard'
import { DOCS_STEPS } from '@/features/docs/types'
import { DocsStepFields } from '@/features/docs/components/DocsStepFields'
import { CONFIRM_MESSAGE } from '@/features/docs/useUnsavedGuard'

const PLACEHOLDER_INFO: Record<
  number,
  {
    icon: typeof Ruler
    title: string
    description: string
    planned: string[]
  }
> = {
  1: {
    icon: SlidersHorizontal,
    title: 'Seleção de equipamento em desenvolvimento',
    description:
      'O formulário de classe de equipamento e tipo de inspeção estará disponível na próxima etapa do projeto.',
    planned: ['Vasos de pressão (primeiro módulo)', 'Tipos de inspeção', 'Modelo de relatório'],
  },
  2: {
    icon: Tags,
    title: 'Identificação em desenvolvimento',
    description:
      'O formulário de identificação do cliente e do equipamento estará disponível na próxima etapa do projeto.',
    planned: ['Dados do cliente', 'Tag e dados de placa', 'Localização da unidade'],
  },
  3: {
    icon: Scale,
    title: 'Características técnicas em desenvolvimento',
    description:
      'O formulário de características técnicas e classificação estará disponível na próxima etapa do projeto.',
    planned: ['Fluido e classe', 'Pressão e temperatura de projeto', 'Capacidade nominal'],
  },
  4: {
    icon: ListChecks,
    title: 'Verificações em desenvolvimento',
    description:
      'O checklist de inspeção com estados (Não informado / Satisfatório / Não aplicável / Não verificado) estará disponível na próxima etapa do projeto.',
    planned: ['Checklist por seção', 'Estados de verificação', 'Não conformidades'],
  },
  5: {
    icon: Ruler,
    title: 'Medições e cálculos em desenvolvimento',
    description:
      'A tabela de pontos de medição e os cálculos aplicáveis estarão disponíveis na próxima etapa do projeto.',
    planned: ['Pontos de medição', 'Espessuras medidas', 'Cálculos e resultados'],
  },
  6: {
    icon: PencilRuler,
    title: 'Fotografias em desenvolvimento',
    description:
      'O anexo de evidências com legendas estará disponível na próxima etapa do projeto.',
    planned: ['Upload por seção', 'Legendas técnicas', 'Ordenação das evidências'],
  },
  7: {
    icon: ClipboardCheck,
    title: 'Conclusões em desenvolvimento',
    description:
      'O formulário de resultado geral e recomendações estará disponível na próxima etapa do projeto.',
    planned: ['Resultado geral', 'Recomendações', 'Prazos de ação'],
  },
  8: {
    icon: FileDown,
    title: 'Exportação em desenvolvimento',
    description:
      'A prévia do relatório e a exportação para Word e PDF estarão disponíveis na próxima etapa do projeto.',
    planned: ['Prévia formatada', 'Exportação Word (.docx)', 'Exportação PDF'],
  },
}

export function DocsGenerator() {
  const { documentName, setDocumentName, hasUnsavedData, reset } = useDocs()
  const [stepId, setStepId] = useState(1)
  const [editingName, setEditingName] = useState(false)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const navigate = useNavigate()

  const step = DOCS_STEPS[stepId - 1]
  const progress = (stepId / DOCS_STEPS.length) * 100

  useUnsavedGuard(hasUnsavedData, reset)

  const goToStep = (next: number) => {
    const clamped = Math.min(Math.max(next, 1), DOCS_STEPS.length)
    setStepId(clamped)
  }

  useEffect(() => {
    headingRef.current?.focus()
  }, [stepId])

  const goExit = () => {
    if (!hasUnsavedData || window.confirm(CONFIRM_MESSAGE)) {
      reset()
      navigate('/docs')
    }
  }

  const info = PLACEHOLDER_INFO[stepId]

  return (
    <div className="min-h-dvh bg-muted/30">
      <DocsHeader
        stepId={stepId}
        documentName={documentName}
        editingName={editingName}
        progress={progress}
        onEditName={() => setEditingName(true)}
        onNameChange={setDocumentName}
        onFinishEdit={() => setEditingName(false)}
      />

      <div className="container-industrial grid gap-8 py-10 lg:grid-cols-[280px_1fr]">
        <DocsSteps currentStep={stepId} onSelect={goToStep} />

        <section aria-labelledby="step-heading" className="min-w-0">
          <h2
            id="step-heading"
            tabIndex={-1}
            ref={headingRef}
            className="font-display text-2xl font-bold text-navy focus:outline-none"
          >
            {stepId}. {step.title}
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">{step.description}</p>
          <Separator className="my-6" />

          <StepBody>
            <DocsStepFields stepId={stepId} />
            <StepPlaceholder
              icon={info.icon}
              title={info.title}
              description={info.description}
              planned={info.planned}
            />
          </StepBody>

          <div className="mt-8 flex items-center justify-between gap-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => (stepId === 1 ? goExit() : goToStep(stepId - 1))}
            >
              <ArrowLeft aria-hidden="true" className="mr-2 size-4" />
              {stepId === 1 ? 'Sair do gerador' : 'Anterior'}
            </Button>
            {stepId < DOCS_STEPS.length && (
              <Button
                type="button"
                className="bg-petrol text-white hover:bg-petrol-dark"
                onClick={() => goToStep(stepId + 1)}
              >
                Próxima
                <ArrowRight aria-hidden="true" className="ml-2 size-4" />
              </Button>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}
