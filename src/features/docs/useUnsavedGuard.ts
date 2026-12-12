import { useEffect } from 'react'
import { useBlocker } from 'react-router-dom'

export function useUnsavedGuard(dirty: boolean) {
  const blocker = useBlocker(dirty)
  useEffect(() => {
    if (blocker.state === 'blocked') {
      if (
        window.confirm(
          'Sair e descartar o relatório em memória? Baixe o rascunho antes de sair para continuar depois.',
        )
      )
        blocker.proceed()
      else blocker.reset()
    }
  }, [blocker])
  useEffect(() => {
    if (!dirty) return
    const warn = (e: BeforeUnloadEvent) => {
      e.preventDefault()
      e.returnValue = ''
    }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])
}
