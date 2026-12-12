import { DocsGenerator } from '@/features/docs/components/DocsGenerator'
import { Seo } from '@/components/Seo'

export default function DocsGeneratorPage() {
  return (
    <>
      <Seo
        noIndex
        title="Gerador de relatórios — INSPRESSÃO Docs"
        description="Gere relatórios de inspeção de equipamentos no INSPRESSÃO Docs e salve em Word ou PDF."
        path="/docs/gerador"
      />
      <DocsGenerator />
    </>
  )
}
