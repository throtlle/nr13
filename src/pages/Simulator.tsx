import { useRef, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Download, RotateCcw } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Mascot } from '@/components/Mascot'
import { EquipmentArt } from '@/features/docs/components/EquipmentArt'
import { scenarios, evaluateExercise } from '@/features/docs/training'
import { fmt, n } from '@/features/docs/engineering'
import '@/features/docs/components/report.css'

const steps = [
  'Conheça o equipamento',
  'Planeje a inspeção',
  'Registre as espessuras',
  'Interprete o resultado',
  'Relatório da simulação',
]
type Case = (typeof scenarios)[number]
export default function Simulator() {
  const { slug } = useParams()
  const item = scenarios.find((x) => x.slug === slug)
  return item ? <Exercise key={slug} item={item} /> : <Navigate replace to="/docs" />
}

function Exercise({ item: s }: { item: Case }) {
  const initial = () => s.spots.map(([, v]) => fmt(v))
  const [step, setStep] = useState(0)
  const [checked, setChecked] = useState(false)
  const [answer, setAnswer] = useState(-1)
  const [values, setValues] = useState(initial)
  const [decision, setDecision] = useState(-1)
  const [busy, setBusy] = useState(false)
  const sheet = useRef<HTMLElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const result = evaluateExercise(s, values)
  const blocked = [false, !checked || answer !== s.right, !result, decision !== 1, true][step]
  function go(next: number) {
    setStep(next)
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true })
      window.scrollTo({ top: 0, behavior: 'instant' })
    })
  }
  function options(labels: string[], selected: number, choose: (i: number) => void) {
    return (
      <div className="mt-3 grid gap-2">
        {labels.map((v, i) => (
          <button
            key={v}
            aria-pressed={selected === i}
            className={
              'rounded-xl border p-3 text-left text-sm font-medium ' +
              (selected === i ? 'border-petrol bg-teal-50 text-petrol' : 'hover:bg-slate-50')
            }
            onClick={() => choose(i)}
          >
            {v}
          </button>
        ))}
      </div>
    )
  }
  const figure = <EquipmentArt item={s} labels marked={step >= 3 ? result?.worst : []} />
  const limit = fmt(s.limit)
  const reference =
    'NR-13, texto retificado de 2022 · itens 13.2, 13.3 e ' +
    s.source +
    ' para o conteúdo do relatório. Confira a vigência. As posições e os limites são fictícios.'
  const safe =
    'Confirme a liberação da área, o isolamento das energias e as permissões aplicáveis. Pare se as condições mudarem.'
  const measurement =
    'Ultrassom simulado · conjunto UT-02. Confira a sonda e o bloco de referência antes e depois da série. Repita sinais instáveis e registre limitações.'
  return (
    <div className="workspace-docs min-h-screen bg-slate-50 px-4 pb-16 pt-36 print:p-0">
      <div className="mx-auto max-w-4xl">
        <div className="mb-5 print:hidden">
          <Link
            className="inline-flex items-center gap-2 text-sm text-petrol hover:underline"
            to="/docs"
          >
            <ArrowLeft size={16} />
            Plataforma
          </Link>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
            <p className="overline text-petrol">
              Simulação · {s.tag} · {s.type}
            </p>
            <span className="text-sm">Etapa {step + 1} de 5</span>
          </div>
          <div className="mt-3 flex gap-1">
            {steps.map((v, i) => (
              <div
                key={v}
                className={
                  'h-1.5 flex-1 rounded-full ' + (i <= step ? 'bg-petrol' : 'bg-slate-200')
                }
              />
            ))}
          </div>
        </div>
        <section className="rounded-2xl border bg-white p-5 shadow-sm sm:p-8 print:shadow-none">
          <h1
            tabIndex={-1}
            ref={heading}
            className="mb-5 font-display text-2xl font-bold text-navy outline-none print:hidden"
          >
            {steps[step]}
          </h1>
          {step === 0 && (
            <>
              <div className="grid items-center gap-5 sm:grid-cols-2">
                <div className="rounded-xl bg-[#e8f2f6] p-4">
                  <EquipmentArt item={s} />
                </div>
                <div>
                  <h2 className="mb-2 text-xl font-semibold">{s.name}</h2>
                  <p className="leading-7">{s.scope}</p>
                </div>
              </div>
              <div className="mt-6 flex items-center gap-3 rounded-xl bg-slate-50 p-4">
                <Mascot className="hidden w-24 sm:block" />
                <p>
                  <strong>Sua missão</strong>
                  <br />
                  Simule uma inspeção periódica. Compare quatro leituras, avalie o achado e prepare
                  um relatório de treinamento. Use somente dados fictícios.
                </p>
              </div>
            </>
          )}
          {step === 1 && (
            <>
              <p className="rounded-lg bg-amber-50 p-4 text-sm leading-6">
                {safe} {s.risk}
              </p>
              <ol className="my-5 space-y-3">
                {s.tour.map((v, i) => (
                  <li key={v} className="flex gap-3">
                    <span className="font-bold text-petrol">0{i + 1}</span>
                    {v}
                  </li>
                ))}
              </ol>
              <label className="mb-6 flex items-center gap-3 text-sm font-semibold">
                <input
                  type="checkbox"
                  className="size-5 shrink-0 accent-petrol"
                  checked={checked}
                  onChange={(e) => setChecked(e.target.checked)}
                />
                Considerei os riscos e a liberação no exercício.
              </label>
              <h2 className="font-bold">{s.question}</h2>
              {options(s.answers, answer, setAnswer)}
              {answer >= 0 && (
                <p role="status" className="mt-3 text-sm">
                  <b>{answer === s.right ? 'Correto. ' : 'Tente novamente. '}</b>
                  {s.reason}
                </p>
              )}
            </>
          )}
          {step === 2 && (
            <>
              <p className="mb-5 text-sm leading-6">{measurement}</p>
              <div className="grid items-start gap-6 md:grid-cols-2">
                <div>
                  <div className="rounded-xl bg-slate-100 p-3">{figure}</div>
                  <p className="mt-2 text-sm">{s.position}</p>
                  <p className="mt-4 rounded-lg bg-amber-50 p-3 text-sm">
                    <b>Achado visual</b> · {s.finding}
                  </p>
                </div>
                <div>
                  <p className="mb-2 text-sm">
                    Altere as leituras em mm. Referência didática para os quatro pontos ·{' '}
                    <b>{limit} mm</b>
                  </p>
                  {s.spots.map(([label], i) => (
                    <label className="flex items-center gap-2 border-b py-2 text-sm" key={label}>
                      <b>{'ABCD'[i]}</b>
                      <span className="flex-1">{label}</span>
                      <input
                        className="w-20 rounded-lg border px-2 py-2 text-base"
                        aria-label={'Medida ' + 'ABCD'[i] + ' (mm)'}
                        inputMode="decimal"
                        value={values[i]}
                        onChange={(e) => {
                          setDecision(-1)
                          setValues(values.map((v, j) => (j === i ? e.target.value : v)))
                        }}
                      />
                    </label>
                  ))}
                  <button
                    className="mt-3 text-sm text-petrol underline"
                    onClick={() => {
                      setValues(initial())
                      setDecision(-1)
                    }}
                  >
                    Restaurar leituras do caso
                  </button>
                  {!result && (
                    <p className="mt-3 text-sm text-red-700" role="alert">
                      Preencha as quatro leituras com valores de 0,01 a 999 mm, com até três casas
                      decimais.
                    </p>
                  )}
                </div>
              </div>
            </>
          )}
          {step === 3 && result && (
            <>
              <div className="grid items-center gap-6 sm:grid-cols-2">
                <div className="rounded-xl bg-slate-50 p-4">
                  {figure}
                  <p className="text-center text-sm">Em laranja, a menor espessura.</p>
                </div>
                <div>
                  <p className="text-sm font-semibold">Menor margem · {result.worst.join(', ')}</p>
                  <p className="my-1 text-2xl font-bold text-petrol">{result.formula}</p>
                  <p className="text-sm">Margem = medida menos referência.</p>
                  <p className="mt-3 text-sm">Taxa de perda no ponto {result.history}</p>
                </div>
              </div>
              <p className="my-4 rounded-lg bg-slate-50 p-4">
                {result.conclusion} {s.finding}
              </p>
              <h2 className="font-bold">Como encerrar essa etapa?</h2>
              {options(
                [
                  'Liberar a operação pela média das quatro leituras',
                  s.action + ' Encaminhar ao profissional habilitado.',
                ],
                decision,
                setDecision,
              )}
              {decision >= 0 && (
                <p role="status" className="mt-3 text-sm">
                  {decision === 1
                    ? 'Correto. Registre a limitação e encaminhe os achados ao responsável.'
                    : 'A média pode esconder perda localizada. Revise a menor margem e o achado visual.'}
                </p>
              )}
            </>
          )}
          {step === 4 && result && (
            <>
              <div className="flex flex-wrap gap-3 print:hidden">
                <Button
                  disabled={busy}
                  onClick={async () => {
                    setBusy(true)
                    try {
                      await (
                        await import('@/features/docs/pdf')
                      ).pdf(sheet.current!, { simulation: s.tag })
                    } catch {
                      toast.error('Não foi possível gerar o PDF. Tente novamente.')
                    } finally {
                      setBusy(false)
                    }
                  }}
                >
                  <Download />
                  {busy ? 'Preparando…' : 'Baixar PDF da simulação'}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setValues(initial())
                    setDecision(-1)
                    setAnswer(-1)
                    setChecked(false)
                    go(0)
                  }}
                >
                  <RotateCcw />
                  Recomeçar
                </Button>
                <Button asChild variant="secondary">
                  <Link to="/docs">Trocar equipamento</Link>
                </Button>
              </div>
              <article className="paper" ref={sheet}>
                <b>SIMULAÇÃO · DADOS FICTÍCIOS · SEM VALIDADE TÉCNICA</b>
                <h1>
                  {s.tag} · {s.name}
                </h1>
                <p>Inspeção periódica simulada · {s.scope}</p>
                <h2>Planejamento e percurso</h2>
                <p>
                  {safe} {s.risk}
                </p>
                {s.tour.map((v, i) => (
                  <p key={v}>
                    {i + 1}. {v}
                  </p>
                ))}
                <p>{s.reason}</p>
                <h2>Medições de espessura</h2>
                <p>{measurement}</p>
                <p>{s.position} Croqui sem escala.</p>
                <div className="mx-auto max-w-sm">{figure}</div>
                {s.spots.map(([v], i) => (
                  <p key={v}>
                    {'ABCD'[i]} · {v} · Medida {fmt(n(values[i]))} mm · Margem{' '}
                    {fmt(n(values[i]) - s.limit)} mm
                  </p>
                ))}
                <h2>Resultado e encaminhamento</h2>
                <p>
                  Menor margem em {result.worst.join(', ')} · medida menos referência ·{' '}
                  {result.formula}.
                </p>
                <p>Taxa de perda no ponto {result.history}</p>
                <p>
                  Achado simulado · {s.finding} {result.conclusion}
                </p>
                <p>{s.action} Encaminhar ao PLH. Não autoriza operação.</p>
                <p>{reference}</p>
              </article>
            </>
          )}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t pt-5 print:hidden">
            {step > 0 ? (
              <Button variant="outline" onClick={() => go(step - 1)}>
                Voltar
              </Button>
            ) : (
              <span className="text-xs text-slate-500">Treinamento sem validade técnica</span>
            )}
            {step < 4 && (
              <Button disabled={blocked} onClick={() => go(step + 1)}>
                {['Começar inspeção', 'Ir para medições', 'Ver resultado', 'Gerar relatório'][step]}
                <ArrowRight />
              </Button>
            )}
          </div>
        </section>
        <p className="mt-4 text-sm text-slate-600 print:hidden">{reference}</p>
      </div>
    </div>
  )
}
