import { AlertTriangle, FileCheck2, Scale, ShieldCheck } from 'lucide-react'
import { Seo } from '@/components/Seo'

export default function Terms() {
  return (
    <>
      <Seo
        title="Termos de Uso"
        description="Termos de uso da plataforma INSPRESSÃO para educação e apoio à elaboração de relatórios técnicos."
        path="/termos"
      />
      <section className="bg-navy pb-16 pt-40 text-white">
        <div className="container-industrial">
          <p className="overline text-orange">Regras da plataforma</p>
          <h1 className="mt-4 font-display text-4xl font-bold md:text-5xl">Termos de Uso</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
            Condições para uso responsável do site, da Academia e dos recursos futuros do INSPRESSÃO
            Docs.
          </p>
        </div>
      </section>
      <section className="section-space bg-white">
        <article className="prose-industrial container-industrial max-w-4xl">
          <div className="not-prose grid gap-4 sm:grid-cols-3">
            {[
              [Scale, 'Responsabilidade'],
              [ShieldCheck, 'Uso seguro'],
              [FileCheck2, 'Apoio técnico'],
            ].map(([Icon, text]) => {
              const ItemIcon = Icon as typeof Scale
              return (
                <div key={text as string} className="rounded-xl border bg-muted/30 p-5">
                  <ItemIcon className="size-6 text-petrol" />
                  <p className="mt-3 font-semibold text-navy">{text as string}</p>
                </div>
              )
            })}
          </div>
          <h2>1. Aceitação</h2>
          <p>
            Ao acessar ou usar a INSPRESSÃO, você concorda com estes Termos e com a Política de
            Privacidade. Caso não concorde, não utilize os recursos autenticados.
          </p>
          <h2>2. Finalidade da plataforma</h2>
          <p>
            A INSPRESSÃO oferece conteúdo educacional e planeja disponibilizar ferramentas digitais
            de apoio à organização de relatórios de inspeção. A plataforma não executa inspeções,
            não assume responsabilidade técnica por equipamentos e não emite conclusões automáticas
            de conformidade.
          </p>
          <div className="not-prose mt-7 rounded-2xl border border-amber-300 bg-amber-50 p-6 text-amber-950">
            <AlertTriangle className="size-6" />
            <h3 className="mt-4 font-display text-xl font-bold">Ferramenta de apoio</h3>
            <p className="mt-3 leading-7">
              A plataforma não substitui a análise do Profissional Legalmente Habilitado, os
              procedimentos da organização, as normas vigentes nem as verificações de campo. O uso
              do Docs não transfere à INSPRESSÃO a responsabilidade pelo conteúdo ou pelas
              conclusões de um relatório.
            </p>
          </div>
          <h2>3. Contas e credenciais</h2>
          <p>
            Você deve fornecer informações corretas, proteger sua senha e comunicar qualquer
            suspeita de uso indevido. A conta é pessoal, salvo quando um plano futuro permitir
            gestão organizacional específica. Podemos restringir acesso em caso de fraude, abuso ou
            violação destes Termos.
          </p>
          <h2>4. Academia INSPRESSÃO</h2>
          <p>
            Cada curso publicado apresentará seu escopo, carga horária, público-alvo e critérios de
            conclusão. A conclusão de um curso online, isoladamente, não significa atendimento
            integral a requisitos de capacitação, prática, experiência, habilitação ou certificação
            previstos na NR-13 ou em outras normas.
          </p>
          <h2>5. INSPRESSÃO Docs</h2>
          <p>
            Quando disponibilizado, o Docs permitirá organizar informações fornecidas pelo próprio
            usuário e preparar arquivos. Cabe ao usuário validar dados, unidades, medições, imagens,
            critérios, cálculos e conclusões antes da emissão ou entrega.
          </p>
          <p>
            O Docs não emitirá parecer técnico automático e não gerará ou emitirá automaticamente
            Anotação de Responsabilidade Técnica (ART). Qualquer ART depende dos procedimentos,
            registros e responsabilidades estabelecidos pelos órgãos e conselhos competentes.
          </p>
          <h2>6. Uso aceitável</h2>
          <ul>
            <li>Não tente contornar controles de acesso ou interferir na infraestrutura;</li>
            <li>Não use a plataforma para conteúdo ilícito ou que viole direitos de terceiros;</li>
            <li>Não compartilhe credenciais nem explore vulnerabilidades;</li>
            <li>
              Não atribua à INSPRESSÃO certificações, credenciamentos ou pareceres que ela não
              forneceu.
            </li>
          </ul>
          <h2>7. Propriedade intelectual</h2>
          <p>
            A marca, identidade, interfaces, ilustrações, textos, cursos e materiais da INSPRESSÃO
            são protegidos pelas leis aplicáveis. O acesso não transfere propriedade. Materiais
            educacionais não podem ser redistribuídos, vendidos ou reproduzidos fora das
            autorizações expressas.
          </p>
          <p>
            O usuário preserva seus direitos sobre informações próprias inseridas localmente no
            Docs. Como esses dados serão processados no navegador, não concedem à plataforma licença
            para armazená-los ou explorá-los.
          </p>
          <h2>8. Disponibilidade e evolução</h2>
          <p>
            Recursos descritos como “em breve”, “planejados” ou “em desenvolvimento” não constituem
            funcionalidade disponível nem promessa de data específica. Podemos melhorar, alterar ou
            descontinuar recursos, comunicando mudanças relevantes quando necessário.
          </p>
          <h2>9. Limitação de responsabilidade</h2>
          <p>
            Na extensão permitida por lei, a INSPRESSÃO não responde por decisões técnicas tomadas
            sem as verificações profissionais exigidas, por dados incorretos fornecidos pelo
            usuário, por uso fora da finalidade ou por indisponibilidades fora de seu controle
            razoável.
          </p>
          <h2>10. Alterações e contato</h2>
          <p>
            Estes Termos podem ser atualizados à medida que novas fases forem entregues. Dúvidas
            podem ser enviadas pelo formulário de Contato.
          </p>
        </article>
      </section>
    </>
  )
}
