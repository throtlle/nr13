import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  BookOpenCheck,
  CheckCircle2,
  Clock3,
  GraduationCap,
  UserRound,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { LoadingState } from '@/components/LoadingState'
import { Mascot } from '@/components/Mascot'
import { Seo } from '@/components/Seo'
import { getPublishedCourse, type Course } from '@/services/courses'

function TextSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-2xl font-bold text-navy">{title}</h2>
      <div className="mt-4 leading-7 text-muted-foreground">{children}</div>
    </section>
  )
}

export default function CourseDetail() {
  const { id = '' } = useParams()
  const [course, setCourse] = useState<Course | null>(null)
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    void getPublishedCourse(id)
      .then(setCourse)
      .finally(() => setLoading(false))
  }, [id])

  if (loading)
    return (
      <>
        <Seo title="Carregando curso" noIndex />
        <section className="container-industrial pb-24 pt-40">
          <LoadingState label="Carregando curso…" />
        </section>
      </>
    )
  if (!course)
    return (
      <>
        <Seo title="Curso não encontrado" noIndex />
        <section className="container-industrial grid min-h-[700px] items-center gap-10 pb-24 pt-40 lg:grid-cols-2">
          <Mascot className="mx-auto w-full max-w-sm rounded-2xl" />
          <div>
            <p className="overline text-petrol">Academia INSPRESSÃO</p>
            <h1 className="mt-4 font-display text-4xl font-bold text-navy">Curso não encontrado</h1>
            <p className="mt-5 text-lg leading-8 text-muted-foreground">
              O curso pode não existir, ter sido removido ou ainda não estar publicado.
            </p>
            <Button asChild className="mt-7 bg-orange text-white hover:bg-orange-dark">
              <Link to="/academia/cursos">
                <ArrowLeft className="mr-2 size-4" />
                Voltar ao catálogo
              </Link>
            </Button>
          </div>
        </section>
      </>
    )

  return (
    <>
      <Seo title={course.title} description={course.shortDescription} noIndex={false} />
      <section className="bg-navy pb-16 pt-40 text-white">
        <div className="container-industrial grid items-center gap-10 lg:grid-cols-[1.2fr_.8fr]">
          <div>
            <Link
              to="/academia/cursos"
              className="inline-flex items-center text-sm font-semibold text-orange hover:underline"
            >
              <ArrowLeft className="mr-2 size-4" />
              Catálogo
            </Link>
            <p className="overline mt-7 text-orange-300">{course.category}</p>
            <h1 className="mt-4 font-display text-4xl font-bold md:text-5xl">{course.title}</h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
              {course.shortDescription}
            </p>
          </div>
          {course.coverUrl ? (
            <img
              src={course.coverUrl}
              alt={`Capa do curso ${course.title}`}
              width={640}
              height={360}
              fetchPriority="high"
              className="aspect-video w-full rounded-2xl object-cover"
            />
          ) : (
            <div className="grid aspect-video place-items-center rounded-2xl border border-white/15 bg-white/5">
              <GraduationCap className="size-16 text-orange" />
            </div>
          )}
        </div>
      </section>
      <section className="section-space bg-white">
        <div className="container-industrial grid gap-12 lg:grid-cols-[1fr_320px]">
          <div className="space-y-12">
            <TextSection title="Sobre o curso">
              <p className="whitespace-pre-wrap">{course.description}</p>
            </TextSection>
            {course.objectives && (
              <TextSection title="Objetivos">
                <p className="whitespace-pre-wrap">{course.objectives}</p>
              </TextSection>
            )}
            {course.targetAudience && (
              <TextSection title="Público-alvo">
                <p className="whitespace-pre-wrap">{course.targetAudience}</p>
              </TextSection>
            )}
            {course.syllabus.length > 0 && (
              <TextSection title="Conteúdo programático">
                <ul className="space-y-3" role="list">
                  {course.syllabus.map((item) => (
                    <li key={item} className="flex gap-3">
                      <CheckCircle2 className="mt-1 size-4 shrink-0 text-petrol" />
                      {item}
                    </li>
                  ))}
                </ul>
              </TextSection>
            )}
            {course.modules.length > 0 && (
              <TextSection title="Módulos e aulas">
                <ol className="space-y-3" role="list">
                  {course.modules.map((item, index) => (
                    <li key={item} className="flex gap-3">
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-petrol/10 text-xs font-bold text-petrol">
                        {index + 1}
                      </span>
                      {item}
                    </li>
                  ))}
                </ol>
              </TextSection>
            )}
            {course.materials.length > 0 && (
              <TextSection title="Materiais">
                <ul className="list-disc space-y-2 pl-5">
                  {course.materials.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </TextSection>
            )}
            {course.assessments && (
              <TextSection title="Avaliações">
                <p className="whitespace-pre-wrap">{course.assessments}</p>
              </TextSection>
            )}
            {course.completionCriteria && (
              <TextSection title="Critérios de conclusão">
                <p className="whitespace-pre-wrap">{course.completionCriteria}</p>
              </TextSection>
            )}
          </div>
          <aside className="h-fit rounded-2xl border bg-muted/40 p-6 lg:sticky lg:top-32">
            <h2 className="font-display text-xl font-bold text-navy">Informações do curso</h2>
            <dl className="mt-6 space-y-5">
              {course.workload > 0 && (
                <div className="flex gap-3">
                  <Clock3 className="mt-1 size-5 text-petrol" />
                  <div>
                    <dt className="text-sm font-semibold text-navy">Carga horária</dt>
                    <dd className="mt-1 text-sm text-muted-foreground">{course.workload} horas</dd>
                  </div>
                </div>
              )}
              {course.instructor && (
                <div className="flex gap-3">
                  <UserRound className="mt-1 size-5 text-petrol" />
                  <div>
                    <dt className="text-sm font-semibold text-navy">Instrutor</dt>
                    <dd className="mt-1 text-sm text-muted-foreground">{course.instructor}</dd>
                  </div>
                </div>
              )}
              <div className="flex gap-3">
                <BookOpenCheck className="mt-1 size-5 text-petrol" />
                <div>
                  <dt className="text-sm font-semibold text-navy">Pré-requisitos</dt>
                  <dd className="mt-1 text-sm text-muted-foreground">
                    {course.prerequisites || 'Consulte a descrição do curso.'}
                  </dd>
                </div>
              </div>
            </dl>
            <p className="mt-7 rounded-xl border bg-white p-4 text-sm leading-6 text-muted-foreground">
              Condições de inscrição serão apresentadas quando a oferta comercial estiver
              disponível.
            </p>
          </aside>
        </div>
      </section>
    </>
  )
}
