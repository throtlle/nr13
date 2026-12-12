import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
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
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { signUp, type ServiceError } from '@/services/auth'

const schema = z
  .object({
    name: z.string().trim().min(2, 'Informe seu nome completo.'),
    email: z.email('Informe um e-mail válido.'),
    password: z.string().min(8, 'Use pelo menos 8 caracteres.'),
    passwordConfirm: z.string().min(1, 'Confirme sua senha.'),
  })
  .refine((data) => data.password === data.passwordConfirm, {
    path: ['passwordConfirm'],
    message: 'As senhas precisam ser iguais.',
  })
type Values = z.infer<typeof schema>

export default function Signup() {
  const navigate = useNavigate()
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    mode: 'onTouched',
    defaultValues: { name: '', email: '', password: '', passwordConfirm: '' },
  })
  const { isSubmitting } = form.formState
  async function onSubmit(values: Values) {
    try {
      await signUp(values)
      toast.success('Conta criada. Enviamos um link de verificação para seu e-mail.')
      navigate('/', { replace: true })
    } catch (error) {
      const serviceError = error as ServiceError
      let focused = false
      ;(Object.entries(serviceError.fields) as [keyof Values, string][]).forEach(
        ([field, message]) => {
          form.setError(field, { message }, { shouldFocus: !focused })
          focused = true
        },
      )
      if (!focused) form.setError('email', { message: serviceError.message }, { shouldFocus: true })
    }
  }
  return (
    <>
      <Seo title="Criar conta" description="Crie sua conta INSPRESSÃO." path="/cadastrar" noIndex />
      <AuthShell
        overline="Nova conta"
        title="Comece sua jornada"
        description="O cadastro é opcional para usar a plataforma de inspeção."
        footer={
          <>
            Já possui conta?{' '}
            <Link to="/entrar" className="font-semibold text-petrol underline underline-offset-4">
              Entrar
            </Link>
          </>
        }
      >
        <p className="mb-5 text-sm text-muted-foreground">
          Campos com <span aria-hidden="true">*</span> são obrigatórios.
        </p>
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
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Nome completo <span aria-hidden="true">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input autoComplete="name" required {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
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
              render={({ field }) => (
                <>
                  <FormDescription className="mb-2">
                    A senha deve ter no mínimo 8 caracteres.
                  </FormDescription>
                  <PasswordField field={field} label="Senha" autoComplete="new-password" />
                </>
              )}
            />
            <FormField
              control={form.control}
              name="passwordConfirm"
              render={({ field }) => (
                <PasswordField field={field} label="Confirmar senha" autoComplete="new-password" />
              )}
            />
            <Button
              type="submit"
              aria-disabled={isSubmitting}
              className="w-full bg-orange text-white hover:bg-orange-dark"
            >
              {isSubmitting && <Loader2 className="mr-2 size-4 animate-spin" />}
              {isSubmitting ? 'Criando conta…' : 'Criar conta'}
            </Button>
            <p className="text-xs leading-5 text-muted-foreground">
              Ao criar a conta, você concorda com os{' '}
              <Link to="/termos" className="underline">
                Termos de Uso
              </Link>{' '}
              e a{' '}
              <Link to="/privacidade" className="underline">
                Política de Privacidade
              </Link>
              .
            </p>
          </form>
        </Form>
      </AuthShell>
    </>
  )
}
