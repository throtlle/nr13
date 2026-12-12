import { n, fmt } from './engineering'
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
  question: string
  answers: [string, string]
  right: number
  reason: string
  position: string
  spots: [string, number, number, number][]
  limit: number
  previous: number
  finding: string
  action: string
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
    question: 'O histórico mostra água acumulada. Qual região merece atenção especial?',
    answers: ['A faixa inferior junto ao dreno', 'Somente o topo do reservatório'],
    right: 0,
    reason:
      'O condensado permanece no fundo. Uma leitura no topo pode deixar passar corrosão localizada.',
    position:
      'A partir do tampo esquerdo, olhe para a direita. A posição de 6 h corresponde à parte de baixo.',
    spots: [
      ['Lateral · 200 mm · 3 h', 6.6, 126, 110],
      ['Costado · 600 mm · 6 h', 6.2, 235, 164],
      ['Topo · 900 mm · 12 h', 6.8, 318, 56],
      ['Transição · 1.150 mm · 3 h', 6.5, 384, 110],
    ],
    limit: 5.8,
    previous: 6.6,
    finding: 'Cavidades perto do dreno, na faixa de condensado.',
    action: 'Delimitar a região inferior, caracterizar as cavidades e revisar a drenagem.',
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
    question: 'O casco e os tubos de fumaça aceitam o mesmo cálculo de pressão interna?',
    answers: ['Sim, são do mesmo equipamento', 'Não, o lado pressurizado muda'],
    right: 1,
    reason:
      'A pressão age internamente no casco e pode agir externamente nos tubos de fumaça. A estabilidade exige avaliação própria.',
    position:
      'Olhe do queimador para o fundo. Meça a distância desde o espelho dianteiro. As quatro leituras são no casco.',
    spots: [
      ['Casco · 450 mm · 12 h', 12.6, 121, 55],
      ['Casco · 1.100 mm · 6 h', 11.6, 207, 164],
      ['Casco · 1.950 mm · 12 h', 12.4, 304, 55],
      ['Casco · 2.700 mm · 6 h', 12.1, 375, 164],
    ],
    limit: 11.2,
    previous: 11.9,
    finding: 'Depressões no casco sob depósitos do lado da água.',
    action:
      'Ampliar a varredura do casco e cruzar os resultados com o histórico de tratamento da água.',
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
    question: 'O ramal fica longos períodos sem circulação. Como acompanhar a perda de parede?',
    answers: ['Usar um mapa e histórico próprios do ramal', 'Copiar a taxa do trecho principal'],
    right: 0,
    reason:
      'O fluido parado pode favorecer mecanismos diferentes dos que ocorrem no trecho com circulação.',
    position:
      'Conte a distância no eixo da linha desde o flange de origem. Olhe no sentido do fluxo. No trecho vertical, 12 h indica o norte.',
    spots: [
      ['Reto · 300 mm · 12 h', 5.9, 95, 72],
      ['Antes do tê · 900 mm · 6 h', 4.8, 171, 88],
      ['Após injeção · 1.800 mm · 3 h', 5.6, 315, 76],
      ['Após curva · 2.900 mm · 6 h', 5.5, 411, 163],
    ],
    limit: 4.4,
    previous: 5.3,
    finding: 'Pintura rompida no trecho reto antes do tê.',
    action:
      'Mapear a perda ao redor do tubo e ao longo da linha. Avaliar separadamente a conexão e o ramal.',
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
    question: 'As medições do primeiro anel comprovam a espessura das chapas do fundo?',
    answers: ['Sim, os componentes são unidos', 'Não, o fundo precisa de avaliação própria'],
    right: 1,
    reason:
      'A face em contato com o solo pode sofrer perda independente. Identifique a cobertura do fundo por chapa.',
    position:
      'Faixa do primeiro anel aberta no desenho. Conte no sentido horário a partir do norte, a 250 mm da base.',
    spots: [
      ['Norte · 0°', 6.8, 90, 158],
      ['Leste · 90°', 6.1, 198, 158],
      ['Sul · 180°', 6.7, 302, 158],
      ['Oeste · 270°', 6.6, 410, 158],
    ],
    limit: 5.7,
    previous: 6.3,
    finding: 'Umidade junto à base e corrosão no setor leste do primeiro anel.',
    action:
      'Ampliar a inspeção em altura e azimute. Verificar drenagem, recalque e a condição do fundo por técnica própria.',
  },
]

export function evaluateExercise(s: Scenario, values: string[]) {
  const readings = values.map(n)
  if (
    values.some((v) => !/^\d+([.,]\d{1,3})?$/.test(v.trim())) ||
    readings.length !== s.spots.length ||
    !readings.every((v) => Number.isFinite(v) && v >= 0.01 && v <= 999)
  )
    return null
  const min = Math.min(...readings)
  const worst = readings.flatMap((v, i) => (v === min ? ['ABCD'[i]] : []))
  const margin = Number((min - s.limit).toFixed(6))
  const rate = (s.previous - readings[1]) / 2
  const conclusion =
    margin <= 0
      ? 'Há leitura igual ou inferior à referência. Comunicar imediatamente ao responsável técnico e confirmar a extensão do dano.'
      : 'As leituras superam a referência. O achado visual ainda requer avaliação e confirmação da cobertura.'
  return {
    worst,
    margin,
    rate,
    conclusion,
    formula: fmt(min) + ' − ' + fmt(s.limit) + ' = ' + fmt(margin) + ' mm',
    history:
      'B em dois anos · (' +
      fmt(s.previous) +
      ' − ' +
      fmt(readings[1]) +
      ') / 2 = ' +
      fmt(rate) +
      ' mm/ano.' +
      (rate <= 0 ? ' Confira a comparabilidade das leituras.' : ''),
  }
}
