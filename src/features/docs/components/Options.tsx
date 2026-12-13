import type { Values } from '../types'
import { FileBox, unpack } from '../attachments'
import { equipment, n } from '../engineering'
import { useState } from 'react'

import { documents, menus } from '../valve'
const refs = [
  'ASME VIII-1',
  'ASME VIII-2',
  'ASME I',
  'ASME IV',
  'ASME B31.3',
  'ASME B31.1',
  'API 650',
  'API 620',
  'EN 13445',
  'ABNT NBR 7821',
]
const options: Record<string, string[]> = {
  ...menus,
  'Mecanismos de dano avaliados': [
    'Perda uniforme',
    'Pites',
    'Trinca suspeita',
    'Fadiga',
    'Fluência',
    'Superaquecimento',
    'Deformação',
    'Corrosão sob isolamento',
    'Erosão',
    'Assentamento diferencial',
  ],
  'Ensaios e justificativa técnica': [
    'UT de espessura · mapear perda de parede',
    'Exame visual remoto · boroscopia em região sem acesso direto',
    'PM · indicações em material ferromagnético',
    'LP · descontinuidades abertas à superfície',
    'UT de defeitos · investigar extensão interna',
    'Réplica metalográfica · avaliar alteração microestrutural',
    'Dureza · comparar regiões térmicas',
    'Exame dimensional · avaliar deformação',
    'PMI · verificar identificação do material',
  ],
  'Estudo de integridade · 13.4.4.6': [
    'Planejado',
    'Pendente',
    'Realizado · informar documento e data',
    'Em revisão',
  ],
  'Vida remanescente, limitações e novos prazos': [
    'Não demonstrada · restringir até concluir avaliação',
    'Conforme estudo anexo · detalhar limites e prazos',
    'Projeção local · sem definição de vida global',
  ],

  'Serviço e fluido': [
    'Ar comprimido',
    'Vapor de água',
    'Água',
    'Óleo combustível',
    'GLP',
    'Amônia',
    'Nitrogênio',
    'Gás natural',
    'Condensado',
    'Processo químico',
  ],
  Material: [
    'Aço carbono',
    'Aço inoxidável',
    'Aço ligado',
    'SA-516 Gr. 70',
    'SA-106 Gr. B',
    'SA-312 TP304',
    'ASTM A36',
  ],
  'Código de projeto e edição': refs,
  'Condições de operação e unidades': [
    'Contínua',
    'Intermitente',
    'Cíclica',
    'Em espera',
    'Fora de operação',
  ],
  'Pressão e temperatura de projeto (com unidades)': [
    'Conforme placa',
    'Conforme memorial',
    'Pressão atmosférica',
  ],
  'PMTA ou limite aplicável, unidade e fonte': [
    'Conforme placa',
    'Conforme prontuário',
    'Conforme memória revisada',
  ],
  'Enquadramento NR-13 e justificativa': [
    '13.2.1(a) · caldeira',
    '13.2.1(b) · P×V acima de 8 kPa·m³',
    '13.2.1(c) · vaso com fluido A',
    '13.2.1(e) · linha A ou B ligada a equipamento abrangido',
    '13.2.1(f) · tanque, três critérios atendidos',
    'Exclusão · 13.2.2',
  ],
  'Categoria e fundamento': [
    'Categoria A',
    'Categoria B',
    'Categoria I',
    'Categoria II',
    'Categoria III',
    'Categoria IV',
    'Categoria V',
  ],
  'Tipo do vaso': ['Horizontal', 'Vertical', 'Outra geometria · memorial específico'],
  'Diâmetro, geometria e tampos': [
    'Cilíndrico · elipsoidal 2:1',
    'Cilíndrico · torisférico',
    'Cilíndrico · hemisférico',
    'Cilíndrico · plano',
  ],
  'Tipo construtivo': ['Flamotubular', 'Aquatubular', 'Mista', 'Elétrica', 'Recuperação'],
  Combustível: ['Gás natural', 'GLP', 'Óleo', 'Biomassa', 'Eletricidade'],
  'Origem, destino e limites': [
    'Vaso até coletor',
    'Caldeira até bloqueio',
    'Tanque até bomba',
    'Entre flanges',
  ],
  'Circuito e enquadramento': [
    'Linha de processo · classe A',
    'Linha de processo · classe B',
    'Vapor de água · conferir 13.6.2.6',
    'Fora do escopo · justificar',
  ],
  'Diâmetro e classe de linha': ['NPS 1', 'NPS 2', 'NPS 3', 'NPS 4', 'NPS 6', 'NPS 8'],
  'Produto e densidade': ['Óleo diesel', 'Etanol', 'Gasolina', 'Água', 'Óleo combustível'],
  'Anéis e geometria': ['Vertical · teto fixo', 'Vertical · teto flutuante', 'Horizontal'],
  'Enquadramento e base': [
    'Sobre o solo',
    'Base de concreto',
    'Enterrado',
    'Sobre selas',
    'Sobre pernas',
  ],
  'Equipe e qualificações': [
    'PLH sem técnicos participantes',
    'PLH e inspetor visual',
    'PLH e técnico de ultrassom',
    'PLH e equipe de END',
  ],
  'ART / documento de responsabilidade': [
    'ART de serviço',
    'ART múltipla',
    'ART de cargo ou função',
  ],
  'Escopo, procedimentos e critérios': [
    'Visual externo',
    'Visual interno',
    'Medição de espessura',
    'Exame de soldas',
    'Estanqueidade',
    'Análise documental',
    'Verificação funcional',
    'Ensaio hidrostático',
    'Conforme plano aprovado',
  ],
  'Liberação e limitações de acesso': [
    'Área liberada conforme permissão',
    'Acesso parcial',
    'Sem liberação',
    'Região isolada',
    'Trecho inacessível',
    'Acesso remoto',
  ],
  'Exame externo': [
    'Sem indicação aparente na área examinada',
    'Corrosão localizada',
    'Vazamento aparente',
    'Deformação',
    'Pintura deteriorada',
    'Indicação linear',
    'Inacessível',
  ],
  'Exame interno ou justificativa': [
    'Exame direto',
    'Exame remoto',
    'Sem indicação aparente na área examinada',
    'Corrosão',
    'Depósitos',
    'Incrustação',
    'Não executado · justificar',
  ],
  'Dispositivos de segurança e controles': [
    'Válvula de segurança',
    'Manômetro',
    'Alarme de nível',
    'Intertravamento',
    'Respiro de pressão e vácuo',
    'Disco de ruptura',
    'Controle de chama',
  ],
  'Reparos e alterações desde a última inspeção': [
    'Nenhum informado',
    'Reparo soldado',
    'Troca de componente',
    'Alteração de projeto',
    'Sem histórico disponível',
  ],
  'Resultados dos exames e desvios': [
    'Sem desvios no escopo examinado',
    'Perda de espessura',
    'Indicação a caracterizar',
    'Fuga',
    'Limitação de cobertura',
    'Exame inconclusivo',
  ],
  'Itens não atendidos da NR-13': [
    'Nenhum identificado no escopo',
    'Documentação incompleta',
    'Proteção não comprovada',
    'Prazo excedido',
  ],
  'Plano, croqui e referência de coordenadas': [
    'Axial e relógio',
    'Azimute e altura',
    'Chapa e coordenadas locais',
    'Isométrico e distância desenvolvida',
    'Fileira e coluna',
  ],
  'Método, preparação e verificação do instrumento': [
    'UT pulso-eco',
    'Verificação em bloco de referência',
    'Superfície preparada',
    'Verificação inicial e final',
    'Revestimento compensado por técnica validada',
  ],
  'Memorial, premissas, unidades e resultados': [
    'Referência documental por ponto, em mm',
    'Cálculo por componente em anexo',
    'Análise complementar necessária',
  ],
  'Limitações e regiões sem cobertura': [
    'Sem restrições no escopo previsto',
    'Contato com apoio',
    'Sob isolamento',
    'Atrás de reforço',
    'Face inferior',
    'Acesso bloqueado',
  ],
  'Índice de anexos e certificados': [
    'Sem anomalias internas ou externas observadas',
    'Fotos identificadas por ponto',
    'Certificados relacionados no índice',
    'Mapa de espessuras',
  ],
  'Síntese e restrições': [
    'Sem restrições identificadas no escopo',
    'Operação restrita',
    'Fora de serviço',
    'Avaliação complementar necessária',
  ],
  'Parecer do profissional habilitado': [
    'Integridade demonstrada até a próxima inspeção nas condições registradas',
    'Integridade não demonstrada · manter fora de serviço',
    'Parecer condicionado ao atendimento das restrições',
    'Avaliação inconclusiva',
  ],
  'Recomendações, responsáveis e prazos': [
    'Ampliar mapa de medição',
    'Confirmar indicações',
    'Planejar reparo',
    'Rever proteção',
    'Repetir ensaio',
    'Antes do retorno',
    'Manutenção',
    'Operação',
    'Engenharia',
  ],
  'Próximas inspeções por tipo, data e fundamento': [
    'Externa',
    'Interna',
    'Periódica',
    'Extraordinária',
    'Conforme plano de inspeção',
    'Antes da retomada',
  ],
  'Signatários e funções': ['Engenheiro responsável', 'Inspetor', 'Técnico de END'],
  'Função e faixa': [
    'Medidor de espessura UT',
    'Manômetro padrão',
    'Transdutor de pressão',
    'Termômetro',
    'Paquímetro',
    'Bloco de referência',
    'Luxímetro',
    'Detector multigás',
    'Boroscópio',
  ],
  'Incerteza, validade e aptidão': [
    'Apto no intervalo verificado',
    'Fora da validade',
    'Incerteza inadequada',
    'Verificação pendente',
  ],
  'Componente e local': [
    'Casco',
    'Bocal',
    'Tampo',
    'Espelho',
    'Fornalha',
    'Curva',
    'Tê',
    'Fundo',
    'Teto',
    'Virola',
    'Apoio',
  ],
  'Método / referência': ['Visual', 'UT', 'LP', 'PM', 'Estanqueidade', 'Verificação documental'],
  'Constatação, evidência e ação': [
    'Corrosão',
    'Fuga',
    'Trinca suspeita',
    'Sem indicação relevante',
    'Acompanhar',
    'Reparar',
    'Ampliar exame',
  ],
  'Meio e condições': ['Água', 'Ar', 'Nitrogênio', 'Vapor', 'Temperatura ambiente'],
  'Critério e resultado': ['Atende ao procedimento', 'Não atende', 'Inconclusivo'],
  'Válvula ou manômetro / ID': [
    'Válvula de segurança',
    'Válvula de alívio',
    'Manômetro',
    'Respiro',
    'Transmissor',
  ],
  'Resultados antes e depois': ['Como recebido', 'Após intervenção', 'Não ajustado', 'Reprovado'],
  'Fonte e observação': [
    'Memorial aprovado',
    'Projeto original',
    'Avaliação em serviço',
    'Croqui anexo',
  ],
  'Ponto ou item': [
    'Identificação',
    'Exame externo',
    'Exame interno',
    'Medições',
    'Dispositivos',
    'Conclusões',
  ],
  'Título e registro profissional / UF': [
    'Engenheiro mecânico · CREA',
    'Engenheiro metalurgista · CREA',
    'Engenheiro naval · CREA',
  ],
  'Certificado das válvulas de segurança': ['Anexado', 'Pendente', 'Não aplicável · justificar'],
  'Certificados de sobrepressão e vácuo': ['Anexados', 'Pendentes'],
  Ano: Array.from({ length: 120 }, (_, i) => String(new Date().getFullYear() - i)),
  Revisão: ['00', '01', '02', '03', '04', '05'],
  'Localização na planta': [
    'Casa de caldeiras',
    'Sala de compressores',
    'Utilidades',
    'Produção',
    'Parque de tanques',
  ],
}
const multi = [
  'Mecanismos de dano avaliados',
  'Ensaios e justificativa técnica',
  'Escopo, procedimentos e critérios',
  'Exame externo',
  'Exame interno ou justificativa',
  'Dispositivos de segurança e controles',
  'Constatação, evidência e ação',
  'Recomendações, responsáveis e prazos',
  'Próximas inspeções por tipo, data e fundamento',
  'Método, preparação e verificação do instrumento',
  'Resultados dos exames e desvios',
  'Limitações e regiões sem cobertura',
  'Índice de anexos e certificados',
  'Signatários e funções',
  'Itens não atendidos da NR-13',
]
export function Options({
  name,
  values: f,
  change,
}: {
  name: string
  values: Values
  change: (k: string, v: string) => void
}) {
  const opts = options[name]
  if (!opts) return null
  const many = multi.includes(name)
  const val = f[name] || ''
  const add = (v: string) => {
    const sep = name === 'Signatários e funções' ? '\n' : ' · '
    const parts = val.split(sep).filter(Boolean)
    change(
      name,
      many ? (parts.includes(v) ? parts.filter((x) => x !== v) : [...parts, v]).join(sep) : v,
    )
  }
  const code = name === 'Código de projeto e edição'
  const year = Number(f.Ano)
  return (
    <div className="mt-1 flex flex-wrap gap-1">
      <select
        aria-label={'Opções · ' + name}
        value=""
        onChange={(e) => add(e.target.value)}
        className="w-0 min-w-32 flex-1 rounded border border-petrol/30 bg-teal-50 p-2 text-sm text-petrol"
      >
        <option disabled value="">
          {many ? 'Adicionar ou remover…' : 'Escolher…'}
        </option>
        {opts
          .filter(
            (x) =>
              name !== 'Categoria e fundamento' ||
              (f.Equipamento === 'Caldeira'
                ? /^Categoria [AB]$/.test(x)
                : !/^Categoria [AB]$/.test(x)),
          )
          .map((x) => (
            <option key={x}>{x}</option>
          ))}
      </select>
      {code && (
        <select
          className="rounded border p-2"
          aria-label="Edição do código"
          value=""
          onChange={(e) => change(name, val.split(' · edição ')[0] + ' · edição ' + e.target.value)}
          disabled={!val}
        >
          <option disabled value="">
            Edição…
          </option>
          {options.Ano.map((y) => (
            <option key={y}>{y}</option>
          ))}
        </select>
      )}
      {name === 'Ano' && year > 0 && year <= new Date().getFullYear() && (
        <small>Idade aproximada de {new Date().getFullYear() - year} anos</small>
      )}
      {name.startsWith('Próximas') && (
        <input
          aria-label="Data prevista"
          type="date"
          onChange={(e) =>
            change(name, val + ' · ' + e.target.value.split('-').reverse().join('/'))
          }
        />
      )}
    </div>
  )
}

export function QuickTech({ f, change }: { f: Values; change: (k: string, v: string) => void }) {
  const [raw, set] = useState<Values>({})
  const type = f.Equipamento
  const inputs =
    type === 'Vaso de pressão'
      ? [
          'Volume (m³)',
          'Diâmetro interno de enquadramento (mm)',
          'Pressão máxima de operação em módulo (MPa)',
        ]
      : type === 'Caldeira'
        ? ['Volume (L)', 'Pressão de operação (kPa)']
        : type === 'Tanque metálico'
          ? ['Capacidade (m³)', 'Diâmetro externo (m)']
          : []
  const fluid = f['Classe do fluido']
  const pv = equipment(f)
  const assessment =
    type === 'Tubulação'
      ? ['A', 'B'].includes(fluid) && f['Vínculo'] === 'Sim'
        ? '13.2.1(e) · ligação declarada e classe ' + fluid + '. Verificar exclusões.'
        : 'Rever vínculo e classe A/B conforme 13.2.1(e).'
      : type === 'Tanque metálico'
        ? n(f[inputs[0]]) > 20 && n(f[inputs[1]]) > 3 && ['A', 'B'].includes(fluid)
          ? '13.2.1(f) · critérios iniciais atendidos. Verificar apoio, exclusões e vigência.'
          : 'Verificar 13.2.1(f) · diâmetro externo > 3 m, capacidade > 20 m³ e classe A/B.'
        : pv
  function update(k: string, v: string) {
    change(k, v)
    change('Enquadramento NR-13 e justificativa', '')
    change('Categoria e fundamento', '')
  }
  return (
    <div className="mb-5 rounded-xl bg-teal-50 p-4 text-sm">
      <b>Assistente de enquadramento · NR-13 de 2022</b>
      <p className="my-2">
        Use os dados de placa e operação. Confira as exclusões de 13.2.2 e a vigência antes de
        aplicar.
      </p>
      <div className="grid gap-2 sm:grid-cols-2">
        {inputs.map((k) => (
          <label key={k}>
            {k}
            <input
              aria-label={'Triagem · ' + k}
              className="mt-1 block w-full rounded border p-2"
              inputMode="decimal"
              value={f[k] || ''}
              onChange={(e) => update(k, e.target.value)}
            />
          </label>
        ))}
        {type !== 'Caldeira' && (
          <label>
            Classe do fluido
            <select
              className="mt-1 block w-full rounded border p-2"
              aria-label="Classe na triagem"
              value={fluid || ''}
              onChange={(e) => update('Classe do fluido', e.target.value)}
            >
              <option value="">Selecione</option>
              {['A', 'B', 'C', 'D'].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
        )}
        {type === 'Tubulação' && (
          <label>
            Ligada a vaso ou caldeira abrangido?
            <select
              className="mt-1 block w-full rounded border p-2"
              value={f['Vínculo'] || ''}
              onChange={(e) => update('Vínculo', e.target.value)}
            >
              <option value="">Selecione</option>
              <option>Sim</option>
              <option>Não</option>
            </select>
          </label>
        )}
      </div>
      <p className="my-3">{assessment}</p>
      <button
        disabled={
          inputs.some((k) => !(n(f[k]) > 0)) ||
          (type !== 'Caldeira' && !fluid) ||
          (type === 'Tubulação' && !f['Vínculo'])
        }
        className="font-bold text-petrol underline disabled:text-slate-500"
        onClick={() => {
          change('Enquadramento NR-13 e justificativa', assessment)
          if (/categoria preliminar/i.test(assessment)) change('Categoria e fundamento', assessment)
        }}
      >
        Usar avaliação preliminar
      </button>
      <details className="mt-4">
        <summary className="cursor-pointer font-bold">Informar pressão e temperatura</summary>
        <div className="my-2 flex flex-wrap gap-2">
          {['Pressão', 'Unidade', 'Temperatura'].map((k) =>
            k === 'Unidade' ? (
              <select
                aria-label={k}
                key={k}
                className="rounded border p-2"
                value={raw[k] || 'MPa'}
                onChange={(e) => set({ ...raw, [k]: e.target.value })}
              >
                {['MPa', 'kPa', 'bar', 'kgf/cm²'].map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            ) : (
              <input
                className="w-32 rounded border p-2"
                key={k}
                aria-label={k}
                placeholder={k}
                type="number"
                value={raw[k] || ''}
                onChange={(e) => set({ ...raw, [k]: e.target.value })}
              />
            ),
          )}
        </div>
        {[
          'Condições de operação e unidades',
          'Pressão e temperatura de projeto (com unidades)',
        ].map((k) => (
          <button
            className="mr-4 text-petrol underline disabled:text-slate-500"
            disabled={!raw.Pressão || !raw.Temperatura}
            key={k}
            onClick={() =>
              change(
                k,
                [f[k], raw.Pressão + ' ' + (raw.Unidade || 'MPa') + ' · ' + raw.Temperatura + ' °C']
                  .filter(Boolean)
                  .join(' · '),
              )
            }
          >
            Aplicar em {k}
          </button>
        ))}
      </details>
      <details open className="mt-4">
        <summary className="cursor-pointer font-bold">Documentos disponíveis</summary>
        {documents.map((d) => (
          <div key={d} className="mt-3 border-t pt-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span>{d}</span>
              <select
                aria-label={'Disponível · ' + d}
                className="rounded border p-2"
                value={f['Doc ' + d] || ''}
                onChange={(e) => {
                  const next = { ...f, ['Doc ' + d]: e.target.value }
                  change('Doc ' + d, e.target.value)
                  change(
                    'Prontuário, desenhos e histórico',
                    documents
                      .filter(
                        (k) =>
                          next['Doc ' + k] && !(k === 'Prontuário' && next['Doc ' + k] === 'Não'),
                      )
                      .map((k) =>
                        k === 'Prontuário' && next['Doc ' + k] === 'Sim'
                          ? 'Prontuário · Sim, fornecido pelo cliente'
                          : k + ' · ' + next['Doc ' + k],
                      )
                      .join('\n'),
                  )
                }}
              >
                <option value="">Escolher…</option>
                {(d === 'Prontuário' ? ['Sim', 'Não'] : ['Sim', 'Não', 'Não aplicável']).map(
                  (y) => (
                    <option key={y} value={y}>
                      {d === 'Prontuário'
                        ? y === 'Sim'
                          ? 'Sim, fornecido pelo cliente'
                          : 'Não fornecido pelo cliente'
                        : y}
                    </option>
                  ),
                )}
              </select>
            </div>
            {(f['Doc ' + d] === 'Sim' || unpack(f.pdf).some((file) => file.title === d)) && (
              <FileBox title={d} raw={f.pdf} save={(v) => change('pdf', v)} />
            )}
          </div>
        ))}
      </details>
    </div>
  )
}
