import { CloudOff, Database, Eye, FileLock2, Scale, ShieldCheck } from 'lucide-react'
import { Seo } from '@/components/Seo'

const nav = [
  'Visão geral',
  'Dados coletados',
  'Como usamos',
  'Regra do Docs',
  'Cookies',
  'Retenção',
  'Seus direitos',
  'Contato',
]

export default function Privacy() {
  return (
    <>
      <Seo
        title="Política de Privacidade"
        description="Política de privacidade e proteção de dados da INSPRESSÃO, orientada à LGPD."
        path="/privacidade"
      />
      <section className="bg-navy pb-16 pt-40 text-white">
        <div className="container-industrial">
          <p className="overline text-orange">Privacidade e LGPD</p>
          <h1 className="mt-4 font-display text-4xl font-bold md:text-5xl">
            Política de Privacidade
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
            Como tratamos dados pessoais na plataforma e como protegemos as informações industriais
            processadas no INSPRESSÃO Docs.
          </p>
          <p className="mt-5 text-sm text-slate-400">Versão vigente: Fase 1 da plataforma.</p>
        </div>
      </section>
      <section className="section-space bg-white">
        <div className="container-industrial grid gap-12 lg:grid-cols-[240px_1fr]">
          <aside>
            <nav
              aria-label="Seções desta política"
              className="sticky top-32 rounded-2xl border bg-muted/40 p-5"
            >
              <p className="font-semibold text-navy">Nesta página</p>
              <ul className="mt-4 space-y-2" role="list">
                {nav.map((item) => (
                  <li key={item} className="text-sm text-muted-foreground">
                    {item}
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
          <article className="prose-industrial max-w-3xl">
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                [ShieldCheck, 'LGPD', 'Transparência no tratamento'],
                [CloudOff, 'Docs local', 'Sem nuvem industrial'],
                [Eye, 'Controle', 'Direitos do titular'],
              ].map(([Icon, title, text]) => {
                const ItemIcon = Icon as typeof ShieldCheck
                return (
                  <div key={title as string} className="rounded-xl border bg-muted/30 p-4">
                    <ItemIcon className="size-5 text-petrol" />
                    <p className="!mt-3 !font-semibold !text-navy">{title as string}</p>
                    <p className="!mt-1 !text-sm">{text as string}</p>
                  </div>
                )
              })}
            </div>
            <h2>1. Visão geral</h2>
            <p>
              A INSPRESSÃO trata dados pessoais de forma compatível com a Lei Geral de Proteção de
              Dados Pessoais (Lei nº 13.709/2018). Esta política descreve o tratamento realizado no
              site público, nas contas de usuário, no contato e nos produtos futuros.
            </p>
            <h2>2. Dados pessoais coletados</h2>
            <p>
              Na criação e manutenção de uma conta, podemos tratar nome, endereço de e-mail,
              identificadores técnicos de sessão e registros necessários à segurança do acesso. No
              formulário de contato, tratamos nome, e-mail, assunto, mensagem e datas de criação e
              atualização do registro.
            </p>
            <p>
              Não solicitamos telefone no site e não coletamos dados de pagamento nesta fase.
              Pedimos que você não insira dados industriais, documentos técnicos ou informações
              sigilosas no formulário de contato.
            </p>
            <h2>3. Como usamos os dados</h2>
            <ul>
              <li>Criar, autenticar e proteger contas;</li>
              <li>
                Enviar mensagens transacionais de verificação, redefinição de senha e confirmação de
                troca de e-mail;
              </li>
              <li>Responder contatos e manifestações de interesse;</li>
              <li>Cumprir obrigações legais e preservar a segurança da plataforma;</li>
              <li>Melhorar a experiência com dados agregados, quando aplicável.</li>
            </ul>
            <h2>4. Regra de privacidade do INSPRESSÃO Docs</h2>
            <div className="not-prose mt-5 rounded-2xl border border-petrol/25 bg-petrol/5 p-6">
              <FileLock2 className="size-6 text-petrol" />
              <h3 className="mt-4 font-display text-xl font-bold text-navy">
                Nenhum dado industrial armazenado em nuvem
              </h3>
              <p className="mt-3 leading-7 text-muted-foreground">
                O produto será desenvolvido para processar informações de inspeção localmente no
                navegador. Dados de equipamentos, medições, fotos e conteúdo de laudos permanecerão
                temporariamente na memória do dispositivo e serão descartados ao encerrar a sessão.
                O salvamento de um rascunho local dependerá de ação explícita do usuário, como
                baixar um arquivo para o próprio dispositivo.
              </p>
            </div>
            <p>
              A INSPRESSÃO não criará tabelas de clientes industriais nem histórico de laudos no
              backend nesta fase. A exportação local futura não representa armazenamento pela
              plataforma.
            </p>
            <h2>5. Cookies e armazenamento técnico</h2>
            <p>
              Podem ser utilizados mecanismos estritamente necessários ao funcionamento da
              autenticação e à manutenção da sessão pelo backend. Preferências não sensíveis da
              interface poderão ser mantidas localmente. Não ativamos publicidade comportamental ou
              cobrança nesta fase.
            </p>
            <h2>6. Compartilhamento</h2>
            <p>
              Não vendemos dados pessoais. O tratamento pode envolver infraestrutura técnica
              necessária ao funcionamento da plataforma e autoridades públicas quando houver
              obrigação legal. Esses agentes devem tratar os dados conforme sua finalidade e as
              normas aplicáveis.
            </p>
            <h2>7. Retenção e segurança</h2>
            <p>
              Dados de conta são mantidos enquanto a conta estiver ativa ou pelo período necessário
              ao cumprimento de obrigações legais. Contatos são conservados pelo tempo necessário
              para responder e documentar a relação. Aplicamos controles de acesso no banco:
              contatos e cursos não publicados não são expostos publicamente.
            </p>
            <h2>8. Direitos do titular</h2>
            <p>
              Nos termos da LGPD, você pode solicitar confirmação de tratamento, acesso, correção,
              anonimização, bloqueio, eliminação quando cabível, portabilidade, informação sobre
              compartilhamento e revisão de decisões automatizadas aplicáveis. Também pode revogar
              consentimento quando essa for a base legal.
            </p>
            <h2>9. Crianças e adolescentes</h2>
            <p>
              A plataforma é orientada a profissionais e estudantes da área industrial e não é
              destinada intencionalmente a crianças. Caso identifiquemos tratamento indevido,
              adotaremos as medidas pertinentes.
            </p>
            <h2>10. Atualizações</h2>
            <p>
              Esta política poderá ser atualizada conforme novos produtos forem entregues.
              Alterações relevantes serão apresentadas com indicação de vigência.
            </p>
            <h2>11. Contato para privacidade</h2>
            <p>
              Solicitações sobre dados pessoais podem ser enviadas pelo formulário da página de
              Contato, selecionando ou informando o assunto “Privacidade e LGPD”. Não publicamos um
              telefone fictício.
            </p>
          </article>
        </div>
      </section>
    </>
  )
}
