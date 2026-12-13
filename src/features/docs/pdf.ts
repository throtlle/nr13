import { jsPDF } from 'jspdf'
import { embedFiles, type FileNote } from './attachments'
import { blocks } from './output'
export async function pdf(
  root: HTMLElement,
  {
    simulation,
    ready = false,
    files = [],
    certificate = false,
  }: { files?: FileNote[]; certificate?: boolean; simulation?: string; ready?: boolean } = {},
) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true })
  let y = 0
  function start() {
    doc.setFillColor('#0B6B69')
    doc.rect(17, 13, 176, 1.4, 'F')
    doc.setFont('helvetica', 'bold').setFontSize(8).setTextColor('#0B6B69')
    doc.text(
      simulation
        ? 'SIMULAÇÃO    /    TREINAMENTO    /    SEM VALIDADE TÉCNICA'
        : certificate
          ? (ready ? '' : 'MINUTA    /    ') + 'CERTIFICADO    /    VÁLVULA DE SEGURANÇA'
          : ready
            ? 'RELATÓRIO DE INSPEÇÃO    /    NR-13'
            : 'MINUTA    /    RELATÓRIO DE INSPEÇÃO    /    REVISÃO TÉCNICA',
      17,
      20,
    )
    doc.text(String(doc.getNumberOfPages()).padStart(2, '0'), 193, 20, { align: 'right' })
    y = 31
  }
  start()
  for (const node of await blocks(root)) {
    if (node.dataset.newPage) {
      doc.addPage()
      start()
    }
    if (node instanceof HTMLImageElement) {
      await node.decode()
      const k = Math.min(
        162 / node.naturalWidth,
        (node.alt === 'Logo' ? 19 : simulation === 'VP-34' ? 72 : simulation ? 38 : 88) /
          node.naturalHeight,
      )
      const height = node.naturalHeight * k
      if (y + height > 276) {
        doc.addPage()
        start()
      }
      doc.addImage(
        node.src,
        simulation ? 105 - (node.naturalWidth * k) / 2 : 17,
        y,
        node.naturalWidth * k,
        height,
      )
      y += height + 4
      continue
    }
    const heading = /^H/.test(node.tagName)
    const size = node.tagName === 'H1' ? 18 : heading ? 13 : simulation ? 9.5 : 10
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
    const signature = node.classList.contains('pt-12')
    const spaceAfter = text === 'Assinaturas' ? 29 : heading ? 11 : 0
    const spaceBefore = signature ? 14 : 0
    if (y + spaceBefore + Math.min(42, lines.length * size * 0.49 + spaceAfter) > 277) {
      doc.addPage()
      start()
    }
    y += spaceBefore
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
    y += simulation ? 1 : 1.6
  }
  const total = doc.getNumberOfPages()
  const footer = simulation
    ? 'INSPRESSÃO   /   Caso ' + simulation + '   /   Treinamento'
    : root.dataset.footer || 'Relatório de inspeção'
  for (let page = 1; page <= total; page++) {
    doc.setPage(page)
    doc.setDrawColor('#A9C6CD').line(17, 282, 193, 282)
    doc.setFont('helvetica', 'normal').setFontSize(8).setTextColor('#33536B')
    doc.text(doc.splitTextToSize(footer.replace(/\s+/g, ' '), 147)[0], 17, 287)
    doc.text(page + ' de ' + total, 193, 287, { align: 'right' })
  }
  embedFiles(doc, files)
  doc.save(
    simulation
      ? 'simulacao-' + simulation + '.pdf'
      : certificate
        ? (ready ? '' : 'minuta-') + 'certificado-valvula.pdf'
        : ready
          ? 'relatorio-inspecao.pdf'
          : 'minuta-inspecao.pdf',
  )
}
