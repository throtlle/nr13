import { Comparison } from './Comparison'
import { useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import { type Values } from '../types'
import {
  shell,
  head,
  boiler,
  pipe,
  tank,
  component,
  point,
  fmt,
  local,
  geo,
  n,
} from '../engineering'
import { type scenarios } from '../training'

type Asset = (typeof scenarios)[number]['type']
const options: Record<Asset, string[]> = {
  'Vaso de pressão': [shell, head, 'Tampo torisférico • memorial específico'],
  Caldeira: [boiler, 'Espelho perfurado • memorial específico', 'Fornalha • estabilidade externa'],
  Tubulação: [pipe, 'Curva • memorial do acessório', 'Ramal • avaliação da derivação'],
  'Tanque metálico': [tank, 'Fundo • avaliação das duas faces', 'Teto • chapas e sustentação'],
}
const cases: Record<Asset, number[]> = {
  'Vaso de pressão': [1200, 1, 120, 0.85, 0.5, 9, 8.4, 14],
  Caldeira: [1600, 1, 110, 0.9, 1, 12.6, 11.7, 25],
  Tubulação: [168.3, 4, 100, 1, 1, 6.1, 5.5, 9],
  'Tanque metálico': [20, 10, 140, 0.85, 0.5, 9.6, 9, 19],
}
const mechanisms = [
  [
    'Perda uniforme',
    'Exame visual e ultrassom de espessura',
    'Correlacionar pontos equivalentes e confirmar uniformidade. Reavaliar as taxas e as demais cargas antes de definir prazo.',
  ],
  [
    'Pites ou perda localizada',
    'Mapa de espessura ampliado e perfil de profundidade',
    'Delimitar comprimento, largura e profundidade. Separar a região local da perda geral e avaliar a interação entre cavidades.',
  ],
  [
    'Indicação de trinca',
    'Exame superficial e dimensionamento volumétrico qualificado',
    'Determinar orientação, extensão e profundidade. Avaliar fratura e ciclos de carga.',
  ],
  [
    'Exposição térmica ou fluência',
    'Histórico térmico, perfil dimensional, dureza e réplica metalográfica quando justificadas',
    'Correlacionar material, tempo e temperatura de metal. Investigar deformação, cavidades e soldas. Estimar dano por fluência quando pertinente.',
  ],
  [
    'Deformação ou instabilidade',
    'Levantamento dimensional e verificação estrutural',
    'Levantar ovalização, apoios, comprimento livre e cargas. Verificar estabilidade pelo método aplicável.',
  ],
]
const guidance: Record<Asset, string> = {
  'Vaso de pressão':
    '13.5.4.5 · conferir categoria, SPIE e tabela 2. A idade sozinha não define o prazo.',
  Caldeira: '13.4.4.4 e 13.4.4.5 · conferir categoria, serviço, condições especiais e SPIE.',
  Tubulação:
    '13.6.2.2 · conferir equipamento mais crítico ligado, plano e condições de eventual extensão.',
  'Tanque metálico': '13.7.3.2 · seguir o programa de inspeção elaborado pelo responsável técnico.',
}
export function LifeLab({ asset }: { asset: Asset }) {
  const storage = asset === 'Tanque metálico'
  const vessel = asset === 'Vaso de pressão'
  const [model, setModel] = useState(options[asset][0])
  const [size, p, s, e, c, old, now, age] = cases[asset].map(String)
  const [inputs, set] = useState<Values>({
    size,
    p,
    s,
    e,
    c,
    old,
    now,
    age,
    years: '3',
    work: String(Number(p) * 0.8),
    temp: storage ? '30' : asset === 'Caldeira' ? '200' : '80',
    g: '0,9',
    limit: '',
    spot: 'M-01',
    nominal: String(Math.ceil(Number(old))),
  })
  const [stage, go] = useState(0)
  const [mode, select] = useState(0)
  const [exam, choose] = useState('')
  const [check, confirm] = useState('')
  const [action, decide] = useState('')
  const report = useRef<HTMLElement>(null)
  const external = ![shell, head, boiler, pipe, tank].includes(model)
  const fields = [
    ['spot', 'Ponto de controle'],
    ['age', 'Anos de uso'],
    [
      'size',
      storage
        ? 'Diâmetro nominal (m)'
        : vessel
          ? 'Diâmetro interno corroído (mm)'
          : 'Diâmetro externo (mm)',
    ],
    ['p', storage ? 'Coluna acima da base do anel (m)' : 'Pressão de projeto local (MPa)'],
    ...(storage ? [] : [['work', 'Pressão de trabalho local (MPa)']]),
    ['temp', 'Temperatura de projeto (°C)'],
    ...(storage ? [['g', 'Densidade relativa G']] : []),
    ...(external
      ? [['limit', 'Limite do memorial específico (mm)']]
      : [
          ['s', 'S admissível na temperatura (MPa)'],
          ['e', 'Eficiência E'],
          ['c', 'Parcela adicional C (mm)'],
        ]),
    ['nominal', 'Espessura nominal (mm)'],
    ['old', 'Anterior (mm)'],
    ['now', 'Atual (mm)'],
    ['years', 'Intervalo (anos)'],
  ]
  const data: Values = {
    Equipamento: asset,
    'Pressão local de trabalho (MPa)': inputs.work,
    [geo[0]]: inputs.p,
    [geo[1]]: inputs.size,
    [geo[2]]: inputs.s,
    [geo[3]]: inputs.e,
    [geo[4]]: inputs.e,
    [geo[5]]: inputs.c,
    'E do tampo': inputs.e,
    'D externo (mm)': inputs.size,
    'D nominal do tanque (m)': inputs.size,
    'H de projeto acima da base do anel (m)': inputs.p,
    'Densidade relativa G': inputs.g,
    'E de qualidade': inputs.e,
    'W de solda': '1',
    'Y do código': '0,4',
  }
  const comparable = check === 'Sim, mesma posição e técnica comparável'
  const history = mode === 0 && comparable
  const res = point(
    data,
    {
      'ID do ponto': inputs.spot,
      [component]: external ? 'Memorial externo' : model,
      'Medida (mm)': inputs.now,
      'Nominal (mm)': inputs.nominal,
      'Mínima de referência (mm)': external ? inputs.limit : '',
      [local[2]]: history ? inputs.old : '',
      [local[3]]: history ? inputs.years : '',
    },
    0,
  )
  const bad =
    fields.some(([key]) =>
      key === 'spot'
        ? !inputs.spot.trim()
        : !Number.isFinite(n(inputs[key])) ||
          n(inputs[key]) > 1000000 ||
          (!['age', 'c', 'temp'].includes(key) && !n(inputs[key])),
    ) ||
    n(inputs.years) > n(inputs.age) ||
    !res.limit ||
    !Number.isFinite(res.margin)
  const ageAlert = asset === 'Caldeira' && n(inputs.age) >= 25
  const ageText = ageAlert
    ? '13.4.4.6 · 25 anos de uso ou mais. Verifique o registro da avaliação de maior abrangência na inspeção subsequente ao marco. Se pendente, definir vida remanescente e novos prazos máximos caso haja condições de uso. A projeção deste ponto não cumpre essa avaliação.'
    : guidance[asset]
  const end = mode === 0 && comparable && res.margin > 1e-9 && !res.alerts.length
  const response =
    res.margin <= 1e-9
      ? 'Restringir, comunicar e avaliar o ponto no limite ou abaixo dele'
      : !end
        ? 'Suspender a projeção e investigar o dano ou a série'
        : ageAlert
          ? 'Integrar a projeção ao estudo ampliado antes de definir prazos'
          : 'Documentar a tendência e confrontar o prazo com o plano de inspeção'
  const hypotheses = external
    ? 'Limite informado pelo aluno. Confirmar método e documento específico para a condição indicada.'
    : 'S e E são hipóteses de aula. C é uma parcela fixa adicional. ' +
      (vessel
        ? 'Mesma eficiência nas duas direções.'
        : storage
          ? 'Anel completo. Verificar mínimos aplicáveis e outras cargas.'
          : asset === 'Tubulação'
            ? 'W = 1 e Y = 0,4.'
            : 'y = 0,4. Apenas pressão interna no cilindro.')
  function update(k: string, v: string) {
    set({
      ...inputs,
      [k]: v,
      ...(k === 'temp'
        ? { s: '', limit: '' }
        : external && ['p', 'size', 'g'].includes(k)
          ? { limit: '' }
          : {}),
    })
    decide('')
  }
  const results = (
    <>
      <h2>Memória do ponto {inputs.spot}</h2>
      <Comparison result={res} />
      <p>{hypotheses}</p>
      {[...res.lines, ...res.alerts].map((line) => (
        <p key={line}>{line}</p>
      ))}
      {!end && (
        <p>
          Vida remanescente por perda uniforme não demonstrada. Confira o mecanismo e a
          comparabilidade antes de extrapolar.
        </p>
      )}
      <p>{ageText}</p>
    </>
  )
  const tags = ['Componente', 'Plano de exames', 'Avaliação', 'Relatório']
  const pass = [!bad, check && exam === mechanisms[mode][1], action === response][stage]
  function move(next: number) {
    go(next)
    window.scrollTo(0, 0)
  }
  return (
    <section className="rounded-2xl border bg-white p-5 sm:p-8">
      <p className="overline text-petrol print:hidden">
        {asset} · oficina livre · {stage + 1}/4
      </p>
      <h1 className="my-3 text-2xl font-bold text-navy print:hidden">
        {tags[stage]} · vida remanescente
      </h1>
      {stage === 0 && (
        <>
          <p>
            Estudo independente dos três casos. Ajuste a geometria e as leituras de um ponto. Os
            valores iniciais são fictícios. Esta oficina considera temperatura de projeto não
            negativa.
          </p>
          <label className="my-4 block text-sm font-bold">
            Modelo do componente
            <select
              aria-label="Modelo do componente"
              className="mt-1 block w-full rounded-lg border p-3"
              value={model}
              onChange={(e) => {
                setModel(e.target.value)
                update('limit', '')
                choose('')
                confirm('')
                select(e.target.value.startsWith('Fornalha') ? 4 : 0)
              }}
            >
              {options[asset].map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
          <p className="mb-4 rounded-xl bg-slate-50 p-3 text-sm">
            {hypotheses} Quando mudar a temperatura, informe de novo{' '}
            {external ? 'o limite do memorial' : 'S conforme o material e o código'}. Não há tabela
            de tensões embutida.
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {fields.map(([k, title]) => (
              <label key={k} className="text-sm font-semibold">
                {title}
                <input
                  className="mt-1 block w-full rounded border p-2 font-normal"
                  value={inputs[k]}
                  onChange={(e) => update(k, e.target.value)}
                />
              </label>
            ))}
          </div>
          {!bad && <Comparison result={res} />}
          <div className="my-4 rounded-xl bg-teal-50 p-4">
            <p>{ageText}</p>
            {bad ? (
              <p className="text-orange-900">
                Revise entradas, domínio da fórmula e intervalo de uso. Para outros componentes
                informe o limite do memorial.
              </p>
            ) : (
              <p className="mt-2 font-bold">
                Referência de aula {fmt(res.limit)} mm · Margem {fmt(res.margin)} mm
              </p>
            )}
          </div>
        </>
      )}
      {stage === 1 && (
        <>
          <p>O mecanismo escolhido muda os exames e pode impedir o cálculo linear.</p>
          <div className="my-4 flex flex-wrap gap-2">
            {mechanisms.map(([name], i) => (
              <button
                key={name}
                className={
                  'rounded-lg border p-3 text-sm ' + (i === mode ? 'bg-petrol text-white' : '')
                }
                onClick={() => {
                  select(i)
                  choose('')
                  decide('')
                }}
              >
                {name}
              </button>
            ))}
          </div>
          <label>
            Campanhas comparáveis?
            <select
              aria-label="Campanhas comparáveis"
              className="my-3 block w-full rounded border p-3"
              value={check}
              onChange={(e) => {
                confirm(e.target.value)
                decide('')
              }}
            >
              <option value="">Escolha…</option>
              <option>Sim, mesma posição e técnica comparável</option>
              <option>Não, houve mudança ou falta evidência</option>
            </select>
          </label>
          <h2 className="mb-2 font-bold">Qual plano responde melhor à hipótese de dano?</h2>
          {mechanisms.map(([, t]) => (
            <button
              key={t}
              className={
                'mb-2 block w-full rounded-lg border p-3 text-left ' +
                (exam === t ? 'bg-teal-50' : '')
              }
              onClick={() => choose(t)}
            >
              {t}
            </button>
          ))}
          {exam && (
            <p role="status">
              {exam === mechanisms[mode][1] ? 'Plano coerente. ' : 'Reveja o método. '}
              {mechanisms[mode][2]}
            </p>
          )}
        </>
      )}
      {stage === 2 && (
        <>
          <div className="paper">{results}</div>
          <h2 className="my-3 font-bold">Que decisão registrar?</h2>
          {[
            response,
            'Liberar o ativo até o fim da projeção sem avaliar outros componentes',
            'Usar a idade de fabricação como único critério',
          ]
            .sort()
            .map((t) => (
              <button
                key={t}
                className="mb-2 block w-full rounded-lg border p-3 text-left hover:bg-slate-50"
                onClick={() => decide(t)}
              >
                {t}
              </button>
            ))}
          {action && (
            <p>
              {action === response
                ? 'Decisão registrada.'
                : 'Reveja a margem, o mecanismo e o prazo da NR-13.'}
            </p>
          )}
        </>
      )}
      {stage === 3 && (
        <>
          <Button
            onClick={async () => {
              try {
                await (await import('../pdf')).pdf(report.current!, { simulation: 'integridade' })
              } catch {
                toast.error('Falha ao gerar PDF')
              }
            }}
          >
            Baixar PDF de integridade
          </Button>
          <article className="paper" ref={report}>
            <b>SIMULAÇÃO • EXERCÍCIO SEM VALIDADE TÉCNICA</b>
            <h1>
              {asset} · {model}
            </h1>
            {fields.map(([k, title]) => (
              <p key={k}>
                {title} · {inputs[k]}
              </p>
            ))}
            <h2>Plano de inspeção</h2>
            <p>
              {mechanisms[mode][0]} · {exam}
            </p>
            <p>Comparabilidade · {check}</p>
            <p>{mechanisms[mode][2]}</p>
            {results}
            <h2>Decisão do exercício</h2>
            <p>
              {action}. {guidance[asset]}
            </p>
            <p>
              Antes de qualquer retorno, o PLH deve avaliar todos os componentes e mecanismos,
              registrar restrições e justificar os prazos conforme a NR-13 em vigor. Base de aula de
              2022.
            </p>
          </article>
        </>
      )}
      <div className="mt-5 flex flex-wrap justify-between gap-2 print:hidden">
        {stage > 0 ? (
          <Button variant="outline" onClick={() => move(stage - 1)}>
            Voltar
          </Button>
        ) : (
          <span />
        )}
        {stage < 3 ? (
          <Button disabled={!pass} onClick={() => move(stage + 1)}>
            {['Planejar exames', 'Calcular tendência', 'Montar relatório'][stage]}
          </Button>
        ) : (
          <Button onClick={() => move(0)}>Alterar cenário</Button>
        )}
      </div>
    </section>
  )
}
