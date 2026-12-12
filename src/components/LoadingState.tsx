import { LoaderCircle } from 'lucide-react'

export function LoadingState({ label = 'Carregando conteúdo…' }: { label?: string }) {
  return (
    <div
      className="flex min-h-64 items-center justify-center gap-3 rounded-2xl border bg-card text-muted-foreground"
      aria-label={label}
    >
      <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
      <span>{label}</span>
    </div>
  )
}
