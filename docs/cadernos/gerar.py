"""Na raiz, python docs/cadernos/gerar.py. Requer Playwright e Chromium."""
from html import escape
from pathlib import Path
from playwright.sync_api import sync_playwright

from atlas import practical
from vida import extra
from arte import cover, COLORS, LIGHT, drawing, echo, method, trend
from oficina import box, part, table, oficina
from turmas import PERGUNTAS

ROOT = Path(__file__).resolve().parent
def get(name):
    return [[escape(x) for x in line.split('|')] for line in (ROOT/(name+'.txt')).read_text().splitlines() if line]
def link(n,end,desc):
    return (f'{n:02}–{end:02}',f'<a href="#p{n}">{desc}</a>')

def sheet(name,no,ch,title,body,source):
    return f'<section id="p{no}"><header>INSPRESSÃO &nbsp; / &nbsp; CADERNO DO ALUNO <span>{name.upper()} &nbsp; • &nbsp; {no:02}</span></header><main><label>{ch}</label><h1>{title}</h1>{body}</main><footer><b>Base da página</b> &nbsp; {source}<hr>Estudo supervisionado &nbsp; / &nbsp; Revisão técnica pendente <span>{no:02} &nbsp; / &nbsp; TOTAL</span></footer></section>'
def render(k,slug):
    if k==4:
        name,tag='Válvulas de segurança','VS • calibração e verificação em bancada'
        def page(ch,title,body,source):
            pages.append(sheet(name,len(pages)+1,ch,title,body,source))
        pages=[cover(k,name,tag)]
        from valvulas import course
        course(page,get,link)
        extra(page,k)
        assert len(pages)==56
        return wrap(k,name,pages)
    meta,scope,*rows=get(slug)
    name,tag,nr,code,service,refs,subjects=meta
    specific,math=rows[:8],rows[8:]
    field=get('metodos')
    basic=get('contas')
    labs=[x[1:] for x in get('casos') if x[0]==slug]
    assert len(PERGUNTAS[k]) == len(field) == 10
    pages=[]
    def page(ch,title,body,source):
        no=len(pages)+1
        pages.append(sheet(name,no,ch,title,body,source))
    pages.append(cover(k,name,tag))
    page('Guia do aluno &nbsp; / &nbsp; Sumário','Da inspeção ao relatório',
        box('Comece pela oficina de '+tag.split(' •')[0],'Os códigos no alto das folhas orientam a leitura. F1–F3 apresentam os fundamentos. Siga as páginas 5–18 e as fichas extras após os mapas e boletins. Imprima as fichas da página 16.')+
        table([link(3,4,'Fontes e enquadramento na NR-13'),link(5,8,'Planejamento, segurança e mapa dos pontos'),link(9,13,'Ultrassom, limite, taxa e perfil de perda'),link(14,18,'Devolução, minuta, ficha, prova e fontes'),link(19,26,'Inspeção por região e por função'),link(27,36,'Dez cálculos específicos do equipamento'),link(37,46,'Instrumentos e ensaios não destrutivos (END)'),link(47,54,'Metrologia e interpretação dos dados'),link(55,62,'Oito estudos de caso comentados'),link(63,64,'Relatório e referências'),link(65,73,'Três simulados • mapas completos e decisões'),link(74,75,'ASME I, II, VIII e NR-13 • seleção e materiais'),link(76,84 if k in (0,1) else 82,'25 anos, ensaios e vida remanescente'),*([link(85,90,'VP-34 • contas do costado e dos dois tampos')] if k==0 else [])])+
        part('Encontre uma conta','<div class="index">'+''.join(f'<a href="#p{27+i}">{27+i} &nbsp;{r[0]}</a>' for i,r in enumerate(math))+'</div>'),
        'Clique nos temas para navegar. As contas a partir da p. 27 são independentes. Preserve as casas decimais no cálculo e documente o arredondamento final.')
    page('01 &nbsp; / &nbsp; Documentos','Qual fonte responde à pergunta?',table([('Obrigação legal','NR-13 fornecida, redação de 2022 com retificações. Consultada diretamente. Verificar DOU e alterações posteriores.'),('Projeto',code+' • '+refs+'. Verificar código de origem, edição, adendas e material.'),('Em serviço',service+'. Selecionar segundo escopo, mecanismo e procedimento aprovado.'),('Método de exame','ASME V se invocado. O documento de referência pode definir os critérios de aceitação separadamente.')])+part('Rastrear em cinco passos','1. Localize placa e prontuário. 2. Identifique construção e reparos. 3. Determine o documento aplicável à avaliação atual. 4. Transcreva somente entradas rastreáveis. 5. Registre edição, parágrafo, tabela, notas e responsável pela conferência.')+box('Estado das fontes','Os textos integrais ASME, API, ASTM, ISO e demais publicações técnicas não foram cotejados nesta edição. Os localizadores orientam a consulta licenciada. Equações e roteiros são sínteses didáticas independentes. Antes do uso, conferir inclusive a numeração e os limites na edição aplicável.')+part('Se o prontuário divergir','Não resolva a divergência escolhendo a fórmula mais conveniente. Registre a lacuna e defina o plano de reconstituição ou avaliação específica.'),'NR-13 • 13.3.4, 13.3.7 e glossário de códigos de construção e tecnologias avançadas.')
    extras=[
    [('Grupo de potencial de risco','Pressão máxima de operação em MPa × volume em m³. Grupo 1 acima de 100. Grupo 2 entre 30 e 100. Grupo 3 entre 2,5 e 30. Grupo 4 entre 1 e 2,5. Grupo 5 abaixo de 1. Nas igualdades, confira a redação vigente.'),('Tabela 1 • grupos 1 a 5, nessa ordem','A → I, I, II, III, III<br>B → I, II, III, IV, IV<br>C → I, II, III, IV, V<br>D → II, III, IV, V, V')],
    [('Primeira distinção','Flamotubular • gases nos tubos. Aquatubular • água e vapor no interior dos tubos.'),('Antes da conta','Identifique o lado pressurizado e diferencie carga interna de estabilidade sob pressão externa.')],
    [('Antes do cálculo','Identificar pressão e temperatura coincidentes, material, condição da junta e norma de cada acessório.'),('Evento especial','Consultar 13.6.2.4 antes de recolocar uma linha inativa em funcionamento.')],
    [('Antes do cálculo','Confirmar diâmetro nominal para projeto, diâmetro externo para escopo, altura de produto e densidade na condição desfavorável.'),('Evento especial','13.7.3.3 aborda acidente, alterações significativas, inatividade e mudança de local.')]][k]
    page('01 &nbsp; / &nbsp; Documentos','Triagem de aplicabilidade',part('1 • Delimite o ativo',scope[0])+part('2 • Aplique os critérios',scope[1])+part('3 • Identifique a classe do fluido' if k==0 else '3 • Trate as particularidades',scope[2])+table(extras)+box('Saída para o relatório',scope[3]),'NR-13 • 13.2, '+subjects+' e '+nr+'.')
    oficina(k,tag.split(" •")[0],nr,page,math)
    for i,(title,source,why,a,b,c,output) in enumerate(specific):
        body=drawing(k,i)+box('Por que examinar',why)+part('01 &nbsp; Reconhecer',a)+part('02 &nbsp; Examinar e registrar',b)+part('03 &nbsp; Decidir o encaminhamento',c)+table([('Registro mínimo',output),('Teste de compreensão',labs[i][1]+' '+labs[i][2]),('Discussão','Caso comentado na página '+str(i+55)+'.')])
        page('02 &nbsp; / &nbsp; Roteiro de inspeção',title,body,source+' • Síntese para planejamento, conferir edição e procedimento local.')
    def calc(row,section):
        title,source,values,eq,a,b,c,q,answer=row
        visual = {0:echo, 2:lambda:method(8), 4:trend}.get(basic.index(row)) if row in basic else None
        page(section,title,(visual() if visual else '')+part('Dados do problema',values)+box('Relação utilizada',eq)+part('1 • Substituição e unidades',a)+part('2 • Resultado',b)+part('3 • Interpretação e limites',c)+table([('Refaça a conta',q),('Resposta comentada',answer)])+part('Registro de conferência','Anote em sua memória a origem dos dados, a hipótese que mais afeta o resultado e o que exigiria interromper a avaliação.'),source+' • Exemplo autoral, sem valor de aprovação.')
    for r in math:calc(r,'03 &nbsp; / &nbsp; Cálculo aplicado')
    for j,(title,source,why,a,b,c,output) in enumerate(field):
        page('04 &nbsp; / &nbsp; Trabalho supervisionado',title,method(j)+box('Finalidade',why)+part('01 &nbsp; Preparar',a)+part('02 &nbsp; Acompanhar',b)+part('03 &nbsp; Conferir e encerrar',c)+table([('Registro',output),('No caso '+tag.split(' •')[0],PERGUNTAS[k][j])]),source+' • Conferir aplicabilidade, edição e qualificação.')
    for r in basic:calc(r,'05 &nbsp; / &nbsp; Análise de resultados')
    for j,(title,story,q,a,out) in enumerate(labs):
        task=specific[j]
        page('06 &nbsp; / &nbsp; Estudo de caso '+str(j+1),title,part('Situação entregue pela equipe',story)+box('Decisão solicitada',q)+part('Atividade','Com o desenho do equipamento, identifique a região tratada na página '+str(19+j)+'. Separe observação, hipótese e evidência faltante. Escreva o que seria imprudente concluir com os dados disponíveis.')+table([('Documento a localizar',task[1]),('Identificação sugerida',task[6]),('Questão de controle',task[2])])+part('Discussão técnica',a)+box('Disposição para a minuta',out)+part('Critério de correção','A resposta precisa vincular a conclusão ao dado observado e identificar a pendência, a ação proposta e a evidência de encerramento.'),task[1]+' • Caso fictício para discussão. NR-13 '+nr+'.')
    page('07 &nbsp; / &nbsp; Emissão','Fechar o relatório',part('1 • Identificação e período','Cruze tag, local, fluido, tipo de inspeção, datas de início e fim e escopo. '+scope[3])+part('2 • O que foi efetivamente executado','Identifique procedimentos, instrumentos e certificados. Apresente exames, testes, intervenções e resultados por componente. Mostre fotos ou referências exigidas, croqui, limites de cobertura e valores usados nos cálculos.')+part('3 • Encaminhamento','Cada ação deve indicar achado, critério, responsável, prazo e comprovação. Separe recomendações de restrições imediatas. O PLH emite parecer conclusivo sobre a integridade até a próxima inspeção e define sua data prevista.')+part('4 • Assinatura e guarda','Inclua nome legível, registro profissional e assinatura do responsável, nomes e assinaturas dos técnicos participantes. Identifique a responsabilidade técnica cabível. Guarde a versão assinada e seus anexos sob controle documental.')+box('Prazo de elaboração','No texto fornecido, 13.3.8 prevê até 60 dias ou até 90 dias em parada geral de manutenção. Para caldeira, vaso ou tanque, 13.3.8.1 exige anotação imediata da condição operacional e de segurança após a inspeção. Risco não espera o relatório.'),'NR-13 • '+nr+', 13.3.8, 13.3.8.1 e 13.3.8.2. Conferir exigências adicionais do estabelecimento.')
    page('07 &nbsp; / &nbsp; Referências','Como auditar as fontes',part('Documento consultado','NR 13 — Caldeiras, vasos de pressão, tubulações e tanques metálicos de armazenamento. Portaria nº 1.846 de 01/07/2022. Arquivo fornecido nr-13-atualizada-2022-retificada.pdf. Verificar a publicação no DOU e a consolidação no MTE.')+table([('Itens-chave',subjects+' e '+nr),('Projeto e integridade',code+' • '+refs+'. '+service+'. Verificar a edição adotada.'),('Métodos e pessoal','ASME BPVC V, Arts. 5, 6, 7, 9 e 10 conforme referência. ASTM E797/E797M, ISO 16809 e qualificação segundo documento aplicável.'),('Metrologia','JCGM 100 • GUM. EURAMET Calibration Guide No. 17. ISO/IEC 17025. Confirmar escopo do laboratório na Cgcre.')])+part('Catálogos para consulta','<a href="https://www.asme.org/codes-standards">ASME Codes &amp; Standards</a> · <a href="https://www.api.org/products-and-services/standards">API Standards</a> · <a href="https://www.astm.org/">ASTM</a> · <a href="https://www.iso.org/">ISO</a> · <a href="https://www.gov.br/trabalho-e-emprego/">MTE</a> · <a href="https://www.gov.br/inmetro/">Inmetro</a>. Os links indicam onde verificar as edições. Não comprovam consulta integral.')+box('Liberação para uso profissional','O revisor deve registrar nome, conselho, data, revisão, cláusulas verificadas e diferenças encontradas. Até a validação, utilize apenas em estudo supervisionado.'),'Rastreabilidade editorial • as designações técnicas são referências bibliográficas, sem endosso dos organismos.')
    practical(page,slug,nr,service)
    from normas import normas
    normas(page,k)
    extra(page,k)
    if k==0:
        from vaso34 import lesson
        lesson(page)
    assert len(pages)==[90,84,82,82][k]
    return wrap(k,name,pages)

def wrap(k,name,pages):
    from introducao import opening
    from fundamentos import first_pages
    from cobertura import expansion, results, worksheet, vertical, certificate
    def insert(code,ch,content):
        return (sheet(name,0,ch,*content)
                .replace('id="p0"',f'id="p{code}"')
                .replace("00 &nbsp; / &nbsp; TOTAL",code)
                .replace("• &nbsp; 00","• &nbsp; "+code))
    sequence=[]
    for i,original in enumerate(pages,1):
        sequence.append(original)
        if i==1:
            for j,content in enumerate([*first_pages(k),opening(k)],1):
                sequence.append(insert('F'+str(j),'Fundamentos &nbsp; / &nbsp; aula '+str(j)+' de 3',content))
        if k==4:
            if i==25:sequence.append(insert('25A','Certificado &nbsp; / &nbsp; Exemplo resolvido',certificate()))
            continue
        sheets=expansion(k) if i==8 else results(k) if i==10 else worksheet() if i==16 and k==0 else []
        for code,title,body in sheets:
            sequence.append(insert(code,'Oficina &nbsp; / &nbsp; '+code,(title,body,'Exercício autoral com dados simulados. NR-13 de 2022 retificada, '+['13.5.4.11','13.4.4.12','13.6.2.5','13.7.3.4'][k]+' para o relatório. A norma não define esta malha nem estes limites. Confirme o procedimento aplicável.')))
        if i==8 and k==0:sequence.append(insert('08E','Oficina &nbsp; / &nbsp; 08E',vertical()))
    import re
    pages=[re.sub(r'<span>[^<]*</span></footer>',f'<span>PDF &nbsp; {n} / {len(sequence)}</span></footer>',s) for n,s in enumerate(sequence,1)]
    return '<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>'+name+' • procedimentos e cálculos</title><style>'+ (ROOT/'print.css').read_text().replace('ACCENT', COLORS[k]).replace('BRIGHT', LIGHT[k])+'</style>'+''.join(pages)+'</html>'
if __name__=='__main__':
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/usr/bin/chromium')
        t=b.new_page()
        for k,slug in enumerate(['vasos','caldeiras','tubulacoes','tanques','valvulas']):
            t.set_content(render(k,slug))
            gaps=t.evaluate("""Array.from(document.querySelectorAll('section'), (s,i)=>{
            if(!i)return [1, 0]
            let m=s.querySelector('main'), f=s.querySelector('footer')
            for(let size=17;size>=13.5;size-=.2){m.style.fontSize=size+'px';if(m.getBoundingClientRect().bottom<f.getBoundingClientRect().top-19)break}
            return [i+1,Math.round(f.getBoundingClientRect().top-m.getBoundingClientRect().bottom)]
            })""")
            print(slug, 'menor margem', min(x[1] for x in gaps[1:]), 'excesso', [x for x in gaps[1:] if x[1]<14])
            assert all(x[1]>=14 for x in gaps[1:]), 'Conteúdo invade o rodapé'
            assert t.evaluate("Array.from(document.images).every(i=>i.complete&&i.naturalWidth>0)")
            t.pdf(path=str(ROOT.parents[1]/'public'/('caderno-'+slug+'.pdf')),print_background=True,prefer_css_page_size=True, outline=True, tagged=True)
