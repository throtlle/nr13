import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  overline?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  light?: boolean
}

export function SectionHeading({
  overline,
  title,
  description,
  align = 'left',
  light = false,
}: SectionHeadingProps) {
  return (
    <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center')}>
      {overline && (
        <p className={cn('overline', light ? 'text-orange-300' : 'text-petrol')}>{overline}</p>
      )}
      <h2
        className={cn(
          'mt-3 font-display text-3xl font-bold tracking-tight text-balance md:text-4xl',
          light ? 'text-white' : 'text-navy',
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'mt-4 text-base leading-7 md:text-lg',
            light ? 'text-slate-300' : 'text-muted-foreground',
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
