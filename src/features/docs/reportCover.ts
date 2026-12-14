import type { jsPDF } from 'jspdf'
import { photo } from './inspection'

// Use the same visible values as the preview and Word export.
export async function reportCover(doc: jsPDF, cover: HTMLElement) {
  const navy = '#09293F',
    teal = '#0B6B69',
    orange = '#FF863D',
    white = '#FFFFFF'
  async function fit(image: HTMLImageElement, x: number, y: number, w: number, h: number) {
    await image.decode()
    const scale = Math.min(w / image.naturalWidth, h / image.naturalHeight)
    const iw = image.naturalWidth * scale,
      ih = image.naturalHeight * scale
    doc.addImage(image.src, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih)
  }
  function write(
    text: string,
    x: number,
    y: number,
    size: number,
    width: number,
    color = navy,
    max = 1,
    bold = true,
  ) {
    if (!text) return
    doc.setTextColor(color).setFont('helvetica', bold ? 'bold' : 'normal')
    let lines: string[]
    do {
      doc.setFontSize(size)
      lines = doc.splitTextToSize(text.replace(/\s+/g, ' ').trim(), width)
      size -= 0.5
    } while (lines.length > max && size >= 8)
    if (lines.length > max) lines[max - 1] = lines[max - 1].slice(0, -3) + '...'
    doc.text(lines.slice(0, max), x, y)
  }
  const get = (key: string) => cover.querySelector<HTMLElement>(key)?.innerText || ''
  const logos = cover.querySelectorAll<HTMLImageElement>('img[alt="Logo"]')
  for (const [i, img] of Array.from(logos).entries()) await fit(img, i ? 131 : 17, 11, 62, 24)
  write(get('strong'), 17, 44, 11, 175, teal)
  doc.setFillColor(navy).rect(0, 52, 210, 94, 'F')
  doc.setFillColor(orange).rect(17, 63, 18, 2, 'F')
  write(get('b'), 17, 74, 9, 176, orange)
  const equipment = cover.querySelector<HTMLImageElement>('img[alt="' + photo + '"]')
  const width = equipment ? 99 : 176
  write(get('h1'), 17, 89, 21, width, white, 3)
  write(get(':scope > p:nth-of-type(1)'), 17, 119, 12, width, white, 2)
  write(get(':scope > p:nth-of-type(3)'), 17, 133, 11, width, '#C4ECE6', 2)
  if (equipment) {
    doc.setFillColor(white).roundedRect(122, 78, 71, 59, 2, 2, 'F')
    await fit(equipment, 124, 80, 67, 55)
  }
  write(get('h2'), 17, 160, 16, 176, navy, 2)
  write(get(':scope > p:nth-of-type(2)'), 17, 175, 11, 176, navy, 2, false)
  doc.setFillColor('#E8F4F3').roundedRect(17, 189, 176, 46, 2, 2, 'F')
  const date = (key: string) => get('[data-date="' + key + '"]')
  write(date('start'), 22, 200, 11, 79, teal)
  write(date('end'), 107, 200, 11, 80, teal)
  write(date('issue'), 22, 213, 11, 79, teal)
  write(date('next'), 107, 213, 11, 82, teal)
  write(date('valid'), 22, 226, 11, 166, navy)
  write('RESPONSÁVEL TÉCNICO', 17, 246, 8, 175, teal)
  write(get('h3'), 17, 255, 13, 176, navy, 2)
  write(get(':scope > p:nth-of-type(4)'), 17, 268, 10, 176, navy, 2, false)
}
