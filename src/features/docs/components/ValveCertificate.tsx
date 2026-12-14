import { Comparator } from './Comparator'
import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import { AttachmentIndex, FileBox, listFiles } from '../attachments'
import { batch, fixed, stages, menus } from '../valve'
import type { Report } from '../types'
import { n } from '../engineering'
import { band } from '../valveCases'
import { validCnpj } from '../review'
import { Fields, Picture } from './DocsStepFields'

const titles = [
  'Identificação',
  'Válvula e serviço',
  'Bancada e leituras',
  'Vedação e parecer',
  'Certificado',
]
const tips = [
  'Identifique o laboratório e a unidade atendida. Início e fim correspondem à execução do serviço.',
  'Copie os dados da placa e confira a ordem de serviço. O ajuste em serviço pode diferir do alvo corrigido de bancada.',
  'Use uma única unidade e referência. Informe valores corrigidos, com a mesma incerteza expandida válida para toda a série. Complete as referências com edição, item, número de série e fonte.',
  'Avalie a sede pelo método aplicável. Registre a fuga e as condições. Explique limitações e o destino da peça. O certificado não comprova capacidade de descarga nem autoriza a instalação.',
]
export function ValveCertificate({
  data,
  field,
  files,
  templates,
  leave,
}: {
  data: Report
  field: (k: string, v: string) => void
  files: (company: boolean) => ReactNode
  templates: ReactNode
  leave: () => void
}) {
  const [i, set] = useState(0)
  const [checked, approve] = useState<Report | null>(null)
  const f = data.fields
  const attachments = listFiles(data)
  const [target, tol, u, before, ...after] = batch.map((k) => n(f[k]))
  const valid =
    [target, tol, u, before, ...after, n(f['Fator k'])].every((x) => Number.isFinite(x) && x > 0) &&
    tol < target
  const value = (num: number) =>
    num.toLocaleString('pt-BR', { maximumFractionDigits: 10, useGrouping: false }) +
    ' ' +
    (f['Unidade da série'] || '')
  const result = (readings: number[]) => {
    const { deviation, state } = band(target, tol, u, readings)
    return state + ' · maior desvio absoluto de ' + value(deviation)
  }
  const decision = (
    <div className="my-3 rounded-xl bg-teal-50 p-4 text-sm">
      <h3>Regra de decisão para abertura</h3>
      <p>
        Modelo para tolerância simétrica e três leituras finais. Use apenas se a regra estiver
        acordada. Cada intervalo de leitura ± U deve caber na faixa. Um intervalo totalmente externo
        reprova a série. Nos demais casos de sobreposição parcial o resultado é inconclusivo.
      </p>
      {valid ? (
        <>
          <p>
            Faixa de {value(target - tol)} a {value(target + tol)}
          </p>
          <p>Como recebida · {result([before])}</p>
          <p>Série final · {result(after)}</p>
        </>
      ) : (
        <p>Informe alvo, tolerância menor que o alvo, U, fator k e quatro leituras positivas.</p>
      )}
    </div>
  )
  const errors = stages.map((keys) =>
    keys.filter((k) => !f[k]?.trim() || (fixed[k] && !fixed[k].includes(f[k]))),
  )
  for (const k of ['CNPJ do cliente', 'CNPJ da emissora'])
    if (f[k] && !validCnpj(f[k])) errors[0].push('Validar ' + k)
  if (f.Início > f.Fim || f.Fim > f['Data de emissão']) errors[0].push('Conferir cronologia')
  if (!valid) errors[2].push('Revisar série numérica')
  if (
    f.Disposição === fixed.Disposição[0] &&
    (band(target, tol, u, after).state !== 'Dentro da faixa' ||
      f.Vedação !== 'Atende' ||
      f['Método de vedação'] === 'Fora do escopo')
  )
    errors[3].push('Parecer incompatível com a abertura ou a vedação')
  if ((f['Método de vedação'] === 'Fora do escopo') !== (f.Vedação === 'Não ensaiada'))
    errors[3].push('Revisar escopo da vedação')
  for (const k of [
    'Padrão / série',
    'Bancada / ID',
    'Fonte de pressão / ID',
    'Procedimento, edição e item',
  ])
    if (menus[k].includes(f[k])) errors[2].push('Complete a identificação · ' + k)
  if (menus['Método de vedação'].slice(0, 3).includes(f['Método de vedação']))
    errors[3].push('Complete método e edição da vedação')
  const ready = !errors.flat().length && checked === data
  const go = (j: number) => {
    set(j)
    window.scrollTo(0, 0)
  }
  const file = (title: string) => (
    <FileBox key={title} title={title} raw={f.pdf} save={(v) => field('pdf', v)} />
  )
  async function download(pdf: boolean) {
    const root = document.querySelector<HTMLElement>('.paper')!
    try {
      if (pdf)
        await (await import('../pdf')).pdf(root, { ready, files: attachments, certificate: true })
      else await (await import('../word')).word(root)
    } catch {
      toast.error('Falha ao exportar. Verifique os anexos e as imagens.')
    }
  }
  return (
    <div className="workspace-docs min-h-screen bg-slate-50 px-4 pb-16 pt-36 print:p-0">
      <div className="mx-auto max-w-4xl">
        <div className="print:hidden">
          <div className="flex flex-wrap justify-between gap-3 text-sm font-bold text-petrol">
            <Link to="/docs">← Plataforma</Link>
            <button onClick={leave}>Trocar equipamento</button>
          </div>
          <h1 className="mt-4 text-2xl font-bold text-navy">Certificado de válvula de segurança</h1>
          <p className="my-2 text-sm">
            Registro local de calibração e verificação em bancada. Sem declaração de acreditação.
          </p>
          {templates}
          <details>
            <summary className="cursor-pointer text-petrol">Abrir ou salvar rascunho</summary>
            {files(false)}
          </details>
          <nav className="my-5 flex flex-wrap gap-2">
            {titles.map((t, j) => (
              <button
                key={t}
                aria-current={i === j ? 'step' : undefined}
                className={
                  'rounded-lg border p-2 text-sm font-semibold ' +
                  (i === j ? 'bg-petrol text-white' : 'bg-white')
                }
                onClick={() => go(j)}
              >
                {j + 1} · {t}
              </button>
            ))}
          </nav>
        </div>
        <section className="rounded-xl border bg-white p-5 print:border-0 print:p-0">
          {i < 4 ? (
            <>
              <p className="mb-4 rounded-lg bg-slate-50 p-3 text-sm">{tips[i]}</p>
              {i === 0 && (
                <>
                  <details>
                    <summary>Perfil da emissora</summary>
                    {files(true)}
                  </details>
                  <Picture logo value={f.imagem} change={(v) => field('imagem', v)} />
                </>
              )}
              {i === 2 && <Comparator />}
              <Fields keysList={stages[i]} values={f} change={field} />
              {i === 1 && (
                <>
                  {file('Certificado anterior')}
                  {file('Ordem de serviço e placa')}
                </>
              )}
              {i === 2 && (
                <>
                  {decision}
                  {file('Certificado do padrão')}
                  {file('Boletim e incerteza')}
                </>
              )}
              {i === 3 && (
                <>
                  {decision}
                  {file('Ensaio de vedação')}
                  <Picture
                    value={f['Foto da válvula']}
                    change={(v) => field('Foto da válvula', v)}
                  />
                </>
              )}
              <div className="mt-6 flex justify-between">
                <Button variant="outline" onClick={() => go(i - 1)} disabled={!i}>
                  Anterior
                </Button>
                <Button onClick={() => go(i + 1)}>
                  {i === 3 ? 'Revisar certificado' : 'Próxima'}
                </Button>
              </div>
            </>
          ) : (
            <>
              <div className="mb-6 space-y-3 print:hidden">
                {errors.flat().length ? (
                  <>
                    {errors.map(
                      (e, j) =>
                        !!e.length && (
                          <button
                            key={j}
                            className="block w-full rounded-lg bg-amber-50 p-3 text-left text-sm"
                            onClick={() => go(j)}
                          >
                            <b>{titles[j]} · Corrigir</b> {e.join(' · ')}
                          </button>
                        ),
                    )}
                  </>
                ) : (
                  <label className="block">
                    <input
                      type="checkbox"
                      checked={ready}
                      onChange={(e) => approve(e.target.checked ? data : null)}
                    />{' '}
                    Revisei dados, escopo, certificados, regra acordada, incerteza e decisão.
                    Preparar para assinatura.
                  </label>
                )}
                <Button onClick={() => download(true)}>Baixar PDF</Button>{' '}
                <Button variant="outline" onClick={() => download(false)}>
                  Baixar Word
                </Button>
              </div>
              <article
                className="paper"
                data-valve="true"
                data-footer={[f['Empresa emissora'], f['Nº do certificado'], f.Revisão, f.Tag].join(
                  ' / ',
                )}
              >
                {f.imagem && <img src={f.imagem} alt="Logo" />}
                <strong>{f['Empresa emissora']}</strong>
                <h1>Certificado de calibração e verificação de válvula de segurança</h1>
                <b>{ready ? 'PARA ASSINATURA' : 'MINUTA • PENDENTE DE REVISÃO'}</b>
                {stages.map((keys, j) => (
                  <div key={j}>
                    <h2>{titles[j]}</h2>
                    {keys
                      .filter((k) => f[k])
                      .map((k) => (
                        <p key={k}>
                          <strong>{k}</strong> —{' '}
                          {['Início', 'Fim', 'Data de emissão'].includes(k)
                            ? f[k].split('-').reverse().join('/')
                            : f[k]}
                        </p>
                      ))}
                    {j === 2 && decision}
                    {j === 3 && f['Foto da válvula'] && (
                      <img src={f['Foto da válvula']} alt="Válvula e lacre" />
                    )}
                  </div>
                ))}
                <p>
                  Resultados restritos ao item e às condições ensaiadas. Sem certificação de
                  capacidade de descarga ou autorização de retorno ao serviço.
                </p>
                <AttachmentIndex files={attachments} />
                <h2>Assinaturas</h2>
                {['Executor e qualificação', 'Responsável técnico'].map((k) => (
                  <div className="pt-12" key={k}>
                    ___________________________
                    <br />
                    {k} · {f[k]}
                  </div>
                ))}
              </article>
            </>
          )}
        </section>
      </div>
    </div>
  )
}
