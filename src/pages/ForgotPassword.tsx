import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { ArrowLeft, Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { z } from 'zod'
import { AuthShell } from '@/components/AuthShell'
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
import { requestPasswordReset } from '@/services/auth'

const schema = z.object({ email: z.email('Informe um e-mail válido.') })
type Values = z.infer<typeof schema>
export default function ForgotPassword() {
  const [sent, setSent] = useState(false)
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    mode: 'onTouched',
    defaultValues: { email: '' },
  })
  const { isSubmitting } = form.formState
  async function onSubmit({ email }: Values) {
    try {
      await requestPasswordReset(email)
      setSent(true)
      toast.success('Solicitação enviada. Verifique seu e-mail.')
    } catch {
      toast.error('Não foi possível enviar a solicitação agora.')
    }
  }
  return (
    <>
      <Seo title="Esqueci minha senha" noIndex />
      <AuthShell
        overline="Recuperação de acesso"
        title="Redefina sua senha"
        description="Informe o e-mail da conta. Se ele estiver cadastrado, enviaremos as próximas instruções."
        footer={
          <Link
            to="/entrar"
            className="inline-flex items-center font-semibold text-petrol underline underline-offset-4"
          >
            <ArrowLeft className="mr-2 size-4" />
            Voltar para entrar
          </Link>
        }
      >
        {sent ? (
          <div
            role="status"
            className="rounded-2xl border border-emerald-300 bg-emerald-50 p-6 text-emerald-900"
          >
            <h2 className="font-display text-xl font-bold">Verifique seu e-mail</h2>
            <p className="mt-3 leading-7">
              Se houver uma conta correspondente, o link de redefinição chegará em instantes.
              Verifique também a pasta de spam.
            </p>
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
              <Button
                type="submit"
                aria-disabled={isSubmitting}
                className="w-full bg-orange text-white hover:bg-orange-dark"
              >
                {isSubmitting && <Loader2 className="mr-2 size-4 animate-spin" />}
                {isSubmitting ? 'Enviando…' : 'Enviar link de redefinição'}
              </Button>
            </form>
          </Form>
        )}
      </AuthShell>
    </>
  )
}
