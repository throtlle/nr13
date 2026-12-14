"""Fichas intercaladas sem romper os links e a numeração dos módulos existentes."""
from atlas import build,diagram
from oficina import part,box,grid,fmt,table
from arte import svg,txt

maps=build()
def regions(k):
    return list(maps.values())[k]

def first_map(codes):
    a,b,_=regions(0)
    return (part('1 · Costado e os dois tampos do V-101','Olhe do tampo esquerdo para o direito. A, B, C e D são cortes do cilindro. Cada corte tem quatro posições. As duas vistas de frente abaixo são das extremidades. O laranja destaca exemplos para conferir.')+
    '<div class="paired">'+diagram(a,codes)+diagram(b,['TEC','TE06','TDC','TD06'])+'</div>'+
    part('2 · Conte as posições antes de medir','Costado: 4 × 4 = 16. Tampo esquerdo (TE): polo e oito setores. Tampo direito (TD): mais nove. Total deste exercício: 34 posições de referência. O polo é o centro da vista axial. Veja as distâncias e os horários nas fichas 08A e 08B.')+
    box('A malha é um ponto de partida','Verifique também o perfil de cada tampo, concordância, saia, soldas, dreno, bocais e apoios. Ajuste o plano ao dano esperado, à geometria e ao acesso. A NR-13 não fixa esses 34 pontos.'))

def heads():
    a,b,c=regions(0)
    yield '08A','Como voltar ao mesmo ponto?',diagram(a,['A03','B06','C12','D03'])+part('1 · Defina a origem',a['origin'])+grid(['Seção','Distância da tangência','Exemplo','Região'],[
        ['A','200 mm','A03','Lateral direita'],['B','600 mm','B06','Fundo do cilindro'],['C','900 mm','C12','Topo'],['D','1.150 mm','D03','Próxima ao tampo direito']])+part('2 · Procure o dano entre as seções','O dreno está a 840 mm da origem, entre B e C. Examine a faixa baixa entre as seções. Identifique o entorno do dreno em um mapa próprio. Compare B06 com B03, B09 e B12 e com os pontos baixos vizinhos.')+box('Exercício de localização','Onde fica D09? A 1.150 mm da tangência esquerda e às 9 h, à esquerda de quem olha no sentido indicado. Registre a referência em foto. Se for necessário mudar de posição, anote a nova coordenada.')
    yield '08B','Onde medir em cada tampo?',diagram(b,['TEC','TE06','TDC','TD06'])+part('1 · Mantenha o mesmo sentido de projeção',b['origin'])+part('2 · Localize o polo e a faixa circular','TEC e TDC são os polos. Em cada vista axial, projete um círculo de raio 270 mm. O raio é medido no plano da vista, não acompanhando o arco da chapa. Marque 12 h, 01h30, 03 h, 04h30, 06 h, 07h30, 09 h e 10h30.')+part('3 · Confirme a leitura na superfície curva','Confira a adequação da sonda e da referência para a curvatura. Verifique acoplamento e eco de fundo. Se o polo tiver um bocal, registre o impedimento e referencie o entorno. Ausência de sinal não equivale a zero milímetro.')+box('Como conferir a orientação','No tampo direito, a posição TD03 fica à esquerda de quem está do lado de fora olhando para o vaso. Mantenha o sentido comum do desenho. Em vaso vertical, nomeie os tampos superior e inferior e fixe o norte de referência.')
    profile=svg('''<path d="M90 190C90 85 215 52 363 52H593V69H363C222 69 107 96 107 190Z" fill="url(#steel)"/>
    <path d="M363 36V90M486 35V92M484 52L489 69M108 175H173M191 94L240 143M376 72L395 126M484 92L502 148M553 37V52"/>
    <path d="M102 128Q122 93 161 81" stroke="#ca5516" stroke-width="6"/>'''+
    txt(87,30,'Concordância')+txt(265,164,'Coroa')+txt(208,180,'Polo')+txt(395,144,'Saia')+txt(511,168,'Solda')+txt(555,27,'Costado')+txt(356,23,'Tangência')+'<path d="M103 38L125 100"/>',205)
    yield '08C','O que o círculo pode deixar passar?',profile+part('1 · Siga o perfil, do centro à junta','O corte mostra um tampo com coroa, região de concordância e saia reta. O polo fica no eixo. A coroa é a parte central curva. Na concordância a curvatura muda até a região reta. Localize a solda de união ao costado. Confirme a geometria no desenho real.')+part('2 · Amplie a faixa de interesse','Se o círculo não intercepta a concordância, inclua posições adicionais nela e na saia. Para uma indicação em TD06, trace um perfil radial passando pela indicação e outro ao longo da circunferência. Registre distâncias, direção, mínimo, extensão e setores inacessíveis.')+part('3 · Diferencie fabricação e perda em serviço','A conformação pode mudar a espessura original. Compare o mesmo local após fabricação ou em campanhas compatíveis. Analise separadamente a junta e a parede adjacente. O valor de referência do costado não é transferível ao tampo.')+box('Exemplo de registro','TD06 · tampo direito · raio projetado 270 mm · 06 h · leitura simulada 5,90 mm. Perfil adicional indicado. Vincule foto, sinal, instrumento e procedimento. Sem perfil confirmado, não declare a transição coberta.')
    yield '08D','E o dreno, as soldas e os berços?',diagram(c)+part('Referência local',c['origin'])+part('Dano possível',c['why'])+grid(['Ponto','Como localizar'],[[p['id'],p['where']] for p in c['points']])+box('Feche o mapa sem inventar leituras',c['more'])

def expansion(k):
    if not k:
        yield from heads()
        return
    prompts=[
      [],
      [('Por que não usar a espessura média do espelho?', 'Um ligamento é a faixa de metal entre dois furos. Uma indicação linear ali exige caracterização própria. Confirme fileira e colunas nas duas faces. Uma leitura válida na chapa vizinha não exclui uma trinca.'),
       ('O que registrar além da parede?', 'Informe os diâmetros medidos em eixos diferentes, a estação e o diâmetro de referência. O exame do tubo inclui passe, fileira, coluna e distância. A leitura de um tubo não representa todo o feixe.')],
      [('Como reencontrar a posição?', 'E indica a face externa da dobra e I a interna. D e G identificam os flancos direito e esquerdo no desenho. Registre as faces por extenso e a direção do fluxo. LE é o extradorso da seção intermediária a 45°.'),
       ('Qual é a área cega?', 'Localize a face sob o suporte e a extremidade do ramal fechado. Informe até onde o método chegou. Registre a posição pela distância real à solda ou ao flange, e pela orientação da seção.')],
      [('Por que cruzar os mapas?', 'Uma indicação no fundo deve ser localizada na chapa e correlacionada com a borda e a fundação. Diferencie regiões varridas, confirmações pontuais e faixas cegas. F23 é o setor 3 do segundo raio, a 112,5° do norte.'),
       ('O costado representa o teto?', 'Não. Chapas, suportes e bocais do teto têm exposição própria. Identifique água retida e faça o registro pela projeção horizontal. Não transfira o critério de espessura do primeiro anel para o teto.')]]
    for j,s in enumerate(regions(k)[1:]):
        p=next(p for p in s['points'] if p['id']==s['target'])
        yield '08'+'AB'[j],s['title'],diagram(s,[p['id']])+part('1 · Fixe a referência',s['origin'])+part('2 · Leia o ponto destacado',p['id']+' · '+p['where']+'. '+s['why'])+part('3 · Amplie o exame',s['more'])+box(*prompts[k][j])

def head_table(empty=False):
    points=regions(0)[1]['points']
    time=['Polo','12 h','01h30','03 h','04h30','06 h','07h30','09 h','10h30']
    def value(p):
        return '________' if empty else fmt(p['reading'])
    return grid(['Posição','Esquerdo','mm','Direito','mm'],[[h,l['id'],value(l),r['id'],value(r)] for h,l,r in zip(time,points[:9],points[9:],strict=True)])

def results(k):
    family=regions(k)
    if k==0:
        readings={p['id']:fmt(p['reading']) for p in family[0]['points']}
        yield '10A','Confira as 34 leituras em mm',part('1 · Costado em quatro seções','A tabela da página 10 compara quatro pontos no tempo. Aqui está a campanha atual completa da malha básica do exercício. Cada célula registra uma posição diferente.')+grid(['Seção','12 h','03 h','06 h','09 h'],[[a]+[readings[a+h] for h in ['12','03','06','09']] for a in 'ABCD'])+part('2 · Tampo esquerdo e tampo direito','Use as vistas de 08B. O polo está no eixo. Os oito setores estão no raio projetado de 270 mm.')+head_table()+box('Localize um mínimo em cada componente','Costado B06 = 6,20 mm. Tampo esquerdo TEC = 6,08 mm. Tampo direito TD06 = 5,90 mm. A varredura adicional pode revelar uma parede ainda mais fina entre pontos.')
        yield '10B','Uma margem para cada componente',part('1 · Escolha a referência correta','Neste exercício do V-101, o memorial fictício indica 5,80 mm no costado e 5,60 mm em cada tampo. Suponha a aplicação desses limites às posições abaixo. Confirme modelo, temperatura, juntas e reservas antes de usar limites reais.')+grid(['Componente','Medida − referência','Margem'],[['Costado · B06','6,20 − 5,80','+0,40 mm'],['Tampo esquerdo · TEC','6,08 − 5,60','+0,48 mm'],['Tampo direito · TD06','5,90 − 5,60','+0,30 mm']])+part('2 · Use a campanha anterior de TD06','Em 2024 eram 6,30 mm no mesmo local. Em 2026 são 5,90 mm. A taxa aparente é (6,30 − 5,90) ÷ 2 = 0,20 mm/ano. A projeção linear pontual seria 0,30 ÷ 0,20 = 1,50 ano, mantidas as hipóteses. Faltam dados anteriores do polo esquerdo para calcular sua taxa.')+part('3 · Reavalie após ampliar o mapa','Na simulação do tampo direito, a 10 mm do ponto original, a leitura cai para 5,40 mm. A margem local é 5,40 − 5,60 = −0,20 mm. Interrompa a projeção anterior. A taxa de TD06 não descreve a nova coordenada.')+box('Como levar isso ao relatório','Registre a área abaixo da referência, a necessidade de confirmação e o impedimento de concluir pela leitura isolada. A página 13 trata de outro achado, no costado. Para dimensionamento com hipóteses próprias, siga o caso independente VP-34 nas páginas 85–90.')
        return
    rows=[]
    for s in family:
        target=next(p for p in s['points'] if p['id']==s['target'])
        rows.append([s['title'],target['id'],fmt(target['reading'])+' − '+fmt(s['limit']),fmt(target['reading']-s['limit'])+' mm'])
    yield '10A','Compare sem misturar regiões',part('1 · Escolha o limite de cada ponto','Use os três cenários independentes dos laboratórios 1 a 3. Cada linha tem sua própria referência fictícia em mm. Uma diferença positiva só descreve aquele ponto.')+grid(['Região','Ponto','Leitura − limite','Margem'],rows)+part('2 · Investigue o que ficou de fora',family[1]['story']+' '+family[1]['action'])+part('3 · Volte à terceira região',family[2]['story']+' '+family[2]['action'])+box('Entregue três registros distintos','Em cada linha, anote identificação, posição, valor, método, critério, fonte, limitações e ação. Confira o mapa ampliado e o efeito das leituras vizinhas nas páginas 65–73. Não calcule a média das margens.')

def worksheet():
    yield '16A','Ficha dos dois tampos',part('Complete a ficha do costado da p. 16','Ativo ____________   Data ____________   Orientação _____________________<br>Raio projetado ______ mm   Origem angular ______   Perfil de cada tampo ____________')+head_table(True)+part('Registre o que mais foi examinado','Identifique posições adicionais e setores sem acesso. Anexe os sinais e as fotos. Um campo sem valor precisa de justificativa.')+grid(['Região','Esquerdo / evidência','Direito / evidência'],[[r,'',''] for r in ['Concordância','Saia e junta','Bocais e entornos','Mínimo e referência']])+box('Antes de concluir','Compare com as páginas 10A e 10B. Anote a margem por componente e justifique se a varredura mudou sua interpretação.')

def vertical():
    drawing=svg('''<path d="M100 62C100 3 244 3 244 62V213C244 272 100 272 100 213Z" fill="url(#steel)"/>
    <path d="M100 62H244M100 213H244M172 18V258" stroke-dasharray="5 5"/>
    <path d="M65 62V212l-6 -12m6 12 6 -12M182 31L286 31M182 243H283"/>
    <circle cx="172" cy="19" r="5" fill="#d55a16"/><circle cx="172" cy="255" r="5" fill="#d55a16"/>
    <circle cx="485" cy="137" r="89" fill="#d2f0f6"/><circle cx="485" cy="137" r="62" stroke-dasharray="4 3"/>
    <path d="M396 137H574M485 48V226"/><circle cx="485" cy="137" r="6" fill="#d55a16"/>
    <circle cx="547" cy="137" r="6" fill="#d55a16"/>'''+
        txt(44,99,'Eixo')+txt(301,23,'Superior')+txt(298,235,'Inferior')+txt(173,143,'Costado')+txt(484,32,'Norte · 12 h')+txt(606,142,'3 h')+txt(364,142,'9 h')+txt(485,247,'6 h')+txt(486,112,'Polo'),278)
    return ('Caso de leitura · vaso vertical',drawing+part('1 · Resolva a ambiguidade do boletim','Uma ficha indica 8,90 mm na calota e 9,20 mm no costado. “Calota” pode indicar apenas parte do tampo. Qual extremidade foi examinada? Sem identificação, nenhuma das duas recebe automaticamente o valor. Recupere o mapa e as evidências.')+
       part('2 · Oriente as duas vistas','Olhe de cima para baixo, com o norte do desenho às 12 h. Para o costado, declare uma origem, altura e ângulo. Para cada tampo, identifique polo e demais posições pelo raio projetado e ângulo. Confirme a orientação da vista inferior. Registre separadamente transições e acessos.')+
       part('3 · Transcreva no gerador','Escolha Vertical. No mapa do gerador, TE indica o tampo superior e TD o inferior. Use a descrição por extenso no boletim. A diferença entre 9,20 e 8,90 mm é 0,30 mm. São peças distintas medidas na mesma campanha, portanto essa diferença não mede corrosão.')+
       box('O que ainda falta?','Para cada peça, recupere a geometria, material, junta, temperatura, cargas e mínimo aplicável. A pressão local pode variar com a coluna de líquido. Confronte a mínima com a leitura da própria peça.'),
       'Exercício adaptado do Memorial de Cálculo de Vaso de Pressão, folha manuscrita 6, e da separação entre costado e tampos na planilha de prontuário. NR-13, 13.5.4.11. Valores ilustrativos.')

def certificate():
    return ('Uma peça, um certificado',
        part('1 · Abra uma ficha para a válvula','Exemplo de laboratório, sem validade. Identifique VS-01, série de aula 101, serviço de ar e reservatório protegido. Vincule ordem de serviço, datas, procedimento, revisão, padrão, faixa, certificado, rastreabilidade e meio utilizado. A unidade aqui é bar manométrico.')+
        box('2 · Estabeleça a regra antes da leitura','O caso fornece alvo de 10,00 bar, tolerância de ±0,20 bar e incerteza expandida de 0,04 bar. Nesta aula, cada intervalo de leitura ± incerteza deve caber inteiramente em 9,80 a 10,20 bar. Os valores são fictícios.')+
        grid(['Condição','Leitura','Intervalo em bar','Decisão da aula'],[['Recebida','10,34','10,30 a 10,38','Fora'],['Final 1','10,02','9,98 a 10,06','Dentro'],['Final 2','10,04','10,00 a 10,08','Dentro'],['Final 3','10,03','9,99 a 10,07','Dentro']])+
        part('3 · Preserve o resultado de chegada','A menor extremidade do intervalo recebido é 10,34 − 0,04 = 10,30 bar. Supera o limite superior de 10,20 bar. Identifique e documente a intervenção antes da série final. O resultado final não apaga o desvio de entrada.')+
        part('4 · Complete a emissão','Registre separadamente fechamento ou limitação, ensaio de vedação, critério, resultado, lacre, disposição e responsáveis. Anexe o boletim. A série final neste exemplo atende à faixa de abertura. Faltando evidência da vedação ou rastreabilidade, mantenha a conclusão correspondente pendente.')+
        box('Ao receber a próxima válvula','Em Meus modelos, escolha apenas os dados comuns. Comece com nova série, nova identificação, folha de dados e leituras próprias. Confira o caso completo nas páginas 41–43.'),
        'Exercício VS-01. NR-13, 13.3.6, 13.4.4.7 e 13.5.4.9. A regra, a faixa e o leiaute didáticos não são exigências universais da NR-13.')
