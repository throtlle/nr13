import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { ChevronDown, LogOut, Menu, UserRound, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { BrandLogo } from '@/components/BrandLogo'
import { Mascot } from '@/components/Mascot'
import { useAuth } from '@/contexts/AuthContext'
import { cn } from '@/lib/utils'

const navItems = [
  { label: 'Início', to: '/' },
  { label: 'Academia', to: '/academia' },
  { label: 'Plataforma', to: '/docs' },
  { label: 'Funcionalidades', to: '/funcionalidades' },
  { label: 'Planos', to: '/planos' },
  { label: 'Sobre', to: '/sobre' },
  { label: 'Contato', to: '/contato' },
]

function UserMenu({ mobile = false, close }: { mobile?: boolean; close?: () => void }) {
  const { user, logout } = useAuth()
  if (!user) {
    return (
      <div className={cn('flex gap-2', mobile ? 'flex-col' : 'items-center')}>
        <Button
          asChild
          variant="outline"
          className={cn('border-petrol text-petrol hover:bg-petrol/10', mobile && 'w-full')}
        >
          <Link to="/entrar" onClick={close}>
            Minha conta
          </Link>
        </Button>
        <Button
          asChild
          className={cn('bg-orange text-white hover:bg-orange-dark', mobile && 'w-full')}
        >
          <Link to="/docs" onClick={close}>
            Acessar plataforma
          </Link>
        </Button>
      </div>
    )
  }

  const displayName = String(user.name || user.email || 'Minha conta')
  if (mobile) {
    return (
      <div className="space-y-3 rounded-xl border bg-muted/50 p-4">
        <p className="font-semibold text-navy">{displayName}</p>
        <Button asChild variant="outline" className="w-full justify-start">
          <Link to="/minha-conta" onClick={close}>
            <UserRound className="mr-2 size-4" />
            Minha conta
          </Link>
        </Button>
        <Button
          variant="ghost"
          className="w-full justify-start text-destructive"
          onClick={() => {
            logout()
            close?.()
          }}
        >
          <LogOut className="mr-2 size-4" />
          Sair
        </Button>
      </div>
    )
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="max-w-52 border-petrol text-petrol">
          <UserRound className="mr-2 size-4" />
          <span className="truncate">{displayName}</span>
          <ChevronDown className="ml-2 size-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuLabel className="truncate">{displayName}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link to="/minha-conta">
            <UserRound className="mr-2 size-4" />
            Minha conta
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem className="text-destructive focus:text-destructive" onSelect={logout}>
          <LogOut className="mr-2 size-4" />
          Sair
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default function Layout() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [announcement, setAnnouncement] = useState(true)
  const [mobileOpen, setMobileOpen] = useState(false)
  const mainRef = useRef<HTMLElement>(null)
  const lastPath = useRef(pathname)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    if (lastPath.current === pathname) return
    lastPath.current = pathname
    window.scrollTo({ top: 0, behavior: 'instant' })
    mainRef.current?.focus({ preventScroll: true })
  }, [pathname])

  const navClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'relative py-2 text-sm font-medium text-graphite transition-colors hover:text-petrol focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-4',
      isActive &&
        'font-semibold text-petrol after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:rounded-full after:bg-orange',
    )

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <a
        href="#conteudo-principal"
        className="sr-only z-[100] rounded-md bg-white px-4 py-3 font-semibold text-navy focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:ring-2 focus:ring-orange"
      >
        Pular para o conteúdo
      </a>
      <header className="fixed inset-x-0 top-0 z-50">
        {announcement && (
          <div className="bg-navy text-white">
            <div className="container-industrial flex min-h-9 items-center justify-center gap-3 py-1 text-center text-xs font-medium tracking-wide sm:text-sm">
              <span>Tecnologia para Inspeção e Educação Industrial</span>
              <button
                type="button"
                aria-label="Fechar aviso"
                className="rounded-md p-1 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange"
                onClick={() => setAnnouncement(false)}
              >
                <X className="size-4" />
              </button>
            </div>
          </div>
        )}
        <div
          className={cn(
            'border-b border-transparent transition-colors duration-200',
            scrolled
              ? 'border-border/80 bg-white/90 shadow-sm backdrop-blur-xl'
              : 'bg-white/95 lg:bg-white/85 lg:backdrop-blur-md',
          )}
        >
          <div className="container-industrial flex min-h-20 items-center justify-between gap-2 lg:gap-6">
            <Link
              to="/"
              className="shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2"
              aria-label="INSPRESSÃO — ir para o início"
            >
              <BrandLogo priority className="w-28 p-0 min-[380px]:w-36 sm:w-52" />
            </Link>
            <nav aria-label="Principal" className="hidden items-center gap-5 xl:flex">
              {navItems.map((item) => (
                <NavLink key={item.to} to={item.to} end={item.to === '/'} className={navClass}>
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <div className="hidden lg:block">
              <UserMenu />
            </div>
            <Button
              asChild
              size="sm"
              className="ml-auto bg-orange px-3 text-navy hover:bg-orange-dark lg:hidden"
            >
              <Link to="/docs">Plataforma</Link>
            </Button>
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="lg:hidden" aria-label="Abrir menu">
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full max-w-sm overflow-y-auto p-0">
                <SheetHeader className="border-b p-6 text-left">
                  <SheetTitle>
                    <BrandLogo className="w-48 p-0" />
                  </SheetTitle>
                  <SheetDescription>Acesse todas as áreas da INSPRESSÃO.</SheetDescription>
                </SheetHeader>
                <nav aria-label="Principal móvel" className="flex flex-col p-4">
                  {navItems.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        cn(
                          'rounded-lg px-4 py-3 font-medium text-graphite hover:bg-muted hover:text-petrol focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange',
                          isActive && 'bg-petrol/10 font-semibold text-petrol',
                        )
                      }
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </nav>
                <div className="p-4 pt-0">
                  <UserMenu mobile close={() => setMobileOpen(false)} />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main id="conteudo-principal" ref={mainRef} tabIndex={-1} className="focus:outline-none">
        <Outlet />
      </main>

      <footer className="relative overflow-hidden bg-navy text-slate-300">
        <div className="blueprint-grid absolute inset-0 opacity-10" aria-hidden="true" />
        <div className="container-industrial relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <BrandLogo className="w-56" />
            <p className="mt-5 max-w-sm leading-7">
              Engenharia, conhecimento e inspeções em uma única plataforma.
            </p>
            <div className="mt-6 flex items-end gap-4">
              <Mascot className="w-24 rounded-lg" />
              <p className="pb-2 text-sm text-slate-400">Precisão técnica em cada etapa.</p>
            </div>
          </div>
          <nav aria-label="Produtos no rodapé">
            <h2 className="font-display text-base font-semibold text-white">Produtos</h2>
            <ul className="mt-5 space-y-3" role="list">
              {[
                ['Academia', '/academia'],
                ['Catálogo de cursos', '/academia/cursos'],
                ['INSPRESSÃO Docs', '/docs'],
                ['Recursos do gerador', '/docs/recursos'],
                ['Funcionalidades', '/funcionalidades'],
                ['Planos', '/planos'],
              ].map(([label, to]) => (
                <li key={to}>
                  <Link
                    className="hover:text-white hover:underline hover:underline-offset-4"
                    to={to}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Empresa no rodapé">
            <h2 className="font-display text-base font-semibold text-white">Empresa</h2>
            <ul className="mt-5 space-y-3" role="list">
              {[
                ['Sobre', '/sobre'],
                ['Contato', '/contato'],
                ['Política de Privacidade', '/privacidade'],
                ['Termos de Uso', '/termos'],
              ].map(([label, to]) => (
                <li key={to}>
                  <Link
                    className="hover:text-white hover:underline hover:underline-offset-4"
                    to={to}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="border-t border-white/10">
          <div className="container-industrial flex flex-col gap-2 py-6 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
            <p>© {new Date().getFullYear()} INSPRESSÃO. Todos os direitos reservados.</p>
            <p>Compromisso com privacidade, transparência e LGPD.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
