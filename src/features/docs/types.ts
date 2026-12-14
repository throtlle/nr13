import { nextDate, validity, photo } from './inspection'
import { unpack } from './attachments'
import { documents, stages, valve } from './valve'
import { local, component } from './engineering'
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
      'Escolha o equipamento e identifique a empresa que assina o relatório. O logo é opcional.',
  },
  {
    id: 2,
    slug: 'identificacao',
    short: 'Identificação',
    title: 'Identificação do cliente e equipamento',
    description:
      'Informe o cliente, a unidade, a identificação do ativo e o período da inspeção. Se desejar, inclua uma foto geral para a capa.',
  },
  {
    id: 3,
    slug: 'caracteristicas',
    short: 'Características',
    title: 'Placa, características técnicas e classificação',
    description:
      'Use a placa e os documentos do equipamento. Informe as condições de operação com pressão, temperatura e unidades.',
  },
  {
    id: 4,
    slug: 'inspecao',
    short: 'Inspeção',
    title: 'Inspeção e verificações',
    description:
      'Descreva o que foi examinado, as intervenções e os resultados. Adicione os registros aplicáveis.',
  },
  {
    id: 5,
    slug: 'medicoes',
    short: 'Medições',
    title: 'Onde mediu e quanto encontrou?',
    description:
      'Selecione no desenho apenas os locais medidos. Registre as leituras em mm e compare com o limite documentado ou calculado.',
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
    description:
      'O PLH deve concluir sobre a integridade até a próxima inspeção. Informe a data prevista e uma pessoa por linha nos signatários.',
  },
  {
    id: 8,
    slug: 'previa-exportacao',
    short: 'Prévia e exportação',
    title: 'Prévia e exportação',
    description: 'Revise o conteúdo e gere o arquivo final do relatório.',
  },
]

export const models = {
  'Vaso de pressão': [
    'Tipo do vaso',
    'Tampo 1',
    'Tampo 2',
    'Certificado das válvulas de segurança',
    'Volume (m³)',
    'Classe do fluido',
    'Categoria e fundamento',
    'Diâmetro, geometria e tampos',
    'Costado, tampos, bocais, berços e drenos',
  ],
  Caldeira: [
    'Nº de ordem do fabricante',
    'Área de aquecimento (m²)',
    'Itens não atendidos da NR-13',
    'Certificado das válvulas de segurança',
    'Tipo construtivo',
    'Produção de vapor (kg/h)',
    'Combustível',
    'Categoria e fundamento',
    'Tubulões, espelhos, tubos, coletores, fornalha e controles de nível',
  ],
  Tubulação: [
    'Origem, destino e limites',
    'Isométrico e revisão',
    'Diâmetro e classe de linha',
    'Circuito e enquadramento',
    'Curvas, tês, reduções, pontos baixos, trechos mortos e suportes',
  ],
  'Tanque metálico': [
    'Certificados de sobrepressão e vácuo',
    'Capacidade (m³)',
    'Produto e densidade',
    'Anéis e geometria',
    'Enquadramento e base',
    'Fundo, anéis, união fundo-costado, teto, respiros e fundação',
  ],
}
export const profile = [
  'Empresa emissora',
  'CNPJ da emissora',
  'Endereço e contato da emissora',
  'Responsável técnico',
  'Título e registro profissional / UF',
]
export const integrityFields = [
  'Anos de uso comprovados',
  'Mecanismos de dano avaliados',
  'Ensaios e justificativa técnica',
  'Estudo de integridade · 13.4.4.6',
  'Vida remanescente, limitações e novos prazos',
]
export const groups = [
  [
    'Equipamento',
    'Tipo de inspeção',
    'Localização na planta',
    'Nº do relatório',
    'Revisão',
    ...profile,
    'ART / documento de responsabilidade',
  ],
  [
    'Cliente',
    'CNPJ do cliente',
    'Unidade e endereço',
    'Tag',
    'Fabricante',
    'Modelo',
    'Ano',
    'Nº de série',
    'Início',
    'Fim',
    'Equipe e qualificações',
  ],
  [
    'Serviço e fluido',
    'Material',
    'Código de projeto e edição',
    'Pressão e temperatura de projeto (com unidades)',
    'Condições de operação e unidades',
    'PMTA ou limite aplicável, unidade e fonte',
    'Enquadramento NR-13 e justificativa',
    'Prontuário, desenhos e histórico',
  ],
  [
    'Escopo, procedimentos e critérios',
    'Liberação e limitações de acesso',
    'Medição de espessura realizada?',
    'Como foi feito o exame externo',
    'Como foi feito o exame interno ou por que não se aplica',
    'Exame externo',
    'Exame interno ou justificativa',
    'Dispositivos de segurança e controles',
    'Reparos e alterações desde a última inspeção',
    'Resultados dos exames e desvios',
  ],
  [
    'Plano, croqui e referência de coordenadas',
    'Método, preparação e verificação do instrumento',
    'Memorial, premissas, unidades e resultados',
    'Limitações e regiões sem cobertura',
  ],
  ['Índice de anexos e certificados'],
  [
    'Síntese e restrições',
    'Parecer do profissional habilitado',
    'Recomendações, responsáveis e prazos',
    nextDate,
    validity,
    'Próximas inspeções por tipo, data e fundamento',
    'Data de emissão',
    'Signatários e funções',
  ],
  [],
]
export const columns = {
  Instrumentos: [
    'ID / série',
    'Função e faixa',
    'Certificado, laboratório e data',
    'Incerteza, validade e aptidão',
  ],
  Verificações: [
    'Componente e local',
    'Método / referência',
    'Situação',
    'Constatação, evidência e ação',
  ],
  Ensaios: [
    'Modalidade',
    'Limite do trecho e procedimento',
    'Meio e condições',
    'Pressões com unidade e duração',
    'Critério e resultado',
    'Instrumentos, executor e certificado',
  ],
  Dispositivos: [
    'Válvula ou manômetro / ID',
    'Local e faixa',
    'Referência e unidade',
    'Resultados antes e depois',
    'Certificado e próxima avaliação',
  ],
  Pontos: [
    'ID do ponto',
    'Componente e coordenadas',
    'Instrumento / ID',
    'Nominal (mm)',
    'Medida (mm)',
    'Mínima de referência (mm)',
    'Fonte e observação',
    component,
    ...local,
    'Região do cálculo',
  ],
  Evidências: ['Ponto ou item', 'Legenda e data'],
}
export const calcKeys = (type: string) => params[type] ?? []
import { params } from './engineering'
import { dossierKeys } from './dossier'
export type Section = keyof typeof columns
export type Values = Record<string, string>
export type Report = { fields: Values; rows: Partial<Record<Section, Values[]>> }
export function decode(raw: string, company: boolean): Report {
  const data = JSON.parse(raw)
  if (data.format !== (company ? 'empresa-1' : 'inspressao-1')) throw Error()
  function pick(obj: Values, keys: string[]) {
    const result: Values = {}
    for (const k of keys) {
      const value = obj[k]
      if (value === undefined) continue
      if (
        typeof value !== 'string' ||
        (['imagem', 'logoCliente', photo, 'Foto da válvula'].includes(k) &&
          value &&
          !/^data:image\/(jpeg|png);base64,[a-zA-Z0-9+/]+=*$/.test(value))
      )
        throw Error()
      if (k === 'pdf') unpack(value)
      result[k] = value
    }
    return result
  }
  const fields = pick(
    data.fields,
    company
      ? [...profile, 'imagem']
      : [
          ...groups.flat(),
          ...integrityFields,
          ...Object.values(params).flat(),
          ...Object.values(models).flat(),
          'imagem',
          'logoCliente',
          photo,
          'documentacao',
          ...dossierKeys,
          'Título',
          'Foto da válvula',
          'pdf',
          'Vínculo',
          'Diâmetro externo (m)',
          ...documents.map((d) => 'Doc ' + d),
          ...stages.flat(),
        ],
  )
  const rows: Report['rows'] = {}
  if (!company) {
    if (
      fields.Equipamento &&
      fields.Equipamento !== valve &&
      !Object.hasOwn(models, fields.Equipamento)
    )
      throw Error()
    for (const k of Object.keys(columns) as Section[]) {
      rows[k] = (data.rows[k] ?? []).map((r: Values) =>
        pick(r, [...columns[k], 'imagem', 'Posição da foto', 'pdf', 'Mapa de origem']),
      )
    }
  }
  return { fields, rows }
}
