from atlas import diagram,build
from oficina import part, box, table
from valvulas import bench

lessons=[
('O que contém a pressão?',
'O reservatório de ar recebe gás comprimido. A parede cilíndrica é o costado. As extremidades que fecham o volume são os tampos. Bocais ligam o vaso à instalação. Cada geometria distribui os esforços de maneira diferente.',
'Identifique fabricante, número, ano, pressão máxima de trabalho admissível (PMTA), código e edição. Confira o volume e o fluido no prontuário. Verifique o enquadramento e as exclusões antes de classificar.',
'Condensado junto ao dreno pode favorecer perda localizada. TE é o tampo esquerdo e TD o direito. Marque os dois polos, os setores e as transições. A malha completa está nas fichas 08 a 08D. Para repetir a leitura, use uma referência fixa e a mesma direção de observação.',
'O desenho indica 8 mm e o ultrassom indica 7 mm. Há 1 mm de diferença. Já é possível concluir que o vaso perdeu 1 mm por corrosão?',
'Não. A nominal é uma dimensão de projeto. Para estimar a taxa, procure uma leitura anterior comparável. Para avaliar a margem, localize a mínima do componente nas condições analisadas.',
'13.5.1.3 a 13.5.1.6 e 13.5.4.11'),
('Como o calor chega à água?',
'Na caldeira flamotubular, gases quentes passam pelos tubos e transferem energia à água ao redor. Na aquatubular, a água circula por dentro dos tubos. Identificar qual é a construção muda a leitura do desenho e a escolha do método.',
'Na placa, confira fabricante, número de ordem, ano, PMTA, capacidade de vapor, superfície de aquecimento, código e edição. Relacione o histórico de tratamento de água com as regiões de maior carga térmica.',
'Incrustação dificulta a transferência de calor. Uma parede pode sofrer sobreaquecimento mesmo quando a espessura parece suficiente. Descreva depósitos e deformações e associe as fotos do exame interno à região.',
'A caldeira completou 25 anos de uso. Uma série de espessuras acima da mínima encerra a avaliação?',
'Não. Confira o estudo de maior abrangência na inspeção subsequente, mecanismos de dano e novos prazos. O plano de exames deve responder aos danos possíveis. A idade sozinha não define uma lista universal de ensaios.',
'13.4.1.3 a 13.4.1.6, 13.4.4.6 e 13.4.4.12'),
('Como seguir um circuito?',
'Uma linha transporta fluido entre equipamentos. Um circuito reúne trechos com condições de serviço e mecanismos de dano semelhantes. O isométrico representa o percurso, mudanças de direção e ligações.',
'Identifique origem e destino, fluido, pressão, temperatura e o vínculo com o equipamento. Compare o desenho com a montagem encontrada. Localize derivações, suportes, mudanças de material e trechos sem circulação.',
'Na curva, o lado externo da dobra é o extradorso. O interno é o intradorso. Use o sentido do fluxo para manter as posições repetíveis. Uma leitura no trecho reto não representa toda a curva.',
'Uma derivação fechada tem o mesmo diâmetro da linha principal. É possível usar a taxa da linha como se fosse uma medição da derivação?',
'Não. A estagnação pode mudar o dano. Identifique o trecho separadamente, registre a cobertura e procure leituras locais comparáveis antes de projetar uma tendência.',
'13.6.1 e 13.6.2.5'),
('Por que a altura importa?',
'O fundo sustenta a coluna de líquido. Chapas em faixas horizontais chamadas anéis formam o costado. O teto e os respiros têm funções próprias. A pressão hidrostática cresce com a profundidade e a densidade do produto.',
'Confira produto, diâmetro, capacidade, tipo de apoio e condições de instalação. Verifique os critérios de abrangência em conjunto. Identifique cada anel a partir da base e marque uma origem angular fixa.',
'Compare anéis nas respectivas alturas. Examine também as condições do fundo, união com o costado, fundação, teto e dispositivos de proteção contra pressão e vácuo.',
'Dois tanques têm a mesma altura líquida. Um contém água e o outro um produto duas vezes mais denso. O que muda na base?',
'Para a mesma gravidade, a parcela hidrostática dobra, pois p = densidade × gravidade × altura. Isso não define sozinho o nível de enchimento permitido. O fundo e as perdas locais exigem verificações próprias.',
'13.7.1 a 13.7.3, especialmente 13.7.3.4'),
('O que a válvula protege?',
'A válvula de segurança limita a sobrepressão descarregando fluido. A pressão de abertura é uma característica verificada em ensaio. A capacidade de descarga depende do dimensionamento e das condições de serviço.',
'Vincule a identificação da válvula ao equipamento protegido. Confira a folha de dados, o valor especificado, o meio, o procedimento de ensaio, a classe do instrumento padrão e a rastreabilidade do certificado.',
'Na bancada, a bomba é a fonte de pressão. O padrão é a referência metrológica. Registre separadamente leituras na condição recebida e após intervenção. Não misture ajuste, ensaio funcional e calibração do padrão.',
'O certificado do manômetro está em dia. Ele comprova que a válvula abriu na pressão especificada?',
'Não. O certificado caracteriza o instrumento. A válvula exige registros próprios de ensaio, critério aplicável, resultados, identificação da bancada e responsabilidade técnica. Abertura isolada não comprova capacidade de descarga.',
'13.4.4.7 a 13.4.4.9 e 13.5.4.9')]
def opening(k):
    title,base,read,why,q,a,ref=lessons[k]
    art=diagram(list(build().values())[k][1 if k==0 else 0]) if k<4 else bench()
    return title,part('01 · Entenda o equipamento',base)+'<div class="focus">'+art+'</div>'+part('02 · O que conferir primeiro',read)+part('03 · Do mecanismo ao registro',why)+box('Pense antes de calcular',q)+part('Resposta comentada',a),'NR-13 fornecida, redação de 2022 retificada · 13.2 e '+ref+'. Conceitos físicos e exemplo de aula do autor.'
