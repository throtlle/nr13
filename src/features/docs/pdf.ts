import { jsPDF } from 'jspdf'
import { blocks } from './output'
export async function pdf(root: HTMLElement) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true })
  let y = 0
  function start() {
    doc.setFillColor('#0B6B69')
    doc.rect(17, 13, 176, 1.4, 'F')
    doc.setFont('helvetica', 'bold').setFontSize(8).setTextColor('#0B6B69')
    doc.text('RELATÓRIO DE INSPEÇÃO     /     REVISÃO TÉCNICA', 17, 20)
    doc.text(String(doc.getNumberOfPages()).padStart(2, '0'), 193, 20, { align: 'right' })
    y = 31
  }
  start()
  for (const node of await blocks(root)) {
    if (node instanceof HTMLImageElement) {
      await node.decode()
      const k = Math.min(
        162 / node.naturalWidth,
        (node.alt === 'Logo' ? 19 : 88) / node.naturalHeight,
      )
      const height = node.naturalHeight * k
      if (y + height > 276) {
        doc.addPage()
        start()
      }
      doc.addImage(node.src, 17, y, node.naturalWidth * k, height)
      y += height + 4
      continue
    }
    const heading = /^H/.test(node.tagName)
    const size = node.tagName === 'H1' ? 19 : heading ? 13 : 10
    const text = node.innerText
      .replaceAll('−', '-')
      .replaceAll('ₗ', 'L')
      .replaceAll('꜀', 'C')
      .replaceAll('ρ', 'rho')
      .replaceAll('θ', 'theta')
      .replaceAll('₂', '2')
      .replaceAll('₁', '1')
    if (!text.trim()) continue
    if (heading) y += 3
    doc.setFont('helvetica', heading || node.tagName === 'B' ? 'bold' : 'normal').setFontSize(size)
    const lines = doc.splitTextToSize(text, 174) as string[]
    if (y + Math.min(32, lines.length * size * 0.49 + (heading ? 11 : 0)) > 277) {
      doc.addPage()
      start()
    }
    for (const line of lines) {
      if (y > 277) {
        doc.addPage()
        start()
      }
      doc
        .setTextColor(heading ? '#006E70' : '#172F44')
        .setFont('helvetica', heading || node.tagName === 'B' ? 'bold' : 'normal')
        .setFontSize(size)
      doc.text(line, 17, y)
      y += size * 0.49
    }
    y += 1.6
  }
  doc.save('relatorio-inspecao.pdf')
}
