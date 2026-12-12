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
import { confirmPasswordReset, type ServiceError } from '@/services/auth'

const schema = z
  .object({
    password: z.string().min(8, 'Use pelo menos 8 caracteres.'),
    passwordConfirm: z.string().min(1, 'Confirme sua senha.'),
  })
  .refine((value) => value.password === value.passwordConfirm, {
    path: ['passwordConfirm'],
    message: 'As senhas precisam ser iguais.',
  })
type Values = z.infer<typeof schema>
export default function ResetPassword() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const token = params.get('token') || ''
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    mode: 'onTouched',
    defaultValues: { password: '', passwordConfirm: '' },
  })
  const { isSubmitting } = form.formState
  async function onSubmit(values: Values) {
    if (!token) return
    try {
      await confirmPasswordReset(token, values.password, values.passwordConfirm)
      toast.success('Senha atualizada. Entre com sua nova senha.')
      navigate('/entrar', { replace: true })
    } catch (error) {
      form.setError('password', { message: (error as ServiceError).message }, { shouldFocus: true })
    }
  }
  return (
    <>
      <Seo title="Redefinir senha" noIndex />
      <AuthShell
        overline="Nova credencial"
        title="Crie uma nova senha"
        description="Use uma senha exclusiva, com pelo menos 8 caracteres."
        footer={
          <Link to="/entrar" className="font-semibold text-petrol underline underline-offset-4">
            Voltar para entrar
          </Link>
        }
      >
        {!token ? (
          <div
            role="alert"
            className="rounded-xl border border-destructive/30 bg-destructive/5 p-5"
          >
            <h2 className="font-display text-lg font-bold text-navy">Link incompleto</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Solicite um novo link de redefinição de senha.
            </p>
            <Button asChild variant="outline" className="mt-5">
              <Link to="/esqueci-senha">Solicitar novo link</Link>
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
                render={({ field }) => (
                  <PasswordField field={field} label="Nova senha" autoComplete="new-password" />
                )}
              />
              <FormField
                control={form.control}
                name="passwordConfirm"
                render={({ field }) => (
                  <PasswordField
                    field={field}
                    label="Confirmar nova senha"
                    autoComplete="new-password"
                  />
                )}
              />
              <Button
                type="submit"
                aria-disabled={isSubmitting}
                className="w-full bg-orange text-white hover:bg-orange-dark"
              >
                {isSubmitting && <Loader2 className="mr-2 size-4 animate-spin" />}
                {isSubmitting ? 'Atualizando…' : 'Atualizar senha'}
              </Button>
            </form>
          </Form>
        )}
      </AuthShell>
    </>
  )
}
