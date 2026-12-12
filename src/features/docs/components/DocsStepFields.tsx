import { useDocs } from '@/features/docs/DocsContext'
import { TechnicalField, TechnicalSection } from '@/features/docs/components/TechnicalPrimitives'

/**
 * Conteúdo de cada etapa. Nesta fase as etapas 1 e 2 já têm os primeiros
 * campos reais (que persistem em memória via DocsContext); as demais etapas
 * mostram apenas placeholders honestos — os módulos técnicos completos de
 * VASOS DE PRESSÃO chegam na próxima etapa do projeto.
 */
export function DocsStepFields({ stepId }: { stepId: number }) {
  const { state, setStepValue } = useDocs()

  if (stepId === 1) {
    return (
      <TechnicalSection
        title="Equipamento e tipo de inspeção"
        description="Primeiros campos do relatório. Os demais dados técnicos chegam na próxima etapa."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <TechnicalField
            id="eq-class"
            label="Classe do equipamento"
            value={state.equipment.equipmentClass}
            onChange={(value) => setStepValue('equipment', { equipmentClass: value })}
            placeholder="Ex.: Vaso de pressão"
            hint="Módulo completo de VASOS DE PRESSÃO em desenvolvimento."
          />
          <TechnicalField
            id="eq-inspection-type"
            label="Tipo de inspeção"
            value={state.equipment.inspectionType}
            onChange={(value) => setStepValue('equipment', { inspectionType: value })}
            placeholder="Ex.: Inspeção externa"
            hint="Interna, externa, hidrostática e outras."
          />
        </div>
      </TechnicalSection>
    )
  }

  if (stepId === 2) {
    return (
      <TechnicalSection
        title="Identificação do cliente e do equipamento"
        description="Primeiros campos do relatório. Os demais dados técnicos chegam na próxima etapa."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <TechnicalField
            id="id-client"
            label="Cliente"
            value={state.identification.clientName}
            onChange={(value) => setStepValue('identification', { clientName: value })}
            placeholder="Razão social ou nome fantasia"
            autoComplete="off"
          />
          <TechnicalField
            id="id-location"
            label="Unidade / local"
            value={state.identification.plantLocation}
            onChange={(value) => setStepValue('identification', { plantLocation: value })}
            placeholder="Ex.: Unidade Industrial — Planta 2"
            autoComplete="off"
          />
          <TechnicalField
            id="id-tag"
            label="Tag do equipamento"
            value={state.identification.tag}
            onChange={(value) => setStepValue('identification', { tag: value })}
            placeholder="Ex.: V-101"
            autoComplete="off"
          />
          <TechnicalField
            id="id-serial"
            label="Número de série"
            value={state.identification.serialNumber}
            onChange={(value) => setStepValue('identification', { serialNumber: value })}
            placeholder="Conforme placa do fabricante"
            autoComplete="off"
          />
        </div>
      </TechnicalSection>
    )
  }

  // As demais etapas (3–8) não têm campos nesta fase: o DocsGenerator
  // renderiza o placeholder estruturado correspondente.
  return null
}
