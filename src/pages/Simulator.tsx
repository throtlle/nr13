import { VesselLab } from '@/features/docs/components/VesselLab'
import { LifeLab } from '@/features/docs/components/LifeLab'
import { Comparator } from '@/features/docs/components/Comparator'
import { ValveDrawing } from '@/features/docs/components/ValveDrawing'
import { useRef, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Download, RotateCcw } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { MapDrawing, type Plate } from '@/features/docs/components/Map'
import { scenarios } from '@/features/docs/training'
import { fmt, n } from '@/features/docs/engineering'
import { valves, band } from '@/features/docs/valveCases'
import atlas from '@/features/docs/atlas.json'
import '@/features/docs/components/report.css'

type Course = (typeof scenarios)[number]
const steps = [
  'Missão',
  'Plano de inspeção',
  'Instrumento',
  'Aquisição',
  'Comparação',
  'Confirmação',
  'Parecer',
  'Encerramento',
  'Documento',
]
export default function Simulator() {
  const { slug } = useParams()
  const course = scenarios.find((s) => s.slug === slug)
  if (!course && slug !== 'valvulas') return <Navigate replace to="/docs" />
  return <Lab key={slug} course={course} />
}
function Lab({ course: s }: { course?: Course }) {
  const plates: Plate[] = s ? atlas[s.slug] : []
  const [index, setIndex] = useState(0)
  const [free, switchMode] = useState(s?.slug === 'vasos' ? 'vessel' : s ? 'life' : 'missions')
  const [run, restart] = useState(0)
  return (
    <div className="workspace-docs min-h-screen bg-slate-50 px-4 pb-16 pt-36 print:p-0">
      <div className="mx-auto max-w-5xl">
        <Link
          to="/docs"
          className="mb-3 inline-flex items-center gap-2 text-sm text-petrol print:hidden"
        >
          <ArrowLeft size={16} />
          Plataforma
        </Link>
        {s && (
          <div className="mb-5 flex flex-wrap gap-2 print:hidden">
            {s.slug === 'vasos' && (
              <Button
                variant={free === 'vessel' ? 'default' : 'outline'}
                onClick={() => switchMode('vessel')}
              >
                Calcular costado e tampos
              </Button>
            )}
            <Button
              variant={free === 'missions' ? 'default' : 'outline'}
              onClick={() => switchMode('missions')}
            >
              Três missões guiadas
            </Button>
            <Button
              variant={free === 'life' ? 'default' : 'outline'}
              onClick={() => switchMode('life')}
            >
              Simular tamanho e vida remanescente
            </Button>
          </div>
        )}
        {free === 'vessel' && <VesselLab />}
        {s && free === 'life' && <LifeLab asset={s.type} />}
        <div hidden={free !== 'missions'}>
          <Exercise
            key={index + '-' + run}
            s={s}
            index={index}
            plate={plates[index]}
            select={setIndex}
            reset={() => restart(run + 1)}
          />
        </div>
      </div>
    </div>
  )
}
function Exercise({
  s,
  index,
  plate: p,
  select,
  reset,
}: {
  s?: Course
  index: number
  plate?: Plate
  select: (i: number) => void
  reset: () => void
}) {
  const v = s ? null : valves[index]
  const exercise = p || v
  const tag = s?.tag || v.tag
  const ref =
    s?.source ||
    ['13.3.6 e 13.5.4.9', '13.3.6 e 13.4.4.7 a 9', '13.3.6 · conferir ativo protegido'][index]
  const [step, set] = useState(0)
  const [answers, pick] = useState<Record<number, string>>({})
  const [checks, toggle] = useState<string[]>([])
  const [active, focus] = useState('')
  const [values, fill] = useState<Record<string, string>>({})
  const [note, write] = useState('')
  const [busy, loading] = useState(false)
  const report = useRef<HTMLElement>(null)
  const items = p
    ? p.points
    : v.after.map((reading, i) => ({
        id: 'A' + (i + 1),
        where: 'Abertura final ' + (i + 1),
        reading,
      }))
  const ids = items.map((x) => x.id)
  const readings = ids.map((id) => n(values[id]))
  const valid = ids.every(
    (id, i) =>
      /^\d+([.,]\d{1,3})?$/.test(values[id] || '') && readings[i] > 0 && readings[i] < 10000,
  )
  const changed = valid && p && items.some((x, i) => Math.abs(x.reading - readings[i]) > 1e-8)
  const worst = valid ? ids[readings.indexOf(Math.min(...readings))] : ''
  const min = Math.min(...readings)
  const critical = p?.target
  const curr = readings[ids.indexOf(critical)]
  const rate = p ? (p.previous - curr) / 2 : 0
  const test = v && band(v.target, v.tol, v.u, readings)
  const low = p ? Math.min(min, p.low) : 0
  const reason = p
    ? low <= p.limit
      ? 'Há leitura no limite ou abaixo dele. Registrar restrição imediata e avaliar o componente.'
      : 'Há margem nos pontos medidos, mas a extensão ou o mecanismo permanece sem comprovação.'
    : v.seat === 'Fuga acima do limite'
      ? 'Reprovar na vedação e segregar.'
      : test.state === 'Dentro da faixa'
        ? 'Abertura e sede atendem aos critérios simulados. Registrar os limites do ensaio.'
        : test.state === 'Inconclusivo'
          ? 'Manter o resultado inconclusivo. Solicitar nova avaliação metrológica.'
          : 'Abertura fora da faixa. Segregar e investigar.'
  const safety = [
    'Confirmei a identidade, o histórico e a edição do procedimento.',
    'Verifiquei as permissões e o isolamento previstos para a simulação.',
    ...(s
      ? s.tour
      : [
          'Conferi bancada, meio, padrão e correções aplicáveis.',
          'Registrei a condição recebida e a referência de comparação.',
        ]),
  ]
  const closing = [
    'Registrei atividade, limitações, responsável e evidências.',
    'Registrei o prazo e a condição de devolução.',
    'Conferi anexos e comuniquei as restrições à operação.',
  ]
  const practice = [
    [
      'Numa comparação com bomba tipo marinheiro, o padrão indica 9,98 bar, com correção +0,02 bar. O manômetro avaliado indica 10,08 bar. Qual é o erro do avaliado?',
      'Referência de 10,00 bar e erro de +0,08 bar.',
      'A bomba é a referência. O erro é +0,10 bar.',
      'Some a correção à indicação do padrão. Subtraia essa referência da indicação avaliada.',
    ],
    [
      'A oficina propõe usar somente a bomba manual de comparação hidráulica e um manômetro para demonstrar o desempenho em vapor. A bancada foi qualificada para esse evento?',
      'Exigir evidência de aptidão para o meio, evento, condições e resposta exigidos.',
      'Aceitar porque o padrão alcança 12 bar.',
      'A faixa do manômetro não comprova a capacidade da bancada.',
    ],
    [
      'O primeiro padrão tem certificado de outra série. Qual é a conduta?',
      'Segregar o padrão com certificado de outra série e substituí-lo por referência válida.',
      'Prosseguir porque a faixa indicada é a mesma.',
      'O certificado precisa identificar o padrão usado.',
    ],
  ][index]
  const choices: Record<number, string[]> = {
    1: [exercise.correct, exercise.wrong],
    2: v
      ? practice.slice(1, 3)
      : [
          'Segregar as leituras desde a última verificação válida e repetir após corrigir o conjunto.',
          'Descontar a diferença de todas as leituras sem investigar.',
        ],
    4: v
      ? [
          test.state,
          ...['Dentro da faixa', 'Fora da faixa', 'Inconclusivo'].filter((x) => x !== test.state),
        ]
      : [fmt(min - p?.limit) + ' mm', fmt(min + p?.limit) + ' mm', fmt(min) + ' mm'],
    5: [
      exercise.action,
      v
        ? 'Ignorar o laudo da sede e emitir com base na média.'
        : 'Assumir que os pontos amostrados representam todo o equipamento.',
    ],
    6: [
      reason,
      v
        ? 'Declarar capacidade de descarga comprovada apenas pela abertura.'
        : 'Liberar todo o ativo pela espessura média.',
    ],
    7: [exercise.proof, 'Uma foto geral sem localização, data ou identificação.'],
  }
  const feedback = [
    '',
    v ? v.risk : p?.why,
    v
      ? practice[3]
      : 'O desvio é +0,09 mm e excede 0,05 mm. É preciso investigar e repetir a série afetada.',
    '',
    v
      ? 'Compare desvio máximo mais e menos U com a tolerância.'
      : 'Subtraia a referência do menor valor, sem arredondar antes da comparação.',
    v ? 'Abertura, vedação e capacidade são verificações independentes.' : p?.more,
    'O parecer deve respeitar o alcance do exame e todas as pendências.',
    'A prova de encerramento precisa responder ao achado inicial.',
  ]
  const complete =
    step === 1
      ? safety.every((t) => checks.includes(t))
      : step === 7
        ? closing.every((t) => checks.includes(t))
        : true
  const can =
    complete &&
    (step !== 3 || (valid && !changed)) &&
    (!choices[step] || answers[step] === choices[step][0])
  function go(k: number) {
    set(k)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }
  const dataLine =
    valid &&
    (p
      ? 'Mínimo inicial em ' +
        worst +
        ' · ' +
        fmt(min) +
        ' − ' +
        fmt(p.limit) +
        ' = ' +
        fmt(min - p.limit) +
        ' mm. Histórico de ' +
        critical +
        ' · (' +
        fmt(p.previous) +
        ' − ' +
        fmt(curr) +
        ') / 2 = ' +
        fmt(rate) +
        ' mm/ano.'
      : 'Maior desvio absoluto ' +
        fmt(test.deviation) +
        ' bar · U = ' +
        fmt(v.u) +
        ' bar · ' +
        test.state +
        '.')
  const more = p
    ? 'Perfil da indicação em ' +
      critical +
      ' · leituras independentes a −10 e +10 mm da origem, no eixo local da varredura. ' +
      fmt(p.now + 0.1) +
      ' e ' +
      fmt(p.low) +
      ' mm. Menor margem após ampliação ' +
      fmt(low - p.limit) +
      ' mm. Não atribua o histórico do centro à leitura vizinha.'
    : 'Sede · ' + v.seat + '. Resultados de abertura não comprovam vazão de alívio.'
  const instr = v
    ? practice[0]
    : 'O bloco mede 8,00 mm. Na verificação final o aparelho indicou 8,09 mm. A aula admite desvio absoluto de até 0,05 mm. Como tratar a série?'
  const resolve = v
    ? 'Padrão P-02 com identificação conferida, certificado vigente e faixa compatível. Os valores são corrigidos.'
    : 'Conjunto UT-02 verificado novamente, indicação de 8,01 mm no bloco de 8,00 mm. Leituras repetidas com sinal de fundo identificado.'
  const limits = p
    ? 'Referência de triagem da região estudada · ' +
      fmt(p.limit) +
      ' mm. Limites reais dependem do componente e do memorial.'
    : 'Recebida a ' +
      fmt(v.before) +
      ' bar. Referência de bancada ' +
      fmt(v.target) +
      ' bar, tolerância ±' +
      fmt(v.tol) +
      ' bar, U = ' +
      fmt(v.u) +
      ' bar.'
  const responsibility = v
    ? 'Oficina e responsável técnico · antes da emissão definitiva e da reinstalação.'
    : 'PLH da inspeção e manutenção · tratar antes da decisão de retorno. Registrar a condição no ato e definir a próxima data após a avaliação.'
  const allCases = p ? atlas[s.slug] : valves
  const choose = choices[step]
  const order = choose && [
    ...choose.slice((step + index) % choose.length),
    ...choose.slice(0, (step + index) % choose.length),
  ]
  const chart = p && (
    <MapDrawing
      plate={p}
      active={step >= 4 ? worst : active}
      focus={
        step === 3
          ? (id) => {
              focus(id)
              document.getElementById('ut-' + id)?.focus()
            }
          : undefined
      }
    />
  )
  return (
    <>
      <div className="mb-4 print:hidden">
        <div className="flex flex-wrap justify-between gap-2">
          <b className="overline text-petrol">
            {s?.type || 'Válvula de segurança'} · {tag} · Caso {index + 1}
          </b>
          <span className="text-sm">
            {step + 1} de 9 · {steps[step]}
          </span>
        </div>
        <div className="mt-3 flex gap-1">
          {steps.map((x, i) => (
            <button
              aria-label={x}
              disabled={i > step}
              onClick={() => go(i)}
              key={x}
              className={'h-2 flex-1 rounded-full ' + (i <= step ? 'bg-petrol' : 'bg-slate-200')}
            />
          ))}
        </div>
      </div>
      <section className="rounded-2xl border bg-white p-5 shadow-sm sm:p-7 print:shadow-none">
        <h1 className="mb-4 font-display text-2xl font-bold text-navy print:hidden">
          {step === 0 ? 'Escolha sua missão' : steps[step] + ' · ' + exercise.mission}
        </h1>
        {step === 0 && (
          <>
            <div className="mb-6 grid gap-3 sm:grid-cols-3">
              {allCases.map((x, i) => (
                <button
                  key={x.mission}
                  aria-pressed={index === i}
                  onClick={() => select(i)}
                  className={
                    'rounded-xl border p-4 text-left font-semibold ' +
                    (index === i ? 'border-petrol bg-teal-50 text-petrol' : 'hover:bg-slate-50')
                  }
                >
                  <small className="block">CASO 0{i + 1}</small>
                  {x.mission}
                </button>
              ))}
            </div>
            <div className="grid items-center gap-6 sm:grid-cols-2">
              <div>{p ? chart : <ValveDrawing />}</div>
              <div>
                <h2 className="mb-2 text-lg font-bold">{s?.name || 'Bancada de verificação'}</h2>
                <p>{s?.scope || v.risk}</p>
                <p className="mt-3 rounded-lg bg-amber-50 p-3">{exercise.story}</p>
              </div>
            </div>
            <details className="mt-4 rounded-lg border p-3 text-sm">
              <summary className="font-semibold text-petrol cursor-pointer">
                Consultar o roteiro e as normas
              </summary>
              <p className="my-2">
                NR-13 de 2022 · {ref}.{' '}
                {s
                  ? {
                      vasos: 'ASME VIII-1 e II · API 510 e RP 572',
                      caldeiras: 'ASME I e II · NBIC Parte 2',
                      tubulacoes: 'ASME B31.3 · API 570 e RP 574',
                      tanques: 'API 650, 653 e RP 575',
                    }[s.slug]
                  : 'ASME I ou VIII conforme serviço, II para materiais e XIII quando aplicável · API RP 576 e 527'}
                . Confira edição e escopo. Os critérios numéricos são didáticos.
              </p>
              <a
                download
                className="underline"
                href={'/caderno-' + (s?.slug || 'valvulas') + '.pdf?ed=04'}
              >
                Apostila · caso a partir da página {(s ? 65 : 41) + 3 * index}
              </a>
            </details>
            <p className="mt-5 text-sm">
              Você assume o papel do PLH. Conduza a análise, documente as limitações e escolha a
              disposição. Todos os dados são fictícios. Nenhuma intervenção real é solicitada.
            </p>
          </>
        )}
        {step === 1 && (
          <>
            <p>{exercise.story}</p>
            <p className="my-3 rounded-xl bg-amber-50 p-3">{s?.risk || v.risk}</p>
          </>
        )}
        {step === 2 && (
          <>
            <p>{instr}</p>
            {v && <Comparator />}
          </>
        )}
        {step === 3 && (
          <>
            <p>{resolve}</p>
            <div className="mt-4 grid items-start gap-5 md:grid-cols-2">
              <div className="md:sticky md:top-36">
                {p ? chart : <ValveDrawing />}
                <p className="mt-3 text-sm">{p?.origin || v.story}</p>
                <p className="my-3 rounded-lg bg-blue-50 p-3 text-sm">{limits}</p>
                <p className="text-sm">
                  {p
                    ? 'Clique no desenho para localizar o campo. Altere uma leitura para investigar outro resultado.'
                    : 'Informe as três aberturas finais do boletim em bar.'}
                </p>
              </div>
              <div>
                <Button
                  variant="outline"
                  onClick={() => {
                    fill(Object.fromEntries(items.map((x) => [x.id, fmt(x.reading)])))
                    pick({ ...answers, 4: '', 5: '', 6: '', 7: '' })
                  }}
                >
                  {p ? 'Carregar leituras do caso' : 'Carregar leituras da bancada'}
                </Button>
                {items.map((x) => (
                  <label
                    className={
                      'flex items-center gap-2 border-b px-2 py-2 text-sm ' +
                      (active === x.id ? 'bg-teal-50' : '')
                    }
                    key={x.id}
                  >
                    <b>{x.id}</b>
                    <span className="flex-1">{x.where}</span>
                    <input
                      className="w-20 rounded-lg border p-2"
                      inputMode="decimal"
                      aria-label={'Medida ' + x.id}
                      id={'ut-' + x.id}
                      onFocus={() => focus(x.id)}
                      value={values[x.id] || ''}
                      onChange={(e) => {
                        fill({ ...values, [x.id]: e.target.value })
                        pick({ ...answers, 4: '', 5: '', 6: '', 7: '' })
                      }}
                    />
                  </label>
                ))}
                {changed && (
                  <p className="mt-3 text-sm text-amber-800">
                    Há divergência com o boletim do caso. Confira{' '}
                    {items
                      .filter((x, i) => Math.abs(x.reading - readings[i]) > 1e-8)
                      .map((x) => x.id + ' (' + fmt(x.reading) + ' mm)')
                      .join(', ')}
                    . A ampliação e o histórico desta missão usam a série original.
                  </p>
                )}
                {!valid && (
                  <p className="mt-2 text-sm text-orange-900">
                    Complete a série com valores positivos menores que 10.000 e até três casas
                    decimais.
                  </p>
                )}
              </div>
            </div>
          </>
        )}
        {step === 4 && (
          <>
            <p className="mb-3">{limits}</p>
            {p ? (
              <>
                <div className="mx-auto max-w-lg">{chart}</div>
                <p>
                  Menor leitura em {worst} · {fmt(min)} mm. Qual a margem desse ponto?
                </p>
              </>
            ) : (
              <p>
                Maior desvio absoluto {fmt(test.deviation)} bar. Aceite na aula se desvio + U ≤
                tolerância. Fora se desvio − U superar a tolerância. Na interseção, registre
                inconclusivo.
              </p>
            )}
          </>
        )}
        {step === 5 && (
          <>
            <p className="mb-3">{dataLine}</p>
            <p className="rounded-xl bg-amber-50 p-4">{more}</p>
            <p className="mt-3">{exercise.story} Como investigar?</p>
          </>
        )}
        {step === 6 && (
          <>
            <p>{more}</p>
            <p className="mt-4">Qual parecer os dados sustentam?</p>
          </>
        )}
        {step === 7 && (
          <>
            <p>{reason}</p>
            <p className="my-3 font-semibold">{responsibility}</p>
          </>
        )}
        {(step === 1 ? safety : step === 7 ? closing : []).map((t) => (
          <label key={t} className="my-3 flex gap-3 rounded-lg bg-slate-50 p-3 text-sm">
            <input
              type="checkbox"
              checked={checks.includes(t)}
              onChange={(e) =>
                toggle(e.target.checked ? [...checks, t] : checks.filter((x) => x !== t))
              }
            />
            {t}
          </label>
        ))}
        {choose && (
          <>
            <h2 className="mt-5 font-bold">
              {step === 7
                ? 'Que evidência exigir para encerrar a ação?'
                : 'Escolha a conduta ou o resultado'}
            </h2>
            {order.map((t) => (
              <button
                key={t}
                aria-pressed={answers[step] === t}
                className={
                  'mt-2 block w-full rounded-lg border p-3 text-left ' +
                  (answers[step] === t ? 'border-petrol bg-teal-50' : 'hover:bg-slate-50')
                }
                onClick={() => pick({ ...answers, [step]: t })}
              >
                {t}
              </button>
            ))}
            {answers[step] && (
              <p role="status" className="mt-3 font-medium text-petrol">
                {answers[step] === choose[0] ? 'Correto. ' : 'Reveja a escolha. '}
                {feedback[step]}
              </p>
            )}
          </>
        )}
        {step === 7 && (
          <label className="mt-5 block font-semibold">
            Observação para o relatório (opcional)
            <textarea
              className="mt-2 w-full rounded border p-3 font-normal"
              value={note}
              onChange={(e) => write(e.target.value)}
            />
          </label>
        )}
        {step === 8 && (
          <>
            <div className="flex flex-wrap gap-3 print:hidden">
              <Button
                disabled={busy}
                onClick={async () => {
                  loading(true)
                  try {
                    await (
                      await import('@/features/docs/pdf')
                    ).pdf(report.current!, { simulation: tag + '-' + (index + 1) })
                  } catch {
                    toast.error('Falha no PDF. Tente novamente.')
                  } finally {
                    loading(false)
                  }
                }}
              >
                <Download />
                Baixar PDF da simulação
              </Button>
              <Button variant="outline" onClick={reset}>
                <RotateCcw />
                Outros casos
              </Button>
              <Button asChild variant="secondary">
                <Link to="/docs">Trocar equipamento</Link>
              </Button>
            </div>
            <article className="paper" ref={report}>
              <b>SIMULAÇÃO · DADOS FICTÍCIOS · SEM VALIDADE TÉCNICA</b>
              <h1>
                {tag} · {exercise.mission}
              </h1>
              <p>{s?.scope || v.story}</p>
              <h2>Plano e constatações</h2>
              {p && <p>{p.story}</p>}
              <p>{exercise.correct}</p>
              {safety.map((t) => (
                <p key={t}>{t}</p>
              ))}
              <h2>Controle metrológico</h2>
              <p>
                {v && practice[0]} {choices[2][0]} {resolve}
              </p>
              <p>{limits}</p>
              {p && (
                <>
                  <p>{p.origin} Croqui sem escala.</p>
                  {chart}
                </>
              )}
              <h2>Registros em {p ? 'mm' : 'bar'}</h2>
              {items.map((x, i) => (
                <p key={x.id}>
                  {x.id} · {x.where} · {fmt(readings[i])}{' '}
                  {p
                    ? 'mm' +
                      (x.id === critical ? ' · margem ' + fmt(readings[i] - p.limit) + ' mm' : '')
                    : 'bar'}
                </p>
              ))}
              <h2>Confirmação e parecer</h2>
              <p>{dataLine}</p>
              <p>{more}</p>
              <p>
                {exercise.action} {reason}
              </p>
              <h2>Plano de ação</h2>
              <p>
                {responsibility} Evidência exigida · {exercise.proof}
              </p>
              <p>{note}</p>
              <p>
                NR-13 retificada de 2022 · {ref}. Referências de aula. Sem autorização de operação
                ou certificado real.
              </p>
            </article>
          </>
        )}
        <div className="mt-6 flex flex-wrap justify-between gap-3 border-t pt-4 print:hidden">
          {step > 0 ? (
            <Button variant="outline" onClick={() => go(step - 1)}>
              Voltar
            </Button>
          ) : (
            <span />
          )}
          {step < 8 && (
            <Button disabled={!can} onClick={() => go(step + 1)}>
              {
                [
                  'Começar inspeção',
                  'Verificar instrumento',
                  'Ir para medições',
                  'Comparar',
                  'Confirmar achado',
                  'Emitir parecer',
                  'Definir ações',
                  'Gerar relatório',
                ][step]
              }
              <ArrowRight />
            </Button>
          )}
        </div>
      </section>
      <p className="mt-3 text-sm text-slate-600 print:hidden">
        NR-13 · {ref}. Exercício autoral, sem escala ou limites universais. Use o procedimento
        aprovado para cada ativo.
      </p>
    </>
  )
}
