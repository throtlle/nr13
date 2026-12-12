"""Na raiz, python docs/cadernos/gerar.py. Requer Playwright e Chromium."""
from html import escape
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent
def get(name):
    return [[escape(x) for x in line.split('|')] for line in (ROOT/(name+'.txt')).read_text().splitlines() if line]
def box(title,body):
    return f'<aside><b>{title}</b><div>{body}</div></aside>'
def part(title,body):
    return f'<h3>{title}</h3><p>{body}</p>'
def table(rows):
    return '<table>'+''.join('<tr><th>'+a+'</th><td>'+b+'</td></tr>' for a,b in rows)+'</table>'
def diagram(k):
    shape=[
    '<rect x="40" y="29" width="520" height="138" rx="69"/><path d="M110 30V167 M490 30V167 M315 167v16h20v-16 M190 167l-15 20h45l-15-20 M390 167l-15 20h45l-15-20"/><path d="M110 50H490" stroke-dasharray="6 5"/>',
    '<rect x="40" y="20" width="520" height="160" rx="34"/><path d="M110 20V180M490 20V180 M110 52H490M110 69H490M110 86H490"/><rect x="105" y="117" width="390" height="41" rx="8"/>',
    '<path d="M28 28H435Q535 28 535 128V186H455V128Q455 108 435 108H301V180H240V108H28Z"/><path d="M67 68H393m-20 -12l20 12 -20 12M141 28V108M347 28V108"/>',
    '<path d="M63 178V54L300 10L537 54V178Z M63 54H537 M63 96H537 M63 138H537 M40 178H560 M41 186H559"/><path d="M65 70H537" stroke-dasharray="6 5"/>'][k]
    return '<svg viewBox="0 0 600 200" width="100%"><g stroke="#087474" fill="#e5f4f2" stroke-width="3">'+shape+'</g></svg>'
def render(k,slug):
    meta,scope,*rows=get(slug)
    name,tag,nr,code,service,refs,subjects=meta
    specific,math=rows[:8],rows[8:]
    field=get('metodos')
    basic=get('contas')
    labs=[x[1:] for x in get('casos') if x[0]==slug]
    pages=[]
    def page(ch,title,body,source):
        no=len(pages)+1
        pages.append(f'<section><header>INSPRESSÃO &nbsp; / &nbsp; ACADEMIA <span>{name.upper()} &nbsp; • &nbsp; {no:02}</span></header><main><label>{ch}</label><h1>{title}</h1>{body}</main><footer><b>Base da página</b> &nbsp; {source}<hr>Estudo supervisionado &nbsp; / &nbsp; Revisão técnica pendente <span>{no:02} &nbsp; / &nbsp; 50</span></footer></section>')
    page('Série de procedimentos &nbsp; / &nbsp; Volume 0'+str(k+1),name, '<h2>Inspeção, medição e memória de cálculo</h2>'+diagram(k)+part('Equipamento de estudo',tag+'. Esquema conceitual sem escala. Os casos de cálculo são independentes e usam números fictícios.')+box('Como usar','Leia o escopo e o código da placa. Resolva os exemplos antes de consultar os resultados. Registre a fonte e as limitações de cada hipótese. Conduza a aula prática em desenhos ou corpos de prova liberados.')+part('Responsabilidade','Material de estudo para equipe supervisionada por profissional legalmente habilitado (PLH). Não constitui procedimento de execução aprovado, curso habilitante ou autorização para operar, entrar ou pressurizar.'),'NR-13 • 13.3.2 a 13.3.4.3. Edição didática 01 • dezembro de 2026.')
    page('Roteiro de consulta','Do desenho à decisão',table([('03–04','Hierarquia de fontes e enquadramento'),('05–12','Inspeção por região e por função'),('13–22','Dez cálculos aplicados à classe'),('23–32','Instrumentos, END e supervisão dos ensaios'),('33–40','Metrologia e interpretação dos dados'),('41–48','Oito estudos de caso com resposta'),('49–50','Relatório, controle de revisão e fontes')])+part('Localizador das contas','<br>'.join(f'<b>{13+i:02}</b> &nbsp; {r[0]}' for i,r in enumerate(math)))+part('Convenção','Vírgula decimal. MPa equivale a N/mm². Use dimensões coerentes, guarde os valores não arredondados e indique a regra de arredondamento adotada na decisão.'),'Organização editorial. A sequência de aulas não fixa a sequência de execução da instalação.')
    page('01 &nbsp; / &nbsp; Documentos','Qual fonte responde à pergunta?',table([('Obrigação legal','NR-13 fornecida, redação de 2022 com retificações. Consultada diretamente. Verificar DOU e alterações posteriores.'),('Projeto',code+' • '+refs+'. Verificar código de origem, edição, adendas e material.'),('Em serviço',service+'. Selecionar segundo escopo, mecanismo e procedimento aprovado.'),('Método de exame','ASME V se invocado. O documento de referência pode definir os critérios de aceitação separadamente.')])+part('Rastrear em cinco passos','1. Localize placa e prontuário. 2. Identifique construção e reparos. 3. Determine o documento aplicável à avaliação atual. 4. Transcreva somente entradas rastreáveis. 5. Registre edição, parágrafo, tabela, notas e responsável pela conferência.')+box('Estado das fontes','Os textos integrais ASME, API, ASTM, ISO e demais publicações técnicas não foram cotejados nesta edição. Os localizadores orientam a consulta licenciada. Equações e roteiros são sínteses didáticas independentes. Antes do uso, conferir inclusive a numeração e os limites na edição aplicável.')+part('Se o prontuário divergir','Não resolva a divergência escolhendo a fórmula mais conveniente. Registre a lacuna e encaminhe ao PLH a necessidade de reconstituição ou avaliação específica.'),'NR-13 • 13.3.4, 13.3.7 e glossário de códigos de construção e tecnologias avançadas.')
    extras=[
    [('PV em MPa·m³','G1 > 100 • G2 entre 30 e 100 • G3 entre 2,5 e 30 • G4 entre 1 e 2,5 • G5 abaixo de 1. Nas igualdades, consulte o texto oficial antes de classificar.'),('Tabela 1 • G1 a G5','A → I, I, II, III, III<br>B → I, II, III, IV, IV<br>C → I, II, III, IV, V<br>D → II, III, IV, V, V')],
    [('Primeira distinção','Flamotubular • gases nos tubos. Aquatubular • água e vapor no interior dos tubos.'),('Antes da conta','Identifique o lado pressurizado e diferencie carga interna de estabilidade sob pressão externa.')],
    [('Antes do cálculo','Identificar pressão e temperatura coincidentes, material, condição da junta e norma de cada acessório.'),('Evento especial','Consultar 13.6.2.4 antes de recolocar uma linha inativa em funcionamento.')],
    [('Antes do cálculo','Confirmar diâmetro nominal para projeto, diâmetro externo para escopo, altura de produto e densidade na condição desfavorável.'),('Evento especial','13.7.3.3 aborda acidente, alterações significativas, inatividade e mudança de local.')]][k]
    page('01 &nbsp; / &nbsp; Documentos','Triagem de aplicabilidade',part('1 • Delimite o ativo',scope[0])+part('2 • Aplique os critérios',scope[1])+part('3 • Trate as particularidades',scope[2])+table(extras)+box('Saída para o relatório',scope[3]),'NR-13 • 13.2, '+subjects+' e '+nr+'.')
    for i,(title,source,why,a,b,c,output) in enumerate(specific+field):
        if i==8:break
        body=box('Por que examinar',why)+part('01 &nbsp; Reconhecer',a)+part('02 &nbsp; Examinar e registrar',b)+part('03 &nbsp; Decidir o encaminhamento',c)+table([('Registro mínimo',output),('Teste de compreensão',labs[i][1]+' '+labs[i][2]),('Discussão','Caso comentado na página '+str(i+41)+'.')])
        page('02 &nbsp; / &nbsp; Roteiro de inspeção',title,body,source+' • Síntese para planejamento, conferir edição e procedimento local.')
    def calc(row,section):
        title,source,values,eq,a,b,c,q,answer=row
        page(section,title,part('Dados do problema',values)+box('Relação utilizada',eq)+part('1 • Substituição e unidades',a)+part('2 • Resultado',b)+part('3 • Interpretação e limites',c)+table([('Refaça a conta',q),('Resposta comentada',answer)])+part('Registro de conferência','Anote em sua memória a origem dos dados, a hipótese que mais afeta o resultado e o que exigiria interromper a avaliação.'),source+' • Exemplo autoral, sem valor de aprovação.')
    for r in math:calc(r,'03 &nbsp; / &nbsp; Cálculo aplicado')
    for j,(title,source,why,a,b,c,output) in enumerate(field):
        ex=specific[[1,0,2,1,3,4,5,0,6,7][j]]
        page('04 &nbsp; / &nbsp; Trabalho supervisionado',title,box('Finalidade',why)+part('01 &nbsp; Preparar',a)+part('02 &nbsp; Acompanhar',b)+part('03 &nbsp; Conferir e encerrar',c)+table([('Registro',output),('No caso '+tag.split(' •')[0],ex[0]+' • '+ex[2])]),source+' • Conferir aplicabilidade, edição e qualificação.')
    for r in basic:calc(r,'05 &nbsp; / &nbsp; Análise de resultados')
    for j,(title,story,q,a,out) in enumerate(labs):
        task=specific[j]
        page('06 &nbsp; / &nbsp; Estudo de caso '+str(j+1),title,part('Situação entregue pela equipe',story)+box('Decisão solicitada',q)+part('Atividade','Com o desenho do equipamento, identifique a região tratada na página '+str(5+j)+'. Separe observação, hipótese e evidência faltante. Escreva o que seria imprudente concluir com os dados disponíveis.')+table([('Documento a localizar',task[1]),('Identificação sugerida',task[6]),('Questão de controle',task[2])])+part('Discussão técnica',a)+box('Disposição para a minuta',out)+part('Critério de correção','A resposta precisa vincular a conclusão ao dado observado e identificar a pendência, a ação proposta e a evidência de encerramento.'),task[1]+' • Caso fictício para discussão. NR-13 '+nr+'.')
    page('07 &nbsp; / &nbsp; Emissão','Fechar o relatório',part('1 • Identificação e período','Cruze tag, local, fluido, tipo de inspeção, datas de início e fim e escopo. '+scope[3])+part('2 • O que foi efetivamente executado','Identifique procedimentos, instrumentos e certificados. Apresente exames, testes, intervenções e resultados por componente. Mostre fotos ou referências exigidas, croqui, limites de cobertura e valores usados nos cálculos.')+part('3 • Encaminhamento','Cada ação deve indicar achado, critério, responsável, prazo e comprovação. Separe recomendações de restrições imediatas. O PLH emite parecer conclusivo sobre a integridade até a próxima inspeção e define sua data prevista.')+part('4 • Assinatura e guarda','Inclua nome legível, registro profissional e assinatura do responsável, nomes e assinaturas dos técnicos participantes. Identifique a responsabilidade técnica cabível. Guarde a versão assinada e seus anexos sob controle documental.')+box('Prazo de elaboração','No texto fornecido, 13.3.8 prevê até 60 dias ou até 90 dias em parada geral de manutenção. Para caldeira, vaso ou tanque, 13.3.8.1 exige anotação imediata da condição operacional e de segurança após a inspeção. Risco não espera o relatório.'),'NR-13 • '+nr+', 13.3.8, 13.3.8.1 e 13.3.8.2. Conferir exigências adicionais do estabelecimento.')
    page('07 &nbsp; / &nbsp; Referências','Como auditar as fontes',part('Documento consultado','NR 13 — Caldeiras, vasos de pressão, tubulações e tanques metálicos de armazenamento. Portaria nº 1.846 de 01/07/2022. Arquivo fornecido nr-13-atualizada-2022-retificada.pdf. Verificar a publicação no DOU e a consolidação no MTE.')+table([('Itens-chave',subjects+' e '+nr),('Projeto e integridade',code+' • '+refs+'. '+service+'. Verificar a edição adotada.'),('Métodos e pessoal','ASME BPVC V, Arts. 5, 6, 7, 9 e 10 conforme referência. ASTM E797/E797M, ISO 16809 e qualificação segundo documento aplicável.'),('Metrologia','JCGM 100 • GUM. EURAMET Calibration Guide No. 17. ISO/IEC 17025. Confirmar escopo do laboratório na Cgcre.')])+part('Catálogos para consulta','<a href="https://www.asme.org/codes-standards">ASME Codes &amp; Standards</a> · <a href="https://www.api.org/products-and-services/standards">API Standards</a> · <a href="https://www.astm.org/">ASTM</a> · <a href="https://www.iso.org/">ISO</a> · <a href="https://www.gov.br/trabalho-e-emprego/">MTE</a> · <a href="https://www.gov.br/inmetro/">Inmetro</a>. Os links indicam onde verificar as edições. Não comprovam consulta integral.')+box('Liberação para uso profissional','O revisor deve registrar nome, conselho, data, revisão, cláusulas verificadas e diferenças encontradas. Até a validação, utilize apenas em estudo supervisionado.'),'Rastreabilidade editorial • as designações técnicas são referências bibliográficas, sem endosso dos organismos.')
    assert len(pages)==50
    return '<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>'+name+' • procedimentos e cálculos</title><style>'+ (ROOT/'print.css').read_text()+'</style>'+''.join(pages)+'</html>'
if __name__=='__main__':
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/chromium')
        t=b.new_page()
        for k,slug in enumerate(['vasos','caldeiras','tubulacoes','tanques']):
            t.set_content(render(k,slug))
            print(slug,t.evaluate("""Array.from(document.querySelectorAll('section'), (s,i)=>{
            let m=s.querySelector('main'), f=s.querySelector('footer')
            for(let size=17;size>=13;size-=.2){m.style.fontSize=size+'px';if(m.getBoundingClientRect().bottom<f.getBoundingClientRect().top-19)break}
            return [i+1,Math.round(f.getBoundingClientRect().top-m.getBoundingClientRect().bottom)]
            }).filter(x=>x[1]<14||x[1]>350)"""))
            t.pdf(path=str(ROOT.parents[1]/'public'/('caderno-'+slug+'.pdf')),print_background=True,prefer_css_page_size=True)
