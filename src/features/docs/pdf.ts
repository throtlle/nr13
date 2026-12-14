import { reportCover } from './reportCover'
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
        : root.dataset.dossier
          ? (root.dataset.dossier === 'demo'
              ? 'SIMULAÇÃO    /    SEM VALIDADE TÉCNICA    /    '
              : ready
                ? ''
                : 'MINUTA    /    ') + 'RECONSTITUIÇÃO DE PRONTUÁRIO'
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
  const cover = root.querySelector<HTMLElement>('[data-cover]')
  if (cover?.hasAttribute('data-inspection')) {
    await reportCover(doc, cover)
    doc.addPage()
  } else if (cover) {
    doc.setFillColor('#09293F').rect(0, 69, 210, 122, 'F')
    doc.setFillColor('#FD7617').rect(17, 83, 27, 2, 'F')
    const logos = cover.querySelectorAll('img')
    for (const [i, img] of Array.from(logos).entries()) {
      await img.decode()
      const scale = Math.min(68 / img.naturalWidth, 29 / img.naturalHeight)
      doc.addImage(
        img.src,
        i ? 193 - img.naturalWidth * scale : 17,
        20,
        img.naturalWidth * scale,
        img.naturalHeight * scale,
      )
    }
    const line = (query: string, y: number, size: number, color: string, max = 2) => {
      const raw = cover.querySelector<HTMLElement>(query)?.innerText?.trim()
      if (!raw) return
      doc.setFont('helvetica', 'bold').setFontSize(size).setTextColor(color)
      doc.text(doc.splitTextToSize(raw, 175).slice(0, max), 17, y)
    }
    line('strong', 60, 12, '#0B6B69', 1)
    line('b', 96, 10, '#FFAB63')
    line('h1', 116, 24, '#FFFFFF')
    line('p', 148, 16, '#FFFFFF')
    line('p:nth-of-type(3)', 175, 11, '#BDEFE3')
    line('h2', 211, 17, '#093450')
    line('p:nth-of-type(2)', 230, 11, '#33536B')
    line('h3', 253, 13, '#0B6B69')
    line('p:nth-of-type(4)', 266, 10, '#33536B')
    doc.addPage()
  }
  start()
  for (const node of await blocks(root)) {
    if (cover?.contains(node)) continue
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
        .setTextColor(
          node.closest('[data-warning=true]') ? '#C2410C' : heading ? '#006E70' : '#172F44',
        )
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
    root.dataset.dossier
      ? root.dataset.dossier === 'demo'
        ? 'exemplo-prontuario.pdf'
        : ready
          ? 'prontuario.pdf'
          : 'minuta-prontuario.pdf'
      : simulation
        ? 'simulacao-' + simulation + '.pdf'
        : certificate
          ? (ready ? '' : 'minuta-') + 'certificado-valvula.pdf'
          : ready
            ? 'relatorio-inspecao.pdf'
            : 'minuta-inspecao.pdf',
  )
}
