import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { z } from 'zod'
import { AuthShell } from '@/components/AuthShell'
import { PasswordField } from '@/components/PasswordField'
import { Seo } from '@/components/Seo'
import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { toSafeRedirect } from '@/lib/safe-url'
import { signIn, type ServiceError } from '@/services/auth'

const schema = z.object({
  email: z.email('Informe um e-mail válido.'),
  password: z.string().min(1, 'Informe sua senha.'),
})
type Values = z.infer<typeof schema>

export default function Login() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [notice, setNotice] = useState('')
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    mode: 'onTouched',
    defaultValues: { email: '', password: '' },
  })
  const { isSubmitting } = form.formState
  async function onSubmit(values: Values) {
    setNotice('')
    try {
      const user = await signIn(values.email, values.password)
      if (!user.verified)
        setNotice('Sua conta ainda não foi verificada. Consulte o e-mail enviado no cadastro.')
      toast.success(`Bem-vindo${user.name ? `, ${user.name}` : ''}.`)
      navigate(toSafeRedirect(searchParams.get('returnTo')), { replace: true })
    } catch (error) {
      const serviceError = error as ServiceError
      if (serviceError.fields.email) form.setError('email', { message: serviceError.fields.email })
      else form.setError('password', { message: serviceError.message }, { shouldFocus: true })
    }
  }
  // Links de login salvos quando o gerador ainda exigia uma conta.
  const returnTo = searchParams.get('returnTo')
  if (returnTo === '/docs/gerador' || returnTo === '/docs/gerador?modo=guiado') {
    return <Navigate to={returnTo} replace />
  }
  return (
    <>
      <Seo title="Entrar" description="Acesse sua conta INSPRESSÃO." path="/entrar" noIndex />
      <AuthShell
        overline="Acesso seguro"
        title="Entrar na INSPRESSÃO"
        description="Use sua senha apenas para acessar sua conta pessoal."
        footer={
          <>
            Ainda não tem conta?{' '}
            <Link
              to="/cadastrar"
              className="font-semibold text-petrol underline underline-offset-4"
            >
              Criar conta
            </Link>
          </>
        }
      >
        <Link
          to="/docs"
          className="mb-6 block rounded-lg bg-petrol p-3 text-center font-semibold text-white"
        >
          Acessar plataforma sem cadastro
        </Link>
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
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    E-mail <span aria-hidden="true">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      autoComplete="username"
                      spellCheck={false}
                      required
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => <PasswordField field={field} label="Senha" />}
            />
            <div className="text-right">
              <Link
                to="/esqueci-senha"
                className="text-sm font-semibold text-petrol underline underline-offset-4"
              >
                Esqueci minha senha
              </Link>
            </div>
            {notice && (
              <p
                role="status"
                className="rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900"
              >
                {notice}
              </p>
            )}
            <Button
              type="submit"
              aria-disabled={isSubmitting}
              className="w-full bg-orange text-white hover:bg-orange-dark"
            >
              {isSubmitting && <Loader2 className="mr-2 size-4 animate-spin" />}
              {isSubmitting ? 'Entrando…' : 'Entrar'}
            </Button>
          </form>
        </Form>
      </AuthShell>
    </>
  )
}
