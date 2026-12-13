import { useState } from 'react'
import { toast } from 'sonner'
import type { Report } from './types'
import type { jsPDF } from 'jspdf'

export type FileNote = { title: string; name: string; content: string }
export function unpack(raw?: string): FileNote[] {
  if (!raw) return []
  const files = JSON.parse(raw)
  if (
    !Array.isArray(files) ||
    files.length > 25 ||
    files.some(
      (f) =>
        typeof f.name !== 'string' ||
        typeof f.title !== 'string' ||
        typeof f.content !== 'string' ||
        f.content.length % 4 !== 0 ||
        !/^JVBERi0[A-Za-z0-9+/]+=*$/.test(f.content),
    )
  )
    throw Error('PDF inválido')
  return files
}
export function listFiles(data: Report) {
  return [
    ...unpack(data.fields.pdf),
    ...Object.entries(data.rows).flatMap(([group, rows]) =>
      rows.flatMap((r, i) =>
        unpack(r.pdf).map((file) => ({
          ...file,
          title:
            group +
            ' ' +
            (i + 1) +
            ' · ' +
            (r['ID / série'] ||
              r['Componente e local'] ||
              r['Válvula ou manômetro / ID'] ||
              r.Modalidade ||
              file.title),
        })),
      ),
    ),
  ]
}
export function FileBox({
  raw,
  save,
  title,
}: {
  raw?: string
  save: (raw: string) => void
  title: string
}) {
  const files = unpack(raw)
  const [busy, set] = useState(false)
  return (
    <div className="my-2 break-words text-sm">
      <label className="inline-flex cursor-pointer items-center gap-2 font-semibold text-petrol underline focus-within:ring">
        {busy ? 'Lendo PDF…' : '+ Anexar PDF · ' + title}
        <input
          type="file"
          className="sr-only"
          accept="application/pdf,.pdf"
          multiple
          disabled={busy}
          onChange={async (e) => {
            const input = e.currentTarget
            const batch = Array.from(input.files || [])
            input.value = ''
            if (!batch.length) return
            set(true)
            try {
              if (batch.length + files.length > 25 || batch.some((f) => f.size > 12000000))
                throw Error()
              const next = await Promise.all(
                batch.map(async (file) => {
                  const bytes = new Uint8Array(await file.arrayBuffer())
                  if (
                    String.fromCharCode(...bytes.slice(0, 5)) !== '%PDF-' ||
                    !new TextDecoder().decode(bytes.slice(-2048)).includes('%%EOF')
                  )
                    throw Error()
                  let body = ''
                  for (let i = 0; i < bytes.length; i += 32768)
                    body += String.fromCharCode(...bytes.subarray(i, i + 32768))
                  return { name: file.name, title, content: btoa(body) }
                }),
              )
              save(JSON.stringify([...files, ...next]))
            } catch {
              toast.error(
                'Confira o formato PDF e o tamanho de até 12 MB por arquivo. Máximo de 25 por grupo.',
              )
            } finally {
              set(false)
            }
          }}
        />
      </label>
      {files.map(
        (f, i) =>
          f.title === title && (
            <div key={i} className="mt-2 flex flex-wrap gap-2">
              <a
                className="break-all underline"
                download={f.name}
                href={'data:application/pdf;base64,' + f.content}
              >
                {f.name}
              </a>
              <button
                disabled={busy}
                type="button"
                onClick={() => save(JSON.stringify(files.filter((_, j) => i !== j)))}
              >
                Remover PDF
              </button>
            </div>
          ),
      )}
    </div>
  )
}
export function AttachmentIndex({ files }: { files: FileNote[] }) {
  if (!files.length) return null
  return (
    <>
      <h2>Documentos anexos</h2>
      {files.map((f, i) => (
        <p key={i}>
          Anexo {i + 1} · {f.title} · {f.name}
        </p>
      ))}
      <p>
        Na exportação direta em PDF, consulte o painel Anexos em um leitor compatível. Na impressão
        e no Word, reúna os originais separadamente.
      </p>
    </>
  )
}

// O índice do PDF usa IDs ASCII estáveis. O nome original fica no índice visível.
// Não importar páginas ou executar conteúdo dos PDFs enviados.
export function embedFiles(doc: jsPDF, files: FileNote[]) {
  if (!files.length) return
  const api = doc.internal as unknown as {
    events: { subscribe: (event: string, callback: () => void) => void }
    newObject: () => number
    write: (data: string) => void
  }
  const names: string[] = []
  api.events.subscribe('putResources', () => {
    files.forEach((file, i) => {
      const name = 'Anexo-' + String(i + 1).padStart(4, '0') + '.pdf'
      const bytes = atob(file.content)
      const stream = api.newObject()
      api.write(
        '<< /Type /EmbeddedFile /Subtype /application#2Fpdf /Length ' + bytes.length + ' >>',
      )
      api.write('stream')
      api.write(bytes)
      api.write('endstream')
      api.write('endobj')
      const ref = api.newObject()
      api.write('<< /Type /Filespec /F (' + name + ') /EF << /F ' + stream + ' 0 R >> >>')
      api.write('endobj')
      names.push('(' + name + ') ' + ref + ' 0 R')
    })
  })
  api.events.subscribe('putCatalog', () =>
    api.write('/Names << /EmbeddedFiles << /Names [' + names.join(' ') + '] >> >>'),
  )
}
