import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from 'react-router-dom'
import { Toaster } from '@/components/ui/sonner'
import Layout from '@/components/Layout'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { AuthProvider } from '@/contexts/AuthContext'
import About from '@/pages/About'
import Academia from '@/pages/Academia'
import Account from '@/pages/Account'
import ConfirmEmailChange from '@/pages/ConfirmEmailChange'
import Contact from '@/pages/Contact'
import CourseCatalog from '@/pages/CourseCatalog'
import CourseDetail from '@/pages/CourseDetail'
import Platform from '@/pages/Platform'
import Simulator from '@/pages/Simulator'
import Docs from '@/pages/Docs'
import DocsGeneratorPage from '@/pages/DocsGeneratorPage'
import Features from '@/pages/Features'
import ForgotPassword from '@/pages/ForgotPassword'
import Index from '@/pages/Index'
import Login from '@/pages/Login'
import NotFound from '@/pages/NotFound'
import Plans from '@/pages/Plans'
import Privacy from '@/pages/Privacy'
import ResetPassword from '@/pages/ResetPassword'
import Signup from '@/pages/Signup'
import Terms from '@/pages/Terms'
import VerifyEmail from '@/pages/VerifyEmail'

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route element={<Layout />}>
        <Route index element={<Index />} />
        <Route path="academia" element={<Academia />} />
        <Route path="academia/cursos" element={<CourseCatalog />} />
        <Route path="academia/cursos/:id" element={<CourseDetail />} />
        <Route path="docs" element={<Platform />} />
        <Route path="docs/gerador" element={<DocsGeneratorPage />} />
        <Route path="docs/recursos" element={<Docs />} />
        <Route path="docs/simulador/:slug" element={<Simulator />} />
        <Route path="funcionalidades" element={<Features />} />
        <Route path="planos" element={<Plans />} />
        <Route path="sobre" element={<About />} />
        <Route path="contato" element={<Contact />} />
        <Route path="privacidade" element={<Privacy />} />
        <Route path="termos" element={<Terms />} />
        <Route path="entrar" element={<Login />} />
        <Route path="cadastrar" element={<Signup />} />
        <Route path="esqueci-senha" element={<ForgotPassword />} />
        <Route path="redefinir-senha" element={<ResetPassword />} />
        <Route path="verificar-email" element={<VerifyEmail />} />
        <Route path="confirmar-troca-email" element={<ConfirmEmailChange />} />
        <Route element={<ProtectedRoute />}>
          <Route path="minha-conta" element={<Account />} />
        </Route>
      </Route>
      <Route path="*" element={<NotFound />} />
    </>,
  ),
)
export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
      <Toaster richColors position="top-right" />
    </AuthProvider>
  )
}
