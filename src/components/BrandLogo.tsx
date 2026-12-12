import { cn } from '@/lib/utils'
import logo from '@/assets/logo-corporativo-ip-inspressao-nr-13-94a7e.png'

interface BrandLogoProps {
  className?: string
  priority?: boolean
}

export function BrandLogo({ className, priority = false }: BrandLogoProps) {
  return (
    <span className={cn('inline-flex items-center rounded-lg bg-white px-2 py-1', className)}>
      <img
        src={logo}
        alt="INSPRESSÃO — Inspeção de Equipamentos sob Pressão NR-13"
        width={2176}
        height={720}
        className="h-auto w-full object-contain"
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
      />
    </span>
  )
}
