"""Primeiras aulas. As classificações de construção são exemplos, não categorias legais."""
from arte import svg, txt
from oficina import part, box, table, grid

# Cortes esquemáticos originais. O texto fica fora do componente que identifica.
def cut(k):
    shapes=[
    ('''<path d="M165 60H495C603 60 603 190 495 190H165C57 190 57 60 165 60Z" fill="url(#steel)"/>
    <path d="M165 60C57 60 57 190 165 190ZM495 60C603 60 603 190 495 190Z" fill="#86d5df"/>
    <path d="M230 60V40H256V60M224 40H262M418 190V214H442V190M410 214H450" fill="#e3f2f5"/>
    <path d="M125 171Q330 164 535 171Q522 188 495 188H165Q137 186 125 171" fill="#68b8ce" stroke="none"/>
    <path d="M100 49L120 73M556 49L539 74M479 221L444 207M333 45V60"/>''',
    [(85,38,'Tampo esquerdo'),(575,38,'Tampo direito'),(332,35,'Costado'),(244,26,'Bocal'),(331,122,'Ar comprimido'),(319,158,'Condensado'),(514,228,'Dreno')]),
    ('''<rect x="115" y="50" width="432" height="153" rx="12" fill="#d0edf5"/>
    <path d="M118 99H544V191H118Z" fill="#7ed5dd" stroke="none"/>
    <path d="M115 49V204M547 49V204M370 50V25H395V50"/>
    <path d="M108 121H555M108 139H555" stroke-width="10" stroke="#bd550e"/>
    <path d="M85 161H547V189H85Z" fill="#ffc28d"/>
    <path d="M150 176H500l-10 -6m10 6-10 6M512 121H160l10 -6m-10 6 10 6M75 61L115 80M585 62L547 81M465 220L425 189"/>''',
    [(65,48,'Espelho'),(590,48,'Espelho'),(330,81,'Vapor'),(209,111,'Água'),(330,155,'Tubos de fumaça'),(504,232,'Fornalha'),(486,25,'Saída de vapor')]),
    ('''<path d="M68 80H475Q565 80 565 165V211H524V165Q524 122 475 122H315V192H271V122H68Z" fill="url(#steel)"/>
    <path d="M68 68V134M75 68V134M258 192H329M514 211H575M111 100H232l-9 -7m9 7-9 7M83 52L73 70M504 49L522 89M295 45V80M409 123V152M378 152H440M168 124V163"/>''',
    [(83,41,'Flange'),(293,34,'Tê'),(496,38,'Curva'),(171,72,'Fluxo'),(155,183,'Trecho reto'),(292,216,'Ramal fechado'),(409,173,'Suporte')]),
    ('''<path d="M130 76L326 26L522 76V196H130Z" fill="url(#steel)"/>
    <path d="M133 107H519V193H133Z" fill="#8cd5d1" stroke="none"/>
    <path d="M130 76H522M130 119H522M130 161H522M106 196H546M102 202H550V215H102ZM397 44V22H425V52M388 22H435"/>
    <path d="M79 49L183 62M90 145H130M581 114L522 136M571 191L517 195M499 15L430 22"/>''',
    [(60,42,'Teto'),(65,138,'Anel'),(584,104,'Costado'),(591,185,'Fundo'),(544,20,'Respiro'),(319,145,'Líquido'),(324,235,'Fundação')]),
    ('''<path d="M278 23H382V116H425V134H503V181H375V205H363V228H297V205H272V181H236V135H278Z" fill="#c9e2ed"/>
    <path d="M300 204V175H310V204ZM350 204V175H360V204ZM283 174H377V152H283Z" fill="#ffa966"/>
    <path d="M330 152V40M330 40L301 50L359 60L301 70L359 80L301 90L359 100L330 112" stroke-width="4"/>
    <path d="M503 124V193M282 228H378M149 55H302M154 149L280 159M173 191L303 175M441 86L330 89M411 218L364 220"/>''',
    [(108,60,'Mola'),(112,151,'Disco'),(132,197,'Sede'),(478,88,'Haste'),(555,161,'Saída'),(459,223,'Entrada')])]
    body,labels=shapes[k]
    return svg(body+''.join(txt(x,y,t,15) for x,y,t in labels),248)

# Leitura de desenho, seleção da família e um pequeno problema resolvido por aula.
lessons=[
('O que é um vaso de pressão?',
'É um recipiente estanque que contém fluido a pressão diferente da atmosférica. A pressão manométrica compara o interior com o ar do ambiente. Pode ser positiva ou negativa. Sob vácuo, a pressão externa pode provocar instabilidade da parede.',
'Por que instalar um reservatório depois do compressor?',
'O compressor fornece ar. O reservatório guarda uma quantidade de ar comprimido e amortece variações de consumo. Ao esfriar, parte do vapor de água pode condensar. Procure a faixa molhada, inclusive nas extremidades, e verifique o histórico de drenagem.',
'Leia da esquerda para a direita',
'Os tampos fecham o vaso. O costado une os dois. O bocal liga a tubulação ao recipiente. O dreno fica na região baixa. Desenhe uma seta de observação e identifique os dois tampos antes de marcar qualquer seção do costado.',
'Que tipos de vaso posso encontrar?',
[('Reservatório','Acumula fluido. Em ar comprimido, localize os pontos baixos, o dreno e a região interna sujeita a condensação.'),('Separador','Separa fases por diferença de comportamento físico. Examine a entrada, zonas de impacto, interface e fundo.'),('Trocador casco e tubos','Duas correntes trocam calor através das paredes dos tubos. Separe as condições de projeto de cada lado e examine espelhos e ligações.'),('Reator ou filtro','Pode conter internos, agitador ou elementos filtrantes. Levante ciclos, cargas nos bocais e zonas de retenção.')],
'Horizontal, vertical ou esférico?',
'No horizontal, identifique os tampos esquerdo e direito olhando no sentido indicado no desenho. No vertical, use superior e inferior, uma altura de referência e um azimute fixo. Uma esfera exige setores e níveis próprios. A orientação e o serviço são classificações diferentes.',
'Qual é o perfil do tampo?',
'Compare desenho e perfil real. Elipsoidal 2:1, torisférico, hemisférico e plano têm regras próprias. Identifique região central, transição e trecho reto quando presentes. Uma tampa removível plana também exige avaliação da fixação e da vedação.',
'Um reservatório vertical tem dois tampos idênticos. Uma leitura no superior representa o inferior?',
'Não. O inferior pode reter água. Registre a posição do polo, os setores e a transição de cada tampo. Declare as áreas sem acesso. O eixo do vaso não é um ponto de medição do costado.',
'Vasos de pressão • 13.2.1(b–d), 13.2.2, 13.5.1 e 13.5.4.11'),
('O que é uma caldeira?',
'A caldeira produz e acumula vapor acima da pressão atmosférica a partir de uma fonte de energia. A definição da NR-13 considera o projeto por código pertinente e exclui refervedores e similares. A água recebe calor, aquece e vaporiza.',
'Para que a fábrica precisa de vapor?',
'Em uma indústria de alimentos, o vapor pode aquecer um processo por meio de uma superfície de troca. A energia liberada ao condensar aquece o produto. O vapor também pode mover turbinas ou alimentar processos de esterilização.',
'Siga o calor na flamotubular',
'A combustão libera energia na fornalha. Gases quentes atravessam os tubos de fumaça e a água circula por fora deles. Os espelhos sustentam as extremidades dos tubos. A parte superior do casco contém vapor no desenho simplificado.',
'Quais são os tipos de caldeira?',
[('Flamotubular','Gases nos tubos, água ao redor. Localize casco, espelhos, tubos de fumaça e fornalha. Cada um responde a solicitações diferentes.'),('Aquatubular','Água e mistura água-vapor circulam dentro dos tubos aquecidos por fora. Identifique painéis, coletores e tubulões quando presentes.'),('Elétrica','Usa eletricidade por resistências ou eletrodos. Um roteiro de queimador pode ser inaplicável. Confirme a tecnologia e as proteções elétricas.'),('Recuperação de calor','Aproveita gases quentes de outro processo. Localize zonas térmicas, direção dos gases e condições de partida. Pode ter construção aquatubular.')],
'Como separar tipo construtivo e categoria?',
'“Flamotubular” descreve onde passam os gases. “Categoria B” depende da pressão de operação. Na edição fornecida, a categoria A começa em 1.960 kPa. A B fica acima de 60 e abaixo de 1.960 kPa. Verifique antes o escopo e as exclusões, inclusive volume inferior a 100 L.',
'Por que examinar os dois lados?',
'Depósito no lado da água dificulta a troca de calor. No lado dos gases, uma chama incidindo localmente pode elevar a temperatura do metal. Correlacione os dois exames e investigue deformações, mesmo com espessura aparentemente suficiente.',
'Uma caldeira de 500 L opera a 1,2 MPa. É categoria A por usar gás?',
'1,2 MPa equivale a 1.200 kPa. Satisfeitos os demais requisitos, é B. O combustível não define a categoria. Ao completar 25 anos de uso, observe a avaliação de maior abrangência do item 13.4.4.6.',
'Caldeiras • 13.2.1(a), 13.2.2(k), 13.4.1.1, 13.4.4.6 e 13.4.4.12'),
('O que é uma tubulação?',
'É o conjunto de tubos e acessórios que transporta fluido entre pontos da instalação, projetado segundo códigos específicos. O tubo é uma peça. A linha inclui conexões e tem identificação e limites definidos. Um sistema pode reunir várias linhas.',
'Por que seguir o caminho do fluido?',
'Pressão disponível, diferença de altura ou ação de uma bomba podem movimentar o fluido. Uma curva muda a direção do escoamento. Uma derivação fechada pode reter líquido. Por isso, dois trechos de mesmo material podem apresentar danos diferentes.',
'Comece pelo flange de referência',
'O flange permite uma união desmontável. O tê divide o caminho. O ramal fechado pode ficar estagnado. O suporte transmite cargas à estrutura e pode esconder corrosão. Marque o sentido real de escoamento e confira o percurso no isométrico.',
'Que tipo de linha estou seguindo?',
[('Processo','Transporta matéria-prima, intermediário ou produto. Confronte a classe da linha com a especificação e a condição de serviço.'),('Utilidades','Ar, água ou outros serviços auxiliares. Identifique o fluido real e a conexão. A função de utilidade não determina sozinha o enquadramento.'),('Potência e vapor','Identifique limites da caldeira e código da linha. Para vapor de água, leia a exclusão de 13.2.2(q) junto com o plano de manutenção de 13.6.2.6.'),('Duto ou instrumentação','Confirme a fronteira. Dutos e componentes, assim como tubos de instrumentação, aparecem nas exclusões da edição fornecida.')],
'Qual é o critério da NR-13?',
'Verifique se o fluido é classe A ou B e se a linha está ligada a uma caldeira ou vaso abrangido. Examine as exclusões. Em uma planta com múltiplas linhas, documente os limites e a justificativa linha a linha. Uma exclusão não elimina a obrigação de controlar riscos.',
'Como reconhecer uma mudança de circuito?',
'Marque alterações de material, temperatura, fase, injeção e mistura. Compare históricos a montante e a jusante. Desenhe uma nova região de acompanhamento quando o mecanismo ou a tendência de perda mudar.',
'Uma curva perdeu espessura. Posso calcular a sua margem com a equação do tubo reto?',
'Primeiro identifique raio, faces e condição após fabricação. Compare com a regra aplicável à curva. Na ficha, separe extradorso, intradorso e flancos, além dos trechos retos vizinhos.',
'Tubulações • 13.2.1(e), 13.2.2, 13.2.3 e 13.6.1 a 13.6.2.7'),
('O que é um tanque metálico?',
'É um equipamento estático destinado a armazenar produto. O glossário da NR-13 fornecida trata de tanques metálicos não enterrados, sujeitos à pressão atmosférica ou a pressões menores que 103 kPa. Confira a base de pressão e o código de construção antes de classificar.',
'Por que a parede merece atenção perto do fundo?',
'O tanque pode receber uma batelada e alimentar um processo de forma contínua. A altura líquida varia. Quanto maior a coluna de produto sobre um ponto, maior a parcela hidrostática. A espessura requerida também depende do material e da geometria.',
'Leia um corte vertical do tanque',
'O costado é formado por anéis de chapas, também chamados virolas. A base transfere o peso para a fundação. Localize a ligação fundo-costado, o teto e os dispositivos que permitem controlar pressão e vácuo no espaço de vapor.',
'Como reconhecer a configuração?',
[('Teto fixo','O teto permanece na mesma posição enquanto o nível varia. Verifique condição do teto, suportes, drenagem e respiros.'),('Teto flutuante externo','O teto acompanha o nível do produto. Inclua vedação periférica, flutuabilidade, sistema de drenagem e apoios.'),('Cobertura flutuante interna','Um elemento flutuante fica sob o teto fixo. Distinga a cobertura interna, a estrutura externa e os respectivos acessos.'),('Baixa pressão','É uma condição de projeto, separada da forma do teto. Verifique pressão, vácuo, ancoragem, código e dispositivos de proteção.')],
'Quais tanques entram no recorte da norma?',
'Na redação enviada, os três critérios são simultâneos. Diâmetro externo maior que 3 m, capacidade nominal acima de 20.000 L e produto classe A ou B. Examine exclusões, inclusive apoio em pernas, sapatas, pedestais ou selas. Verifique vigência e prazos da portaria.',
'Como a configuração muda o mapa?',
'Um mapa de virolas usa altura e direção angular. Fundo e teto pedem planta com chapas e coordenadas. Correlacione recalque com deformação e vazamento. Acesso ao teto exige avaliação prévia de segurança e de capacidade resistente.',
'Um tanque de diâmetro externo de 3,00 m, 24.000 L e produto classe B atende aos três critérios?',
'Não. A expressão “maior que três” exclui a igualdade. Registre a justificativa e mantenha a gestão do risco e a manutenção aplicáveis.',
'Tanques metálicos de armazenamento • 13.2.1(f), 13.2.2, 13.2.3 e 13.7'),
('O que é uma válvula de segurança?',
'É um dispositivo automático de proteção contra sobrepressão. Quando as condições de abertura são atingidas, libera fluido para um destino previsto no projeto. A função é limitar a elevação de pressão em um cenário de alívio, com capacidade adequada à demanda.',
'Por que ela é diferente do manômetro?',
'O manômetro indica a pressão. A válvula atua para descarregar fluido. O equipamento protegido, o caminho de entrada, a contrapressão e o destino da descarga fazem parte da avaliação. Abertura correta em bancada é apenas uma das evidências.',
'Localize a sede e o disco',
'Neste corte de uma válvula direta, a mola transmite força pela haste ao disco. A sede forma a superfície de vedação. Identifique entrada e saída pela documentação do modelo. Use o esquema apenas para reconhecer componentes.',
'Que tipo de válvula é esta?',
[('Segurança','Tipicamente associada a gases e vapor, com abertura rápida. A definição do evento observado depende do código e do modelo.'),('Alívio','Usualmente associada a líquidos e abertura progressiva. Identifique o evento de referência previsto para o serviço.'),('Segurança e alívio','Pode atender a diferentes serviços previstos pelo fabricante. Confira fluido, capacidade certificada e requisitos de ensaio.'),('Construção','Ação direta convencional, balanceada com fole ou piloto-operada descrevem mecanismos. A influência da contrapressão varia conforme a construção.')],
'Qual registro acompanha a peça?',
'Cruze etiqueta de identificação, fabricante, modelo e série com o equipamento protegido. Registre valor especificado, unidade e referência. A pressão de ensaio a frio pode exigir correções documentadas. Confira o procedimento específico antes de interpretar as leituras.',
'Como distinguir os três serviços?',
'Calibração do padrão estabelece a relação entre indicação e referência com incerteza. Verificação da válvula compara resultados com critérios. Ajuste é intervenção e exige rastreabilidade das condições recebida e final. Registre a vedação separadamente.',
'Duas válvulas têm o mesmo modelo. Posso copiar o certificado?',
'Reutilize só os campos comuns conferidos. Cada série exige registros próprios, padrão rastreável, resultados, decisão e vínculo com o equipamento protegido. Confira o prazo pelo serviço da caldeira ou do vaso.',
'Dispositivos de segurança • 13.4.1.2, 13.4.4.7 a 13.4.4.9, 13.5.1.2 e 13.5.4.9')]

def first_pages(k):
    title,definition,purpose,why,reading,parts,types,rows,q1,a1,q2,a2,q3,a3,ref=lessons[k]
    source='NR-13 de 2022 retificada fornecida • Glossário e '+ref+'. Desenho, exemplos e descrição dos tipos são didáticos.'
    yield title,part('01 · Definição',definition)+cut(k)+part(purpose,why)+part(reading,parts)+box('Exercício de reconhecimento','Cubra as legendas. Identifique três partes, explique a função de cada uma e indique uma região que exigiria exame mais próximo. Use o desenho do fabricante para conferir a construção real.'),source
    yield types,table(rows)+part(q1,a1)+part(q2,a2)+box('Teste sua decisão',q3)+part('Resposta comentada',a3),source
