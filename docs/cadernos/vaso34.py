from atlas import build,diagram
from oficina import box,part,table,grid
from math import pi

def num(x):
    return ('%.5f'%x).replace('.',',').rstrip('0').rstrip(',')

def lesson(page):
    sheets=build()['vasos']
    title='Laboratório de cálculo &nbsp; / &nbsp; VP-34'
    nr='NR-13 de 2022 retificada • 13.5.1.1.1 a 13.5.1.1.3 e Tabela 1. Exemplo independente do V-101.'
    note='ASME VIII-1 • UG-27 e UG-32. Geometria ideal sob pressão interna. Dados fictícios, validar domínio, edição, material e demais cargas.'
    v=pi*.67**2*(1.2/4+.67/12)
    page(title,'Da placa à categoria do vaso',box('Leia a ficha do VP-34','Reservatório horizontal de ar comprimido, aço carbono, costado de 1.200 mm entre tangências, diâmetro interno de 670 mm e dois tampos elipsoidais 2:1. Pressão máxima de operação 0,80 MPa a 40 °C. Projeto local e PMTA de placa de 1,55 MPa. Temperatura de projeto de 100 °C.')+
        part('1 · Estime o volume interno','Com D = 0,67 m e comprimento L = 1,20 m, o cilindro contribui com πD²L/4. As duas metades elipsoidais formam um elipsoide com semieixos D/2, D/2 e D/4. Juntas contribuem com πD³/12. Volume ideal = '+num(v)+' m³. Para o ativo real, use o volume documentado.')+
        part('2 · Separe abrangência e grupo','Para verificar o produto de abrangência, 800 kPa × '+num(v)+' m³ ≈ '+num(800*v)+' kPa·m³, acima de 8. Assuma ausência de exclusões. Para o grupo, use 0,80 MPa × '+num(v)+' m³ ≈ '+num(.8*v)+' MPa·m³. Como o valor é inferior a 1, resulta o grupo de potencial de risco 5.')+
        grid(['Fluido','Grupo 1','Grupo 2','Grupo 3','Grupo 4','Grupo 5'],[['Classe A','I','I','II','III','III'],['Classe B','I','II','III','IV','IV'],['Classe C','I','II','III','IV','V'],['Classe D','II','III','IV','V','V']])+
        part('3 · Cruze a linha e a coluna','Ar comprimido pertence à classe C. Linha C com grupo 5 resulta em categoria V. A categoria orienta o regime de inspeção. A espessura depende da geometria, material, juntas, pressão e temperatura.'),nr)
    limits=[max(1.55*335/(93.5-.93),1.55*335/(187+.62))+.5,1.55*670/(187-.31)+.5]
    groups=[]
    for i,label in enumerate(['Costado','Tampo esquerdo','Tampo direito']):
        sheet=sheets[int(i>0)]
        rows=[p for p in sheet['points'] if i==0 or p['id'].startswith('TE' if i==1 else 'TD')]
        w=min(rows,key=lambda r:r['reading'])
        t=w['reading']-.5
        capacity=min(93.5*t/(335+.6*t),187*t/(335-.4*t)) if not i else 187*t/(670+.2*t)
        lim=limits[int(i>0)]
        groups.append((label,w,capacity,lim))
        if i==0:
            data=[[a]+[num(next(r['reading'] for r in rows if r['id']==a+h)) for h in ['12','03','06','09']] for a in 'ABCD']
            body=grid(['Seção','12 h','03 h','06 h','09 h'],data)
        else:
            body=grid(['Ponto','UT (mm)','Ponto','UT (mm)','Ponto','UT (mm)'],[[z for p in rows[j:j+3] for z in [p['id'],num(p['reading'])]] for j in range(0,9,3)])
        page(title,label+' · '+str(len(rows))+' leituras',diagram(sheet,[w['id']])+part('Orientação',sheet['origin'])+body+
             box('Menor leitura válida · '+w['id'],w['where']+' · '+num(w['reading'])+' mm. '+('Compare o fundo com topo e laterais na mesma seção e com as três seções vizinhas.' if not i else 'Confira o polo e os oito setores. Verifique a concordância e a saia separadamente. Uma faixa circular sozinha não garante cobertura.'))+
             part('Antes de calcular','Confirme acoplamento e eco. Varra o entorno e marque o contorno do dano. Registre o ponto real e a incerteza. Neste exercício os valores representam espessura remanescente sem revestimento.'),note)
    page(title,'Qual parede a pressão exige?',box('Hipóteses da ficha de aula','Adote S = 110 MPa como tensão admissível hipotética a 100 °C, E = 0,85 para todas as juntas pertinentes e reserva C = 0,50 mm. S × E = 93,50 MPa. Registre a fonte de cada valor. Não derive S da temperatura sem a tabela de material.')+
         part('1 · Cilindro, tensão circunferencial','O raio interno R é 670/2 = 335 mm. Para a junta longitudinal, PR/(SE − 0,6P) = 1,55 × 335/(93,5 − 0,93) ≈ '+num(limits[0]-.5)+' mm.')+
         part('2 · Cilindro, tensão longitudinal','Para a junta circunferencial, PR/(2SE + 0,4P) = 1,55 × 335/(187 + 0,62) ≈ '+num(1.55*335/187.62)+' mm. Use a maior das duas parcelas. Com a reserva, a referência do costado é '+num(limits[0])+' mm.')+
         part('3 · Tampos elipsoidais 2:1','Use o diâmetro interno D. PD/(2SE − 0,2P) = 1,55 × 670/(187 − 0,31) ≈ '+num(limits[1]-.5)+' mm. Acrescente a reserva uma única vez. Referência de cada tampo = '+num(limits[1])+' mm.')+
         grid(['Região','Mínimo','Referência','Margem em mm'],[[label,w['id']+' · '+num(w['reading']),num(lim),num(w['reading']-lim)] for label,w,cap,lim in groups])+
         part('Conclusão parcial','O menor valor do tampo direito não preserva a referência com reserva. A média do costado não compensa a perda naquele tampo. Verifique a extensão e o mecanismo antes de qualquer decisão.'),note)
    page(title,'A pressão de trabalho cabe?',part('1 · Inverta as relações','Use t = espessura medida menos 0,50 mm. Para o costado, tome o menor valor entre SEt/(R + 0,6t) e 2SEt/(R − 0,4t). Para cada tampo 2:1, aplique 2SEt/(D + 0,2t). Os resultados são pressões locais de aula.')+
         table([(label,num(w['reading'])+' − 0,50 = '+num(w['reading']-.5)+' mm úteis. '+('Menor entre 93,5 × 5,7/(335 + 0,6 × 5,7) e 187 × 5,7/(335 − 0,4 × 5,7)' if i==0 else '187 × '+num(w['reading']-.5)+'/(670 + 0,2 × '+num(w['reading']-.5)+')')+' ≈ '+num(cap)+' MPa.') for i,(label,w,cap,lim) in enumerate(groups)])+
         part('2 · Compare os dois patamares','A menor pressão local calculada é '+num(min(x[2] for x in groups))+' MPa. A pressão de trabalho de 0,80 MPa está abaixo desse valor, mas a pressão de projeto de 1,55 MPa o supera. A diferença entre projeto e trabalho é 0,75 MPa. A temperatura de trabalho está 60 °C abaixo da de projeto. Verifique também o limite inferior e as condições coincidentes.')+
         box('3 · Redija o parecer de treinamento','Registrar restrição pelo tampo direito. Confirmar o mínimo, ampliar o mapa e avaliar a condição local, os demais carregamentos e a proteção. A comparação com 0,80 MPa não libera o ativo. A PMTA da placa permanece como dado documental até avaliação formal.')+
         part('Experimento','No simulador, mude TD06 para 6,40 mm e identifique novamente o mínimo. Depois altere a temperatura de projeto. Explique por que S precisa ser confirmado de novo.'),note)
