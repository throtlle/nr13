import { useRef, useState } from 'react'
import type { Report, Values } from '../types'
import { columns } from '../types'
import { dossier, records, dimensions, geometry, reference, extra } from '../dossier'
import { equipment, fmt, n, params, partKeys, vessel } from '../engineering'
import { AttachmentIndex, FileBox, listFiles } from '../attachments'
import { Fields } from './DocsStepFields'
import { MapDrawing, vesselViews } from './Map'
import { Comparison } from './Comparison'
import { toast } from 'sonner'

const number = (v: number, unit: string) => (Number.isFinite(v) ? fmt(v) + ' ' + unit : 'pendente')
const mm = (v: number) => number(v, 'mm')
const mpa = (v: number) => number(v, 'MPa')
const identity = [
  'Cliente',
  'CNPJ do cliente',
  'Unidade e endereço',
  'Localização na planta',
  'Equipamento',
  'Tag',
  'Fabricante',
  'Ano',
  'Código de projeto e edição',
  'Categoria e fundamento',
  'Enquadramento NR-13 e justificativa',
]
const service = [
  'Serviço e fluido',
  'Material',
  'Pressão e temperatura de projeto (com unidades)',
  'Condições de operação e unidades',
  'PMTA ou limite aplicável, unidade e fonte',
]
const signature = [
  'Empresa emissora',
  'CNPJ da emissora',
  'Responsável técnico',
  'Título e registro profissional / UF',
  'ART / documento de responsabilidade',
  'Data de emissão',
]
function lines(f: Values, keys: string[]) {
  return keys.map((k) => (
    <p key={k}>
      <strong>{k}</strong> · {f[k]?.trim() || 'Pendente'}
    </p>
  ))
}
export function Dossier({
  data,
  change,
  demo = false,
}: {
  data: Report
  change: (k: string, v: string) => void
  demo?: boolean
}) {
  const root = useRef<HTMLDivElement>(null)
  const [busy, setBusy] = useState(false)
  const [approved, approve] = useState<Report | null>(null)
  const f = data.fields
  const vp = f.Equipamento === vessel
  const notices = vp ? records : [...records, 'Projeto de instalação']
  const details = vp
    ? [
        'Nº de série',
        'Tipo do vaso',
        'Tampo 1',
        'Tampo 2',
        'Diâmetro, geometria e tampos',
        'Volume (m³)',
        'Classe do fluido',
      ]
    : [
        'Nº de ordem do fabricante',
        'Tipo construtivo',
        'Produção de vapor (kg/h)',
        'Área de aquecimento (m²)',
        'Combustível',
      ]
  const base = vp ? '13.5.1.5 e 13.5.1.6' : '13.4.1.5 e 13.4.1.6'
  const { groups, results, limits, reasons, governing } = dossier(data)
  const files = listFiles(data)
  const fields = (keys: string[]) => (
    <Fields
      keysList={keys.filter(
        (k) =>
          k !== 'Equipamento' && (!demo || !['Tipo do vaso', 'Tampo 1', 'Tampo 2'].includes(k)),
      )}
      values={f}
      change={change}
    />
  )
  const calcKeys = [...params[f.Equipamento], ...(!vp ? ['PMTA de placa (MPa)'] : [])]
  const rated = n(f['PMTA de placa (MPa)'])
  const required = [
    ...identity,
    ...details,
    ...service,
    ...signature,
    ...notices,
    'Dispositivos de segurança e controles',
  ]
  const missing = required.filter((k) => !f[k]?.trim())
  const draw = vp && ['Vertical', 'Horizontal'].includes(f['Tipo do vaso'])
  const warnings = results.filter((i) => i.result.margin <= 1e-9)
  const signable =
    !demo &&
    !missing.length &&
    !!governing &&
    results.every(
      (i) =>
        i.row['Fonte e observação']?.trim() &&
        i.row['Componente e coordenadas']?.trim() &&
        data.rows.Instrumentos?.some(
          (inst) => inst['ID / série']?.trim() && inst['ID / série'] === i.row['Instrumento / ID'],
        ),
    ) &&
    (!warnings.length || !!f['Síntese e restrições']?.trim())
  const ready = signable && approved === data
  async function save(kind: string) {
    if (!root.current) return
    setBusy(true)
    try {
      if (kind === 'pdf') await (await import('../pdf')).pdf(root.current, { files, ready })
      else await (await import('../word')).word(root.current)
    } catch {
      toast.error('Falha ao gerar o prontuário. Confira arquivos e imagens.')
    } finally {
      setBusy(false)
    }
  }
  return (
    <details
      open={demo}
      className="mb-5 min-w-0 overflow-hidden rounded-xl border border-orange-400 bg-white"
    >
      <summary className="cursor-pointer bg-orange-500 p-4 font-bold text-slate-950">
        Preparar prontuário · {f.Tag || f.Equipamento}
      </summary>
      <div className="space-y-4 p-4">
        <p className="text-sm">
          {demo
            ? 'Exercício fictício. Altere os valores para acompanhar as contas.'
            : 'Os dados da inspeção já foram carregados. Confira os campos abaixo. As alterações também atualizam o relatório.'}{' '}
          A NR-13 atribui a reconstituição ao empregador sob responsabilidade técnica do fabricante
          ou de PLH quando o prontuário é inexistente ou extraviado.
        </p>
        <div className="grid gap-2 sm:grid-cols-3">
          {groups.map((g) => (
            <div key={g.part} className="rounded-lg bg-slate-100 p-3 text-sm">
              <b>{g.name}</b>
              <div>Requerida · {mm(g.design.calculated)}</div>
              <div>Menor leitura · {mm(g.critical?.read)}</div>
              <div className="font-semibold text-petrol">Local · {mpa(g.critical?.pressure)}</div>
            </div>
          ))}
        </div>
        <div data-testid="pressure-summary" className="rounded-lg bg-navy p-4 text-white">
          <div className="text-xs font-semibold uppercase tracking-wider">
            Limite calculado na referência comum
          </div>
          <div className="mt-1 text-xl font-bold">
            {governing ? mpa(governing.value) + ' · ' + governing.name : 'Aguardando dados'}
          </div>
          {governing && rated > 0 && (
            <div>
              PMTA de placa · {mpa(rated)}. Margem · {mpa(governing.value - rated)}.
            </div>
          )}
          {!governing && <div>{reasons[0]} Veja os itens 2 e 3 e confira as medições.</div>}
          {warnings.length > 0 && (
            <div className="mt-2 text-orange-200">
              Revisar espessura · {warnings.map((i) => i.result.id).join(', ')}
            </div>
          )}
        </div>
        <details className="rounded-lg border p-3">
          <summary className="mb-2 cursor-pointer font-bold">
            1 · Placa, equipamento e material
          </summary>
          {fields([...identity, ...details, ...service, ...signature])}
        </details>
        <details className="rounded-lg border p-3">
          <summary className="mb-2 cursor-pointer font-bold">
            2 · Dimensões e condições de cálculo
          </summary>
          {vp && (
            <>
              <p className="my-3 text-sm">
                Se o diâmetro não consta no desenho, confira a geometria de um cilindro circular
                pela circunferência externa sem isolamento. Use milímetros.
              </p>
              {fields(geometry)}
              {dimensions(f).map((l) => (
                <p className="my-2 bg-teal-50 p-2 text-sm" key={l}>
                  {l}
                </p>
              ))}
            </>
          )}
          <p className="my-3 text-sm">
            P é a pressão local de projeto. S é a tensão admissível do material na temperatura de
            projeto. Registre edição, tabela, linha e origem das eficiências de junta. Uma família
            de aço sozinha não define S. Ao mudar o material, a temperatura ou o código, preencha
            novamente S e a fonte. Informe explicitamente qualquer parcela zero.
          </p>
          {fields(calcKeys)}
        </details>
        <details className="rounded-lg border p-3">
          <summary className="cursor-pointer font-bold">3 · Dimensionamento por componente</summary>
          <p className="my-3 text-sm">
            O cálculo usa as propriedades gerais. Se uma chapa tiver outro material, informe sua
            especificação, tensão e fonte. Registre a diferença de pressão hidrostática entre a
            região e a referência superior em MPa. Use zero apenas quando justificado. A coluna já
            deve estar incluída em P local. Para condições de projeto diferentes por região, use
            memórias separadas.
          </p>
          {groups.map((g) => (
            <div key={g.part} className="my-4 border-t pt-3">
              <b>{g.name}</b>
              {fields(extra.map((k) => g.part + ' · ' + k))}
              <details>
                <summary className="my-2 cursor-pointer text-sm font-semibold text-petrol">
                  Especificar material, junta ou reserva próprios
                </summary>
                {fields(partKeys(g.part).map((k) => g.part + ' · ' + k))}
              </details>
              {g.errors.map((e) => (
                <p className="text-sm text-orange-900" key={e}>
                  {e}
                </p>
              ))}
            </div>
          ))}
          <p className="my-2 text-sm">
            Reúna os limites de bocais, flanges, reforços, demais partes e cargas. Informe o menor
            deles na mesma referência, com identificação da memória de origem.
          </p>
          {fields(reference)}
        </details>
        <details className="rounded-lg border p-3">
          <summary className="cursor-pointer font-bold">
            4 · Fabricação, segurança e documentos de origem
          </summary>
          {fields([...notices, 'Dispositivos de segurança e controles'])}
          <label className="block">
            Observações e evidências recuperadas
            <textarea
              className="block w-full rounded-lg border p-2"
              value={f.documentacao || ''}
              onChange={(e) => change('documentacao', e.target.value)}
            />
          </label>
          <FileBox title="Reconstituição" raw={f.pdf} save={(v) => change('pdf', v)} />
        </details>
        {!demo && (
          <div className="rounded-xl bg-teal-50 p-4 text-sm">
            {signable ? (
              <label>
                <input
                  type="checkbox"
                  checked={ready}
                  onChange={(e) => approve(e.target.checked ? data : null)}
                />{' '}
                Confirmo a revisão pelo responsável técnico das fontes, condições, cálculos,
                cobertura, dispositivos e restrições. Preparar para assinatura.
              </label>
            ) : (
              <>
                <b>Minuta disponível para conferência</b>
                {missing.length > 0 && <p>Preencha os campos da seção 07 para concluir.</p>}
                {!governing && (
                  <p>Confira os dados que faltam para o cálculo do conjunto na seção 04.</p>
                )}
                <p>
                  Vincule cada leitura ao instrumento, local e fonte. Registre as restrições na
                  etapa Conclusões quando houver desvio.
                </p>
              </>
            )}
          </div>
        )}
        <div className="flex flex-wrap gap-3">
          <button
            disabled={busy}
            className="rounded-lg bg-navy px-4 py-3 font-semibold text-white"
            onClick={() => save('pdf')}
          >
            Baixar prontuário em PDF
          </button>
          <button
            disabled={busy}
            className="rounded-lg border border-petrol px-4 py-3 font-semibold text-petrol"
            onClick={() => save('word')}
          >
            Baixar prontuário em Word
          </button>
        </div>
        <p className="text-sm">
          Confira a prévia abaixo. O PDF inclui os arquivos anexados. O Word é editável. A emissão
          para uso em serviço requer revisão técnica e assinatura.
        </p>
        <div
          ref={root}
          data-dossier={demo ? 'demo' : 'true'}
          data-footer={'Prontuário · ' + (f.Tag || '') + ' · ' + (f.Cliente || '')}
          className="space-y-2 break-words text-sm text-navy [&_h2]:mt-6 [&_h2]:border-b-2 [&_h2]:border-petrol [&_h2]:pb-2 [&_h2]:text-lg [&_h2]:font-bold [&_h3]:pt-3 [&_h3]:font-semibold [&_p]:whitespace-pre-wrap"
        >
          <div data-cover className="rounded-xl bg-navy p-6 text-white">
            <div className="mb-4 flex flex-wrap justify-between gap-3">
              {[f.imagem, f.logoCliente].map(
                (img, i) =>
                  img && (
                    <img
                      className="max-h-16 max-w-40 rounded bg-white p-1"
                      key={i}
                      alt="Logo"
                      src={img}
                    />
                  ),
              )}
            </div>
            <strong>{f['Empresa emissora']}</strong>
            <h1 className="my-3 text-2xl font-bold">Reconstituição de prontuário</h1>
            <p>
              {f.Equipamento} · {f.Tag}
            </p>
            <b className="text-orange-300">
              {demo
                ? 'SIMULAÇÃO · SEM VALIDADE TÉCNICA'
                : ready
                  ? 'PARA ASSINATURA DO RESPONSÁVEL TÉCNICO'
                  : 'MINUTA · REVISÃO DO RESPONSÁVEL TÉCNICO'}
            </b>
            <h2>{f.Cliente}</h2>
            <p>
              {f['Unidade e endereço']} · {f['Localização na planta']}
            </p>
            <p>
              NR-13 · {base} · Rev. {f.Revisão || '—'}
            </p>
            <h3>{f['Responsável técnico']}</h3>
            <p>
              {f['Título e registro profissional / UF']} · ART{' '}
              {f['ART / documento de responsabilidade']}
            </p>
          </div>
          <h2>01 · Identificação e enquadramento</h2>
          <p>
            NR-13, texto de 2022 retificado · itens {base}. Verificar vigência e edições aplicáveis.
            Relatório de origem · {f['Nº do relatório'] || 'Pendente'}.
          </p>
          {lines(f, [...identity, ...details, ...service])}
          <p>{equipment(f)}</p>
          <h2 data-new-page="true">02 · Bases de dimensionamento</h2>
          {lines(
            f,
            calcKeys.filter((k) => f[k]),
          )}
          {vp && dimensions(f).map((l) => <p key={l}>{l}</p>)}
          <p>
            Pressão interna. P em MPa, diâmetros e espessuras em mm. A reserva C é somada à parcela
            resistente para dimensionar e descontada uma vez da leitura para calcular a pressão.
            Valores exibidos com arredondamento.
          </p>
          <h3>Leitura das equações</h3>
          <p>
            {vp
              ? 'Costado cilíndrico · verificar as duas direções da junta e adotar a maior espessura requerida. No tampo elipsoidal 2:1, usar o diâmetro interno e a eficiência do próprio tampo.'
              : 'Cilindro da caldeira · D é o diâmetro externo. Verifique o coeficiente y e a parcela adicional total C. Espelhos, feixes e fornalhas exigem outras verificações.'}
          </p>
          <p>
            S é a tensão admissível na temperatura de projeto. E representa a eficiência aplicável.
            A espessura nominal vem do desenho, a medida vem do instrumento e a requerida resulta da
            equação. Confirme os limites do método na edição de origem.
          </p>
          <h2 data-new-page="true">03 · Memória por componente</h2>
          {groups.map((g) => (
            <div key={g.part} className="my-4 rounded-lg bg-slate-50 p-3">
              <h3>
                {g.name} ·{' '}
                {Number.isFinite(g.design.calculated) ? g.model : 'Verificar modelo e entradas'}
              </h3>
              <p>
                Material · {g.basis.Material || 'Pendente'} · Nominal {mm(g.nominal)} · Requerida{' '}
                {mm(g.design.calculated)}
              </p>
              {Number.isFinite(g.design.calculated) ? (
                g.design.lines.map((l) => <p key={l}>{l}</p>)
              ) : (
                <p>
                  Sem equação aplicável com os dados declarados. Identificar a memória específica.
                </p>
              )}
              {g.critical && (
                <>
                  <p>
                    Menor leitura · {g.critical.id} · {mm(g.critical.read)}. Pressão local calculada
                    · {mpa(g.critical.pressure)}.
                  </p>
                  {Number.isFinite(g.pressure) && (
                    <p>
                      Na referência superior = pressão local − coluna = {fmt(g.critical.pressure)} −{' '}
                      {fmt(g.delta)} = {mpa(g.pressure)}.
                    </p>
                  )}
                </>
              )}
              {g.errors.map((e) => (
                <p key={e} data-warning="true">
                  {e}
                </p>
              ))}
            </div>
          ))}
          <h2>04 · Memória da pressão máxima de trabalho admissível</h2>
          {lines(f, reference)}
          {governing ? (
            <>
              <p>
                Menor limite na referência comum = mín({limits.map((l) => fmt(l.value)).join(' / ')}
                ) = {mpa(governing.value)}. Governante · {governing.name}.
              </p>
              {rated > 0 && (
                <p data-warning={governing.value < rated}>
                  Margem sobre a PMTA de placa = {fmt(governing.value)} − {fmt(rated)} ={' '}
                  {mpa(governing.value - rated)}.
                </p>
              )}
            </>
          ) : (
            <p data-warning="true">Resultado do conjunto suspenso. {reasons.join(' ')}</p>
          )}
          {warnings.length > 0 && (
            <p data-warning="true">
              No limite ou abaixo da referência · {warnings.map((i) => i.result.id).join(', ')}.
              Registrar restrição e investigar o dano.
            </p>
          )}
          <p>
            O menor limite é condicional às premissas e à cobertura. Conferir mecanismos de dano,
            temperatura, estabilidade e cargas combinadas. Este cálculo não redefine a PMTA nem a
            pressão de ensaio.
          </p>
          <h2 data-new-page="true">05 · Desenhos e leituras</h2>
          {draw &&
            vesselViews(f).map((plate) => {
              const points = plate.points.filter((p) =>
                results.some(
                  (i) =>
                    i.row['Mapa de origem'] === plate.title &&
                    i.result.id === p.id &&
                    i.result.read > 0,
                ),
              )
              return points.length ? (
                <div key={plate.title}>
                  <h3>{plate.title}</h3>
                  <MapDrawing plate={{ ...plate, points }} />
                  <p>{plate.origin} Sem escala.</p>
                </div>
              ) : null
            })}
          {!results.length && (
            <p>
              Não há leituras cadastradas. O dimensionamento de projeto não demonstra a condição
              atual da parede.
            </p>
          )}
          {results.map(({ row, result }, i) => (
            <div key={i}>
              <h3
                data-new-page={
                  draw && i === 0 && results.some((r) => r.row['Mapa de origem'])
                    ? 'true'
                    : undefined
                }
              >
                {result.id} · {row['Componente e coordenadas']}
              </h3>
              <p>
                Instrumento · {row['Instrumento / ID'] || 'Pendente'} · {row['Fonte e observação']}
              </p>
              <Comparison result={result} />
              {result.lines.map((l) => (
                <p key={l}>{l}</p>
              ))}
              {result.alerts.map((l) => (
                <p data-warning="true" key={l}>
                  {l}
                </p>
              ))}
            </div>
          ))}
          <h2 data-new-page="true">06 · Fabricação, proteção e histórico</h2>
          {lines(f, [
            ...notices,
            'Dispositivos de segurança e controles',
            'Certificado das válvulas de segurança',
          ])}
          {f.documentacao && <p>{f.documentacao}</p>}
          {(['Dispositivos', 'Instrumentos', 'Ensaios', 'Verificações'] as const).map((key) =>
            data.rows[key]?.map((r, i) => (
              <div key={key + i}>
                <h3>
                  {key} · {i + 1}
                </h3>
                {lines(r, columns[key])}
              </div>
            )),
          )}
          {data.rows.Evidências?.map(
            (r, i) =>
              r.imagem && (
                <div key={i}>
                  <img src={r.imagem} className="max-h-60" alt="Evidência" />
                  <p>
                    Foto {i + 1} · {r['Ponto ou item']} · {r['Legenda e data']}
                  </p>
                </div>
              ),
          )}
          <AttachmentIndex files={files} />
          <h2>07 · Revisão e responsabilidade</h2>
          {missing.length > 0 && (
            <p data-warning="true">Campos a conferir · {missing.join(' • ')}</p>
          )}
          {lines(f, signature)}
          {f['Síntese e restrições'] && <p>{f['Síntese e restrições']}</p>}
          <div className="pt-12">________________________________________</div>
          <p>Assinatura do responsável técnico · Data</p>
        </div>
      </div>
    </details>
  )
}
