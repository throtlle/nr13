import { useEffect } from 'react'

const SITE_NAME = 'INSPRESSÃO'
const DEFAULT_DESCRIPTION = 'Tecnologia para inspeção, relatórios técnicos e educação industrial.'

interface SeoProps {
  title: string
  description?: string
  path?: string
  noIndex?: boolean
}

function upsertMeta(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector<HTMLMetaElement>(selector)
  if (!element) {
    element = document.createElement('meta')
    document.head.appendChild(element)
  }
  Object.entries(attributes).forEach(([key, value]) => element?.setAttribute(key, value))
}

function upsertCanonical(url: string) {
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!element) {
    element = document.createElement('link')
    element.rel = 'canonical'
    document.head.appendChild(element)
  }
  element.href = url
}

export function Seo({ title, description = DEFAULT_DESCRIPTION, path, noIndex = false }: SeoProps) {
  useEffect(() => {
    const pageTitle = title === SITE_NAME ? SITE_NAME : `${title} | ${SITE_NAME}`
    const canonical = new URL(path ?? window.location.pathname, window.location.origin).href
    document.title = pageTitle
    upsertMeta('meta[name="description"]', { name: 'description', content: description })
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: pageTitle })
    upsertMeta('meta[property="og:description"]', {
      property: 'og:description',
      content: description,
    })
    upsertMeta('meta[property="og:type"]', { property: 'og:type', content: 'website' })
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonical })
    upsertMeta('meta[name="robots"]', {
      name: 'robots',
      content: noIndex ? 'noindex, nofollow' : 'index, follow',
    })
    upsertCanonical(canonical)
  }, [title, description, path, noIndex])

  return null
}
