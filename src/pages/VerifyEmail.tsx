import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CheckCircle2, Loader2, XCircle } from 'lucide-react'
import { AuthShell } from '@/components/AuthShell'
import { Seo } from '@/components/Seo'
import { Button } from '@/components/ui/button'
import { confirmVerification } from '@/services/auth'

type Status = 'loading' | 'success' | 'error'
export default function VerifyEmail() {
  const [params] = useSearchParams()
  const token = params.get('token') || ''
  const [status, setStatus] = useState<Status>(token ? 'loading' : 'error')
  useEffect(() => {
    if (!token) return
    void confirmVerification(token)
      .then(() => setStatus('success'))
      .catch(() => setStatus('error'))
  }, [token])
  return (
    <>
      <Seo title="Verificar e-mail" noIndex />
      <AuthShell
        overline="Confirmação de conta"
        title="Verificação de e-mail"
        description="Estamos validando o link enviado para sua caixa de entrada."
      >
        {status === 'loading' ? (
          <div className="flex items-center gap-3 rounded-xl bg-muted p-5" role="status">
            <Loader2 className="size-5 animate-spin text-petrol" />
            Validando seu e-mail…
          </div>
        ) : status === 'success' ? (
          <div
            className="rounded-xl border border-emerald-300 bg-emerald-50 p-6 text-emerald-900"
            role="status"
          >
            <CheckCircle2 className="size-7" />
            <h2 className="mt-4 font-display text-xl font-bold">E-mail confirmado</h2>
            <p className="mt-2 leading-7">Sua conta está verificada e pronta para uso.</p>
            <Button asChild className="mt-5 bg-orange text-white hover:bg-orange-dark">
              <Link to="/entrar">Entrar na plataforma</Link>
            </Button>
          </div>
        ) : (
          <div
            className="rounded-xl border border-destructive/30 bg-destructive/5 p-6"
            role="alert"
          >
            <XCircle className="size-7 text-destructive" />
            <h2 className="mt-4 font-display text-xl font-bold text-navy">
              Não foi possível verificar
            </h2>
            <p className="mt-2 leading-7 text-muted-foreground">
              O link está ausente, inválido ou expirou. Entre na conta para solicitar uma nova
              verificação, se necessário.
            </p>
            <Button asChild variant="outline" className="mt-5">
              <Link to="/entrar">Ir para entrar</Link>
            </Button>
          </div>
        )}
      </AuthShell>
    </>
  )
}
