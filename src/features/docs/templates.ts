import type { Values } from './types'

// Lista positiva. Um modelo inicia uma ficha vazia, sem identidade do ativo,
// leituras, limites de aceitação, documentos, decisões ou aprovações anteriores.
const common = ['Fabricante', 'Modelo']
const design = [
  'Material',
  'Código de projeto e edição',
  'Pressão e temperatura de projeto (com unidades)',
  'Temperatura de projeto (°C)',
]
const byAsset: Record<string, string[]> = {
  'Vaso de pressão': [
    'Tipo do vaso',
    'Tampo 1',
    'Tampo 2',
    'Volume (m³)',
    'Diâmetro, geometria e tampos',
    'Diâmetro interno de enquadramento (mm)',
  ],
  Caldeira: [
    'Tipo construtivo',
    'Área de aquecimento (m²)',
    'Produção de vapor (kg/h)',
    'Combustível',
    'Volume (L)',
    'D externo (mm)',
  ],
  Tubulação: ['Diâmetro e classe de linha', 'D externo (mm)'],
  'Tanque metálico': [
    'Capacidade (m³)',
    'Anéis e geometria',
    'Diâmetro externo (m)',
    'D nominal do tanque (m)',
  ],
  'Válvula de segurança': ['Tipo de válvula', 'Conexões, orifício e sede'],
}
export function templateGroups(asset: string) {
  if (!Object.hasOwn(byAsset, asset)) return []
  return [
    { name: 'Equipamento', keys: [...common, ...byAsset[asset]] },
    asset === 'Válvula de segurança'
      ? {
          name: 'Ensaio',
          keys: [
            'Serviço e fluido',
            'Procedimento, edição e item',
            'Bancada / ID',
            'Fonte de pressão / ID',
            'Meio de ensaio',
            'Referência de pressão',
            'Unidade da série',
            'Método de vedação',
          ],
        }
      : {
          name: 'Projeto e serviço',
          keys: [
            ...design,
            'Serviço e fluido',
            'Tipo de inspeção',
            'Escopo, procedimentos e critérios',
          ],
        },
    {
      name: 'Emissora',
      keys: [
        'Empresa emissora',
        'CNPJ da emissora',
        'Endereço e contato da emissora',
        'Responsável técnico',
        'Título e registro profissional / UF',
        'imagem',
      ],
    },
    {
      name: 'Cliente',
      keys: [
        'Cliente',
        'CNPJ do cliente',
        'Unidade e endereço',
        ...(asset === 'Válvula de segurança'
          ? ['Local do ensaio']
          : ['Localização na planta', 'logoCliente']),
      ],
    },
  ]
}
export function templateFields(f: Values, selected: string[]) {
  const groups = templateGroups(f.Equipamento)
  if (!groups.length) throw Error()
  const result: Values = { Equipamento: f.Equipamento }
  for (const { keys } of groups)
    for (const key of keys) {
      const v = f[key]
      if (selected.includes(key) && typeof v === 'string' && v.trim()) {
        if (
          ['imagem', 'logoCliente'].includes(key) &&
          !/^data:image\/(jpeg|png);base64,[a-zA-Z0-9+/]+=*$/.test(v)
        )
          throw Error()
        result[key] = v
      }
    }
  return result
}
export type Template = { name: string; fields: Values }
export function parseTemplate(raw: string): Template {
  const { name, fields, format } = JSON.parse(raw)
  if (format !== 'modelo-ip-1' || typeof name !== 'string' || !name.trim() || name.length > 80)
    throw Error()
  const clean = templateFields(fields, Object.keys(fields))
  if (Object.keys(clean).length < 2) throw Error()
  return { name, fields: clean }
}
