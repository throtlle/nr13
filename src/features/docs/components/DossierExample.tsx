import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Dossier } from './Dossier'
import {
  invalidateStress,
  component,
  geo,
  head,
  shell,
  materialSource,
  parts,
  zone,
  vessel,
} from '../engineering'
import { records, extra, geometry, reference } from '../dossier'
import type { Report } from '../types'
import atlas from '../atlas.json'

const initial: Report = {
  fields: {
    Equipamento: vessel,
    Tag: 'VP-034',
    Cliente: 'Unidade de treinamento',
    'CNPJ do cliente': 'Fictício',
    'CNPJ da emissora': 'Fictício',
    'Empresa emissora': 'INSPRESSÃO · Exercício de aula',
    'Responsável técnico': 'Exemplo didático',
    'Título e registro profissional / UF': 'Sem registro',
    'ART / documento de responsabilidade': 'Não aplicável ao exercício',
    'Data de emissão': '2026-12-13',
    'Nº do relatório': 'AULA-034',
    Revisão: '01',
    'Unidade e endereço': 'Unidade demonstrativa',
    'Localização na planta': 'Sala de compressores · linha A',
    Fabricante: 'Oficina Escola',
    'Nº de série': 'SIM-034',
    Ano: '2019',
    'Tipo do vaso': 'Horizontal',
    'Tampo 1': 'Elipsoidal 2:1',
    'Tampo 2': 'Elipsoidal 2:1',
    'Diâmetro, geometria e tampos':
      'Cilindro circular, diâmetro interno de cálculo 670 mm, dois tampos 2:1.',
    'Código de projeto e edição': 'ASME VIII-1 · edição 2019',
    Material: 'SA-516 Gr. 70 · chapa de aço carbono, hipótese de aula',
    [materialSource]:
      'S e eficiências adotados somente para o exercício. Em caso real, conferir ASME II-D e juntas no código aplicável.',
    'Classe do fluido': 'C',
    'Serviço e fluido': 'Ar comprimido',
    'Volume (m³)': '0,50',
    'Categoria e fundamento': 'V · classe C e grupo 5. Hipóteses iniciais do exercício.',
    'Enquadramento NR-13 e justificativa':
      'Vaso de ar com produto pressão × volume acima de 8 kPa·m³. Ver triagem abaixo.',
    'Pressão e temperatura de projeto (com unidades)': '1,55 MPa e 100 °C',
    'PMTA ou limite aplicável, unidade e fonte': '1,55 MPa · placa fictícia',
    'Condições de operação e unidades': '0,8 MPa e 40 °C',
    'PMTA de placa (MPa)': '1,55',
    'Pressão local de trabalho (MPa)': '0,8',
    'Temperatura de trabalho (°C)': '40',
    'Temperatura de projeto (°C)': '100',
    'Pressão máxima de operação em módulo (MPa)': '0,8',
    'Diâmetro interno de enquadramento (mm)': '670',
    [geo[0]]: '1,55',
    [geo[1]]: '670',
    [geo[2]]: '110',
    [geo[3]]: '0,85',
    [geo[4]]: '0,85',
    [geo[5]]: '0,5',
    'E do tampo': '0,85',
    [geometry[0]]: '2142,566',
    [geometry[1]]: '6,5',
    [geometry[2]]: '1200',
    ...Object.fromEntries(parts.slice(0, 3).map((part) => [part + ' · ' + extra[1], '0'])),
    [reference[0]]: '1,70',
    [reference[1]]:
      'Limite hipotético de bocais, flanges e demais partes no topo. Desnível desprezado no exercício com ar.',
    [records[0]]: 'Somente pressão interna. Reserva de 0,5 mm. Isolamento térmico ausente.',
    [records[1]]: 'Recuperar rastreabilidade de soldagem, ensaios de fabricação e inspeção final.',
    [records[2]]: 'Croquis esquemáticos da seção 05. Solicitar desenho de fabricação.',
    [records[3]]: 'Registro de fabricação ausente no exercício. Nenhum teste presumido.',
    [records[4]]:
      'Demais limites impostos como dado de aula. Exigir verificação própria em serviço.',
    [records[5]]: 'PSV-034 · conferir ajuste e capacidade no memorial da válvula.',
    [records[6]]:
      'Menor limite referido ao topo entre costado, dois tampos e demais componentes. Hipótese didática.',
    [records[7]]: 'Campanhas fictícias separadas por dois anos.',
    'Dispositivos de segurança e controles':
      'PSV-034 e indicador PI-034, identificações fictícias.',
    'Síntese e restrições':
      'Conferir extensão da perda no tampo direito antes de qualquer decisão. Três pontos para demonstração, sem validade operacional.',
  },
  rows: {
    Pontos: ['B06', 'TE06', 'TD06'].map((id, i) => ({
      'ID do ponto': id,
      'Mapa de origem': atlas.vasos[i ? 1 : 0].title,
      'Componente e coordenadas': [
        'Costado B · 6 h',
        'Tampo esquerdo · 6 h',
        'Tampo direito · 6 h',
      ][i],
      [zone]: parts[i],
      [component]: i ? head : shell,
      'Instrumento / ID': 'UT-01',
      'Nominal (mm)': '8',
      'Medida (mm)': ['6,2', '6,08', '5,90'][i],
      'Leitura anterior (mm)': '6,6',
      'Intervalo comparável (anos)': '2',
      'Mínima de referência (mm)': '6',
      'Fonte e observação': 'Exercício · medidas ilustrativas',
    })),
    Instrumentos: [{ 'ID / série': 'UT-01', 'Função e faixa': 'Ultrassom · instrumento fictício' }],
  },
}
export function DossierExample() {
  const [data, set] = useState(initial)
  return (
    <main className="mx-auto max-w-5xl px-4 pb-16 pt-36">
      <Link className="font-bold text-petrol" to="/docs">
        ← Plataforma
      </Link>
      <p className="mt-5 text-sm font-bold text-orange-800">
        EXEMPLO INTERATIVO · SEM VALIDADE TÉCNICA
      </p>
      <h1 className="mb-3 text-3xl font-bold text-navy">Qual parte limita a pressão?</h1>
      <p>
        Altere a leitura de TD06 de 5,90 para 6,40 mm. Observe qual região passa a limitar o
        conjunto. O exercício é separado dos relatórios profissionais.
      </p>
      <div className="my-4 grid gap-3 sm:grid-cols-3">
        {data.rows.Pontos!.map((row, i) => (
          <label key={i} className="text-sm font-semibold">
            {row['ID do ponto']} · {row[zone]} (mm)
            <input
              className="mt-1 block w-full rounded border p-3"
              inputMode="decimal"
              value={row['Medida (mm)']}
              onChange={(e) =>
                set({
                  ...data,
                  rows: {
                    ...data.rows,
                    Pontos: data.rows.Pontos!.map((r, j) =>
                      j === i ? { ...r, 'Medida (mm)': e.target.value } : r,
                    ),
                  },
                })
              }
            />
          </label>
        ))}
      </div>
      <button className="mb-4 font-semibold text-petrol underline" onClick={() => set(initial)}>
        Restaurar exemplo
      </button>
      <Dossier
        demo
        data={data}
        change={(k, v) =>
          set((current) => {
            const fields = { ...current.fields, [k]: v }
            invalidateStress(current.fields, k, v, (key, value) => {
              fields[key] = value
            })
            return { ...current, fields }
          })
        }
      />
    </main>
  )
}
