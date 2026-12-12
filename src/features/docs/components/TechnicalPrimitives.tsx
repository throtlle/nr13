import { useState, type ReactNode } from 'react'
import { ChevronDown, Minus } from 'lucide-react'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'

/**
 * Estados distintos de "resultado satisfatório", prontos para os formulários
 * técnicos das próximas etapas.
 */
export const COMPLETION_STATES = [
  { value: 'notInformed', label: 'Não informado' },
  { value: 'satisfactory', label: 'Satisfatório' },
  { value: 'notApplicable', label: 'Não aplicável' },
  { value: 'notVerified', label: 'Não verificado' },
] as const

export type CompletionState = (typeof COMPLETION_STATES)[number]['value']

const COMPLETION_STATE_STYLES: Record<CompletionState, string> = {
  notInformed: 'bg-muted text-muted-foreground',
  satisfactory: 'bg-petrol/10 text-petrol',
  notApplicable: 'bg-muted text-muted-foreground',
  notVerified: 'bg-orange/10 text-orange-dark',
}

/** Badge compacto que exibe um estado de verificação sem ambiguidade de cor. */
export function CompletionStateBadge({
  state,
  className,
}: {
  state: CompletionState
  className?: string
}) {
  const found = COMPLETION_STATES.find((item) => item.value === state)
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold',
        COMPLETION_STATE_STYLES[state],
        className,
      )}
    >
      {found?.label ?? state}
    </span>
  )
}

/**
 * Campo de texto técnico com label sempre visível, dica opcional acima do
 * controle e largura orientada ao conteúdo.
 */
export function TechnicalField({
  id,
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
  hint,
  optional = false,
  multiline = false,
  rows = 3,
  maxLength,
  autoComplete,
  className,
  inputClassName,
}: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  type?: 'text' | 'date' | 'email' | 'tel' | 'url'
  placeholder?: string
  hint?: string
  optional?: boolean
  multiline?: boolean
  rows?: number
  maxLength?: number
  autoComplete?: string
  className?: string
  inputClassName?: string
}) {
  return (
    <div className={cn('space-y-2', className)}>
      <Label htmlFor={id}>
        {label}
        {optional ? (
          <span className="ml-1 font-normal text-muted-foreground">(opcional)</span>
        ) : null}
      </Label>
      {hint ? <p className="text-xs leading-5 text-muted-foreground">{hint}</p> : null}
      {multiline ? (
        <Textarea
          id={id}
          value={value}
          rows={rows}
          maxLength={maxLength}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
          className="w-full"
        />
      ) : (
        <Input
          id={id}
          type={type}
          value={value}
          maxLength={maxLength}
          placeholder={placeholder}
          autoComplete={autoComplete}
          onChange={(event) => onChange(event.target.value)}
          className={cn('w-full', inputClassName)}
        />
      )}
    </div>
  )
}

/**
 * Seletor do estado de verificação (Não informado / Satisfatório /
 * Não aplicável / Não verificado) — já usável pelas próximas etapas.
 */
export function CompletionStateSelect({
  id,
  label,
  value,
  onChange,
  className,
}: {
  id: string
  label: string
  value: CompletionState
  onChange: (value: CompletionState) => void
  className?: string
}) {
  return (
    <div className={cn('space-y-2', className)}>
      <Label htmlFor={id}>{label}</Label>
      <Select value={value} onValueChange={(next) => onChange(next as CompletionState)}>
        <SelectTrigger id={id} className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {COMPLETION_STATES.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

/**
 * Seção expansível de formulário técnico: abre por padrão, com contagem de
 * preenchidos quando informada.
 */
export function TechnicalSection({
  title,
  description,
  defaultOpen = true,
  meta,
  children,
}: {
  title: string
  description?: string
  defaultOpen?: boolean
  meta?: ReactNode
  children: ReactNode
}) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <section className="rounded-2xl border bg-card">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <span>
          <span className="block font-display text-base font-bold text-navy">{title}</span>
          {description ? (
            <span className="mt-1 block text-sm text-muted-foreground">{description}</span>
          ) : null}
        </span>
        <span className="flex items-center gap-3">
          {meta}
          <ChevronDown
            aria-hidden="true"
            className={cn(
              'size-5 shrink-0 text-muted-foreground transition-transform',
              open && 'rotate-180',
            )}
          />
        </span>
      </button>
      {open ? <div className="border-t px-5 py-5">{children}</div> : null}
    </section>
  )
}

/**
 * Tabela técnica simples para dados de inspeção (futura etapa de medições,
 * verificações etc.), seguindo o design system.
 */
export function TechnicalTable({
  caption,
  columns,
  rows,
  emptyMessage = 'Nenhum registro adicionado ainda.',
}: {
  caption: string
  columns: string[]
  rows: ReactNode[][]
  emptyMessage?: string
}) {
  return (
    <div className="overflow-hidden rounded-2xl border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <caption className="border-b px-5 py-3 text-left font-display text-sm font-bold text-navy">
            {caption}
          </caption>
          {rows.length === 0 ? (
            <tbody>
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-5 py-10 text-center text-muted-foreground"
                >
                  {emptyMessage}
                </td>
              </tr>
            </tbody>
          ) : (
            <thead className="bg-muted/60">
              <tr>
                {columns.map((column) => (
                  <th
                    key={column}
                    scope="col"
                    className="px-4 py-3 text-left font-semibold text-graphite"
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
          )}
          {rows.length > 0 && (
            <tbody>
              {rows.map((row, rowIndex) => (
                <tr key={rowIndex} className="border-t">
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex} className="px-4 py-3 align-middle text-graphite">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          )}
        </table>
      </div>
    </div>
  )
}

/** Container padrão do corpo de cada etapa do gerador. */
export function StepBody({ children }: { children: ReactNode }) {
  return <div className="space-y-5">{children}</div>
}

/**
 * Placeholder elegante e honesto para as etapas cujos módulos técnicos
 * ainda serão implementados — deixa claro o que virá, sem simular dados.
 */
export function StepPlaceholder({
  icon: Icon,
  title,
  description,
  planned = [],
}: {
  icon: typeof Minus
  title: string
  description: string
  planned?: string[]
}) {
  return (
    <div className="rounded-2xl border border-dashed bg-muted/40 p-8 text-center">
      <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-petrol/10">
        <Icon aria-hidden="true" className="size-6 text-petrol" />
      </span>
      <h3 className="mt-4 font-display text-lg font-bold text-navy">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">{description}</p>
      {planned.length > 0 && (
        <ul role="list" className="mx-auto mt-5 grid max-w-md gap-2 text-left">
          {planned.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 rounded-lg bg-card px-3 py-2 text-sm text-graphite"
            >
              <Minus aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-orange" />
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
