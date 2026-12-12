export interface DocsState {
  /** Etapa 1 — equipamento e tipo de inspeção */
  equipment: {
    equipmentClass: string
    inspectionType: string
  }
  /** Etapa 2 — identificação do cliente e do equipamento */
  identification: {
    clientName: string
    plantLocation: string
    tag: string
    manufacturer: string
    model: string
    yearOfManufacture: string
    serialNumber: string
  }
  /** Etapa 3 — características técnicas e classificação */
  characteristics: {
    fluid: string
    designPressure: string
    designTemperature: string
    nominalCapacity: string
    classification: string
  }
  /** Etapa 4 — inspeção e verificações */
  inspection: {
    externalCondition: string
    internalCondition: string
    findings: string
    verifications: Array<{
      id: string
      item: string
      state: 'notInformed' | 'satisfactory' | 'notApplicable' | 'notVerified'
    }>
  }
  /** Etapa 5 — medições e cálculos */
  measurements: {
    notes: string
    points: Array<{
      id: string
      region: string
      nominalThickness: string
      measuredThickness: string
    }>
  }
  /** Etapa 6 — fotografias e evidências */
  photos: {
    notes: string
    items: Array<{ id: string; caption: string }>
  }
  /** Etapa 7 — conclusões e recomendações */
  conclusions: {
    overallResult: 'notInformed' | 'satisfactory' | 'pendingAction'
    recommendations: string
  }
  /** Etapa 8 — prévia e exportação (sempre vazia nesta fase) */
  export: Record<string, never>
}

export const EMPTY_DOCS_STATE: DocsState = {
  equipment: { equipmentClass: '', inspectionType: '' },
  identification: {
    clientName: '',
    plantLocation: '',
    tag: '',
    manufacturer: '',
    model: '',
    yearOfManufacture: '',
    serialNumber: '',
  },
  characteristics: {
    fluid: '',
    designPressure: '',
    designTemperature: '',
    nominalCapacity: '',
    classification: '',
  },
  inspection: { externalCondition: '', internalCondition: '', findings: '', verifications: [] },
  measurements: { notes: '', points: [] },
  photos: { notes: '', items: [] },
  conclusions: { overallResult: 'notInformed', recommendations: '' },
  export: {},
}

export interface DocsStep {
  id: number
  slug: string
  short: string
  title: string
  description: string
}

export const DOCS_STEPS: DocsStep[] = [
  {
    id: 1,
    slug: 'equipamento',
    short: 'Equipamento',
    title: 'Escolher equipamento e tipo de inspeção',
    description:
      'Defina a classe do equipamento e o tipo de inspeção para que o modelo do relatório seja preparado.',
  },
  {
    id: 2,
    slug: 'identificacao',
    short: 'Identificação',
    title: 'Identificação do cliente e equipamento',
    description:
      'Registre o cliente, a unidade e os dados de identificação do equipamento inspecionado.',
  },
  {
    id: 3,
    slug: 'caracteristicas',
    short: 'Características',
    title: 'Características técnicas e classificação',
    description: 'Preencha os parâmetros de projeto e a classificação do equipamento.',
  },
  {
    id: 4,
    slug: 'inspecao',
    short: 'Inspeção',
    title: 'Inspeção e verificações',
    description: 'Registre as condições observadas e o resultado de cada verificação planejada.',
  },
  {
    id: 5,
    slug: 'medicoes',
    short: 'Medições',
    title: 'Medições e cálculos',
    description: 'Organize os pontos de medição, espessuras e os cálculos aplicáveis.',
  },
  {
    id: 6,
    slug: 'fotografias',
    short: 'Fotografias',
    title: 'Fotografias e evidências',
    description: 'Associe evidências visuais às seções correspondentes do relatório.',
  },
  {
    id: 7,
    slug: 'conclusoes',
    short: 'Conclusões',
    title: 'Conclusões e recomendações',
    description: 'Registre o resultado geral e as recomendações ao responsável.',
  },
  {
    id: 8,
    slug: 'previa-exportacao',
    short: 'Prévia e exportação',
    title: 'Prévia e exportação',
    description: 'Revise o conteúdo e gere o arquivo final do relatório.',
  },
]

export function isDocsStateEmpty(state: DocsState): boolean {
  return (
    state.equipment.equipmentClass === '' &&
    state.equipment.inspectionType === '' &&
    state.identification.clientName === '' &&
    state.identification.plantLocation === '' &&
    state.identification.tag === '' &&
    state.identification.manufacturer === '' &&
    state.identification.model === '' &&
    state.identification.yearOfManufacture === '' &&
    state.identification.serialNumber === '' &&
    state.characteristics.fluid === '' &&
    state.characteristics.designPressure === '' &&
    state.characteristics.designTemperature === '' &&
    state.characteristics.nominalCapacity === '' &&
    state.characteristics.classification === '' &&
    state.inspection.externalCondition === '' &&
    state.inspection.internalCondition === '' &&
    state.inspection.findings === '' &&
    state.inspection.verifications.length === 0 &&
    state.measurements.notes === '' &&
    state.measurements.points.length === 0 &&
    state.photos.notes === '' &&
    state.photos.items.length === 0 &&
    state.conclusions.overallResult === 'notInformed' &&
    state.conclusions.recommendations === ''
  )
}
