import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Mascot } from '@/components/Mascot'
import { Seo } from '@/components/Seo'

export default function NotFound() {
  return (
    <>
      <Seo title="Página não encontrada" noIndex />
      <section className="container-industrial grid min-h-dvh items-center gap-10 py-20 lg:grid-cols-2">
        <Mascot className="mx-auto w-full max-w-md rounded-3xl" />
        <div>
          <p className="overline text-petrol">Erro 404</p>
          <h1 className="mt-4 font-display text-4xl font-bold text-navy md:text-5xl">
            Esta página saiu do mapa técnico.
          </h1>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            O endereço pode estar incorreto ou o conteúdo foi movido.
          </p>
          <Button asChild className="mt-7 bg-orange text-white hover:bg-orange-dark">
            <Link to="/">
              <ArrowLeft className="mr-2 size-4" />
              Voltar ao início
            </Link>
          </Button>
        </div>
      </section>
    </>
  )
}
