"""Ilustrações vetoriais originais e identidade da coleção."""
from base64 import b64encode
from pathlib import Path

ASSETS = Path(__file__).resolve().parents[2] / 'src/assets'
COLORS = ['#006981', '#b14116', '#2558ac', '#087355','#6338a0']
LIGHT = ['#27dfef', '#ff944f', '#8ebaff', '#57e0b2','#c7acff']


def brand(prefix):
    return 'data:image/png;base64,' + b64encode(next(ASSETS.glob(prefix+'*.png')).read_bytes()).decode()


def cover(k, name, tag):
    title = ['Vasos de<br>pressão', 'Caldeiras', 'Tubulações', 'Tanques<br>metálicos','Válvulas de<br>segurança'][k]
    return f'''<section class="cover" aria-label="{name}">
    <div class="logo"><img src="{brand('logo-corporativo-ip')}"></div>
    <div class="vol">CURSO &nbsp; / &nbsp; 0{k+1}</div>
    <div class="series">INSPRESSÃO &nbsp; + &nbsp; INSPEÇÃO INDUSTRIAL</div>
    <h1>{title}</h1><div class="subtitle">{tag.split(' • ')[1].capitalize()}</div>
    <img class="robot" src="{brand('mascote-robo')}">
    <div class="foot"><strong>Caderno do aluno</strong><br>{'Inspeção · Metrologia · Vedação · Certificado' if k==4 else 'Inspeção · Medição de espessura · Cálculo · Relatório'}
    <small>NR-13 &nbsp; / &nbsp; EDIÇÃO 04 &nbsp; &nbsp; &nbsp; ESTUDO SUPERVISIONADO &nbsp; • &nbsp; REVISÃO TÉCNICA PENDENTE</small></div>
    </section>'''


# Cada croqui tem quatro pontos de medição e oito referências para as aulas.
MARKS = [
    [(158,110),(251,160),(321,60),(379,110)],
    [(145,45),(212,175),(302,45),(361,175)],
    [(100,83),(160,83),(325,83),(407,166)],
    [(80,154),(174,154),(266,154),(360,154)]
]
FOCUS = [
    [(119,89),(268,160),(450,110),(307,177),(165,177),(391,111),(234,117),(339,32)],
    [(187,132),(272,116),(220,45),(97,93),(262,76),(272,145),(204,23),(339,23)],
    [(53,83),(120,83),(394,102),(213,98),(300,60),(213,160),(349,114),(442,181)],
    [(80,187),(196,124),(245,173),(54,172),(225,28),(176,23),(405,147),(443,192)]
]
CAPTIONS = [
    ['Placa no costado','Geratriz inferior','Tampo direito','Dreno inferior','Contato com o berço','Solda circunferencial','Superfície interna','Dispositivo de alívio'],
    ['Interface água e gases','Lado da água','Parede do casco','Chapa do espelho','Tubos de fumaça','Fornalha','Indicador de nível','Saída de segurança'],
    ['Flange de origem','Trecho reto','Curva de saída','Interseção do tê','Conexão de injeção','Ramal sem circulação','Sapata de apoio','Limite de entrega'],
    ['Base de apoio','Virola intermediária','Chapa de fundo','Junção periférica','Teto fixo','Bocal de respiro','Bocal de saída','Limite de contenção']
]
SHAPES = [
'''<path d="M111 60H391a60 50 0 0 1 0 100H111a60 50 0 0 1 0-100Z" fill="url(#steel)"/>
<path d="M111 60V160M391 60V160M295 160v17h24v-17M288 177h38M157 160l-12 23h46l-14-23M348 160l-12 23h46l-14-23M165 60V40h-20v-6h62v6h-20v20M331 60V26h18v34M325 26h30M340 33h32v9h-23"/>
<rect x="119" y="85" width="38" height="23" fill="white"/><path d="M124 91h27m-27 6h17M111 110H392" stroke-dasharray="5 4"/>
<path d="M180 146q12 -5 24 0t24 0t24 0t24 0t24 0t24 0t24 0v11H180Z" fill="#26b5ca" stroke="none"/>''',
'''<rect x="41" y="45" width="399" height="130" rx="29" fill="url(#steel)"/>
<path d="M97 57H387V175H97Z" fill="#96e0eb" stroke="none"/>
<path d="M97 45V175M387 45V175M199 45V16h11v29M330 45V14h18v31M325 15h29M335 21h33v6h-20M85 175h47v9H85ZM350 175h47v9h-47Z"/>
<path d="M97 70H387v9H97ZM97 89H387v9H97ZM97 128H387v33H97Z" fill="#ffbe83"/>
<path d="M19 145H371l-15 -7m15 7l-15 7M375 74H109l12 -5m-12 5l12 5" stroke="#b0440b"/>
<path d="M394 145Q456 110 394 75" stroke-dasharray="5 4"/>''',
'''<path d="M53 60H350q80 0 80 80v41h-46v-41q0-34-34-34H235v66h-44v-66H53Z" fill="url(#steel)"/>
<path d="M53 50v66M45 50v66M38 50h22M38 116h22M181 172h64M181 179h64M375 181h66M375 187h66M293 60V29h14v31M285 29h30M326 106v11h40v-9M317 117h58M85 83H158l-12 -8m12 8l-12 8M230 83H350Q407 83 407 140v16" stroke-linejoin="round"/>
<path d="M168 60v46M262 60v46M350 60v46M384 140h46" stroke-dasharray="4 3"/>''',
'''<path d="M52 172V61L225 18L398 61V172Z" fill="url(#steel)"/>
<path d="M52 61H398M52 98H398M52 135H398M130 61V98M285 61V98M192 98v37M332 98v37M121 135v37M293 135v37M166 32V16h20v12M158 16h36M398 143h22v11h-22M420 138v20"/>
<path d="M39 172H411v6H39Z" fill="#ffab66"/><path d="M30 179H420v9H30Z M16 175v20h430v-20"/>
<path d="M52 81H398" stroke-dasharray="5 4" stroke="#119cb7"/>'''
]


def svg(body, height=210):
    return f'''<svg viewBox="0 0 660 {height}" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="steel" x2="0" y2="1"><stop stop-color="#a8c4d5"/>
    <stop offset=".35" stop-color="#fff"/><stop offset="1" stop-color="#92b2c7"/></linearGradient></defs>
    <g stroke="#183a58" stroke-width="2.4" fill="none">{body}</g></svg>'''


def txt(x,y,s,size=14,color='#123350',anchor='middle'):
    return f'<text x="{x}" y="{y}" text-anchor="{anchor}" fill="{color}" stroke="none" font-family="Arial" font-size="{size}" font-weight="700">{s}</text>'


def drawing(k, focus=None):
    shape=SHAPES[k]
    if k==3 and focus is None:
        shape = '<rect x="80" y="30" width="374" height="149" fill="url(#steel)"/><path d="M174 116V179M266 116V179M360 116V179" stroke-dasharray="5 5"/>'+txt(264,71,'Desenvolvimento da 1ª virola',17)+txt(264,104,'Norte → Leste → Sul → Oeste')+txt(262,200,'Base de referência  ·  z = 0')

    if focus is not None:
        x,y=FOCUS[k][focus]
        shape += f'<circle cx="{x}" cy="{y}" r="20" stroke="#e35611" fill="#ff66001f" stroke-width="4"/><circle cx="{x}" cy="{y}" r="4" fill="#b13b00" stroke="white"/>'
        shape += txt(553,77,'REGIÃO  0'+str(focus+1),15,COLORS[k])
        words=CAPTIONS[k][focus].split()
        shape += txt(553,107,' '.join(words[:2]),17)+txt(553,128,' '.join(words[2:]),17)
        return '<figure class="focus">'+svg(shape)+'</figure>'
    for i,(x,y) in enumerate(MARKS[k]):
        shape += f'<circle cx="{x}" cy="{y}" r="14" fill="#b73d09" stroke="white"/>'+txt(x,y+5,'ABCD'[i],14,'white')
    shape += '<circle cx="552" cy="100" r="48" fill="white"/><path d="M552 52V148M504 100H600" stroke-dasharray="4 4"/>'
    for (x,y),s in zip([(552,44),(620,105),(552,166),(484,105)],['0°','90°','180°','270°'] if k==3 else ['12 h','3 h','6 h','9 h']):
        shape+=txt(x,y,s)
    shape+=txt(552,192, ['Vista da esquerda','Vista do queimador','Olhando a jusante','Vista de cima'][k],13)
    return '<figure>'+svg(shape)+'</figure>'


def echo():
    return svg('''<path fill="#c4deea" d="M33 51H289V121H33Z"/><path d="M121 50V18h54v32Z" fill="#193753"/>
    <path d="M135 51v65l-6 -10m6 10l6 -10M161 121V56l6 10m-6 -10l-6 10" stroke="#d65100"/>
    <path d="M362 16V121H633M365 119h20l4-99 5 99h97l4-76 5 76h97l4-55 5 55h20" stroke="#04658a"/>
    <path d="M390 132H496M390 127v10M496 127v10" stroke="#d65100"/>'''
    +txt(148,39,'Sonda',13,'white')+txt(86,90,'Ida')+txt(218,90,'Volta')+txt(148,146,'Parede oposta')
    +txt(447,154,'Δt')+txt(493,31,'Fundo')+txt(591,51,'2º eco'),166)


def profile(values):
    lo=min(values)-.1
    step=93/(max(values)-lo)
    s='<path d="M55 26V143H620" stroke="#94b2c5"/>'
    for i,v in enumerate(values):
        x=102+i*118
        y=130-(v-lo)*step
        s+=f'<rect x="{x-36}" y="{y}" width="72" height="{143-y}" rx="4" stroke="none" fill="{"#b94210" if v==min(values) else "#087c92"}"/>'
        s+=txt(x,y-8,f'{v:.2f}'.replace('.',','))+txt(x,164,['−20','−10','0','+10','+20'][i])
    return svg(s+txt(330,189,'Distância ao centro B (mm)  ·  escala vertical ampliada e truncada',13),200)


def gauge(x,label,angle):
    ticks=''.join(f'<path d="M0 -34v7" transform="rotate({n})"/>' for n in range(-120,121,30))
    return f'''<g transform="translate({x} 51)"><circle r="41" fill="#fff"/>{ticks}
    <path d="M0 0V-28" transform="rotate({angle})" stroke="#d4561b" stroke-width="4"/>
    <circle r="4" fill="#123350"/><path d="M-9 40v9H9v-9"/></g>'''+txt(x,121,label)


def path(d, color='#117b91'):
    return f'<path d="{d}" stroke="{color}" stroke-width="3"/>'


def method(j):
    if j==3:
        return echo()
    if j==8:
        return svg(gauge(163,'Padrão rastreável',30)+gauge(498,'Instrumento em análise',38)+
            path('M175 51H486','#7591aa')+txt(331,40,'Mesma referência de cota')+txt(331,77,'Compare em subida e descida',13),136)
    if j==2:
        return svg('''<rect x="23" y="12" width="174" height="96" rx="5" fill="white"/>
        <rect x="242" y="12" width="174" height="96" rx="5" fill="white"/>
        <rect x="461" y="12" width="174" height="96" rx="5" fill="white"/>
        <path d="M40 28H164V89H40ZM40 62H164M78 28V89M137 28V89M254 34H404M291 20V99"/>
        <circle cx="102" cy="73" r="9" stroke="#db500c"/><circle cx="334" cy="63" r="26" stroke="#db500c"/>
        <path d="M321 67l16 -9 9 7M477 56l40 -16 24 12 35 -14 41 11" stroke="#a14522" stroke-width="5"/>
        <rect x="475" y="73" width="144" height="22" fill="#f7ca89"/>'''+
        ''.join(path(f'M{x} 73v{11 if x%2 else 6}','#13354a') for x in range(477,620,9))+
        txt(110,130,'F01  ·  Conjunto')+txt(329,130,'F02  ·  Localização')+txt(548,130,'F03  ·  Detalhe e escala'),144)
    if j in [0,4,5]:
        forms=[
        ['M18 30H187V92H18Z','M238 30H406V92H350Q326 30 302 92H238Z','M462 30H633V92H462Z M561 30l-8 18 4 12 -7 16'],
        ['M18 30H187V92H18Z M87 30V16h29v14M101 30V92','M238 30H406V92H338L330 51 322 92H238Z M313 30V16h32v14M321 30V90','M462 30H633V92H462Z M462 40H633M541 30V16h29v14M555 30V40'],
        ['M18 30H187V92H18Z M102 30l-7 19 9 8 -5 14','M238 30H406V92H238Z M262 30H381M323 30l-7 19 9 8 -5 14','M462 30H633V92H462Z M550 30l-7 19 9 8 -5 14']
        ][[0,4,5].index(j)]
        words=[['Parede uniforme','Perda localizada','Indicação linear'],['Eco de fundo','Cavidade estreita','Camada superficial'],['Abertura na face','Penetrante na abertura','Indicação revelada']][[0,4,5].index(j)]
        extra=['',path('M330 30V51 M101 30V92 M555 30V40','#d65011'),
            '<path d="M247 26H397M323 30l-7 19 9 8 -5 14M550 30l-7 19 9 8 -5 14M534 25H564" stroke="#c83416" stroke-width="6"/>'][[0,4,5].index(j)]
        return svg(''.join(f'<path d="{d}" fill="url(#steel)"/>'+txt(103+222*i,118,words[i]) for i,d in enumerate(forms))+extra,136)
    if j==6:
        return svg(path('M58 15V102H608M75 28L240 55 418 68 596 71')+path('M75 28L240 46 418 68 596 94','#d65011')+
            txt(111,21,'Pressão')+txt(550,120,'Tempo')+txt(359,24,'Queda aparente ou fuga?')+txt(302,124,'Compare temperatura e sensibilidade',13),138)
    if j==7:
        return svg(gauge(120,'Cota superior',10)+gauge(542,'Cota inferior',35)+
            path('M171 26H464M171 95H464M311 26V95M301 37L311 26 321 37M301 84L311 95 321 84')+
            txt(278,65,'Δh',18)+txt(387,65,'ρ · g · Δh',18)+txt(326,119,'Diferença de pressão estática'),137)
    if j==9:
        return svg('''<path d="M180 103V77H204V21H249V50H297V74H249V77H274V103M193 78H261M207 23h39M208 71h38"/>
        <path d="M226 25l-11 6 22 7 -22 7 22 7 -22 7 11 7v5" stroke="#b6400b"/>'''+
            path('M226 111V85l-7 9m7 -9l7 9M265 62H334l-9 -7m9 7l-9 7')+
            txt(104,98,'Entrada')+txt(445,68,'Caminho de descarga')+txt(357,25,'Identificação e lacre')+
            txt(329,127,'Exemplo de válvula de mola  ·  verificar o tipo instalado',13),143)
    return svg(''.join(f'<rect x="{21+i*214}" y="18" width="190" height="64" rx="8" fill="white"/>'
                       +txt(116+i*214,44,t)+txt(116+i*214,64,a,13,'#087084')
                       for i,(t,a) in enumerate([('01  ·  Fronteira','Identificada em campo'),('02  ·  Energias','Controle comprovado'),('03  ·  Permissão','Válida para o serviço')]))+
               txt(330,111,'Se perder uma condição, pare e comunique a equipe.'),128)


def trend():
    return svg(path('M60 12V112H610','#91aabd')+path('M99 30L435 66 547 96')+
        ''.join(f'<circle cx="{x}" cy="{y}" r="5" fill="#e36721"/>'+txt(x,y-10,a)+txt(x,132,b)
        for x,y,a,b in [(99,30,'9,20 mm','Há 8 anos'),(435,66,'8,60 mm','Há 2 anos'),(547,96,'8,10 mm','Hoje')]),145)
