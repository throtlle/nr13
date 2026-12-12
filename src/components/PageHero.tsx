import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface PageHeroProps {
  overline: string
  title: string
  description: string
  actions?: ReactNode
  aside?: ReactNode
  className?: string
}

export function PageHero({
  overline,
  title,
  description,
  actions,
  aside,
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        'relative overflow-hidden bg-navy pb-16 pt-36 text-white md:pb-24 md:pt-44',
        className,
      )}
    >
      <div className="blueprint-grid absolute inset-0 opacity-25" aria-hidden="true" />
      <div className="container-industrial relative grid items-center gap-12 lg:grid-cols-[1.05fr_.95fr]">
        <div className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-500">
          <p className="overline text-orange">{overline}</p>
          <h1 className="mt-5 max-w-4xl font-display text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">{description}</p>
          {actions && <div className="mt-8 flex flex-col gap-3 sm:flex-row">{actions}</div>}
        </div>
        {aside && <div className="relative">{aside}</div>}
      </div>
    </section>
  )
}
