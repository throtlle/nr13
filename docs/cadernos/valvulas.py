from oficina import box,part,table,grid,fmt
from normas import normas
from pathlib import Path
import json

def bench():
    return '''<svg viewBox="0 0 650 175" font-family="Arial" fill="#19364d" font-size="15" text-anchor="middle">
    <g stroke="#126680" stroke-width="3" fill="#d2eef4">
    <path d="M35 118H201V96H35Z M106 96V62L189 24L194 32L126 69V96Z"/>
    <circle cx="325" cy="70" r="50"/><circle cx="535" cy="70" r="50"/>
    <path d="M325 70L350 40M535 70L562 44" stroke="#bf5712" stroke-width="5"/>
    </g><g font-weight="bold"><text x="118" y="148">Bomba · fonte</text><text x="325" y="148">Padrão · referência</text><text x="535" y="148">Instrumento em teste</text></g></svg>'''

def graph(target,tol,u,values):
    scale=200/max(tol,max(abs(x-target)+u for x in values))
    a=390-tol*scale
    b=390+tol*scale
    s=f'<svg viewBox="0 0 650 218" font-family="Arial" font-size="15" fill="#163246"><rect x="{a}" width="{b-a}" y="30" height="152" fill="#c3eedf"/><text x="{a}" y="21" text-anchor="middle">{fmt(target-tol)}</text><text x="{b}" y="21" text-anchor="middle">{fmt(target+tol)}</text><path d="M390 30v152" stroke="#168573" stroke-dasharray="4 4"/>'
    for i,v in enumerate(values):
        x=390+scale*(v-target)
        y=51+36*i
        s+=f'<text x="12" y="{y+5}">{["Recebida","Final 1","Final 2","Final 3"][i]} · {fmt(v)}</text><path d="M{x-u*scale} {y}H{x+u*scale}" stroke="#784198" stroke-width="5"/><circle cx="{x}" cy="{y}" r="5" fill="#17344f"/>'
    return s+'<text x="325" y="206" text-anchor="middle">Verde · faixa de aula em bar    /    Violeta · resultado ± U</text></svg>'

def course(page,get,link):
    src=Path(__file__).resolve().parents[2]/'src/features/docs'
    drawing=(src/'components/ValveDrawing.tsx').read_text().split('<svg',1)[1].split('</svg>')[0].replace('className=', 'class=').replace('strokeWidth=', 'stroke-width=').replace('fontSize=', 'font-size=').replace('fontWeight=', 'font-weight=')
    valve='<svg'+drawing+'</svg>'
    page('Guia do aluno &nbsp; / &nbsp; Curso 05','Da ordem de serviço ao certificado',valve+table([link(3,4,'NR-13, ASME I, II, VIII e materiais'),link(5,11,'Função, construção e requisitos por serviço'),link(12,17,'Recebimento, riscos, referência e padrões'),link(18,24,'Abertura, vedação, inspeção e decisão'),link(25,28,'Emissão, reinstalação e histórico'),link(29,30,'Bomba tipo marinheiro e manômetro padrão'),link(31,40,'Dez cálculos de bancada comentados'),link(41,49,'Três simulados com soluções'),link(50,54,'Formulários, emissão e fontes'),link(55,56,'Caldeira aos 25 anos e histórico de abertura')])+box('Como praticar','Use apenas o simulador e os dados de aula. Acompanhe a VS-01 nas pp. 41–43 e transcreva os resultados para a ficha. Nenhuma página autoriza pressurizar, ajustar ou desmontar uma válvula.'),'Estudo para profissionais e alunos sob supervisão. Intervenções reais exigem instalação apropriada, pessoal qualificado e procedimento aprovado.')
    normas(page,4)
    for i,(title,ref,problem,a,b,q,ans) in enumerate(get('valvulas')):
        image=valve if i in (1,2,17) else bench() if i==12 else ''
        page(f'Procedimento &nbsp; / &nbsp; {i+1:02}',title,image+box('Situação de trabalho',problem)+part('01 · Verifique a condição de partida',a)+part('02 · Documente a decisão',b)+table([('Responda antes de ler',q),('Correção comentada',ans)])+part('No seu boletim','Identifique a evidência que sustenta a resposta acima e o que ainda depende de confirmação. Anote documento, revisão, data e responsável.'),ref+' • '+('NR-13 de 2022 consultada. Demais fontes a cotejar.' if ref.startswith('NR-13') else 'Referência para consulta e validação. Sequência didática autoral.'))
    page('Instrumentação &nbsp; / &nbsp; 01','Para que serve cada equipamento?',bench()+table([
        ('Bomba tipo marinheiro','Neste curso o nome designa uma bomba manual hidráulica de comparação. Confirme a identificação e o fluido pelo manual do modelo. Sua função é gerar pressão. Ela não fornece sozinha o valor de referência.'),
        ('Manômetro padrão','Fornece a indicação de referência. Seu certificado, correção, resolução, faixa e incerteza precisam atender à comparação. Pode ser analógico ou digital.'),
        ('Manômetro avaliado','É o item sob calibração por comparação. Registre indicações, erros e incertezas por ponto e sentido. O certificado deste instrumento é distinto do certificado da válvula.'),
        ('Bancada de válvulas','Precisa permitir observar o evento definido para a peça com meio compatível, montagem qualificada, proteções, controle e condições de descarga. Pode exigir recursos que uma bomba de comparação não oferece.')])+box('Decisão prática','Uma bomba manual e um padrão disponíveis não comprovam aptidão para ensaiar uma válvula de vapor. Solicite o procedimento do modelo e a demonstração da capacidade da bancada antes de aceitar o resultado.'),'Esquema funcional sem instruções de montagem. Verificar fabricante, EURAMET cg-17 para pressão e ASME PTC 25 para ensaios aplicáveis.')
    page('Instrumentação &nbsp; / &nbsp; 02','Compare os dois manômetros',
        part('Etapa 1 · Leia a ficha','A simulação fornece indicações de um ciclo já executado em bancada hidráulica. Confirme identificação, mesma referência de altura, fluido, faixa e unidade. As correções a seguir pertencem ao certificado fictício do padrão.')+
        grid(['Sentido','Padrão','Correção','Referência','Avaliado'],[['Subida','4,99','+0,01','5,00','5,04'],['Subida','9,98','+0,02','10,00','10,08'],['Descida','9,98','+0,02','10,00','10,03'],['Descida','4,99','+0,01','5,00','5,01']])+
        part('Etapa 2 · Calcule em bar','Some a correção ao padrão. Subtraia a referência corrigida da indicação avaliada. Na ordem do boletim os erros são +0,04, +0,08, +0,03 e +0,01 bar.')+
        part('Etapa 3 · Compare os sentidos','Em 5 bar, a diferença entre sentidos é 0,03 bar. Em 10 bar é 0,05 bar. O maior erro em módulo foi 0,08 bar. Não confunda esse valor com a incerteza expandida.')+
        box('Etapa 4 · Julgue a suficiência','Faltam os demais pontos e ciclos do procedimento, orçamento de incerteza, condições e regra acordada. Não declare o instrumento apto apenas com este recorte. No gerador, anexe o certificado efetivo do padrão e identifique separadamente a bancada.'),'EURAMET cg-17 e JCGM 100 • exemplos de tratamento dos dados. Os pontos e o ciclo acima não são prescrição normativa.')
    for i,(title,data,formula,calc,meaning,q,a) in enumerate(get('calculos_vs')):
        page(f'Cálculo aplicado &nbsp; / &nbsp; {i+1:02}',title,box('O que foi medido',data)+part('1 · Relação utilizada',formula)+part('2 · Substituição e resultado',calc)+part('3 · Interpretação',meaning)+table([('Exercício',q),('Gabarito',a)])+part('Confira antes de assinar','Refaça a conta com os dados brutos. Identifique a unidade de cada parcela e explique qual hipótese permitiria aplicar o resultado à sua bancada. Registre separadamente valor indicado e corrigido.'),['Sistema Internacional de Unidades','EURAMET cg-17','Hidrostática • coluna estática','Estatística descritiva','JCGM 100','JCGM 100','JCGM 100','JCGM 106','ASME PTC 25','API 527'][i]+' • Exercício autoral com números fictícios. Conferir o método aplicável.')
    for i,v in enumerate(json.loads((src/'valves.json').read_text())):
        ch='Simulado 0'+str(i+1)+' &nbsp; / &nbsp; '+v['tag']
        t,u,tol=v['target'],v['u'],v['tol']
        values=[v['before'],*v['after']]
        dev=max(abs(x-t) for x in v['after'])
        ref='Regra didática simétrica. Todos os números são fictícios e estão em bar manométricos. Não adotar como tolerância de código.'
        page(ch,v['mission'],box('Missão',v['story'])+part('Prepare a análise',v['risk'])+
            table([('Alvo de bancada',fmt(t)),('Tolerância', '± '+fmt(tol)),('U por evento',fmt(u)),('Recebida',fmt(values[0])),('Série final',' · '.join(map(fmt,v['after']))),('Sede',v['seat'])])+
            part('Seu exercício','Calcule a faixa e o intervalo de cada resultado. Julgue a abertura inicial e a série final separadamente. Compare o parecer com a evidência de sede. Escreva a conclusão antes de virar a página.')+
            box('Regra da aula','Considere dentro quando todos os intervalos estiverem contidos, inclusive as bordas. Um intervalo inteiramente externo coloca a série fora. Nos demais casos, assinale inconclusivo.'),ref)
        def result(x):
            d=abs(x-t)
            return 'Dentro' if d+u<=tol+1e-10 else 'Fora' if d-u>tol+1e-10 else 'Inconclusivo'
        page(ch,'Veja onde cada intervalo termina',graph(t,tol,u,values)+
             grid(['Evento','Desvio','Limites com U','Resultado'],[[a,fmt(x-t),fmt(x-u)+' a '+fmt(x+u),result(x)] for a,x in zip(['Inicial','Final 1','Final 2','Final 3'],values)])+
             part('Compare o pior evento final',f'Desvio máximo absoluto de {fmt(dev)} bar. Somando U, obtemos {fmt(dev+u)} bar. Subtraindo U, obtemos {fmt(dev-u)} bar. Compare ambas as contas com {fmt(tol)} bar.')+
             box('Abertura final · '+result(t+dev),v['correct'])+part('Confira a vedação',v['seat']+'. Registre a fonte desse dado de forma independente da abertura.'),ref)
        verdict=['Abertura final e sede atendem no escopo simulado. Preservar não conformidade inicial e comprovar a intervenção.','Inconclusivo para abertura. Não declarar conformidade com base no valor central.','Não conforme por fuga na sede. A abertura dentro da faixa não resolve o desvio.'][i]
        page(ch,'Redija a conclusão',box('Minuta para discussão',verdict)+part('1 · Disposição',v['action'])+part('2 · Evidência de encerramento',v['proof'])+table([('Raciocínio a rejeitar',v['wrong']),('Registro indispensável',['Ordem da oficina com a sequência de ensaios antes e depois e vínculo dos lacres.','Identificação do padrão, correções aplicadas e contribuição de cada fonte de incerteza.','Boletim de fuga, condição de teste e limite para a sede e o modelo em questão.'][i]),('Responsável','Oficina e responsável técnico antes de qualquer decisão de reinstalação.')])+part('3 · Comunicação','Relate o resultado ao responsável pela unidade. Preserve os boletins e atualize o histórico do equipamento protegido. O prazo de regularização deve respeitar as restrições e a manutenção da proteção.')+part('Critério de correção','Atribua dois pontos a cada decisão justificada sobre condição recebida, abertura final, sede, disposição e evidência para fechar a ação.'),ref)
    for title,fields in [('Recebimento e vínculo',['OS, cliente e local','Tag da válvula e equipamento protegido','Modelo, série, orifício, sede e conexões','Serviço, PMTA e pressão de ajuste','Condição da peça, fotos e lacres','Proteção, entrega segura e descontaminação','Autorização, data e responsável']),('Boletim de bancada',['Procedimento, edição e evento','Bancada, meio, temperatura e origem da pressão','Padrão, série, certificado, faixa e correções','Alvo de bancada, tolerância e regra acordada','Inicial, intervenção e três finais corrigidas','U, fator k, cobertura e orçamento','Fechamento, vedação, duração, limite e fuga'])]:
        page('Ficha para impressão',title,box('Use com o caso escolhido','Anote a origem de cada dado. Se a informação não existir no caso, registre a pendência e identifique a fonte a consultar.')+'<div class="lines">'+'<br>'.join(f+'<br>________________________________________________________' for f in fields)+'</div>','Modelo pedagógico para a oficina. Preserve os boletins integrais, certificados e fotografias originais.')
    page('Emissão &nbsp; / &nbsp; Modelo preenchido','Certificado VS-01 · exemplo',box('SEM VALIDADE TÉCNICA','Laboratório Escola • cliente Unidade Didática • OS 024 • exercício de 15/05/2026 • documento AULA-01, rev. 00.')+
         table([('Item','VS-01 • série fictícia S01 • reservatório V-101 • ar • mola direta. Neste exemplo independente, ajuste de serviço e alvo de bancada de 10,00 bar manométricos.'),
                ('Ensaio','Método escolar VS-A, rev. 1. Abertura brusca em ar. Sala a 22 °C. Padrão P-02, 0–16 bar, resolução 0,01 bar. Certificado didático CP-02.'),
                ('Decisão','Faixa de 9,80 a 10,20 bar. Inclusão integral do intervalo de cada leitura com U de 0,04 bar, k = 2, cobertura assumida de aproximadamente 95% para o exercício.'),
                ('Recebida','10,34 bar. Fora da faixa. Intervenção de oficina registrada na ordem OS 024.'),
                ('Final','10,02 / 10,04 / 10,03 bar. Intervalos contidos. Sede atende segundo boletim fictício EV-01. Fechamento e vazão fora do escopo.'),
                ('Disposição','Atende na verificação final descrita. Conferir lacre L-02, dossiê e aplicação antes da reinstalação.')])+part('O que falta para emitir de verdade','Complete os dados reais da peça, emissora, cliente, condições da sede, rastreabilidade, anexos, fundamento da próxima verificação e assinaturas. Nenhuma acreditação é declarada.'),'Modelo original resumido. Este equipamento fictício é independente do exercício de espessura da apostila de vasos.')
    page('Emissão &nbsp; / &nbsp; Plataforma','Gere o documento no INSPRESSÃO',table([
        ('01 · Acesso','Na Plataforma, escolha Emitir certificado de válvula de segurança. Se estiver no relatório, selecione a válvula em Equipamento. Salve previamente o rascunho de outro serviço.'),
        ('02 · Identificação','Preencha número, revisão, datas, emissora, cliente e local. Adicione a logomarca. O perfil reutilizável guarda somente a identidade da emissora e do responsável.'),
        ('03 · Válvula','Confirme tag, placa, equipamento protegido, serviço e pressão de ajuste. Anexe o certificado anterior e a ordem de serviço.'),
        ('04 · Bancada','Registre a fonte de pressão e o padrão separadamente. Anexe o certificado do padrão. Informe o evento, procedimento e a série corrigida nas mesmas unidades.'),
        ('05 · Parecer','Confira a regra de inclusão integral. O formulário requer tolerância simétrica, uma leitura inicial e três finais positivas com U comum. Se o método for diferente, use o boletim próprio e anexe-o ao relatório.'),
        ('06 · Entrega','Informe a vedação, lacre, disposição, limitações e responsáveis. Revise a prévia e as pendências. Exporte PDF, abra o painel de anexos e confira os arquivos antes de assinar. No Word, reúna os PDFs separadamente.')])+box('Privacidade','Salve o rascunho local protegido antes de fechar a aba. A revisão do sistema verifica campos e coerência básica. A assinatura permanece sob responsabilidade do emitente.'),'Fluxo do gerador INSPRESSÃO • edição 03. Sem envio dos dados industriais ao servidor.')
    page('Referências &nbsp; / &nbsp; Rastreabilidade','Fontes e limites de uso',table([
      ('Consulta direta','NR-13 de 2022 retificada fornecida para o curso. Itens 13.3.6, 13.4.1.2, 13.4.4.7–9, 13.5.1.2, 13.5.4.9, 13.6.1.2, 13.6.2.2 e 13.7.2.1–2. Verifique alterações no DOU.'),
      ('ASME','BPVC I, II e VIII conforme o equipamento. XIII para proteção contra sobrepressão nas edições aplicáveis. PTC 25 para critérios e ensaios de dispositivos de alívio dentro do escopo.'),
      ('API e ISO','API 520 Partes I e II para seleção e instalação. RP 576 para inspeção. API 527 para sede. ISO 4126-1 conforme produto e contrato.'),
      ('Metrologia','ISO/IEC 17025 §§6.5, 7.6 e 7.8. EURAMET cg-17 para manômetros. JCGM 100 para incerteza e 106 para decisões. Verifique a edição, as condições e o escopo do laboratório.')])+part('Onde procurar','<a href="https://www.asme.org/codes-standards">ASME</a> · <a href="https://www.api.org/products-and-services/standards">API</a> · <a href="https://www.iso.org/">ISO</a> · <a href="https://www.bipm.org/">BIPM</a> · <a href="https://www.gov.br/trabalho-e-emprego/">MTE</a>')+box('Validação pendente','As normas internacionais são referências bibliográficas. Seus textos integrais não foram cotejados. O revisor deve identificar edição, cláusula, aplicabilidade e alteração necessária antes do uso profissional.'),'Elaboração didática própria. Os exemplos, tolerâncias e documentos de aula não são modelos oficiais dos organismos citados.')
