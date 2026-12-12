import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { z } from 'zod'
import { AuthShell } from '@/components/AuthShell'
import { PasswordField } from '@/components/PasswordField'
import { Seo } from '@/components/Seo'
import { Button } from '@/components/ui/button'
import { Form, FormField } from '@/components/ui/form'
import { confirmEmailChange, signOut, type ServiceError } from '@/services/auth'

const schema = z.object({ password: z.string().min(1, 'Informe sua senha atual.') })
type Values = z.infer<typeof schema>
export default function ConfirmEmailChange() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const token = params.get('token') || ''
  const [done, setDone] = useState(false)
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    mode: 'onTouched',
    defaultValues: { password: '' },
  })
  const { isSubmitting } = form.formState
  async function onSubmit({ password }: Values) {
    try {
      await confirmEmailChange(token, password)
      signOut()
      setDone(true)
      toast.success('E-mail alterado com sucesso.')
    } catch (error) {
      form.setError('password', { message: (error as ServiceError).message }, { shouldFocus: true })
    }
  }
  return (
    <>
      <Seo title="Confirmar troca de e-mail" noIndex />
      <AuthShell
        overline="Segurança da conta"
        title="Confirmar novo e-mail"
        description="Para concluir a alteração, confirme sua senha atual."
      >
        {!token ? (
          <div
            role="alert"
            className="rounded-xl border border-destructive/30 bg-destructive/5 p-5"
          >
            <p className="font-semibold text-navy">O link está incompleto ou inválido.</p>
            <Button asChild variant="outline" className="mt-5">
              <Link to="/minha-conta">Voltar à conta</Link>
            </Button>
          </div>
        ) : done ? (
          <div
            role="status"
            className="rounded-xl border border-emerald-300 bg-emerald-50 p-6 text-emerald-900"
          >
            <h2 className="font-display text-xl font-bold">E-mail atualizado</h2>
            <p className="mt-3">
              Sua sessão foi encerrada por segurança. Entre com o novo endereço.
            </p>
            <Button
              className="mt-5 bg-orange text-white hover:bg-orange-dark"
              onClick={() => navigate('/entrar', { replace: true })}
            >
              Entrar novamente
            </Button>
          </div>
        ) : (
          <Form {...form}>
            <form
              noValidate
              onSubmit={(e) =>
                isSubmitting ? e.preventDefault() : void form.handleSubmit(onSubmit)(e)
              }
              className="space-y-5"
            >
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => <PasswordField field={field} label="Senha atual" />}
              />
              <Button
                type="submit"
                aria-disabled={isSubmitting}
                className="w-full bg-orange text-white hover:bg-orange-dark"
              >
                {isSubmitting && <Loader2 className="mr-2 size-4 animate-spin" />}
                {isSubmitting ? 'Confirmando…' : 'Confirmar troca de e-mail'}
              </Button>
            </form>
          </Form>
        )}
      </AuthShell>
    </>
  )
}
