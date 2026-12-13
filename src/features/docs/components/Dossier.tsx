import { useRef } from 'react'
import type { Report } from '../types'
import { Analysis } from './Analysis'
import { toast } from 'sonner'
export function Dossier({
  data,
  change,
}: {
  data: Report
  change: (k: string, v: string) => void
}) {
  const root = useRef<HTMLDivElement>(null)
  const f = data.fields
  const vessel = f.Equipamento === 'Vaso de pressão'
  return (
    <details className="mb-5 rounded-xl border border-orange-400 p-4">
      <summary className="cursor-pointer font-bold">Preparar prontuário · {f.Tag}</summary>
      <p className="my-3">
        Confirme se o prontuário existe no estabelecimento. Se estiver inexistente ou extraviado,
        cabe ao empregador reconstituí-lo sob responsabilidade técnica do fabricante ou de
        profissional legalmente habilitado.
      </p>
      <label>
        Premissas de projeto, documentação recuperada, responsáveis e pendências
        <textarea
          className="my-2 block w-full rounded border p-3"
          rows={4}
          value={f.documentacao || ''}
          onChange={(e) => change('documentacao', e.target.value)}
        />
      </label>
      <div ref={root} data-dossier="true" data-footer={'Reconstituição · ' + (f.Tag || '')}>
        <h1>Prontuário · minuta para reconstituição</h1>
        <p>
          NR-13 · {vessel ? '13.5.1.5 e 13.5.1.6' : '13.4.1.5 e 13.4.1.6'} · Verificar a edição
          vigente e anexar documentos de origem.
        </p>
        {[
          'Cliente',
          'Equipamento',
          'Tag',
          'Localização na planta',
          'Fabricante',
          vessel ? 'Nº de série' : 'Nº de ordem do fabricante',
          'Ano',
          'Código de projeto e edição',
          'Material',
          'Pressão e temperatura de projeto (com unidades)',
          'Condições de operação e unidades',
          'PMTA ou limite aplicável, unidade e fonte',
          'Categoria e fundamento',
          'Dispositivos de segurança e controles',
          'Responsável técnico',
        ].map((k) => (
          <p key={k}>
            {k} · {f[k] || 'Pendente'}
          </p>
        ))}
        <h2>Documentos a conferir e anexar</h2>
        <p>
          Premissas e características funcionais, desenhos, procedimentos de fabricação, montagem e
          inspeção final, registro do teste hidrostático, dispositivos de segurança, metodologia e
          memória de cálculo integral da PMTA.
        </p>
        <p>{f.documentacao || 'Levantamento pendente'}</p>
        <p>
          Os cálculos locais abaixo não estabelecem a PMTA do conjunto. Esta minuta requer
          conferência, complementação e responsabilidade técnica.
        </p>
        {!!data.rows.Pontos?.length && <Analysis data={data} />}
      </div>
      <button
        className="mt-4 rounded-lg bg-navy p-3 text-white"
        onClick={async () => {
          try {
            if (root.current) await (await import('../pdf')).pdf(root.current)
          } catch {
            toast.error('Falha ao exportar a minuta')
          }
        }}
      >
        Baixar minuta de prontuário
      </button>
    </details>
  )
}
