import { cn } from '@/lib/utils'
import mascot from '@/assets/mascote-robo-caldeira-industrial-b8a43.png'

interface MascotProps {
  className?: string
  eager?: boolean
}

export function Mascot({ className, eager = false }: MascotProps) {
  return (
    <img
      src={mascot}
      alt="Mascote robô-caldeira da INSPRESSÃO"
      width={1536}
      height={1024}
      className={cn('h-auto object-contain', className)}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}
