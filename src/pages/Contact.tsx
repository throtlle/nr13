import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Loader2, Mail, MessageSquareText, ShieldCheck } from 'lucide-react'
import { toast } from 'sonner'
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
import { Textarea } from '@/components/ui/textarea'
import { PageHero } from '@/components/PageHero'
import { Seo } from '@/components/Seo'
import { createContact } from '@/services/contacts'

const schema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Informe seu nome com pelo menos 2 caracteres.')
    .max(120, 'Use no máximo 120 caracteres.'),
  email: z.email('Informe um e-mail válido, como nome@empresa.com.'),
  subject: z
    .string()
    .trim()
    .min(3, 'Informe o assunto com pelo menos 3 caracteres.')
    .max(160, 'Use no máximo 160 caracteres.'),
  message: z
    .string()
    .trim()
    .min(10, 'Descreva sua mensagem com pelo menos 10 caracteres.')
    .max(5000, 'Use no máximo 5.000 caracteres.'),
})
type Values = z.infer<typeof schema>

export default function Contact() {
  const [status, setStatus] = useState('')
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    mode: 'onTouched',
    defaultValues: { name: '', email: '', subject: '', message: '' },
  })
  const { isSubmitting } = form.formState

  async function onSubmit(values: Values) {
    setStatus('')
    try {
      await createContact(values)
      form.reset()
      setStatus(
        'Mensagem enviada com sucesso. Nossa equipe poderá responder pelo e-mail informado.',
      )
      toast.success('Mensagem enviada com sucesso.')
    } catch {
      toast.error('Não foi possível enviar sua mensagem. Tente novamente em instantes.')
    }
  }

  return (
    <>
      <Seo
        title="Contato"
        description="Fale com a INSPRESSÃO sobre Academia, Docs ou soluções para sua organização."
        path="/contato"
      />
      <PageHero
        overline="Contato"
        title="Vamos conversar sobre engenharia, educação e tecnologia."
        description="Envie sua dúvida, sugestão ou interesse comercial. Não inclua documentos, medições ou dados industriais sensíveis nesta mensagem."
        aside={
          <div className="space-y-4">
            <div className="rounded-2xl border border-white/15 bg-white/5 p-5">
              <Mail className="size-6 text-orange" />
              <h2 className="mt-4 font-display text-lg font-bold">Canal digital</h2>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Use o formulário para manter sua solicitação organizada e receber retorno no e-mail
                informado.
              </p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/5 p-5">
              <ShieldCheck className="size-6 text-orange" />
              <h2 className="mt-4 font-display text-lg font-bold">Dados mínimos</h2>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Solicitamos apenas as informações necessárias para compreender e responder ao
                contato.
              </p>
            </div>
          </div>
        }
      />
      <section className="section-space bg-background">
        <div className="container-industrial grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
          <div>
            <p className="overline text-petrol">Canal oficial</p>
            <h2 className="mt-4 font-display text-3xl font-bold text-navy">
              Conte-nos como podemos ajudar.
            </h2>
            <p className="mt-5 leading-7 text-muted-foreground">
              Atendemos dúvidas sobre a plataforma, interesse em cursos futuros, modelos do Docs e
              possibilidades para equipes.
            </p>
            <div className="mt-8 rounded-2xl border bg-white p-6">
              <MessageSquareText className="size-6 text-petrol" />
              <h3 className="mt-4 font-display text-lg font-bold text-navy">Antes de enviar</h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-muted-foreground" role="list">
                <li>• Não envie informações confidenciais de equipamentos.</li>
                <li>• Não use este canal para solicitar parecer técnico.</li>
                <li>• Informe um e-mail que você consulta.</li>
              </ul>
            </div>
          </div>
          <div className="rounded-3xl border bg-white p-6 shadow-sm md:p-9">
            <p className="mb-6 text-sm text-muted-foreground">
              Campos com <span aria-hidden="true">*</span> são obrigatórios.
            </p>
            <Form {...form}>
              <form
                noValidate
                onSubmit={(event) =>
                  isSubmitting ? event.preventDefault() : void form.handleSubmit(onSubmit)(event)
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
                        <Input
                          type="text"
                          autoComplete="name"
                          enterKeyHint="next"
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
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        E-mail <span aria-hidden="true">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          autoComplete="email"
                          spellCheck={false}
                          enterKeyHint="next"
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
                  name="subject"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Assunto <span aria-hidden="true">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="text"
                          autoComplete="off"
                          enterKeyHint="next"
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
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Mensagem <span aria-hidden="true">*</span>
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          required
                          className="min-h-36 [field-sizing:content] max-h-72"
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
                  {isSubmitting ? 'Enviando…' : 'Enviar mensagem'}
                </Button>
                <p
                  role="status"
                  className={
                    status
                      ? 'rounded-lg bg-emerald-50 p-4 text-sm font-medium text-emerald-800'
                      : 'sr-only'
                  }
                >
                  {status}
                </p>
              </form>
            </Form>
          </div>
        </div>
      </section>
    </>
  )
}
