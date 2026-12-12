import { Analysis, books } from './Analysis'
import { local, params, point, equipment } from '../engineering'
import { toast } from 'sonner'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Quick } from './Quick'
import { Fields, Picture } from './DocsStepFields'
import { useReport } from '../DocsContext'
import { useUnsavedGuard } from '../useUnsavedGuard'
import { columns, groups, models, DOCS_STEPS, type Section } from '../types'
import './report.css'

const sections: Section[][] = [
  [],
  [],
  [],
  ['Instrumentos', 'Verificações', 'Ensaios', 'Dispositivos'],
  ['Pontos'],
  ['Evidências'],
  [],
  [],
]
const title = 'Relatório de inspeção'
export function DocsGenerator() {
  const [password, setPassword] = useState('')
  const { data, field, rows, save, open, resetType } = useReport()
  const { fields: f, rows: lists } = data
  const [step, setStep] = useState(0)
  const [appendix, setAppendix] = useState(false)
  function changeField(k: string, v: string) {
    if (k === 'Equipamento' && model && v !== f.Equipamento) {
      if (!confirm('Mudar de equipamento? Os dados técnicos e medições atuais serão descartados.'))
        return
      resetType(v)
      return
    }
    field(k, v)
  }
  const i = step - 1
  const model = models[f.Equipamento as keyof typeof models]
  const keys = groups.map((g, j) => (j === 2 && model ? [...g, ...model.slice(0, -1)] : g))
  const dirty = Object.keys(f).length > 0 || Object.values(lists).some((l) => l.length)
  useUnsavedGuard(dirty)
  function go(n: number) {
    setStep(n)
    requestAnimationFrame(() => {
      const heading = document.getElementById('step-heading')
      heading?.focus({ preventScroll: true })
      heading?.scrollIntoView({ block: 'start' })
    })
  }
  const issues = keys.flat().filter((k) => !f[k]?.trim())
  if (
    f.Equipamento &&
    lists.Pontos?.some(
      (r) => r['Modelo de cálculo'] && r['Modelo de cálculo'] !== 'Memorial externo',
    )
  )
    issues.push('Validar equações e hipóteses com o PLH')
  if (f.Início > f.Fim) issues.push('Fim anterior ao início')
  for (const section of Object.keys(columns) as Section[]) {
    const items = lists[section] ?? []
    if (!items.length) issues.push(section + ' sem registros • justificar se inaplicável')
    items.forEach((r, j) => {
      if (section === 'Pontos') {
        const result = point(f, r, j)
        issues.push(...result.alerts.map((s) => result.id + ' • ' + s))
        if (
          !r['ID do ponto'] ||
          !r['Componente e coordenadas'] ||
          !r['Instrumento / ID'] ||
          !r['Fonte e observação']
        )
          issues.push('Conferir identificação e fonte do ponto ' + (j + 1))
        if (items.some((v, k) => k < j && v['ID do ponto'] === r['ID do ponto']))
          issues.push('ID duplicado • ' + result.id)
      } else if (
        columns[section].some((k) => !r[k]?.trim()) ||
        (section === 'Evidências' && !r.imagem)
      )
        issues.push(section + ' #' + (j + 1) + ' incompleto')
      if (['Insatisfatório', 'Inconclusivo', 'Não verificado'].includes(r.Situação))
        issues.push('Verificação ' + (j + 1) + ' • ' + r.Situação)
    })
  }
  const name = f.Título || title
  function files(company: boolean) {
    return (
      <div className="my-4 rounded-xl bg-slate-50 p-4 text-sm">
        <p className="mb-3">
          {company
            ? 'Reutilize apenas logotipo, emissora e RT. A ART pertence ao relatório.'
            : 'O arquivo editável inclui todo o relatório e fotos. Guarde em local protegido.'}{' '}
          O JSON simples não tem senha.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          {!company && (
            <>
              <label>
                Senha para .ip13 (12+ caracteres)
                <input
                  className="mt-1 w-full rounded border p-2"
                  type="password"
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </label>
              <Button disabled={password.length < 12} onClick={() => save(false, password)}>
                Salvar com senha
              </Button>
              <p>
                AES-GCM • sem recuperação. Para reabrir, digite a senha antes de selecionar o
                arquivo.
              </p>
            </>
          )}
          <Button variant="outline" onClick={() => save(company)}>
            Baixar {company ? 'perfil' : 'rascunho'}
          </Button>
          <label className="cursor-pointer font-semibold text-petrol underline focus-within:ring">
            Abrir {company ? 'perfil' : 'rascunho'}
            <input
              type="file"
              className="sr-only"
              accept=".json,.ip13"
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (file) void open(file, company, password)
                e.target.value = ''
              }}
            />
          </label>
        </div>
      </div>
    )
  }
  return (
    <div className="workspace-docs bg-muted/30">
      <div className="mx-auto max-w-5xl px-4 pb-14 pt-36 print:p-0">
        <div className="mb-5 print:hidden">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="overline text-petrol">INSPRESSÃO Docs</p>
              <h1
                id="step-heading"
                tabIndex={-1}
                className="scroll-mt-36 break-all font-display text-2xl font-bold text-navy"
              >
                {step === 0
                  ? f.Tag
                    ? 'Inspeção • ' + f.Tag
                    : 'Nova inspeção'
                  : step === 8
                    ? 'Seu relatório'
                    : DOCS_STEPS[i].short}
              </h1>
            </div>
            <div className="flex flex-wrap gap-2">
              {step !== 0 && (
                <Button variant="outline" onClick={() => go(0)}>
                  Edição rápida
                </Button>
              )}
              {step !== 8 && (
                <Button variant="outline" onClick={() => go(8)}>
                  Prévia
                </Button>
              )}
              <select
                aria-label="Mais detalhes"
                className="max-w-44 rounded-lg border bg-white p-2 text-sm"
                value={step || ''}
                onChange={(e) => go(Number(e.target.value))}
              >
                <option value="">Mais detalhes</option>
                {DOCS_STEPS.map((d) => (
                  <option value={d.id} key={d.id}>
                    {d.short}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <details className="mt-3 text-sm">
            <summary className="cursor-pointer font-semibold text-petrol">
              Salvar ou abrir arquivo local
            </summary>
            {files(false)}
          </details>
        </div>
        <section className="min-w-0 rounded-2xl border bg-white p-5 sm:p-8 print:border-0 print:p-0">
          {step === 0 && (
            <Quick
              data={data}
              field={changeField}
              update={(a) => rows('Pontos', () => a)}
              go={go}
            />
          )}
          {step > 0 && step < 8 && (
            <div className="print:hidden">
              <p className="overline text-petrol">
                {f.Equipamento || 'Novo documento'} · {step}/8
              </p>
              <h2 className="scroll-mt-28 mb-2 mt-2 font-display text-2xl font-bold text-navy">
                {DOCS_STEPS[i].title}
              </h2>
              <p className="mb-6 text-muted-foreground">{DOCS_STEPS[i].description}</p>
              {i === 0 && (
                <>
                  {files(true)}
                  <Picture logo value={f.imagem} change={(v) => field('imagem', v)} />
                </>
              )}
              {(i === 3 || i === 4) && model && (
                <p className="mb-5 rounded-lg bg-slate-50 p-4">
                  Revisar com o PH conforme construção e serviço • {model.at(-1)}. Defina os pontos
                  conforme mecanismos de dano e histórico no croqui aprovado.
                </p>
              )}
              {i === 4 && (
                <p className="mb-4">
                  Indique o modelo por ponto ou informe o limite de um memorial externo. Use mm, sem
                  separador de milhar. Só compare campanhas equivalentes. Para parâmetros
                  diferentes, separe os relatórios ou use a referência externa.
                </p>
              )}
              {i === 5 && (
                <p className="mb-4 text-sm">
                  Até 20 imagens por documento. As cópias são reduzidas para o PDF. Mantenha os
                  originais em arquivo protegido.
                </p>
              )}
              <Fields
                keysList={i === 0 ? ['Título', ...keys[i]] : keys[i]}
                values={f}
                change={changeField}
                long={[3, 5, 6].includes(i)}
              />
              {i === 2 && model && (
                <div className="mt-6 rounded-xl bg-teal-50 p-4">
                  <h3 className="mb-2 font-bold">Parâmetros do memorial</h3>
                  <p className="mb-3">
                    Preencha apenas os dados aplicáveis. Use a condição corroída e o código da
                    placa. S e eficiências exigem fonte documental. Reserva zero deve ser explícita.
                    Apenas pressão interna, sem cargas adicionais.
                  </p>
                  <Fields keysList={params[f.Equipamento]} values={f} change={field} />
                  <p className="mt-3">{equipment(f)}</p>
                </div>
              )}
              {i === 4 && (
                <Analysis
                  data={data}
                  place={(j, x, y) =>
                    rows('Pontos', (a) =>
                      a.map((r, k) =>
                        j === k ? { ...r, [local[0]]: String(x), [local[1]]: String(y) } : r,
                      ),
                    )
                  }
                />
              )}
              {sections[i].map((k) => (
                <div key={k} className="mt-6 border-t pt-5">
                  <h3 className="mb-3 text-xl font-bold">{k}</h3>
                  {(lists[k] ?? []).map((r, n) => {
                    const change = (key: string, v: string) =>
                      rows(k, (a) => a.map((item, j) => (j === n ? { ...item, [key]: v } : item)))
                    return (
                      <div className="mb-4 rounded-xl bg-slate-50 p-4" key={n}>
                        <div className="mb-4 flex justify-between">
                          <strong>Registro {n + 1}</strong>
                          <button
                            className="text-sm underline"
                            onClick={() => {
                              if (confirm('Excluir este registro?'))
                                rows(k, (a) => a.filter((_, j) => j !== n))
                            }}
                          >
                            Excluir
                          </button>
                        </div>
                        {k === 'Evidências' && (
                          <Picture value={r.imagem} change={(v) => change('imagem', v)} />
                        )}
                        <Fields
                          asset={f.Equipamento}
                          keysList={columns[k]}
                          values={r}
                          change={change}
                        />
                      </div>
                    )
                  })}
                  <Button
                    variant="outline"
                    disabled={k === 'Evidências' && (lists[k]?.length ?? 0) >= 20}
                    onClick={() => rows(k, (a) => [...a, {}])}
                  >
                    + Adicionar registro
                  </Button>
                </div>
              ))}
            </div>
          )}
          {i === 7 && (
            <>
              <div className="print:hidden">
                <details className="mb-4 rounded-lg bg-amber-50 p-4">
                  <summary className="cursor-pointer font-semibold">
                    Conferir dados da minuta
                  </summary>
                  {issues.map((s, index) => (
                    <p key={index}>{s}</p>
                  ))}
                </details>
                <Button
                  className="mr-3 mb-2"
                  variant="outline"
                  onClick={async () => {
                    try {
                      await (await import('../word')).word(document.querySelector('.paper')!)
                    } catch {
                      toast.error('Falha ao montar DOCX. Confira as imagens e tente novamente.')
                    }
                  }}
                >
                  Baixar Word
                </Button>
                <Button
                  className="mr-3 mb-2"
                  onClick={async () => {
                    try {
                      await (await import('../pdf')).pdf(document.querySelector('.paper')!)
                    } catch {
                      toast.error('Falha ao gerar PDF. Confira imagens ou use Imprimir.')
                    }
                  }}
                >
                  Baixar PDF
                </Button>
                <button className="underline" onClick={() => window.print()}>
                  Imprimir
                </button>
                <label className="mt-2 block text-sm">
                  <input
                    type="checkbox"
                    checked={appendix}
                    onChange={(e) => setAppendix(e.target.checked)}
                  />{' '}
                  Incluir memória de cálculo detalhada
                </label>
                <p className="my-3 text-sm">
                  O documento requer revisão e assinatura profissional.
                </p>
              </div>
              <article className="paper">
                {f.imagem && <img src={f.imagem} alt="Logo" className="mb-5 max-h-20 max-w-48" />}
                <strong>{f['Empresa emissora']}</strong>
                <h1>{name}</h1>
                <p>
                  {f.Equipamento} · {f.Tag} {f.Revisão && '· Rev. ' + f.Revisão}
                </p>
                <b>
                  {issues.length
                    ? 'MINUTA • SUJEITA À REVISÃO DO PLH'
                    : 'PARA REVISÃO E ASSINATURA DO PH'}
                </b>
                <Analysis data={data} compact={!appendix} />
                {keys.slice(0, 7).map(
                  (list, j) =>
                    (list.some((k) => f[k]?.trim()) ||
                      sections[j].some((k) => (appendix || k !== 'Pontos') && lists[k]?.length) ||
                      (appendix && j === 2 && params[f.Equipamento]?.some((k) => f[k]))) && (
                      <div key={j}>
                        <h2>{DOCS_STEPS[j].short}</h2>
                        {[
                          ...list,
                          ...(appendix && j === 2
                            ? (params[f.Equipamento] ?? []).filter((k) => f[k])
                            : []),
                        ]
                          .filter((k) => f[k]?.trim())
                          .map((k) => (
                            <p key={k}>
                              <strong>{k}</strong> — {f[k] || 'Não informado'}
                            </p>
                          ))}
                        {sections[j]
                          .filter((k) => appendix || k !== 'Pontos')
                          .map((k) =>
                            (lists[k] ?? []).map((r, n) => (
                              <div className="record" key={k + n}>
                                <h3>
                                  {k} · {n + 1}
                                </h3>
                                {r.imagem && <img src={r.imagem} alt="Evidência" />}
                                {columns[k]
                                  .filter((key) => r[key]?.trim())
                                  .map((key) => (
                                    <p key={key}>
                                      <strong>{key}</strong> — {r[key] || '—'}
                                    </p>
                                  ))}
                              </div>
                            )),
                          )}
                      </div>
                    ),
                )}
                <div className="record pt-12">
                  ________________________________
                  <br />
                  {f['Responsável técnico']} · Assinatura do PH
                  <br />
                  <br />
                  ________________________________
                  <br />
                  Equipe participante
                </div>
              </article>
            </>
          )}
          {step > 0 && step < 8 && (
            <div className="mt-6 flex justify-between">
              <Button variant="outline" onClick={() => go(0)}>
                Voltar à ficha
              </Button>
              <Button onClick={() => go(step + 1)}>Próxima</Button>
            </div>
          )}
        </section>
        <div className="mt-6 flex flex-wrap justify-between gap-5 text-sm print:hidden">
          <Link to="/docs">Sair do gerador</Link>
          <details>
            <summary className="cursor-pointer">Apostilas técnicas</summary>
            {books.map((slug, j) => (
              <a
                className="mt-2 block underline"
                key={slug}
                href={'/caderno-' + slug + '.pdf'}
                download
              >
                {Object.keys(models)[j]}
              </a>
            ))}
          </details>
        </div>
      </div>
    </div>
  )
}
