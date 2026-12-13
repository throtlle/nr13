"""Fonte comum dos mapas didáticos, casos e coordenadas da plataforma e dos cadernos."""
import json
from math import cos, sin, pi
from pathlib import Path
from html import escape


def line(path, color='#154867', width=2, fill='none'):
    return f'<path d="{path}" stroke="{color}" stroke-width="{width}" fill="{fill}"/>'


def text(x,y,t,size=14):
    return f'<text x="{x}" y="{y}" text-anchor="middle" font-family="Arial" font-size="{size}" font-weight="bold" fill="#143b56">{escape(t)}</text>'


def circle(x,y,r):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="#e2f0f5" stroke="#156080" stroke-width="2"/>'


def sheet(title,origin,why,more,art,points):
    return dict(title=title,origin=origin,why=why,more=more,art=art,points=points)


def dot(code,location,x,y):
    return dict(id=code,where=location,x=round(x),y=round(y))


def ring(x,y,r,prefix,label,clock=True):
    art=circle(x,y,r)+line(f'M{x-r} {y}h{r*2}M{x} {y-r}v{r*2}', '#8bb4c4')
    labels=['12','03','06','09'] if clock else ['E','D','I','G']
    pts=[dot(prefix+a,label+' · '+(a+' h' if clock else {'E':'extradorso','I':'intradorso','D':'flanco direito','G':'flanco esquerdo'}[a]),x+sin(i*pi/2)*(r-13),y-cos(i*pi/2)*(r-13)) for i,a in enumerate(labels)]
    return art,pts


def sections(boiler=False):
    length=3000 if boiler else 1200
    xs=[450,1100,1950,2700] if boiler else [200,600,900,1150]
    art=text(330,18,'Vista longitudinal  •  x em mm  •  olhar da esquerda para a direita')
    art+=line('M80 38H580Q650 81 580 124H80Q10 81 80 38Z',fill='#dceef4') if not boiler else line('M80 38H580V124H80Z',fill='#dceef4')+line('M80 62H580M80 76H580M80 100H580','#ce641d',6)
    art+=line('M80 38v86M580 38v86M16 81H66l-9 -6m9 6-9 6')
    art+=text(64,141,'0')+text(599,141,str(length))
    if not boiler:art+=line('M422 124v10h16v-10M416 135h28')+text(430,150,'Dreno')
    pts=[]
    for i,(a,v) in enumerate(zip('ABCD',xs)):
        x=80+500*v/length
        X=88+i*161
        art+=line(f'M{x} 33v99','#a74514',3)+text(x,87,a,17)
        art+=text(X,177,f'{a}   ·   x {v}',16)
        cross,p=ring(X,253,63,a,('Casco' if boiler else 'Costado')+f' · x {v} mm')
        art+=cross+text(X,258,a,16)
        pts.extend(p)
    return sheet('Casco em quatro seções' if boiler else 'Costado em quatro seções',
        ('x = 0 no plano do espelho dianteiro. Olhe do queimador para a traseira.' if boiler else 'x = 0 na tangência esquerda. Olhe do tampo esquerdo para o direito.')+' Em cada estação, 12 h é o topo, 03 h fica à sua direita, 06 h é o fundo e 09 h fica à esquerda. As vistas circulares são cortes transversais.',
        ('No casco, compare a zona de vapor com a parte inferior sob depósitos. Confronte o perfil com a linha de nível e o lado da água.' if boiler else 'A água se acumula embaixo. Compare B06 com B03, B09 e B12 e depois com A06, C06 e D06. O bocal do dreno precisa de um mapa próprio.'),
        'Se a sonda coincidir com solda, apoio ou obstáculo, documente o desvio e a nova coordenada. Mapeie a faixa adjacente até caracterizar a extensão do sinal.',art,pts)


def heads():
    art=text(330,22,'Projeção axial comum   •   observador à esquerda   →   direita')
    pts=[]
    for x,a,label in [(168,'TE','Tampo esquerdo'),(492,'TD','Tampo direito')]:
        art+=text(x,50,label+'  ·  '+a,17)+circle(x,183,118)+circle(x,183,91)+circle(x,183,66)
        pts.append(dot(a+'C',label+' · polo',x,183))
        for j,h in enumerate(['12','01:30','03','04:30','06','07:30','09','10:30']):
            pts.append(dot(a+h[:2],label+' · r projetado 270 mm · '+h+' h',x+91*sin(j*pi/4),183-91*cos(j*pi/4)))
    return sheet('Dois tampos, duas séries','A projeção mantém o mesmo sentido do costado. Vendo o tampo direito de fora, inverta esquerda e direita no desenho. TE e TD identificam os tampos. C é o polo. Os códigos 01, 04, 07 e 10 designam as diagonais de meia hora.',
        'Em cada tampo do exercício, compare polo e oito setores no raio projetado de 270 mm, medido a partir do eixo em vista frontal. Confira no perfil real se o círculo alcança a transição e adicione faixas para coroa, concordância e saia.',
        'Levante o perfil e o raio de concordância. Se houver uma abertura central, registre o polo como inacessível e mapeie o entorno. Nunca aplique ao tampo o limite do cilindro por conveniência.',art,pts)


def nozzles():
    art=text(330,23,'Dreno visto pela face externa   •   eixo do vaso →')+circle(157,167,111)+circle(157,167,56)+circle(157,167,40)
    pts=[dot('N'+h,'Costado · 30 mm da borda da solda do dreno · '+h+' h',157+85*sin(i*pi/2),167-85*cos(i*pi/2)) for i,h in enumerate(['12','03','06','09'])]
    art+=line('M327 73H636V205H327Z',fill='#dceef4')+line('M453 205l-31 60h119l-31-60Z',fill='#a4c8d5')+text(480,55,'Borda do berço')+text(479,292,'Área de contato oculta')
    pts.extend([dot('S1','Antes do berço · x 300 mm · 06 h',412,183),dot('S2','Depois do berço · x 480 mm · 06 h',550,183)])
    return sheet('Dreno, soldas e apoios','Na vista inferior do bocal, marque uma seta permanente de orientação no croqui. A direita do observador corresponde ao avanço de x. As posições N ficam no costado adjacente. S1 e S2 ficam nas bordas acessíveis.',
        'Compare os lados do dreno e do apoio. Sujidade e umidade podem ocultar pites. Registre a face afetada. Mapeie também pescoço, reforço e soldas por método próprio.',
        'A área sob o berço permanece sem cobertura. Registre a extensão oculta. Um valor ao lado não representa a área de contato. Não mova o vaso para completar a ficha.',art,pts)


def plates():
    art=text(330,23,'Vista frontal comum  •  fileiras de cima para baixo  •  colunas da esquerda para a direita')
    pts=[]
    for x,a in [(164,'F'),(494,'T')]:
        art+=circle(x,178,128)+text(x,318,'Dianteiro' if a=='F' else 'Traseiro',16)
        for r in range(3):
            for c in range(5):
                X=x+(c-2)*38
                Y=117+r*36
                art+=circle(X,Y,12)
        art+=circle(x,249,34)
        for i,(xx,yy) in enumerate([(-57,117),(57,117),(-57,189),(57,189)]):
            pts.append(dot(a+str(i+1),('Espelho dianteiro' if a=='F' else 'Espelho traseiro')+' · fileira '+str(1 if i<2 else 3)+' · ligamento '+('1–2' if i%2==0 else '4–5'),x+xx,yy))
    return sheet('Espelhos e ligamentos','Vista projetada da frente para trás. Ao mudar de extremidade, confirme a coluna de referência no desenho. Os marcadores ficam na chapa entre furos e não no interior dos tubos.',
        'Busque indicações lineares, sinais de vazamento e obstruções nas ligações. Só faça leitura no ligamento se houver superfície útil e técnica demonstrada.',
        'O espelho pode exigir avaliação como placa, incluindo furos e estais. Separe o exame de soldas. Se a técnica não resolver a região, registre a limitação e escolha exame complementar.',art,pts)


def furnace():
    art=text(330,22,'Fornalha  •  cortes normais ao eixo em duas posições')+text(163,55,'x = 300 mm')+text(496,55,'x = 2.600 mm')
    pts=[]
    for x,p,d in [(163,'G',300),(496,'H',2600)]:
        a,r=ring(x,143,75,p,f'Fornalha · x {d} mm')
        art+=a
        pts+=r
    art+=line('M69 249H592V284H69Z',fill='#ffd2a2')+text(330,310,'Tubo de fumaça  •  fileira 2, coluna 3')
    for code,x,d in [('U1',109,100),('U2',330,1500),('U3',551,2900)]:
        pts.append(dot(code,f'Tubo F2 C3 · x {d} mm · 06 h',x,267))
    return sheet('Fornalha e tubo de fumaça','Use a frente do queimador como origem e o mesmo relógio do casco. Para o tubo, identifique fileira e coluna no espelho dianteiro, passe e distância axial.',
        'Além da espessura, meça diâmetros em eixos opostos, registre deformação e confronte com zonas de chama. Acompanhe o tubo até a reversão por método compatível com material e acesso.',
        'Separe tubos, fornalha e casco. Pressão externa pode governar por instabilidade. O perfil de uma fornalha corrugada requer coordenadas próprias. Não extrapole uma amostra ao feixe.',art,pts)


def pipe():
    art=text(330,23,'Origem no flange   •   fluxo →   •   ramal intermitente e curva de descida')
    art+=line('M35 50H510Q607 50 607 118V146H550V124Q550 96 510 96H313V145H265V96H35Z',fill='#d8e9f2')
    art+=line('M36 41V108M259 145H321M540 146H618M411 50V31h15v19')
    pts=[]
    for i,(a,x,y,d) in enumerate(zip('ABCD',[103,217,461,579],[73,73,73,125],[300,900,1800,2900])):
        art+=text(x,y+4,a,17)
        X=88+i*161
        cross,p=ring(X,248,63,a,f'Reto · s {d} mm')
        art+=cross+text(X,173,f'{a}   ·   s {d}')+text(X,252,a)
        pts.extend(p)
    return sheet('Trechos retos e referência','s é a distância desenvolvida em mm no eixo da linha desde a face do flange. Olhe a jusante. 12 h é o topo no trecho horizontal e o norte da planta na descida vertical. Marque uma referência física.',
        'Compare os quatro quadrantes em cada seção. Separe a vizinhança do tê, a injeção e o trecho após a curva. Compare com o histórico na mesma posição e com a classe de linha.',
        'Complete o perímetro e expanda longitudinalmente onde o perfil variar. Inclua interfaces, suportes, isolamento e pontos baixos. Trate acessórios e ramais como séries distintas.',art,pts)


def bend():
    art=text(330,22,'Curva de 90°   •   trechos de entrada, meio e saída')
    pts=[]
    for x,a,angle in [(115,'K',0),(330,'L',45),(545,'M',90)]:
        c,p=ring(x,181,88,a,f'Curva a {angle}°',False)
        art+=c+text(x,69,f'{angle}°',18)+text(x,187,a,19)
        pts.extend(p)
    art+=text(330,301,'E  extradorso    /    I  intradorso    /    D e G  flancos direito e esquerdo')
    return sheet('Curva por seção e face','Cada vista é normal ao fluxo local. Gire a folha para manter o extradorso acima e leia olhando a jusante. K é a primeira tangência, L fica a 45° e M na saída da curva.',
        'Compare intradorso e extradorso com os flancos e os trechos retos vizinhos. A conformação já pode produzir parede assimétrica. Consulte a geometria inicial.',
        'Se a perda se concentrar em um flanco, amplie por ângulo e extensão até sair da faixa afetada. Verifique erosão, mudanças de regime e cargas. Não use um tubo reto como critério único.',art,pts)


def branch():
    art=text(330,23,'Tê e ramal estagnado  •  posição montada')+line('M35 73H625V150H364V279H276V150H35Z',fill='#d8e9f2')
    art+=line('M268 279H372M410 150v25h76v-25')+text(460,201,'Apoio')
    pts=[dot(code,loc,x,y) for code,loc,x,y in [('J1','Tubo principal · 100 mm antes do tê · 06 h',204,129),('J2','Tubo principal · 100 mm após o tê · 06 h',389,129),('R1','Ramal · 60 mm abaixo do tê · norte',303,191),('R2','Ramal · 60 mm abaixo do tê · sul',337,191),('R3','Ramal · 40 mm antes da terminação · norte',303,250),('R4','Ramal · 40 mm antes da terminação · sul',337,250),('S1','Saída do apoio · 40 mm após a borda · 06 h',528,129)]]
    return sheet('Derivação e contato','Registre a distância à borda da solda, o sentido de circulação, a altitude da interface e a posição de fechamento. Os pontos R são indicados em projeção.',
        'A água pode se separar no ramal enquanto o fluxo renova o líquido na linha principal. Meça os lados opostos, complete o perímetro e compare a extremidade com a raiz.',
        'Localize perda escondida sob o contato. Defina exame complementar se a face estiver oculta. Inspecione a ligação do tê e seu reforço separadamente.',art,pts)


def wall():
    art=text(330,22,'Costado desenvolvido   •   norte → leste → sul → oeste → norte')
    art+=line('M63 68H616V278H63Z M63 144H616M63 219H616',fill='#def0f5')
    pts=[]
    for i,(a,angle) in enumerate(zip('ABCD',[0,90,180,270])):
        x=91+i*137
        art+=text(x,54,f'{a}  ·  {angle}°')
        for j,z in enumerate([250,750,1250,1900]):
            y=[255,200,163,105][j]
            pts.append(dot(a+str(j+1),f'Azimute {angle}° · z {z} mm · virola {1 if j==0 else 2 if j<3 else 3}',x,y))
    for j,y in enumerate([254,188,106]):art+=text(36,y,'V'+str(j+1))
    return sheet('Virolas abertas em faixa','Projeção do costado. Azimute horário visto do alto, a partir do norte. z é a altura a partir da base. No exercício, as juntas horizontais estão a 600 e 1.500 mm. Os quatro níveis são 250, 750, 1.250 e 1.900 mm.',
        'Compare o mesmo nível em diferentes azimutes e o mesmo setor em alturas distintas. Inclua interface de produto, bocais, soldas e transição com o fundo.',
        'Confirme as alturas reais das virolas. Avalie cada anel com sua coluna de líquido. Selecione mais setores conforme diâmetro, histórico de corrosão, acessos e mecanismo.',art,pts)


def disk(roof):
    part='Teto' if roof else 'Fundo'
    art=circle(322,162,141)+circle(322,162,119)+line('M206 124H438M206 200H438M322 43V281')+text(322,15,'Norte')+text(493,165,'Leste')+text(145,165,'Oeste')+text(322,321,'Sul')
    pts=[]
    for j,rad in enumerate([1000,1900]):
        for i in range(8):
            a=22.5+i*45
            r=[70,124][j]
            code=('T' if roof else 'F')+str(j+1)+str(i+1)
            pts.append(dot(code,f'{part} · r {rad} mm · {str(a).replace(".",",")}°',322+r*sin(a*pi/180),162-r*cos(a*pi/180)))
    return sheet(part+' em planta','Use o centro e o norte da planta. O segundo caractere indica o raio em projeção horizontal, 1 para 1.000 mm e 2 para 1.900 mm. O setor 1 começa a 22,5° e cada ponto seguinte avança 45° no sentido horário.',
        'Identifique as chapas, soldas, bocais, apoios, respiros e empoçamentos. O teto precisa de análise de acesso e capacidade de suportar pessoas antes de qualquer aproximação.' if roof else 'Relacione cada indicação à chapa, coordenadas e extensão varrida. Identifique região periférica, soldas, reparos e faixas cegas. Confirme as indicações da varredura com técnica localizada.',
        'Os pontos são referências de localização. Registre também áreas efetivamente cobertas, face provável do dano e regiões sem cobertura. A grade não substitui varredura ou avaliação de estabilidade.',art,pts)


def maps():
    return dict(vasos=[sections(),heads(),nozzles()],caldeiras=[sections(True),plates(),furnace()],tubulacoes=[pipe(),bend(),branch()],tanques=[wall(),disk(False),disk(True)])

# Valores fictícios. A referência é da região do exercício, não uma espessura de projeto.
CASES=[
('Condensado na geratriz inferior','B06',6.2,5.8,6.6,5.7,'A drenagem tem falhas e há cavidades na faixa molhada.','Comparar o fundo com as laterais e ampliar em torno do dreno.','Medir apenas o topo, onde a pintura está íntegra.','Mapear a profundidade e o espaçamento das cavidades, verificar a drenagem e avaliar a área local.','Mapa ampliado e registro de correção da drenagem.'),
('Perda na transição do tampo','TD06',5.9,5.6,6.3,5.4,'Há uma faixa de corrosão entre a coroa e a saia do tampo direito.','Conferir perfil e borda de concordância nos dois tampos.','Aplicar diretamente a espessura calculada para o cilindro.','Verificar geometria após conformação e caracterizar a faixa em direções radial e circunferencial.','Perfil dimensional e memória específica do tampo.'),
('Umidade junto ao berço','S2',6.5,5.8,6.6,6.2,'A pintura está rompida na borda do berço. A interface de contato ficou oculta.','Delimitar a área sem cobertura e planejar exame de contato.','Considerar o valor ao lado como representativo de toda a área oculta.','Planejar acesso com engenharia de suportação e verificar a região antes da conclusão.','Plano de acesso e laudo da área de contato.'),
('Depósito no lado da água','B06',11.6,11.2,11.9,11.1,'Após limpeza liberada ficaram depressões no casco sob os depósitos.','Cruzar a faixa inferior com o registro de qualidade de água.','Examinar só a fuligem no lado dos gases.','Caracterizar perda sob depósitos, conferir condições de tratamento e verificar controles de nível.','Perfil do casco, análises da água e registros funcionais.'),
('Indicação no espelho traseiro','T3',18.5,17.4,18.9,18.2,'Há um traço linear no ligamento entre os tubos 1 e 2 da fileira 3.','Confirmar material e selecionar exame superficial qualificado.','Descartar a indicação se a espessura média for alta.','Caracterizar a indicação por exame compatível e avaliar ligamentos, fixação e extensão nas fileiras adjacentes.','Laudo do exame superficial e avaliação do espelho.'),
('Deformação da fornalha','H06',10.6,10.0,10.8,10.0,'Os diâmetros na seção traseira são 802 e 790 mm. Diâmetro de referência de 800 mm.','Medir eixos opostos, perfis e extensão livre da fornalha.','Aplicar apenas a relação do casco sob pressão interna.','Registrar ovalização de 100 × (802 − 790) / 800 = 1,50%. Verificar estabilidade sob pressão externa e histórico térmico.','Levantamento dimensional e análise de estabilidade.'),
('Perda antes do tê','B06',4.8,4.4,5.3,4.3,'O revestimento está rompido a montante da derivação.','Comparar quadrantes e completar o perfil axial e transversal.','Usar a média de todo o circuito.','Separar dano externo de perda interna e avaliar o trecho de tubo e a conexão com seus próprios critérios.','Isométrico atualizado e mapa da extensão.'),
('Desgaste na curva','LE',4.5,4.0,5.1,3.8,'O extradorso na seção intermediária tem uma faixa de desgaste.','Comparar as faces das três seções e a condição de fabricação.','Usar a bitola nominal como medida inicial de cada face.','Ampliar a faixa por ângulo, verificar regime de fluxo e recuperar o perfil original do acessório.','Perfis comparáveis da curva e do trecho a jusante.'),
('Ramal com água retida','R3',4.2,3.8,4.6,4.0,'O ramal quase nunca é usado. Há depósito na extremidade e uma face sem acesso.','Tratar o ramal como região de dano própria.','Transferir a taxa da linha principal ao ramal.','Verificar interface de líquido, cobrir o perímetro e discutir com processo a necessidade do ramal.','Laudo da extremidade e histórico de circulação.'),
('Umidade na virola inferior','B1',6.1,5.7,6.3,5.6,'A face leste está úmida perto da ligação com o fundo.','Cruzar azimutes e alturas e examinar a borda do fundo.','Deduzir a espessura do fundo pela leitura da virola.','Ampliar em altura e azimute, verificar drenagem e correlacionar com a topografia.','Perfil da virola e levantamento da fundação.'),
('Indicação na periferia do fundo','F23',5.2,4.5,5.6,4.2,'A varredura indica perda na região periférica, setor 3. Há uma faixa cega junto à solda.','Confirmar o sinal na chapa e delimitar a faixa não varrida.','Declarar o fundo examinado a partir da porcentagem global.','Confirmar a face e a extensão do dano, examinar a região crítica e registrar a cobertura efetiva por chapa.','Mapa de varredura e confirmações por ultrassom.'),
('Empoçamento no teto fixo','T16',4.6,4.0,4.9,4.4,'A imagem remota mostra água parada e deformação perto de uma estrutura de apoio.','Planejar exame remoto e avaliar a sustentação antes de acessar.','Caminhar até o local para testar a rigidez da chapa.','Verificar sustentação, corrosão inferior, ventilação e causa da retenção de água sem expor pessoas a queda.','Inspeção dos apoios, drenagem e verificação dos respiros.'),
]


def build():
    result=maps()
    for i,s in enumerate(sum(result.values(),[])):
        title,target,now,limit,prev,low,story,correct,wrong,action,proof=CASES[i]
        assert any(p['id']==target for p in s['points'])
        s.update(mission=title,target=target,now=now,limit=limit,previous=prev,low=low,story=story,correct=correct,wrong=wrong,action=action,proof=proof)
        for j,p in enumerate(s['points']):
            p['reading']=round(now+0.18+(7*j%13)*0.05,2) if p['id']!=target else now
        if i%3==0:
            codes,values=[
              ('A03 B06 C12 D03',[6.6,6.2,6.8,6.5]),('A12 B06 C12 D06',[12.6,11.6,12.4,12.1]),
              ('A12 B06 C03 D06',[5.9,4.8,5.6,5.5]),('A1 B1 C1 D1',[6.8,6.1,6.7,6.6])][i//3]
            for p in s['points']:
                p['reading']=dict(zip(codes.split(),values)).get(p['id'],p['reading'])
    return result


if __name__=='__main__':
    (Path(__file__).resolve().parents[2]/'src/features/docs/atlas.json').write_text(json.dumps(build(),ensure_ascii=False,indent=2)+'\n')

def diagram(s,selected=()):
    out='<svg viewBox="0 0 660 330" xmlns="http://www.w3.org/2000/svg">'+s['art']
    for p in s['points']:
        ink='#b63b0c' if p['id'] in selected else '#07566e'
        out+=f'''<g transform="translate({p['x']},{p['y']})"><circle r="15" fill="{ink}" stroke="white" stroke-width="1.5"/><text y="4" font-family="Arial" font-weight="bold" font-size="12" text-anchor="middle" fill="white">{p['id']}</text></g>'''
    return out+'</svg>'


def practical(page,slug,nr,service):
    from oficina import fmt,grid,part,table,box
    refs={'vasos':'API 510 • planejamento e locais de monitoramento. API RP 572 • inspeção de vasos.',
          'caldeiras':'ASME BPVC I • projeto. ASME VII e NBIC Parte 2 • práticas e inspeção conforme escopo.',
          'tubulacoes':'API 570 • circuitos e monitoramento. API RP 574 • componentes e práticas.',
          'tanques':'API 653 • seções 4 e 6. API RP 575 • regiões de inspeção.'}
    for i,s in enumerate(build()[slug]):
        head=f'Laboratório 0{i+1} &nbsp; / &nbsp; '
        t=s['target']
        page(head+'Mapa de campo',s['title'],diagram(s)+part('01 · Fixe a orientação',s['origin'])+part('02 · Escolha a cobertura',s['why'])+part('03 · Complete o exame',s['more'])+box('Antes de passar à próxima folha','Reproduza a vista sem escala e marque o sentido de observação. Confira com um colega dois pontos opostos. Os códigos e as distâncias são da aula. A malha real depende do dano esperado e das limitações do método.'),refs[slug]+' Localizadores para validação. A NR-13 não prescreve esta malha.')
        points=s['points']
        critical=next(p for p in points if p['id']==t)
        page(head+'Boletim do simulador',s['mission'],box('Histórico',s['story'])+
             grid(['ID','Referência de retorno','UT · mm'],[[p['id'],p['where'],fmt(p['reading'])] for p in points])+
             part('Faça a triagem','Rejeite uma série cujo controle final falhou. Considere as leituras acima já repetidas e válidas. Marque o menor valor. Para essa região o memorial de aula fornece '+fmt(s['limit'])+' mm. Há dois anos, no mesmo ponto, foram medidos '+fmt(s['previous'])+' mm. Calcule margem e taxa.')+
             part('Prepare a nova campanha','Escolha um eixo local, registre seu sentido no croqui e preveja a ampliação. Quais superfícies não podem ser avaliadas apenas por estas leituras?'),
             'Valores fictícios. Não transfira o limite do ponto crítico a outros componentes. ASTM E797/E797M e ISO 16809 para conferir o método.')
        margin=s['low']-s['limit']
        verdict='A referência foi atingida ou ultrapassada no sentido de perda. Restrinja o uso, comunique o desvio e mantenha a pendência até avaliação documentada.' if margin<=0 else 'Ainda há margem nas leituras. Mantenha a pendência aberta até esclarecer o mecanismo e a extensão. Nenhum destes números prova a integridade da área não coberta.'
        page(head+'Correção comentada',t+' · da leitura ao parecer',
             part('1 · Volte ao local',critical['where']+'. '+s['correct'])+
             table([('Margem inicial',f"{fmt(s['now'])} − {fmt(s['limit'])} = {fmt(s['now']-s['limit'])} mm."),('Taxa em '+t,f"({fmt(s['previous'])} − {fmt(s['now'])}) ÷ 2 = {fmt((s['previous']-s['now'])/2)} mm/ano. Hipótese de perda comparável.")])+
             part('2 · Interprete o perfil','O ponto central é a origem da varredura de aula. Os deslocamentos são locais, em mm. Mantenha os registros de sinal e a foto com escala. Não atribua ao novo mínimo a taxa do centro.')+
             grid(['−10 mm','Centro','+10 mm','Margem mínima'],[[fmt(s['now']+.1),fmt(s['now']),fmt(s['low']),fmt(margin)+' mm']])+
             box('3 · Decida como PLH',verdict+' '+s['action'])+
             part('4 · Registre e verifique','Vincule foto, laudo e mapa ao ponto '+t+'. Documente as restrições junto à operação. A equipe de inspeção deve apresentar a evidência abaixo antes de nova decisão de retorno. Reavalie a extensão, o critério e a data da próxima inspeção.')+
             table([('Para encerrar',s['proof']),('Erro a evitar',s['wrong'])]),
             'NR-13 • '+nr+' para conteúdo do relatório. Decisão do exercício condicionada ao escopo. Conferir '+service[:68].split('•')[0]+'.')
