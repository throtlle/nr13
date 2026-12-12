import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { BrandLogo } from '@/components/BrandLogo'

export function AuthShell({
  overline,
  title,
  description,
  children,
  footer,
}: {
  overline: string
  title: string
  description: string
  children: ReactNode
  footer?: ReactNode
}) {
  return (
    <section className="relative min-h-dvh bg-muted/50 pb-16 pt-36 sm:pt-40">
      <div className="blueprint-grid absolute inset-0 opacity-25" aria-hidden="true" />
      <div className="container-industrial relative">
        <div className="mx-auto max-w-lg rounded-3xl border bg-white p-6 shadow-xl shadow-navy/5 sm:p-9">
          <Link
            to="/"
            className="inline-flex rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange"
          >
            <BrandLogo className="w-52 p-0" />
          </Link>
          <p className="overline mt-8 text-petrol">{overline}</p>
          <h1 className="mt-3 font-display text-3xl font-bold text-navy sm:text-4xl">{title}</h1>
          <p className="mt-4 leading-7 text-muted-foreground">{description}</p>
          <div className="mt-8">{children}</div>
          {footer && (
            <div className="mt-7 border-t pt-6 text-center text-sm text-muted-foreground">
              {footer}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
