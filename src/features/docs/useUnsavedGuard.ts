import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export const CONFIRM_MESSAGE =
  'Há dados preenchidos em memória. Sair do gerador descartará tudo. Deseja sair mesmo assim?'

/**
 * Protege os dados em memória do gerador. O App usa `BrowserRouter` puro
 * (sem data router), onde o `useBlocker` não está disponível — então o guard:
 *  - intercepta em fase de captura os cliques em links que saem do gerador;
 *  - avisa no recarregamento/fechamento da aba via `beforeunload`.
 * Ao confirmar a saída, os dados em memória são descartados.
 */
export function useUnsavedGuard(hasUnsavedData: boolean, onDiscard: () => void) {
  const navigate = useNavigate()

  useEffect(() => {
    if (!hasUnsavedData) return

    const onBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault()
      // Chrome requer returnValue definido para exibir o aviso.
      event.returnValue = ''
    }

    const onClickCapture = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey) return
      const anchor = (event.target as HTMLElement | null)?.closest?.('a[href]')
      if (!anchor) return
      const href = anchor.getAttribute('href')
      if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:'))
        return
      let target: URL
      try {
        target = new URL(href, window.location.origin)
      } catch {
        return
      }
      if (target.origin !== window.location.origin) return
      if (target.pathname === window.location.pathname && target.search === window.location.search)
        return

      event.preventDefault()
      event.stopPropagation()
      if (window.confirm(CONFIRM_MESSAGE)) {
        onDiscard()
        navigate(`${target.pathname}${target.search}${target.hash}`)
      }
    }

    window.addEventListener('beforeunload', onBeforeUnload)
    document.addEventListener('click', onClickCapture, true)
    return () => {
      window.removeEventListener('beforeunload', onBeforeUnload)
      document.removeEventListener('click', onClickCapture, true)
    }
  }, [hasUnsavedData, onDiscard, navigate])
}

/** Confirmação usada pelo botão explícito "Sair do gerador". */
export function confirmDiscard(): boolean {
  return window.confirm(CONFIRM_MESSAGE)
}
