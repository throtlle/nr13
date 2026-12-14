import { blocks } from './output'
import { Document, Packer, Paragraph, TextRun, ImageRun, Footer, PageNumber } from 'docx'
export async function word(root: HTMLElement) {
  const children: Paragraph[] = []
  let inCover = false
  for (const node of await blocks(root)) {
    if ((inCover && !node.closest('[data-cover]')) || node.dataset.newPage)
      children.push(new Paragraph({ pageBreakBefore: true }))
    inCover = !!node.closest('[data-cover]')
    if (node.closest('p') && node.tagName === 'STRONG') continue
    if (node instanceof HTMLImageElement) {
      await node.decode()
      const scale = Math.min(
        590 / node.naturalWidth,
        (node.alt === 'Logo' ? 65 : node.closest('[data-cover]') ? 180 : 390) / node.naturalHeight,
        1,
      )
      children.push(
        new Paragraph({
          children: [
            new ImageRun({
              type: node.src.startsWith('data:image/png') ? 'png' : 'jpg',
              data: Uint8Array.from(atob(node.src.split(',')[1]), (c) => c.charCodeAt(0)),
              transformation: {
                width: node.naturalWidth * scale,
                height: node.naturalHeight * scale,
              },
            }),
          ],
        }),
      )
    } else {
      const heading = /^H[123]$/.test(node.tagName)
      for (const text of node.innerText.split('\n'))
        children.push(
          new Paragraph({
            keepNext: heading,
            spacing: node.closest('[data-cover]')
              ? { before: heading ? 100 : 30, after: 35 }
              : { before: heading ? 230 : 50, after: 60 },
            children: [
              new TextRun({
                text,
                bold: heading || node.tagName === 'B',
                color: heading ? '006E70' : '183249',
                size: heading ? 27 : 21,
              }),
            ],
          }),
        )
    }
  }
  const doc = new Document({
    sections: [
      {
        children,
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                children: [
                  new TextRun({
                    children: [
                      'Revisão técnica • ',
                      PageNumber.CURRENT,
                      ' / ',
                      PageNumber.TOTAL_PAGES,
                    ],
                  }),
                ],
              }),
            ],
          }),
        },
      },
    ],
  })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(await Packer.toBlob(doc))
  a.download = root.dataset.dossier
    ? 'prontuario.docx'
    : root.dataset.valve
      ? 'certificado-valvula.docx'
      : 'relatorio-inspecao.docx'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 30000)
}
