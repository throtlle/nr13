"""Oficina de vida remanescente. Cenários independentes das missões do atlas."""
from oficina import table,part,box,grid
from atlas import diagram,build
from math import isclose

def f(v):
    return ('%.4f'%v).rstrip('0').rstrip('.').replace('.',',')

def trend(old,now,lim):
    rate=(old-now)/3
    dt=(now-lim)/rate
    x=90+490*3/(dt+3)
    y=45+123*(old-now)/(old-lim)
    return f'''<svg viewBox="0 0 660 240" font-family="Arial" font-size="15" fill="#19364d">
    <rect x="90" y="168" width="530" height="28" fill="#fce4d6"/>
    <path d="M90 25V196H620" stroke="#214661" fill="none" stroke-width="2"/>
    <path d="M90 168H620" stroke="#ba490f" stroke-width="2"/>
    <path d="M90 45L{x} {y}" stroke="#146b7e" stroke-width="4"/>
    <path d="M{x} {y}L580 168" stroke="#146b7e" stroke-dasharray="7 5" stroke-width="3"/>
    <circle cx="90" cy="45" r="6" fill="#146b7e"/><circle cx="{x}" cy="{y}" r="6" fill="#146b7e"/>
    <circle cx="580" cy="168" r="6" fill="#ba490f"/>
    <text x="8" y="20">mm</text><text x="15" y="50">{f(old)}</text><text x="{x+12}" y="{y-10}">{f(now)} mm</text>
    <text x="12" y="171">{f(lim)}</text><text x="115" y="188">Abaixo da referência do exercício</text>
    <text x="70" y="221">−3 anos</text><text x="{x-16}" y="221">hoje</text><text x="495" y="221">+{f(dt)} anos</text></svg>'''

def extra(page,k):
    nr='NR-13 de 2022 retificada • 13.4.4.6 e glossário, vida remanescente. Conferir vigência.'
    if k==4:
        page('Aplicação &nbsp; / &nbsp; Revisão de integridade','Caldeira aos 25 anos',box('Pergunta da operação','A caldeira atingiu 25 anos de uso e a válvula foi aprovada no mês passado. Esse certificado atende ao item 13.4.4.6?')+
             part('1 · Separe os dois objetos','A avaliação de integridade de maior abrangência é da caldeira. Organize o histórico de uso, a inspeção subsequente ao marco, os modos de dano e os componentes críticos. Determine vida remanescente e novos prazos máximos se houver condições de uso.')+
             part('2 · Confira a proteção','Recupere os registros de desmontagem, inspeção, ensaio e manutenção das válvulas segundo 13.4.4.7 e os demais controles aplicáveis. Verifique capacidade, pressões ajustadas, contrapressão e dispositivos em conjunto com o projeto atualizado.')+
             part('3 · Reavalie depois de uma mudança','Se a análise do corpo pressurizado alterar a PMTA, confronte a nova condição com o sistema de alívio antes do retorno. Revise escalonamento, capacidade e documentação à luz do projeto e do código. Vincule os novos certificados.')+
             table([('Exemplo','Depois da reavaliação, a abertura ajustada registrada ficou acima da nova PMTA. Interrompa a conclusão de compatibilidade, confronte as regras aplicáveis e obtenha revisão técnica do arranjo.'),('Saída','Emita o certificado limitado ao ensaio. Informe o conflito no relatório da caldeira e registre solução, prova e autorização antes do retorno.')]),nr+' Itens 13.4.1.2, 13.4.4.7–9 e 13.4.4.13.')
        page('Aplicação &nbsp; / &nbsp; Histórico','Quando antecipar a intervenção?',
             box('Três recebimentos','Mesmo modelo e posição. Alvo corrigido de 10,00 bar nas três campanhas, com eventos comparáveis. O prazo de manutenção continua adequado?')+
             grid(['Campanha','Recebida','Final','Observação'],[['1','10,03','10,01','Limpa'],['2','10,14','10,02','Depósitos'],['3','10,34','10,03','Guia marcada']])+
             part('1 · Calcule a deriva observada','Os desvios iniciais foram +0,03, +0,14 e +0,34 bar. Entre os extremos há aumento de 0,31 bar. Os resultados finais próximos do alvo escondem a mudança que ocorre durante o uso.')+
             part('2 · Investigue a exposição','Confirme horas reais, fluido, ciclos, contrapressão e históricos do padrão. Cruze com condições de instalação e peças. Exija evidência para separar causa mecânica de erro de medição.')+
             part('3 · Planeje o acompanhamento','Reavalie o intervalo de manutenção com base na causa, criticidade e requisitos do ativo protegido. Registre o próximo controle com data e responsável. O comportamento da mola, da sede e da guia exige avaliação própria.')+
             box('Resposta esperada','A leitura final não apaga a abertura tardia recebida. Uma tendência com três eventos não determina a vida da válvula. Não aplique a equação de perda de parede à pressão de abertura.'),'Valores em bar e cenário autoral. NR-13 • 13.3.6, 13.4.4.7 e 13.5.4.9.')
        return
    source,when,trigger,where,signal,method,contra,authority=[
    ('13.5.4.5, 13.5.4.6 e 13.5.4.10','Consulte a Tabela 2 por categoria e condição do estabelecimento. No vaso V sem SPIE do exemplo ordinário, os máximos são cinco anos para exame externo e dez para interno. Confirme exceções e necessidade de antecipação.','Verifique acidente, reparo ou alteração importante, mais de 12 meses de inatividade e mudança de local, observada a exceção dos vasos móveis. Para certos vasos sem código, verifique 13.5.1.6.1–3.','B06 e a faixa de 06 h junto ao dreno. Compare os tampos e os dois lados do berço.','O UT pontual no cilindro mostrou pouca variação, mas há pites estreitos junto ao dreno.','Delimite por perfil local e varredura UT demonstrada para a dimensão dos pites. Meça profundidade, distâncias e ligamentos. Distingua perda generalizada de dano localizado.','O mínimo está na concordância do tampo. Um limite UG-27 do cilindro não responde pela geometria, conformação e cargas do tampo.','ASME VIII-1 • UG-27, UG-32. API 510 e RP 572'),
    ('13.4.4.4 a 13.4.4.6 e 13.4.4.10','Comece pelo uso comprovado em registros. Na caldeira B comum do exemplo, sem SPIE e sem regime especial, confira o teto ordinário de doze meses para inspeção periódica com exames interno e externo.','Confira acidentes, reparos ou alterações importantes, inatividade superior a seis meses e mudança de instalação. Esses eventos têm tratamento próprio antes de se aplicar a rotina periódica.','Casco na linha de nível e sob depósitos, espelhos, ligamentos, transições da fornalha, tubos expostos e regiões reparadas.','Há indícios de aquecimento localizado e abaulamento, mesmo com espessura acima da referência do casco.','Levante perfil, diâmetros em eixos opostos e histórico de falhas de água. Para suspeita de alteração metalúrgica, justifique dureza, réplica e avaliação dos tubos. Verifique estabilidade da fornalha.','Aplicar a pressão interna do casco à fornalha ignora a pressão externa. Uma deformação pode governar mesmo com parede espessa.','ASME I • PG-27 e Part PFT. ASME VII. NBIC Parte 2'),
    ('13.6.2.2 a 13.6.2.4','Determine o equipamento mais crítico ligado e o teto da inspeção interna aplicável. Verifique se há fundamento e condições para qualquer extensão prevista em 13.6.2.2.1.','Confira danos, reparos e alterações significativas. Verifique retorno após mais de 12 meses de inatividade ou 24 meses com comprovação de hibernação.','B06 antes da derivação, extradorso e flancos da curva, ramal estagnado, suportes e trechos sob isolamento.','Os retos mantêm espessura enquanto a curva exibe uma faixa estreita de desgaste.','Registre perfis a montante e jusante e nas seções de entrada, meio e saída da curva. Compare com a parede original após conformação e com o regime de fluxo.','Uma média do circuito pode ocultar o extradorso crítico. Não transporte a espessura requerida do reto para o acessório sem comprovar o critério.','ASME B31.3 • 304.1.2 e 304.2. API 570 e RP 574'),
    ('13.7.3.2 a 13.7.3.4','Recupere o programa de inspeção elaborado pelo responsável técnico conforme códigos aplicáveis. Confira os marcos distintos de costado, fundo, teto, fundação e dispositivos.','Confira acidente, reparo ou alteração significativa, inatividade superior a vinte e quatro meses e mudança de local.','B1 no primeiro anel, periferia do fundo junto ao costado, áreas de recalque e drenagem do teto.','O costado está estável e a varredura do fundo indica perda pelo lado do solo.','Separe as faces, identifique chapas, regiões críticas e zonas sem cobertura. Confirme sinais da varredura com técnica de espessura qualificada e correlacione com recalque e proteção.','A altura da coluna de líquido varia por anel. O modelo do anel completo não determina a condição do fundo, teto ou fundação.','API 653 • seções 4 e 6. API RP 575')][k]
    heading='Integridade &nbsp; / &nbsp; '
    page(heading+'01','O que muda aos 25 anos?',
         box('Leia o alcance do item 13.4.4.6','A NR-13 fornecida trata aqui das caldeiras. No máximo ao completar 25 anos de uso, na inspeção subsequente, prevê avaliação de integridade de maior abrangência pelos códigos ou normas aplicáveis. Se houver condições de uso, determine a vida remanescente e novos prazos máximos de inspeção.')+
         part('1 · Identifique o gatilho','No caso desta caldeira, recupere data de entrada em uso, registros de paradas, intervenções e o estudo anterior. Planeje a abrangência antes do marco. A data de fabricação sozinha não demonstra tempo de uso.' if k==1 else 'Neste curso, não aplique automaticamente o marco das caldeiras. Uma avaliação de integridade pode ser necessária antes ou depois em função dos danos, serviço e código aplicável.')+
         part('2 · Verifique o prazo ordinário',when)+part('3 · Procure um evento extraordinário',trigger)+
         table([('Armadilha','Confundir anos até um limite de parede com prazo de inspeção ou vida integral do equipamento.'),('Registro','Anote data-base, documento de uso, mecanismo, responsável e condição de retorno. Se houver lacuna, não presuma prazo maior.')]),nr+' Itens '+source+'.')
    s=list(build().values())[k][0]
    page(heading+'02','Do histórico ao plano de ensaios',diagram(s,[s['target']])+part('Onde começar',where)+box('O que mudou no histórico?',signal)+part('Como testar a hipótese',method)+part('Como evitar uma conclusão errada',contra),
         authority+'. Desenho de aula. Revise o estudo de mecanismos, acesso e procedimentos de END antes de definir a cobertura.')
    page(heading+'03','Qual exame responde à dúvida?',
         part('Primeiro descreva a hipótese','Anote modo de dano, material, forma, região, dimensão do defeito procurado e acesso disponível. A idade, isoladamente, não prescreve metalografia, dureza ou ultrassom no item 13.4.4.6.')+
         table([('Visual ou boroscopia','Busque trincas visíveis, depósitos, marcas e deformações em superfícies acessíveis ou por câmera. Registre orientação da sonda óptica, distância e escala. Sem visão, declare a área cega.'),
                ('UT de espessura','Confirme perda de parede por eco de fundo, controle do bloco, varredura e leitura repetida. Uma malha espaçada pode saltar pites estreitos.'),
                ('LP ou PM','Para suspeita superficial, avalie líquido penetrante em superfície compatível ou partículas magnéticas em material ferromagnético. Registre a direção, tamanho e localização das indicações.'),
                ('UT de defeitos','Para descontinuidades internas, escolha feixe e técnica qualificados para orientação, espessura e material. Um número de espessura não dimensiona uma trinca.'),
                ('Dimensional','Para deformação, compare perfis em eixos definidos e cotas de referência. Corrija efeito da condição de carga e da temperatura quando necessário.')])+
         box('Critério de parada','Se a técnica não detecta com confiabilidade o dano previsto, registre a limitação e complemente a avaliação. Não registre ausência de defeitos onde não houve cobertura.'),
         'Roteiro autoral. Verificar ASME V artigos 4, 6, 7 e 9 quando invocados. Conferir critérios no código de referência e qualificação da equipe.')
    page(heading+'04','Metalografia, dureza e material',
         box('O que você quer descobrir?','Uma réplica permite estudar a microestrutura exposta na superfície preparada. Dureza compara a resposta local a uma indentação. A identificação positiva de materiais investiga a composição. Cada método responde a uma pergunta diferente.')+
         part('1 · Localize a suspeita','Recupere a especificação, soldagens, tratamentos, temperaturas de metal e tempo de exposição. Em região aquecida ou reparada, localize metal de base, zona afetada pelo calor e metal de solda. Inclua referência comparável menos exposta.')+
         part('2 · Planeje a execução especializada','Com a área liberada, marque coordenadas e orientação. Confirme autorização de preparação superficial e limites de remoção. O executor qualificado usa preparação, polimento, ataque e transferência de réplica compatíveis com o material e o procedimento. Preserve imagem original, aumento e escala.')+
         part('3 · Cruze as evidências','Registre método e escala de dureza, verificação em bloco, curvatura, espessura, posições e dispersão. Compare com a referência adequada. Correlacione microestrutura e possíveis cavidades com deformação, histórico térmico e exames de volume.')+
         table([('Atenção','A réplica representa a superfície amostrada. Uma região sem cavidades não exclui dano em profundidade. A dureza sozinha não fornece vida residual.'),('Se a dúvida for o material','Considere PMI ou análise química apropriada. Espectrometria de emissão óptica e fluorescência de raios X têm capacidades diferentes, especialmente para carbono.')]),
         'Referências técnicas para validação • ASTM E1351 para réplicas e métodos de dureza aplicáveis ao instrumento. O procedimento deve prever proteção e recomposição da superfície.')
    old,now,S,C,formula,calc,fun,inputs=[
      (9,8.4,120,.5,'Maior entre PR/(SE − 0,6P) e PR/(2SE + 0,4P).','R = 600 mm. Circunferencial = 600 ÷ (102 − 0,6). Longitudinal = 600 ÷ (204 + 0,4). Mesma eficiência nas duas direções.',lambda a:max(600/(a*.85-.6),600/(2*a*.85+.4)),'Costado cilíndrico · D interno corroído 1.200 mm · P local 1 MPa · E = 0,85 · 80 °C.'),
      (12.6,11.7,110,1,'Cilindro sob pressão interna · PD/[2(SE + yP)].','1 × 1.600 ÷ [2 × (110 × 0,90 + 0,4 × 1)]. Use y = 0,4 como dado exclusivo do exercício.',lambda a:1600/(2*(a*.9+.4)),'Casco da caldeira · 25 anos de uso · D externo 1.600 mm · P local 1 MPa · E = 0,90 · 200 °C.'),
      (6.1,5.5,100,1,'Tubo reto · PD/[2(SEW + PY)].','4 × 168,3 ÷ [2 × (100 × 1 × 1 + 4 × 0,4)]. Avalie separadamente tolerância de fabricação na seleção de tubo novo.',lambda a:4*168.3/(2*(a+4*.4)),'Tubo reto · D externo 168,3 mm · P local 4 MPa · E = W = 1 · Y = 0,4 · 80 °C.'),
      (9.6,9,140,.5,'Anel completo · 4,9D(H − 0,3)G/(SE).','4,9 × 20 × (10 − 0,3) × 0,9 ÷ (140 × 0,85). D e H em metros, S em MPa e resultado em mm. Conferir outros mínimos.',lambda a:4.9*20*9.7*.9/(a*.85),'Anel completo · diâmetro nominal 20 m · H = 10 m acima da base do anel · G = 0,9 · E = 0,85 · 30 °C.')][k]
    t=fun(S)+C
    rate=(old-now)/3
    assert isclose(rate,.3 if k==1 else .2)
    page(heading+'05','Calcule o limite do componente',box('Oficina livre · cenário independente',inputs+' O exercício supõe S = '+str(S)+' MPa e parcela fixa C = '+f(C)+' mm. Nenhum desses valores é uma propriedade tabelada garantida.')+
         part('1 · Separe as variáveis','S é a tensão admissível pertinente à temperatura de projeto. E representa a eficiência aplicável. Verifique código, produto, edição, espessura e notas antes de usar uma tabela. C representa uma parcela adicional preservada até a referência desta aula.')+
         part('2 · Calcule a parcela estrutural',formula+' '+calc)+
         box('3 · Some apenas uma vez',f(fun(S))+' + '+f(C)+' = '+f(t)+' mm. O cálculo usa valores sem arredondamento intermediário. Confira as demais condições e mínimos do código antes de escolher o limite real.')+
         part('4 · Varie a temperatura','Suponha que uma revisão das condições tenha levado a um novo S fictício de '+str(S-15)+' MPa, mantidos os demais fatores para isolar o efeito. A referência passaria a '+f(fun(S-15)+C)+' mm. A redução de S aumenta a parede requerida nesta relação. Não extrapole uma tabela para outra temperatura.')+
         part('Qual é a limitação?',contra),
         authority+' • Relações simplificadas para ensino. Sem definição de PMTA global ou permissão operacional.')
    page(heading+'06','Quanto tempo até a referência?',trend(old,now,t)+
         part('1 · Verifique se pode dividir','Considere perda uniforme e condições estáveis. As medições de M-01 têm posição, material e técnica comparáveis. A variação supera a dispersão assumida no caso. Não houve troca ou reparo entre as campanhas.')+
         table([('Taxa recente','('+f(old)+' − '+f(now)+') ÷ 3 = '+f(rate)+' mm/ano. Confronte com taxa de longo prazo e alterações de processo.'),
                ('Margem',f(now)+' − '+f(t)+' ≈ '+f(now-t)+' mm. Não desconte novamente a reserva considerada no limite.'),
                ('Tempo até o limite',f(now-t)+' ÷ '+f(rate)+' ≈ '+f((now-t)/rate)+' anos. A linha tracejada representa a hipótese futura.'),
                ('Sensibilidade','Se a taxa dobrar, o tempo cai para cerca de '+f((now-t)/(2*rate))+' anos. Avalie também as incertezas dos dados e do modelo.')])+
         box('2 · Reconheça quando parar','Com margem nula ou negativa, não há intervalo positivo demonstrado. Com taxa nula, negativa ou incerta, reveja os dados. Uma trinca, perda localizada, instabilidade ou fluência pede avaliação específica.'),
         'Extrapolação didática. O intervalo calculado é do ponto M-01 e não define automaticamente a vida do ativo nem a data da inspeção.')
    page(heading+'07','Do cálculo à decisão do PLH',
         part('1 · Reproduza o exercício','Na plataforma, entre no simulador deste equipamento e escolha Simular tamanho e vida remanescente. Confira os dados da p. 80. Selecione perda uniforme, campanhas comparáveis e o exame correspondente. Confira a memória com a p. 81.')+
         box('2 · Escreva o resultado','Sob a hipótese de perda uniforme, o ponto M-01 apresenta margem de '+f(now-t)+' mm e projeção local de '+f((now-t)/rate)+' anos até a referência de aula. O resultado depende de estabilidade do serviço, critérios do componente e confirmação do histórico.')+
         part('3 · Agora mude o dano',signal+' Retorne ao plano, altere o mecanismo e identifique qual hipótese da equação linear deixou de valer. '+method)+
         part('4 · Resolva o prazo',when)+
         table([('Pendências antes da conclusão','Relacione outros mecanismos, áreas sem acesso, incertezas, restrições e ações por responsável. Verifique a proteção e a documentação do equipamento.'),
         ('Evidência final','Emita memória por componente, mapa de resultados, datas por exame e fundamento do parecer. Preserve os anexos e confira a rastreabilidade da assinatura.')]),'NR-13 de 2022 • '+source+'. O PLH deve concluir no âmbito de sua atribuição e com dados suficientes.')
    if k==1:
        page(heading+'08','Estudo ampliado da caldeira',
             box('Caso de reunião técnica','Primeiro uso documentado em março de 2001. A campanha de 2026 é a inspeção subsequente ao marco de 25 anos. O histórico registra reposição de água elevada, duas paradas por nível baixo e reparo na traseira.')+
             table([('Antes da parada','Reconstrua horas de serviço, partidas, excursões, pressão, temperatura, análise de água, falhas, alterações e reparos. Cruze os eventos com os componentes expostos e o código de construção.'),
              ('Casco e ligações','Realize exames interno e externo conforme o escopo. Confronte depósitos, pites, linha de nível, soldas, bocais e reparos com perfis de UT. Registre áreas inacessíveis e como serão tratadas.'),
              ('Espelhos e feixe','Numere tubos, identifique ligações, vazamentos e ligamentos. Selecione técnica de tubos compatível com material e acesso. Documente quantos foram examinados, critérios de expansão e pendências.'),
              ('Fornalha','Cruze áreas de chama, diâmetros, ondulações e marcas térmicas. Separe resistência à pressão externa de avaliação metalúrgica por sobreaquecimento.'),
              ('Controles','Confronte os eventos de nível com ensaios documentados das proteções, válvulas e intertravamentos. Verifique recomendações anteriores e eficácia das ações.')])+
             part('Exercício','O casco da p. 81 tem margem. Há abaulamento ainda sem explicação. A avaliação está encerrada? Justifique a pendência com o desenho da p. 71.'),nr)
        page(heading+'09','O que sustenta o novo prazo?',
             part('Resposta do estudo','Não. A deformação da fornalha exige medição e verificação de estabilidade próprias. O resultado do casco não resolve o histórico de nível baixo nem autoriza retorno.')+
             table([('Perda de parede','Calcule por região e projete a perda somente onde o modelo estiver validado. Compare o horizonte de análise com a incerteza e com o prazo legal.'),
              ('Ciclos e fadiga','Reconstrua amplitudes e quantidades de ciclos de pressão e temperatura. Sob método aplicável, a soma de frações n/N estima utilização acumulada. Exemplo hipotético de 400/2.000 + 150/1.500 = 0,30. Não converta o saldo em anos sem histórico futuro e análise apropriada.'),
              ('Fluência','Se material e exposição térmica justificarem, avalie tempo em temperatura e tensão reais. Um método por frações de tempo exige dados de ruptura pertinentes. Réplicas, dimensões e dureza ajudam a testar hipóteses. Não atribua um tempo pela aparência de uma micrografia.'),
              ('Defeito planar','Caracterize tamanho, orientação e carregamento. Avalie resistência à fratura e crescimento com método de aptidão para serviço compatível.'),
              ('Decisão','Consolide modos de falha, interações, limites de operação e componente governante. Documente a vida estimada, premissas e novos prazos máximos fundamentados se ainda houver condições de uso.')])+
             box('Antes de assinar','Sem dados suficientes, explicite a restrição e as evidências faltantes. Se a análise mudar dados de projeto, atualize a placa e a documentação conforme 13.4.4.13.'),
             'NR-13 • 13.4.4.6 e 13.4.4.12–13. API 579-1/ASME FFS-1, partes 9, 10 e 14 como localizadores para conferir escopo e edição.')
    if k==0:
        shapes='''<svg viewBox="0 0 660 195" font-family="Arial" font-weight="bold" text-anchor="middle" font-size="15" fill="#12384d">
        <g fill="#cfeaf0" stroke="#106886" stroke-width="3">
        <path d="M35 135V45H181V135Z"/><path d="M249 135V114A80 40 0 0 1 409 114V135"/><path d="M477 135V114A80 80 0 0 1 637 114V135"/>
        </g><path d="M18 90H197M249 114H409M477 114H637" stroke="#af420d" stroke-width="2" stroke-dasharray="7 5"/>
        <text x="108" y="168">Cilindro</text><text x="329" y="168">Elipsoidal 2:1</text><text x="557" y="168">Hemisférico</text></svg>'''
        page(heading+'08','Mude a forma e refaça a conta',shapes+
             part('Mesma pressão, outra geometria','Compare três componentes ideais sob pressão interna. P = 1 MPa, D interno corroído = 1.200 mm, raio interno R = 600 mm, S = 120 MPa e E = 0,85. Para isolar a forma, use SE = 102 MPa em todos os termos. Sem reserva nesta primeira comparação.')+
             table([('Costado cilíndrico','Circunferencial PR/(SE − 0,6P) = 600/101,4 ≈ 5,9172 mm. Longitudinal PR/(2SE + 0,4P) = 600/204,4 ≈ 2,9354 mm. Aqui governa a primeira parcela.'),
             ('Tampo elipsoidal 2:1','PD/(2SE − 0,2P) = 1.200/203,8 ≈ 5,8881 mm. Confira se a profundidade interna nominal da parte curva corresponde a D/4 = 300 mm. Verifique perfil e tolerâncias reais.'),
             ('Tampo hemisférico','PR/(2SE − 0,2P) = 600/203,8 ≈ 2,9441 mm. Aqui R é o raio interno da esfera. Não confunda o raio com o diâmetro.')])+
             box('Por que mudou?','A curvatura altera a distribuição das tensões. Estas são parcelas de pressão em geometrias ideais. Confira espessura após conformação, transições, aberturas, cargas externas e mínimos construtivos antes de escolher um limite.'),'ASME VIII-1 • UG-27 e UG-32. Contas de estudo, sem reprodução de tabelas. Validar fatores, edição, geometria e domínio de cada expressão.')
        page(heading+'09','Qual cálculo usar no meu vaso?',
             box('Exercício do tampo','O desenho mostra coroa e concordância com raios distintos. A placa identifica apenas “vaso horizontal”. Há uma zona fina na borda do tampo direito. A orientação de montagem decide a fórmula?')+
             part('1 · Reconheça a família','Não. Recupere desenho de fabricação e perfil dimensional. Identifique raio interno de coroa L, raio de concordância r, profundidade, saia reta e espessura após conformação. Um torisférico não vira elipsoidal por parecer abaulado.')+
             part('2 · Exemplo torisférico restrito','Somente para ilustrar a relação simplificada de uma geometria padrão com r/L = 0,06, suponha L = 1.200 mm, r = 72 mm, P = 1 MPa, S = 120 MPa e E = 0,85. Verifique também diâmetro externo da saia, espessura relativa, condições do material e demais limites de UG-32 antes de aplicar.')+
             table([('Parcela de pressão','0,885 PL/(SE − 0,1P) = 1.062/101,9 ≈ '+f(1062/101.9)+' mm. Um fator de outra geometria mudaria o resultado.'),
              ('Zona fina','Se a espessura local fosse 8,4 mm, ela já estaria abaixo dessa parcela. Restrinja a condição, delimite o dano e avalie a região. Não projete tempo positivo pela equação do cilindro.'),
              ('Outros modelos','Tampos planos envolvem flexão e vínculo de borda. Cones exigem ângulo e verificação das transições. Vácuo exige estabilidade sob pressão externa. Bocais exigem avaliação de abertura e reforço.')])+
             part('3 · Leve ao simulador','Selecione o tampo torisférico e informe o limite completo de um memorial específico de aula. O sistema não infere raios nem aprova o componente pela aparência.'),
             'ASME VIII-1 • UG-28, UG-32, UG-34 e UG-36 a UG-45 conforme o caso. Conferir edição e critérios de avaliação em serviço.')
