import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { EMPTY_DOCS_STATE, isDocsStateEmpty, type DocsState } from '@/features/docs/types'

interface DocsContextValue {
  documentName: string
  setDocumentName: (name: string) => void
  state: DocsState
  setStepValue: <K extends keyof Omit<DocsState, 'export'>>(
    step: K,
    values: Partial<DocsState[K]>,
  ) => void
  hasUnsavedData: boolean
  reset: () => void
}

const DocsContext = createContext<DocsContextValue | null>(null)

const DEFAULT_DOCUMENT_NAME = 'Relatório de inspeção sem título'

export function DocsProvider({ children }: { children: ReactNode }) {
  const [documentName, setDocumentName] = useState(DEFAULT_DOCUMENT_NAME)
  const [state, setState] = useState<DocsState>(EMPTY_DOCS_STATE)

  const setStepValue = useCallback(
    <K extends keyof Omit<DocsState, 'export'>>(step: K, values: Partial<DocsState[K]>) => {
      setState((prev) => ({ ...prev, [step]: { ...prev[step], ...values } }))
    },
    [],
  )

  const hasUnsavedData = useMemo(() => !isDocsStateEmpty(state), [state])

  const reset = useCallback(() => {
    setDocumentName(DEFAULT_DOCUMENT_NAME)
    setState(EMPTY_DOCS_STATE)
  }, [])

  const value = useMemo(
    () => ({ documentName, setDocumentName, state, setStepValue, hasUnsavedData, reset }),
    [documentName, state, setStepValue, hasUnsavedData, reset],
  )

  return <DocsContext.Provider value={value}>{children}</DocsContext.Provider>
}

export function useDocs() {
  const context = useContext(DocsContext)
  if (!context) {
    throw new Error('useDocs deve ser usado dentro de DocsProvider')
  }
  return context
}
