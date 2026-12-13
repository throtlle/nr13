import { useSearchParams } from 'react-router-dom'
import { DossierExample } from '@/features/docs/components/DossierExample'
import { DocsGenerator } from '@/features/docs/components/DocsGenerator'
import { Seo } from '@/components/Seo'

export default function DocsGeneratorPage() {
  const [search] = useSearchParams()
  return (
    <>
      <Seo
        noIndex
        title="Gerador de relatórios — INSPRESSÃO Docs"
        description="Gere relatórios de inspeção de equipamentos no INSPRESSÃO Docs e salve em Word ou PDF."
        path="/docs/gerador"
      />
      {search.get('exemplo') === 'prontuario' ? <DossierExample /> : <DocsGenerator />}
    </>
  )
}
