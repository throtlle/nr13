import { Dossier } from './Dossier'
import { Memorial } from './Comparison'
import { Integrity } from './Integrity'
import { valve } from '../valve'
import { ValveCertificate } from './ValveCertificate'
import { FileBox, listFiles, AttachmentIndex } from '../attachments'
import { QuickTech } from './Options'
import { PlanPicker, MapDrawing, vesselViews } from './Map'
import atlas from '../atlas.json'
import { Analysis, books } from './Analysis'
import { local, params, equipment, invalidateStress } from '../engineering'
import { toast } from 'sonner'
import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Quick } from './Quick'
import { Fields, Picture } from './DocsStepFields'
import { useReport } from '../DocsContext'
import { useUnsavedGuard } from '../useUnsavedGuard'
import { columns, models, DOCS_STEPS, integrityFields } from '../types'
import './report.css'

import { review, sections } from '../review'
const title = 'Relatório de inspeção'
export function DocsGenerator() {
  const [search] = useSearchParams()
  const [password, setPassword] = useState('')
  const { data, field, rows, save, open, resetType } = useReport(
    search.get('equipamento') === 'valvula' ? valve : undefined,
  )
  const { fields: f, rows: lists } = data

  const guided = search.get('modo') === 'guiado'
  const [step, setStep] = useState(guided ? 1 : 0)
  const [approved, setApproved] = useState<typeof data | null>(null)
  const [appendix, setAppendix] = useState(true)
  function changeField(k: string, v: string) {
    if (k === 'Equipamento' && model && v !== f.Equipamento) {
      if (!confirm('Mudar de equipamento? Os dados técnicos e medições atuais serão descartados.'))
        return
      resetType(v)
      return
    }
    if (
      [
        'Volume (m³)',
        'Classe do fluido',
        'Capacidade (m³)',
        'Diâmetro interno de enquadramento (mm)',
        'Pressão máxima de operação em módulo (MPa)',
        'Volume (L)',
        'Pressão de operação (kPa)',
      ].includes(k) &&
      /preliminar|13.2.1/.test(f['Enquadramento NR-13 e justificativa'] || '')
    ) {
      if (f['Categoria e fundamento'] === f['Enquadramento NR-13 e justificativa'])
        field('Categoria e fundamento', '')
      field('Enquadramento NR-13 e justificativa', '')
    }
    if (k === 'Tipo do vaso' && v !== f[k] && lists.Pontos?.some((r) => r['Mapa de origem'])) {
      if (
        !confirm(
          'Alterar a orientação desvincula os pontos do desenho. As leituras serão mantidas para revisão. Continuar?',
        )
      )
        return
      rows('Pontos', (a) =>
        a.map((r) => ({ ...r, 'Mapa de origem': '', 'Componente e coordenadas': '' })),
      )
    }
    invalidateStress(f, k, v, field)
    field(k, v)
  }
  const i = step - 1
  const model = models[f.Equipamento as keyof typeof models]
  const { keys, required, issues, warnings, reference } = review(data)
  const missing = issues.flat().length
  const ready = !missing && approved === data
  const extra = keys[i]?.filter((k) => !required[i].includes(k)) ?? []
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
  if (f.Equipamento === valve)
    return (
      <ValveCertificate
        data={data}
        field={field}
        files={files}
        leave={() => {
          if (confirm('Descartar os dados da válvula e manter emissora e cliente?')) {
            resetType('')
            go(1)
          }
        }}
      />
    )
  const attachments = listFiles(data)
  const plates =
    f.Equipamento === 'Vaso de pressão'
      ? f['Tipo do vaso'] && !['Horizontal', 'Vertical'].includes(f['Tipo do vaso'])
        ? undefined
        : vesselViews(f)
      : atlas[books[Object.keys(models).indexOf(f.Equipamento)] as keyof typeof atlas]
  const positions = [
    'Identificação',
    'Exame externo',
    'Exame interno ou justificativa',
    'Dispositivos de segurança e controles',
    'Resultados dos exames e desvios',
    'Medições',
    'Conclusões',
  ]
  const photos = (pos: string) =>
    lists.Evidências?.map(
      (r, n) =>
        r['Posição da foto'] === pos &&
        r.imagem && (
          <div className="record" key={n}>
            <img src={r.imagem} alt="Evidência" />
            <p>
              Foto {n + 1} · {r['Ponto ou item']} · {r['Legenda e data']}
            </p>
          </div>
        ),
    )
  return (
    <div className="workspace-docs bg-muted/30">
      <div className="mx-auto max-w-5xl px-4 pb-14 pt-36 print:p-0">
        <div className="mb-5 print:hidden">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="overline text-petrol">
                <Link to="/docs">← Plataforma</Link> · Relatório profissional
              </p>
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
          {step > 0 && (
            <div className="my-4 flex gap-1" aria-label={'Etapa ' + step + ' de 8'}>
              {DOCS_STEPS.map((d) => (
                <button
                  key={d.id}
                  aria-label={'Ir para ' + d.short}
                  aria-current={step === d.id ? 'step' : undefined}
                  onClick={() => go(d.id)}
                  className="flex-1 py-2"
                >
                  <span
                    className={
                      'block h-1.5 rounded-full ' + (d.id <= step ? 'bg-petrol' : 'bg-slate-200')
                    }
                  />
                </button>
              ))}
            </div>
          )}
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
                  <details open={!guided}>
                    <summary className="cursor-pointer font-semibold text-petrol">
                      Salvar ou reutilizar dados da emissora
                    </summary>
                    {files(true)}
                  </details>
                  <Picture logo value={f.imagem} change={(v) => field('imagem', v)} />
                </>
              )}
              {i === 3 && model && (
                <button
                  className="mb-5 w-full rounded-xl bg-orange-500 p-4 text-left font-bold text-slate-950"
                  onClick={() => go(5)}
                >
                  Medir espessuras e calcular →
                  <span className="block text-sm font-normal">
                    Abrir memorial de cálculo · {lists.Pontos?.length || 0} pontos registrados
                  </span>
                </button>
              )}
              {i === 1 && (
                <Picture
                  logo
                  client
                  value={f.logoCliente}
                  change={(v) => field('logoCliente', v)}
                />
              )}
              {i === 2 && model && (
                <p className="mb-4 rounded-xl bg-navy p-4 text-white">
                  Confira a placa e o projeto de {f.Equipamento} · {f.Tag}. Use o prontuário para
                  material e condições de projeto. A PMTA de placa é o limite declarado pelo
                  fabricante ou pela documentação atualizada.
                </p>
              )}
              {i === 3 && (
                <div className="my-4 rounded-xl bg-teal-50 p-4">
                  <b>Exames e evidências</b>
                  <p>
                    Registre a técnica, o procedimento, as áreas examinadas e o resultado. Em
                    Instrumentos, cadastre o número de série e anexe o certificado de calibração em
                    PDF.
                  </p>
                  {positions.slice(1, 3).map((pos) => (
                    <button
                      key={pos}
                      className="mr-3 mt-3 rounded border border-petrol p-2 font-semibold"
                      onClick={() => {
                        rows('Evidências', (a) => [
                          ...a,
                          { 'Posição da foto': pos, 'Ponto ou item': pos },
                        ])
                        go(6)
                      }}
                      disabled={(lists.Evidências?.length || 0) >= 20}
                    >
                      + Foto · {pos.split(' ou')[0]}
                    </button>
                  ))}
                </div>
              )}
              {i === 4 && plates && (
                <PlanPicker
                  allowBatch={
                    f['Tampo 1'] === 'Elipsoidal 2:1' && f['Tampo 2'] === 'Elipsoidal 2:1'
                  }
                  key={f.Equipamento + f['Tipo do vaso']}
                  plates={plates}
                  items={lists.Pontos || []}
                  add={(a) => rows('Pontos', (cur) => [...cur, ...a])}
                />
              )}
              {i === 4 && model && (
                <Memorial
                  data={data}
                  change={changeField}
                  update={(a) => rows('Pontos', () => a)}
                />
              )}
              {i === 5 && (
                <p className="mb-4 text-sm">
                  {f.Equipamento === 'Caldeira'
                    ? 'Inclua fotos do exame interno. '
                    : f.Equipamento === 'Vaso de pressão'
                      ? 'Inclua fotos das anomalias internas e externas. Se não houver, registre no índice. '
                      : f.Equipamento === 'Tanque metálico'
                        ? 'Identifique as anomalias internas e externas por foto ou localização e relacione os certificados de sobrepressão e vácuo. '
                        : 'Informe a localização ou foto das anomalias externas significativas. '}
                  Até 20 imagens por documento. As cópias são reduzidas para o PDF. Mantenha os
                  originais em arquivo protegido.
                </p>
              )}
              {i === 3 && model && <Integrity f={f} change={field} />}
              {guided && i === 3 && (
                <p className="mb-4 rounded-lg bg-slate-50 p-3 text-sm">
                  Se registrar espessuras, adicione o instrumento ao fim desta etapa. Para ensaios e
                  verificações, informe o procedimento adotado e o respectivo resultado.
                </p>
              )}
              {guided && i === 4 && (
                <p className="mb-4 text-sm text-petrol">
                  Se não houve medição, indique o motivo no escopo. Se houve, registre cada ponto e
                  o instrumento da etapa anterior.
                </p>
              )}
              {i === 5 && (
                <button
                  className="mb-4 rounded-lg bg-orange-500 p-3 font-bold"
                  onClick={() => go(4)}
                >
                  Voltar aos exames
                </button>
              )}
              {i === 2 && model && <QuickTech f={f} change={field} />}
              {i === 5 && (
                <FileBox title="Evidências adicionais" raw={f.pdf} save={(v) => field('pdf', v)} />
              )}
              <Fields
                keysList={(guided
                  ? required[i]
                  : i === 0
                    ? ['Título', ...keys[i]]
                    : keys[i]
                ).filter((k) => k !== 'Prontuário, desenhos e histórico')}
                values={f}
                change={changeField}
                long={[3, 5, 6].includes(i)}
              />
              {guided && (extra.length > 0 || i === 0) && (
                <details open={i === 4 || i === 5} className="mt-4 rounded-lg border p-4">
                  <summary className="mb-2 cursor-pointer text-sm font-semibold text-petrol">
                    {i === 0
                      ? 'Personalizar título'
                      : i === 4
                        ? 'Registrar método e cobertura'
                        : 'Dados complementares'}
                  </summary>
                  <Fields
                    keysList={
                      i === 0
                        ? ['Título', ...extra]
                        : extra.filter((k) => k !== 'Prontuário, desenhos e histórico')
                    }
                    values={f}
                    change={changeField}
                  />
                </details>
              )}
              {i === 2 && model && (
                <details
                  open={!guided || f.Equipamento === 'Vaso de pressão'}
                  className="mt-6 rounded-xl bg-teal-50 p-4"
                >
                  <summary className="mb-2 cursor-pointer font-bold">
                    Parâmetros do memorial
                  </summary>
                  <p className="mb-3">
                    Preencha apenas os dados aplicáveis. Use a condição corroída e o código da
                    placa. S e eficiências exigem fonte documental. Reserva zero deve ser explícita.
                    Apenas pressão interna, sem cargas adicionais. S é a tensão admissível na
                    temperatura de projeto e E é a eficiência de cada junta. Confirme novamente
                    esses valores após mudanças de material ou temperatura. A comparação automática
                    de temperatura considera valores não negativos.
                  </p>
                  <Fields keysList={params[f.Equipamento]} values={f} change={changeField} />
                  <p className="mt-3">{equipment(f)}</p>
                </details>
              )}
              {i === 4 && !!lists.Pontos?.length && (
                <details className="my-4 rounded-lg border p-4">
                  <summary className="cursor-pointer font-bold">
                    Mapa livre e conferência de todas as contas
                  </summary>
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
                </details>
              )}
              {sections[i]
                .filter((k) => k !== 'Pontos' || !model)
                .map((k) => (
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
                          {i === 3 && (
                            <FileBox
                              title={k === 'Instrumentos' ? 'Certificado de calibração' : k}
                              raw={r.pdf}
                              save={(v) => change('pdf', v)}
                            />
                          )}
                          {k === 'Evidências' && (
                            <label className="mb-3 block text-sm">
                              Posição da foto
                              <select
                                aria-label="Posição da foto"
                                className="mt-1 block w-full rounded border p-2"
                                value={r['Posição da foto'] || ''}
                                onChange={(e) => change('Posição da foto', e.target.value)}
                              >
                                <option value="">Galeria de evidências</option>
                                {positions.map((p) => (
                                  <option key={p}>{p}</option>
                                ))}
                              </select>
                            </label>
                          )}
                          {k === 'Evidências' && (
                            <Picture value={r.imagem} change={(v) => change('imagem', v)} />
                          )}
                          <Fields
                            asset={f.Equipamento}
                            keysList={
                              guided && k === 'Pontos' ? columns[k].slice(0, 7) : columns[k]
                            }
                            values={r}
                            change={change}
                          />
                          {guided && k === 'Pontos' && (
                            <details open className="mt-4">
                              <summary className="mb-3 cursor-pointer font-semibold text-petrol">
                                Calcular mínima, posicionar ou comparar histórico
                              </summary>
                              <Fields
                                asset={f.Equipamento}
                                keysList={columns[k].slice(7)}
                                values={r}
                                change={change}
                              />
                            </details>
                          )}
                        </div>
                      )
                    })}
                    <Button
                      variant="outline"
                      disabled={k === 'Evidências' && (lists[k]?.length ?? 0) >= 20}
                      onClick={() => rows(k, (a) => [...a, {}])}
                    >
                      {guided
                        ? '+ Adicionar ' +
                          {
                            Instrumentos: 'instrumento',
                            Verificações: 'verificação',
                            Ensaios: 'ensaio',
                            Dispositivos: 'dispositivo',
                            Pontos: 'ponto',
                            Evidências: 'foto',
                          }[k]
                        : '+ Adicionar registro'}
                    </Button>
                  </div>
                ))}
            </div>
          )}
          {i === 7 && (
            <>
              <div className="print:hidden">
                {f['Doc Prontuário'] === 'Não' &&
                  ['Vaso de pressão', 'Caldeira'].includes(f.Equipamento) && (
                    <Dossier data={data} change={changeField} />
                  )}
                <div className="mb-5 rounded-xl bg-slate-50 p-4 text-sm">
                  <p className="font-bold text-navy">
                    {missing
                      ? 'Minuta · ' + missing + ' pendência(s)'
                      : ready
                        ? 'Para assinatura profissional'
                        : 'Revisão profissional'}
                  </p>
                  {reference && (
                    <p className="my-2">Confira o item {reference} da NR-13 e a versão em vigor.</p>
                  )}
                  {issues.map(
                    (list, j) =>
                      list.length > 0 && (
                        <button
                          key={j}
                          className="mt-2 block w-full rounded border bg-white p-3 text-left"
                          onClick={() => go(j + 1)}
                        >
                          <span className="font-semibold text-petrol">
                            {DOCS_STEPS[j].short} · Corrigir →{' '}
                          </span>
                          {list.join(' · ')}
                        </button>
                      ),
                  )}
                  {warnings.map((msg, j) => (
                    <p key={j} className="mt-2 text-amber-900">
                      {msg}
                    </p>
                  ))}
                  {!missing && (
                    <label className="mt-4 flex items-start gap-3 font-semibold">
                      <input
                        type="checkbox"
                        checked={ready}
                        onChange={(e) => setApproved(e.target.checked ? data : null)}
                        className="mt-1 size-4 shrink-0"
                      />
                      Confirmo a revisão pelo profissional habilitado dos dados, cálculos, alertas,
                      anexos, parecer e prazos. Preparar para assinatura.
                    </label>
                  )}
                </div>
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
                      await (
                        await import('../pdf')
                      ).pdf(document.querySelector('.paper')!, { ready, files: attachments })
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
                    onChange={(e) => {
                      setAppendix(e.target.checked)
                      setApproved(null)
                    }}
                  />{' '}
                  Incluir memória de cálculo detalhada
                </label>
                <p className="my-3 text-sm">
                  O PDF só tem validade após revisão, assinatura e cumprimento das exigências
                  aplicáveis. Anexe os certificados indicados.
                </p>
              </div>
              <article
                className="paper"
                data-footer={[
                  f['Nº do relatório'],
                  f.Tag,
                  f.Revisão && 'Rev. ' + f.Revisão,
                  f['Empresa emissora'],
                ]
                  .filter(Boolean)
                  .join('   /   ')}
              >
                <div
                  data-cover
                  className="mb-6 rounded-xl border-t-8 border-petrol bg-slate-50 p-6"
                  style={{ breakAfter: 'page' }}
                >
                  <div className="flex flex-wrap justify-between gap-4">
                    {f.logoCliente && (
                      <img src={f.logoCliente} alt="Logo" className="mb-5 max-h-20 max-w-48" />
                    )}
                    {f.imagem && (
                      <img src={f.imagem} alt="Logo" className="mb-5 max-h-20 max-w-48" />
                    )}
                  </div>
                  <strong>{f['Empresa emissora']}</strong>
                  <h1>{name}</h1>
                  <p>
                    {f.Equipamento} · {f.Tag} {f.Revisão && '· Rev. ' + f.Revisão}
                  </p>
                  <b>{ready ? 'PARA ASSINATURA DO PLH' : 'MINUTA • SUJEITA À REVISÃO DO PLH'}</b>
                  <h2>{f.Cliente}</h2>
                  <p>
                    {f['Unidade e endereço']} · {f['Localização na planta']}
                  </p>
                  <p>
                    {f['Tipo de inspeção']} · Nº {f['Nº do relatório']} ·{' '}
                    {f['Data de emissão']?.split('-').reverse().join('/')}
                  </p>
                  <h3>{f['Responsável técnico']}</h3>
                  <p>
                    {f['Título e registro profissional / UF']} · ART{' '}
                    {f['ART / documento de responsabilidade']}
                  </p>
                </div>
                {reference && <p>Referência documental · NR-13, item {reference}</p>}

                {keys.slice(0, 7).map(
                  (list, j) =>
                    (list.some((k) => f[k]?.trim()) ||
                      (j === 3 && integrityFields.some((k) => f[k])) ||
                      (j === 4 && !!lists.Pontos?.length) ||
                      lists.Evidências?.some((r) =>
                        [...list, DOCS_STEPS[j].short].includes(r['Posição da foto']),
                      ) ||
                      sections[j].some((k) => (appendix || k !== 'Pontos') && lists[k]?.length) ||
                      (appendix && j === 2 && params[f.Equipamento]?.some((k) => f[k]))) && (
                      <div key={j}>
                        <h2>{DOCS_STEPS[j].short}</h2>
                        {photos(DOCS_STEPS[j].short)}
                        {j === 4 && !!lists.Pontos?.length && (
                          <Analysis data={data} compact={!appendix} />
                        )}
                        {j === 3 &&
                          integrityFields
                            .filter((k) => f[k])
                            .map((k) => (
                              <p key={k}>
                                <strong>{k}</strong> — {f[k]}
                              </p>
                            ))}
                        {j === 4 &&
                          plates?.map(
                            (plate) =>
                              lists.Pontos?.some((r) => r['Mapa de origem'] === plate.title) && (
                                <div key={plate.title}>
                                  <h3>{plate.title} · referência esquemática</h3>
                                  <MapDrawing
                                    plate={{
                                      ...plate,
                                      points: plate.points.filter((p) =>
                                        lists.Pontos?.some(
                                          (r) =>
                                            r['Mapa de origem'] === plate.title &&
                                            r['ID do ponto'] === p.id &&
                                            Number(r['Medida (mm)']?.replace(',', '.')) > 0,
                                        ),
                                      ),
                                    }}
                                  />
                                  <p>
                                    Posições de referência sem escala. Somente os pontos registrados
                                    a seguir compõem o levantamento.
                                  </p>
                                </div>
                              ),
                          )}
                        {[
                          ...list,
                          ...(appendix && j === 2
                            ? (params[f.Equipamento] ?? []).filter((k) => f[k])
                            : []),
                        ].map((k) => (
                          <div key={k}>
                            {f[k]?.trim() && (
                              <p>
                                <strong>
                                  {k === 'Tampo 1'
                                    ? f['Tipo do vaso'] === 'Vertical'
                                      ? 'Tampo superior'
                                      : 'Tampo esquerdo'
                                    : k === 'Tampo 2'
                                      ? f['Tipo do vaso'] === 'Vertical'
                                        ? 'Tampo inferior'
                                        : 'Tampo direito'
                                      : k}
                                </strong>{' '}
                                —{' '}
                                {['Início', 'Fim', 'Data de emissão'].includes(k)
                                  ? f[k].split('-').reverse().join('/')
                                  : f[k]}
                              </p>
                            )}
                            {photos(k)}
                          </div>
                        ))}
                        {sections[j]
                          .filter((k) => appendix || k !== 'Pontos')
                          .map((k) =>
                            (lists[k] ?? []).map((r, n) =>
                              k === 'Evidências' &&
                              positions.includes(r['Posição da foto']) ? null : (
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
                              ),
                            ),
                          )}
                      </div>
                    ),
                )}
                <AttachmentIndex files={attachments} />
                <h2>Assinaturas</h2>
                <div className="record pt-12">
                  ________________________________
                  <br />
                  {f['Responsável técnico']} · Assinatura do PLH ·{' '}
                  {f['Título e registro profissional / UF']}
                </div>
                {(f['Signatários e funções'] || 'Equipe participante')
                  .split('\n')
                  .filter((v) => v.trim() && v.trim() !== f['Responsável técnico']?.trim())
                  .map((v, index) => (
                    <div className="record pt-12" key={index}>
                      ________________________________
                      <br />
                      {v}
                    </div>
                  ))}
              </article>
            </>
          )}
          {step > 0 && step < 8 && (
            <div className="mt-6 flex justify-between">
              <Button variant="outline" onClick={() => go(guided ? step - 1 : 0)}>
                {guided && step > 1 ? 'Anterior' : 'Voltar à ficha'}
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
