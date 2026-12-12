import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import type { ControllerRenderProps, FieldValues, Path } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { FormControl, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'

export function PasswordField<T extends FieldValues>({
  field,
  label,
  autoComplete = 'current-password',
}: {
  field: ControllerRenderProps<T, Path<T>>
  label: string
  autoComplete?: 'current-password' | 'new-password'
}) {
  const [visible, setVisible] = useState(false)
  return (
    <FormItem>
      <FormLabel>
        {label} <span aria-hidden="true">*</span>
      </FormLabel>
      <div className="relative">
        <FormControl>
          <Input
            type={visible ? 'text' : 'password'}
            autoComplete={autoComplete}
            required
            className="pr-12"
            {...field}
          />
        </FormControl>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="absolute right-1 top-1"
          aria-label="Mostrar senha"
          aria-pressed={visible}
          onClick={() => setVisible((value) => !value)}
        >
          {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
        </Button>
      </div>
      <FormMessage />
    </FormItem>
  )
}
