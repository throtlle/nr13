import { CourseCards, categories as subjects } from '@/features/docs/components/CourseCards'
import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, BookOpen, Filter } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Mascot } from '@/components/Mascot'
import { Seo } from '@/components/Seo'
import { LoadingState } from '@/components/LoadingState'
import { listPublishedCourses, type Course } from '@/services/courses'
import { cn } from '@/lib/utils'

const categories = [
  'Todos',
  'NR-13',
  'Vasos de pressão',
  'Caldeiras',
  'Tubulações industriais',
  'Tanques metálicos',
  'Válvulas de segurança',
  'Inspeção visual',
  'Ensaios não destrutivos',
  'Medição de espessura',
  'Corrosão',
]

export default function CourseCatalog() {
  const [searchParams, setSearchParams] = useSearchParams()
  const selected = searchParams.get('categoria') || 'Todos'
  const localCourses = [...subjects, 'Todos', 'NR-13'].includes(selected)
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    setLoading(true)
    setError(false)
    void listPublishedCourses(selected === 'Todos' ? undefined : selected)
      .then(setCourses)
      .catch(() => setError(true))
      .finally(() => setLoading(false))
  }, [selected])

  function choose(category: string) {
    setSearchParams(category === 'Todos' ? {} : { categoria: category }, { replace: true })
  }

  return (
    <>
      <Seo
        title="Catálogo de Cursos"
        description="Catálogo de cursos técnicos publicados pela Academia INSPRESSÃO."
        path="/academia/cursos"
      />
      <section className="bg-navy pb-16 pt-40 text-white">
        <div className="container-industrial">
          <p className="overline text-orange">Academia INSPRESSÃO</p>
          <h1 className="mt-4 font-display text-4xl font-bold md:text-5xl">Catálogo de cursos</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
            Encontre conteúdos técnicos publicados para apoiar sua evolução profissional.
          </p>
        </div>
      </section>
      <section className="section-space bg-background">
        <div className="container-industrial">
          <div className="flex items-center gap-2 text-sm font-semibold text-navy">
            <Filter className="size-4" />
            Filtrar por categoria
          </div>
          <div className="mt-4 flex gap-2 overflow-x-auto pb-3">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => choose(category)}
                className={cn(
                  'min-h-10 shrink-0 rounded-full border px-4 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2',
                  selected === category
                    ? 'border-petrol bg-petrol text-white'
                    : 'bg-white text-graphite hover:border-petrol hover:text-petrol',
                )}
              >
                {category}
              </button>
            ))}
          </div>
          {localCourses && <CourseCards category={selected} />}
          <div className="mt-10" aria-live="polite">
            {localCourses && (loading || error || courses.length === 0) ? null : loading ? (
              <LoadingState label="Carregando catálogo…" />
            ) : error ? (
              <div className="rounded-2xl border border-destructive/30 bg-destructive/5 p-8 text-center">
                <h2 className="font-display text-2xl font-bold text-navy">
                  Não foi possível carregar o catálogo
                </h2>
                <p className="mt-3 text-muted-foreground">Tente novamente em instantes.</p>
                <Button className="mt-5" onClick={() => window.location.reload()}>
                  Tentar novamente
                </Button>
              </div>
            ) : courses.length === 0 ? (
              <div className="grid min-h-[430px] items-center gap-8 rounded-3xl border bg-white p-8 lg:grid-cols-[.7fr_1.3fr]">
                <Mascot className="mx-auto w-full max-w-xs rounded-2xl" />
                <div>
                  <p className="overline text-petrol">Em preparação</p>
                  <h2 className="mt-4 font-display text-3xl font-bold text-navy">
                    Catálogo em construção
                  </h2>
                  <p className="mt-4 max-w-xl text-lg leading-8 text-muted-foreground">
                    Ainda não há cursos publicados nesta categoria. Em breve, você encontrará
                    conteúdos em NR-13, vasos de pressão, inspeção e integridade industrial.
                  </p>
                  <Button
                    asChild
                    variant="outline"
                    className="mt-6 border-petrol text-petrol hover:bg-petrol/10"
                  >
                    <Link to="/academia">Conhecer a Academia</Link>
                  </Button>
                </div>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {courses.map((course) => (
                  <article key={course.id} className="premium-card relative overflow-hidden">
                    {course.coverUrl ? (
                      <img
                        src={course.coverUrl}
                        alt={`Capa do curso ${course.title}`}
                        width={640}
                        height={360}
                        loading="lazy"
                        decoding="async"
                        className="aspect-video w-full object-cover"
                      />
                    ) : (
                      <div className="grid aspect-video place-items-center bg-navy">
                        <BookOpen className="size-10 text-orange" />
                      </div>
                    )}
                    <div className="p-6">
                      <p className="text-xs font-bold uppercase tracking-widest text-petrol">
                        {course.category}
                      </p>
                      <h2 className="mt-3 font-display text-xl font-bold text-navy">
                        <Link
                          to={`/academia/cursos/${encodeURIComponent(course.id)}`}
                          className="after:absolute after:inset-0 focus-visible:outline-none"
                        >
                          {course.title}
                        </Link>
                      </h2>
                      <p className="mt-3 line-clamp-3 leading-7 text-muted-foreground">
                        {course.shortDescription}
                      </p>
                      <span className="mt-5 inline-flex items-center font-semibold text-petrol">
                        Ver curso <ArrowRight className="ml-2 size-4" />
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
