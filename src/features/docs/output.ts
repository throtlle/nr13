export async function blocks(root: HTMLElement) {
  const items: (HTMLElement | HTMLImageElement)[] = []
  for (const el of root.querySelectorAll<HTMLElement>('img,strong,h1,h2,h3,p,b,.pt-12,svg')) {
    if (el.closest('p') && el.tagName === 'STRONG') continue
    if (el.tagName.toLowerCase() === 'svg') {
      const copy = el.cloneNode(true) as SVGElement
      copy.setAttribute('width', '1000')
      copy.setAttribute('height', '440')
      const img = new Image()
      img.src =
        'data:image/svg+xml;charset=utf-8,' +
        encodeURIComponent(new XMLSerializer().serializeToString(copy))
      await img.decode()
      const canvas = document.createElement('canvas')
      canvas.width = 1000
      canvas.height = 440
      canvas.getContext('2d')!.drawImage(img, 0, 0)
      img.src = canvas.toDataURL()
      await img.decode()
      items.push(img)
    } else items.push(el)
  }
  return items
}
