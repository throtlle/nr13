import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { Loader2, Mail, ShieldCheck, UserRound } from 'lucide-react'
import { toast } from 'sonner'
import { z } from 'zod'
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
import { Seo } from '@/components/Seo'
import { useAuth } from '@/contexts/AuthContext'
import { requestEmailChange, type ServiceError } from '@/services/auth'

const schema = z.object({ newEmail: z.email('Informe um novo e-mail válido.') })
type Values = z.infer<typeof schema>
export default function Account() {
  const { user } = useAuth()
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    mode: 'onTouched',
    defaultValues: { newEmail: '' },
  })
  const { isSubmitting } = form.formState
  async function onSubmit({ newEmail }: Values) {
    try {
      await requestEmailChange(newEmail)
      form.reset()
      toast.success('Confirmação enviada ao novo e-mail.')
    } catch (error) {
      form.setError('newEmail', { message: (error as ServiceError).message }, { shouldFocus: true })
    }
  }
  return (
    <>
      <Seo title="Minha conta" noIndex />
      <section className="bg-navy pb-14 pt-40 text-white">
        <div className="container-industrial">
          <p className="overline text-orange">Área protegida</p>
          <h1 className="mt-4 font-display text-4xl font-bold">Minha conta</h1>
          <p className="mt-4 text-slate-300">
            Gerencie os dados essenciais de acesso à INSPRESSÃO.
          </p>
        </div>
      </section>
      <section className="section-space bg-background">
        <div className="container-industrial grid gap-8 lg:grid-cols-2">
          <article className="rounded-2xl border bg-white p-7">
            <UserRound className="size-7 text-petrol" />
            <h2 className="mt-5 font-display text-2xl font-bold text-navy">Dados atuais</h2>
            <dl className="mt-6 space-y-5">
              <div>
                <dt className="text-sm font-semibold text-muted-foreground">Nome</dt>
                <dd className="mt-1 font-medium text-navy">
                  {String(user?.name || 'Não informado')}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-muted-foreground">E-mail</dt>
                <dd className="mt-1 font-medium text-navy">{String(user?.email || '')}</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-muted-foreground">Verificação</dt>
                <dd className="mt-1 inline-flex items-center gap-2 font-medium text-navy">
                  <ShieldCheck className="size-4 text-petrol" />
                  {user?.verified ? 'Conta verificada' : 'Verificação pendente'}
                </dd>
              </div>
            </dl>
            <Button asChild variant="outline" className="mt-7">
              <Link to="/">Voltar ao início</Link>
            </Button>
          </article>
          <article className="rounded-2xl border bg-white p-7">
            <Mail className="size-7 text-petrol" />
            <h2 className="mt-5 font-display text-2xl font-bold text-navy">Trocar e-mail</h2>
            <p className="mt-3 leading-7 text-muted-foreground">
              Enviaremos um link de confirmação ao novo endereço. Após confirmar, você precisará
              entrar novamente.
            </p>
            <Form {...form}>
              <form
                noValidate
                onSubmit={(e) =>
                  isSubmitting ? e.preventDefault() : void form.handleSubmit(onSubmit)(e)
                }
                className="mt-6 space-y-5"
              >
                <FormField
                  control={form.control}
                  name="newEmail"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Novo e-mail <span aria-hidden="true">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          autoComplete="email"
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
                  className="bg-orange text-white hover:bg-orange-dark"
                >
                  {isSubmitting && <Loader2 className="mr-2 size-4 animate-spin" />}
                  {isSubmitting ? 'Enviando…' : 'Solicitar troca de e-mail'}
                </Button>
              </form>
            </Form>
          </article>
        </div>
      </section>
    </>
  )
}
