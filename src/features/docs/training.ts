import type { models } from './types'

type Scenario = {
  slug: string
  type: keyof typeof models
  tag: string
  name: string
  source: string
  scope: string
  risk: string
  tour: string[]
}

// Dados de aula das oficinas dos cadernos, pp. 5–15. Nunca preencher um laudo com eles.
export const scenarios: Scenario[] = [
  {
    slug: 'vasos',
    type: 'Vaso de pressão',
    tag: 'V-101',
    name: 'Reservatório de ar comprimido',
    source: '13.5.4.11',
    scope:
      'Vaso horizontal independente, ar classe C. A pressão máxima de operação é 800 kPa e o volume é 0,50 m³. O produto é 400 kPa·m³ para escopo e 0,40 MPa·m³ para categoria. Sem exclusões, grupo 5 e categoria V.',
    risk: 'Confirme o controle do religamento do compressor, do ar retido e do retorno pelo coletor.',
    tour: [
      'Compare placa e prontuário. Localize tampos, bocais, soldas e apoios.',
      'Confronte as condições externas e internas da faixa molhada com o histórico do dreno.',
      'Confira a válvula de segurança, o certificado e o indicador de pressão.',
    ],
  },
  {
    slug: 'caldeiras',
    type: 'Caldeira',
    tag: 'CB-04',
    name: 'Caldeira flamotubular',
    source: '13.4.4.12',
    scope:
      'Gerador de vapor de 2.000 L a 900 kPa. Na hipótese sem exclusões, a pressão de operação fica entre 60 e 1.960 kPa, categoria B. Os gases passam nos tubos e a água circula ao redor.',
    risk: 'Confirme o controle do combustível, vapor, alimentação, eletricidade e calor residual.',
    tour: [
      'Compare placa, prontuário, análises de água e ocorrências de nível.',
      'Separe os achados dos lados da água e dos gases. Localize depósitos, espelhos, tubos e fornalha.',
      'Confira registros dos controles de nível, combustão e válvulas de segurança.',
    ],
  },
  {
    slug: 'tubulacoes',
    type: 'Tubulação',
    tag: 'L-204',
    name: 'Linha de transferência de óleo',
    source: '13.6.2.5',
    scope:
      'Linha de processo com óleo classe B a 40 °C e 0,80 MPa ligada ao vaso abrangido V-205. O caso exclui dutos e instrumentação. Confirme no isométrico os limites da linha e as derivações.',
    risk: 'Confira retornos pelas derivações, líquido retido, fontes de ignição e limites do isolamento.',
    tour: [
      'Percorra a linha no sentido do fluxo e confira o isométrico.',
      'Separe trechos retos, tês, ramais sem circulação, curvas e apoios. Registre as áreas ocultas.',
      'Verifique a proteção dos trechos bloqueados e a correspondência com o fluxograma.',
    ],
  },
  {
    slug: 'tanques',
    type: 'Tanque metálico',
    tag: 'TK-07',
    name: 'Tanque vertical de combustível',
    source: '13.7.3.4',
    scope:
      'Tanque atmosférico apoiado no solo, diâmetro externo de 4,2 m, capacidade de 30.000 L, óleo classe B a 30 °C. Os três critérios de 13.2.1(f) são atendidos no exercício. Confira exclusões e vigência.',
    risk: 'Confira resíduos, atmosfera, fontes de ignição e condição estrutural dos acessos. O teto requer liberação específica.',
    tour: [
      'Observe drenagem, fundação e indícios de recalque a partir do norte.',
      'Localize corrosão por anel e setor. Registre separadamente a cobertura do fundo e do teto.',
      'Confira os dispositivos de sobrepressão e vácuo e seus certificados.',
    ],
  },
]
