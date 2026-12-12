import { DocsGenerator } from '@/features/docs/components/DocsGenerator'
import { DocsProvider } from '@/features/docs/DocsContext'
import { Seo } from '@/components/Seo'

export default function DocsGeneratorPage() {
  return (
    <DocsProvider>
      <Seo
        title="Gerador de relatórios — INSPRESSÃO Docs"
        description="Gere relatórios de inspeção de vasos de pressão com o gerador autenticado do INSPRESSÃO Docs."
        path="/docs/gerador"
      />
      <DocsGenerator />
    </DocsProvider>
  )
}
