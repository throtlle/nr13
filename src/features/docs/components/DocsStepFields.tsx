import { dates, photo, validity } from '../inspection'
import { component, methods } from '../engineering'
import { useId, useState } from 'react'
import { toast } from 'sonner'
import { Options } from './Options'
import { fixed, valve } from '../valve'
import { models } from '../types'
const ends = [
  'Elipsoidal 2:1',
  'Torisférico',
  'Hemisférico',
  'Plano',
  'Cônico',
  'Outro · descrever na geometria',
]
const choices: Record<string, string[]> = {
  ...fixed,
  'Tampo 1': ends,
  'Tampo 2': ends,
  'Medição de espessura realizada?': ['Sim', 'Não'],
  Equipamento: [...Object.keys(models), valve],
  [component]: ['Memorial externo'],
  'Classe do fluido': ['A', 'B', 'C', 'D'],
  'Tipo de inspeção': ['Inicial', 'Periódica', 'Extraordinária', 'Complementar'],
  Situação: ['Satisfatório', 'Insatisfatório', 'Não aplicável', 'Não verificado', 'Inconclusivo'],
  Modalidade: [
    'Estanqueidade',
    'Hidrostático',
    'Ultrassom',
    'Visual',
    'Réplica metalográfica',
    'Boroscopia',
    'Dureza',
    'PMI',
    'UT de defeitos',
    'Líquido penetrante',
    'Partículas magnéticas',
    'Exame dimensional',
    'Outro END',
    'Teste funcional',
    'Calibração',
  ],
}
export function Fields({
  keysList,
  values,
  change,
  long = false,
  asset,
}: {
  keysList: string[]
  values: Record<string, string>
  change: (k: string, v: string) => void
  long?: boolean
  asset?: string
}) {
  const prefix = useId()
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {keysList.map((k, index) => {
        const props = {
          id: prefix + '-' + index,
          'aria-label': k === 'Fim' ? 'Data da inspeção (fim)' : k,
          className:
            'mt-1 block w-full rounded-lg border border-slate-300 bg-white p-3 font-normal text-base',
          value: values[k] ?? '',
          onChange: (e: { target: { value: string } }) => change(k, e.target.value),
        }
        const dateField = dates.includes(k)
        const multiline = !dateField && (long || k.length > 32)
        return (
          <div
            key={k}
            className={
              'min-w-0 text-sm font-semibold text-navy ' + (multiline ? 'sm:col-span-2' : '')
            }
          >
            <label htmlFor={props.id} className="block mt-1">
              {(
                {
                  Início: 'Data de início da inspeção',
                  Fim: 'Data de término da inspeção',
                  [validity]: 'Validade do parecer até · se aplicável',
                  'Localização na planta': 'Localização na planta · escolha ou digite abaixo',
                  'Tampo 1':
                    values['Tipo do vaso'] === 'Vertical' ? 'Tampo superior' : 'Tampo esquerdo',
                  'Tampo 2':
                    values['Tipo do vaso'] === 'Vertical' ? 'Tampo inferior' : 'Tampo direito',
                  'Nº de série': 'Nº de identificação ou série da placa',
                  'Plano, croqui e referência de coordenadas':
                    'Onde começou a medir? Indique o desenho e o ponto de partida',
                  'Componente e coordenadas': 'Local exato · peça, distância e lado',
                  'Intervalo comparável (anos)': 'Anos entre leituras no mesmo local',
                  'Limitações e regiões sem cobertura': 'Que partes ficaram sem exame e por quê?',
                  'Exame externo': 'Resultado do exame externo',
                  'Exame interno ou justificativa': 'Resultado do exame interno ou justificativa',
                } as Record<string, string>
              )[k] || (k === 'Fim' ? 'Data da inspeção (fim)' : k)}
            </label>
            {!choices[k] && <Options name={k} values={values} change={change} />}
            {choices[k] ? (
              <select {...props}>
                <option value="">Selecionar…</option>
                {[...choices[k], ...(k === component ? (methods[asset] ?? []) : [])].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            ) : multiline ? (
              <textarea rows={2} {...props} />
            ) : (
              <input
                {...props}
                placeholder={
                  k === 'Localização na planta'
                    ? 'Ex. Planta 2, galpão B, setor de utilidades'
                    : undefined
                }
                autoComplete="off"
                type={dateField ? 'date' : 'text'}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}
export function Picture({
  logo = false,
  client = false,
  equipment = false,
  value,
  change,
}: {
  equipment?: boolean
  client?: boolean
  logo?: boolean
  value?: string
  change: (url: string) => void
}) {
  const [busy, setBusy] = useState(false)
  async function read(file: File) {
    setBusy(true)
    try {
      if (file.size > 12000000 || !['image/jpeg', 'image/png'].includes(file.type)) throw Error()
      const image = await createImageBitmap(file)
      const c = document.createElement('canvas')
      const scale = Math.min(1, (logo ? 500 : 1400) / Math.max(image.width, image.height))
      c.width = Math.max(1, Math.round(image.width * scale))
      c.height = Math.max(1, Math.round(image.height * scale))
      c.getContext('2d')!.drawImage(image, 0, 0, c.width, c.height)
      image.close()
      const url = c.toDataURL(logo ? 'image/png' : 'image/jpeg', 0.82)
      if (url.length > 2000000) throw Error()
      change(url)
    } catch {
      toast.error('Use uma imagem PNG ou JPEG menor, de até 12 MB.')
    } finally {
      setBusy(false)
    }
  }
  return (
    <div className="my-4 rounded-xl border border-dashed p-4">
      <label className="text-sm font-semibold">
        {equipment
          ? photo
          : client
            ? 'Logotipo do cliente'
            : logo
              ? 'Logotipo da emissora'
              : 'Fotografia'}{' '}
        · PNG/JPEG até 12 MB
        <input
          className="mt-2 block max-w-full"
          disabled={busy}
          type="file"
          accept="image/png,image/jpeg"
          onChange={(e) => {
            const file = e.target.files?.[0]
            if (file) void read(file)
            e.target.value = ''
          }}
        />
      </label>
      {value && (
        <>
          <img
            className="my-3 max-h-48"
            alt={equipment ? photo : logo ? 'Logotipo' : 'Evidência'}
            src={value}
          />
          <button className="underline" onClick={() => change('')}>
            Remover imagem
          </button>
        </>
      )}
    </div>
  )
}
