"""Oficina de inspeção. As páginas 5 a 18 acompanham o mesmo ativo."""
from arte import echo, profile
from atlas import build, diagram
from turmas import TURMAS


def fmt(n):
    return f'{n:.2f}'.replace('.', ',')


def grid(headers, rows):
    return '<table class="grid"><tr>'+''.join(f'<th>{x}</th>' for x in headers)+'</tr>'+''.join(
        '<tr>'+''.join(f'<td>{x}</td>' for x in row)+'</tr>' for row in rows)+'</table>'


def box(title,body):
    return f'<aside><b>{title}</b><div>{body}</div></aside>'


def part(title,body):
    return f'<h3>{title}</h3><p>{body}</p>'


def table(rows):
    return '<table>'+''.join('<tr><th>'+a+'</th><td>'+b+'</td></tr>' for a,b in rows)+'</table>'


def oficina(k, tag, nr, page, math):
    from cobertura import first_map
    d = TURMAS[k]
    plate=list(build().values())[k][0]
    codes=['A03 B06 C12 D03','A12 B06 C12 D06','A12 B06 C03 D06','A1 B1 C1 D1'][k].split()
    def aula(title,body,source):
        page('Oficina &nbsp; / &nbsp; '+tag+' &nbsp; · &nbsp; Inspeção periódica',title,body,source)
    norm='NR-13 fornecida • '+d['nr']+' • PDF, pp. '+d['pages']+'.'
    end='Roteiro autoral • ASTM E797/E797M e ISO 16809 para consulta. Conferir técnica e critérios no procedimento aprovado.'
    entries=[s.split('|') for s in d['points']]
    v=d['values']
    b=v[1]
    ref=d['limit']
    loss=[.4,.3,.5,.2][k]
    changes=[.10,loss,.04,.12]
    old=b+loss
    rate=loss/2
    wall=[b+.1,b-.2,b,b-.5,b-.1]
    low=min(wall)
    assert low < ref < b and min(v)==b
    aula('O que precisamos descobrir?',
        box('Ordem de serviço &nbsp; / &nbsp; OS-024',d['base'])+
        part('01 &nbsp; Defina o trabalho','Simule a inspeção periódica de 14 a 15 de maio de 2026. Antes de assumir esse tipo de inspeção, procure acidente, reparo, mudança ou inatividade que possa exigir uma extraordinária. Se o ativo é novo, verifique as regras da inicial.')+
        part('02 &nbsp; Confirme o enquadramento',d['scope'])+
        part('03 &nbsp; Abra a pasta do equipamento',d['docs'])+
        table([('Entrega do aluno','Croqui orientado, boletim de medição, memória de cálculo e minuta com pendências. Use a ficha da p. 16.'),('Pré-requisitos','Saber ler milímetros e MPa. Faça a prática em desenho, simulador ou corpo de prova liberado. Todos os números são fictícios.'),('Responsabilidade','O profissional legalmente habilitado (PLH) define e supervisiona a avaliação. O curso não habilita para intervenção, ensaio ou emissão de parecer.')]),
        'NR-13 • 13.2.1 e 13.2.2, pp. 1–2. '+norm)
    aula('Antes de aproximar a equipe',
        part('1 &nbsp; Faça a reunião de abertura','Reúna operação, manutenção, segurança, equipe de ensaios e PLH. Marque no desenho a fronteira do serviço e quem pode autorizar cada etapa. Leia a última recomendação em aberto. Defina o que interrompe a atividade.')+
        box('Risco específico da estação',d['risk'])+
        part('2 &nbsp; Confira a entrega da área','Verifique análise de risco, permissão válida, identificação física e evidência de isolamento e ausência de energias perigosas pela equipe autorizada. Confira condição de limpeza, temperatura e acesso. Uma indicação de zero sozinha é insuficiente.')+
        part('3 &nbsp; Trate entrada e altura separadamente','Se houver espaço confinado, exija os controles aplicáveis da NR-33, incluindo autorização de entrada, avaliação e monitoramento atmosférico, vigia e resgate. Para altura, confirme planejamento e proteção conforme NR-35. Sem liberação, registre a limitação e não avance.')+
        table([('Visual','Câmera autorizada, escala, lanterna adequada à área, espelho, trena e medidor de iluminação conforme técnica.'),('Espessura','Medidor ultrassônico, cabo, sonda, referências rastreáveis, acoplante e termômetro. Confira identificação e validade do controle metrológico.'),('Parada','Se mudar a condição da área, interrompa, afaste-se conforme o plano, avise a operação e exija reavaliação antes de retomar.')]),
        'NR-13 • 13.3.2 a 13.3.6, pp. 3–4. NR-33 e NR-35 são referências adicionais a conferir. A lista não substitui a permissão da instalação.')
    aula('Organize o percurso visual',
        box('Comece pela evidência','Faça F01, vista geral com a identificação. Em F02, enquadre a posição em relação a uma referência fixa. Em F03, aproxime com escala no plano da superfície. Registre data, orientação e estado antes da preparação.')+
        ''.join(part(f'0{i+1} &nbsp; {a}',c) for i,(a,c) in enumerate(d['tour']))+
        part('Feche o percurso','No desenho, marque cada área como examinada, parcialmente examinada ou inacessível. Identifique método, condições de observação e limites. Confira o roteiro por componente nas páginas 19–26.'),
        norm+' &nbsp; Sequência autoral. Para ensaio visual formal, verificar ASME V Art. 9 se invocado e o código de aceitação.')
    aula('Onde medir a espessura?',
        first_map(codes) if k==0 else diagram(plate,codes)+part('Como ler o croqui',plate['origin'])+
        grid(['Ponto','Coordenada em mm','Por que aqui?'],[[i,*r] for i,r in zip(codes,entries)])+
        part('Como ampliar o mapa',d['expand'])+
        box('Teste de repetibilidade',f'Entregue o desenho a um colega. Se ele não reencontrar {codes[1]} sem ajuda, adicione medidas, referência permanente e foto. Complete o percurso nas fichas 08A e 08B. Veja os boletins nas pp. 65–73.'),
        'Croqui autoral sem escala. As coordenadas prevalecem sobre a projeção. '+norm)
    aula('Do eco à leitura confiável',
        echo()+
        part('1 &nbsp; Entenda o sinal','No modo pulso-eco simples, o som atravessa a parede e volta. Para tempo corrigido de 2,00 µs em uma amostra de velocidade conhecida de 5,90 mm/µs, a parede mede 5,90 × 2,00 ÷ 2 = 5,90 mm. A metade elimina o caminho de volta.')+
        part('2 &nbsp; Verifique o conjunto na bancada','Confira faixa, material, curvatura, temperatura e condição superficial. Registre instrumento UT-02, sonda S-3, cabo e bloco BL-7. Ajuste conforme procedimento e fabricante. Confira duas espessuras conhecidas que cubram a faixa.')+
        part('3 &nbsp; Repita no corpo de prova',f'Identifique {codes[1]} e a condição do revestimento. Na superfície preparada e liberada, aplique acoplante compatível. Apoie a sonda conforme a geometria. Identifique o eco de fundo, retire a sonda, reposicione e repita. Guarde o sinal e as leituras brutas.')+
        box('Quando recusar o número','Se o eco mudar de ordem, o acoplamento falhar ou a tinta interferir sem compensação validada, marque a leitura como inválida. Registre a causa e solicite técnica adequada. Repita a verificação no final e após alterações do conjunto.'),
        end)
    aula('Confira o boletim de medição',
        (part('Amostra do costado','Compare aqui quatro posições. Continue nas fichas 10A e 10B com os 16 pontos do costado e os 18 dos dois tampos.') if k==0 else '')+
        part('Duas campanhas no mesmo lugar',f'14/05/2024 e 14/05/2026. O exercício assume referências, técnica e condições comparáveis. Confira os valores brutos de {codes[1]}. A regra desta aula usa a menor leitura válida de cada posição.')+
        grid(['Local','2024 · mm','2026 · mm','Perda · mm'],[[a,fmt(t+dif),fmt(t),fmt(dif)] for a,t,dif in zip(codes,v,changes)])+
        box(f'{codes[1]} &nbsp; / &nbsp; sinal estável nas três aquisições',' &nbsp; · &nbsp; '.join(fmt(x)+' mm' for x in [b+.02,b,b+.01])+'. A amplitude é 0,02 mm. Conserve os três registros e use '+fmt(b)+' mm pela convenção do exercício.')+
        part('A verificação final confirma a série?', 'Neste simulador, o instrutor fixou desvio máximo absoluto de 0,05 mm nos blocos. Calcule indicação menos valor de referência. O limite real depende do procedimento e da regra metrológica.')+
        grid(['Bloco BL-7','Inicial','Final','Desvio final'],[[fmt(x),fmt(x+.01),fmt(x-.02),'−0,02 mm'] for x in ([3,15] if k==1 else [3,8])])+
        part('Decisão','Os dois desvios cabem no limite da aula. Se um falhasse, segregue a série desde a última verificação válida, investigue o conjunto e defina com o responsável quais pontos repetir.'),
        end)
    r=math[[2,2,1,6][k]]
    aula('De onde vem o limite?',
        part('Localize a memória aprovada','Identifique componente, desenho, material, condições de pressão e temperatura, geometria, juntas e cargas. Registre código, edição, parágrafo e origem de cada fator. Sem uma referência válida, reporte medições e deixe a avaliação pendente.')+
        box('Exemplo independente &nbsp; / &nbsp; '+r[0],r[3])+
        part('O que as letras significam',d['param'])+
        part('Faça uma substituição',r[2].rstrip('.')+'. '+r[4]+' '+r[5])+
        part('Confira o domínio',r[6])+
        box('Volte ao nosso caso',f'Para praticar a comparação em {codes[1]}, o professor fornece uma referência fictícia de '+fmt(ref)+' mm. Esse dado é independente da fórmula acima. Em serviço, verifique se o limite inclui reservas e se serve ao mecanismo observado. Não desconte a mesma parcela duas vezes.'),
        r[1]+' • localizador para consulta licenciada. Os valores simulados não são propriedades certificadas ou limites normativos.')
    aula('Quanto mudou em dois anos?',
        part('1 &nbsp; Subtraia na mesma coordenada',f'Em {codes[1]}, use a leitura antiga menos a atual. A nominal de compra não representa necessariamente a espessura inicial. Confira as datas e se houve reparo ou troca.')+
        box('Perda &nbsp; ÷ &nbsp; tempo &nbsp; = &nbsp; taxa aparente',f'({fmt(old)} − {fmt(b)}) mm ÷ 2 anos = <b>{fmt(rate)} mm/ano</b>.')+
        part('2 &nbsp; Calcule a diferença para a referência',f'{fmt(b)} − {fmt(ref)} = {fmt(b-ref)} mm. Suponha incerteza expandida U = 0,08 mm, com fator de abrangência 2. Para ilustrar uma triagem conservadora, subtraia U uma única vez. A diferença passa a 0,32 mm.')+
        part('3 &nbsp; Faça uma projeção condicional',f'0,32 mm ÷ {fmt(rate)} mm/ano ≈ {fmt(.32/rate)} anos. A unidade mm se cancela. Isso pressupõe perda uniforme e ritmo constante. A conta não inclui a incerteza da taxa nem substitui a avaliação de integridade.')+
        part('4 &nbsp; Tente derrubar a hipótese','O ponto é repetível? O fluido mudou? A taxa supera a dispersão das leituras? Há uma região pior ao lado? Compare campanhas adicionais. Com taxa nula ou negativa, investigue resolução e histórico antes de projetar.')+
        box('Antes de sugerir uma data',d['due']),
        'Exercício autoral de tendência e incerteza. A regra com U é didática. '+norm)
    aula('Uma leitura ao lado muda tudo',
        part(f'Abra uma faixa em torno de {codes[1]}','No simulador, registre cinco posições '+d['direction']+'. Os valores sobre as barras são espessuras em milímetros. O espaçamento serve apenas ao desenho do exercício.')+
        profile(wall).replace('centro B','centro '+codes[1])+
        box('Localize o menor valor',f'Em +10 mm encontramos {fmt(low)} mm. A diferença para a referência do exercício é {fmt(low)} − {fmt(ref)} = −0,10 mm. Mesmo somando 0,08 mm, o valor fica abaixo da referência. Suspenda a projeção da página anterior.')+
        part('O que a foto acrescenta',d['found'])+
        part('Próxima ação',d['check'])+
        part('Erro frequente',f'A posição +10 mm não tem leitura anterior. Usar o histórico de {codes[1]} para calcular a taxa desse novo mínimo mistura dois locais. Abra uma série separada.'),
        'Perfil autoral. API 579-1/ASME FFS-1, Partes 4, 5 e 6, são caminhos de consulta para perda geral, local e pites quando o equipamento, o dano e o código permitirem.')
    aula('Proteção, ensaios e devolução',
        part('01 &nbsp; Confira o que protege o equipamento',d['device'])+
        box('Segunda ocorrência simulada',d['stop'])+
        part('02 &nbsp; Escolha a pergunta do ensaio','Para espessura, use técnica volumétrica apropriada. Para uma indicação linear, verifique a necessidade de ensaio superficial e caracterização complementar. Para uma suspeita de fuga, documente método, sensibilidade e critério. Veja as páginas 39–46.')+
        part('03 &nbsp; Verifique a necessidade de teste','Recupere o laudo de fabricação e os registros de reparo. O PLH define a necessidade e a base de teste. O plano aprovado identifica limites, pressões, temperaturas, instrumentos, duração e critérios. Uma inspeção periódica não autoriza pressurização por si só.')+
        part('04 &nbsp; Acompanhe o encerramento','Recolha laudos, aceite das intervenções e evidência de recomposição pela equipe autorizada. Confira proteções e instrumentos reinstalados, retirada de materiais, fechamentos e baixa das permissões. Registre quem recebeu a área e em qual condição.')+
        box('Decisão nesta aula','O desvio do perfil e a segunda ocorrência permanecem abertos. Comunique imediatamente as restrições a operação e ao responsável. A turma não autoriza o retorno ao serviço.'),
        'NR-13 • 13.3.4 a 13.3.7, pp. 3–5. '+norm)
    aula('Escreva uma minuta verificável',
        table([('OS-024 · Rev. 0',tag+' · inspeção periódica simulada, de 14 a 15/05/2026. Relatório em elaboração.'),('Identificação e anexos',d['detail']),('Atividades','Roteiro visual, fotos F01–F03 e ultrassom UT-02. Verificações BL-7. Cobertura limitada ao mapa da aula. Sem reparo ou teste de pressão neste recorte.'),('Achado A-01',f'{codes[1]} em {entries[1][0]}. A +10 mm, mínimo de {fmt(low)} mm contra referência fictícia de {fmt(ref)} mm. Ver perfil da p. 13. Não há série histórica nesse deslocamento.'),('Ação A-01','Equipe de ensaio deve confirmar o mínimo e delimitar a perda antes da decisão de retorno. Anexar mapa ampliado, sinais e avaliação do responsável técnico.'),('Ação A-02',d['stop']),*([('Achado A-03 · tampos','TEC 6,08 mm. TD06 5,90 mm. Perfil vizinho do tampo direito 5,40 mm, abaixo da referência de 5,60 mm. Confirmar e delimitar antes do retorno. Fichas 10A e 10B.')] if k==0 else []),('Parecer e data','Pendentes de avaliação técnica e encerramento documentado. Não emitir como relatório final. Conferir todas as alíneas e assinaturas na p. 63.')])+
        part('Como encerrar uma pendência','Registre o responsável nominal e o prazo acordado. Vincule o documento que comprova a solução e o aceite do revisor. Mantenha o histórico das versões.')+
        box('Registro imediato', 'Aplique o fluxo de comunicação e registro do sistema de tubulações. A lista de 13.3.8.1 não inclui tubulação.' if k==2 else 'Imediatamente após a inspeção, anote a condição operacional e de segurança no registro de segurança. Não aguarde a emissão do relatório.'),
        'NR-13 • '+nr+' • PDF, pp. '+d['pages']+'. Itens resumidos. Consulte integralmente o texto aplicável e 13.3.8 a 13.3.8.2.')
    aula('Ficha para a prática em dupla',
        '<p>Aluno __________________________________ &nbsp; Data ____ / ____ / ______<br>Ativo ___________________ &nbsp; Desenho e revisão ________________________</p>'+
        ('<b>Costado · preencha também os dois tampos na ficha 16A.</b>' if k==0 else '')+diagram(plate,codes)+
        grid(['Ponto','Coordenada','Anterior','Atual','Foto / sinal'],[[i,'','','',''] for i in codes])+
        f'<div class="lines">Instrumento, sonda, bloco, unidades e verificação antes e depois<br>Área não coberta e motivo<br>Fonte do limite e condições de aplicação<br>Perda em {codes[1]}, taxa e unidade<br>Posição do novo mínimo e ação imediata<br>Responsável, prazo e evidência para fechar a ação</div>',
        'Folha de exercício para impressão. Não usar como boletim oficial. Reproduza os dados das páginas 8–13 e peça ao colega que confira a localização.')
    aula('Confira o seu raciocínio',
        part('Prova prática &nbsp; / &nbsp; 10 pontos','Cubra a parte inferior da folha. Resolva os cinco itens sem consultar o gabarito. Cada um vale dois pontos, um pela decisão e outro pela justificativa.')+
        table([('01 · Croqui',f'Descreva como um colega voltará ao ponto {codes[1]}.'),('02 · Verificação','No bloco de 3,00 mm a indicação final foi 3,09 mm. O que fazer com a campanha?'),('03 · Conta',f'Se a perda em {codes[1]} fosse a mesma em quatro anos, qual seria a taxa?'),('04 · Perfil',f'Qual valor muda a decisão em {codes[1]} e por que a série antiga não serve a ele?'),('05 · Aplicação',d['trap'])])+
        '<hr><label>Gabarito comentado</label>'+
        part('01 &nbsp; '+entries[1][0],plate['origin']+(' Complete os dois tampos nas fichas 08B, 10A e 16A.' if k==0 else ''))+
        part('02 &nbsp; Segregue os resultados','3,09 − 3,00 = +0,09 mm, acima do limite simulado de 0,05 mm. Investigue desde a última verificação aceita e defina repetições.')+
        part('03 e 04 &nbsp; Tempo e posição',fmt(loss)+' ÷ 4 = '+str(round(loss/4,3)).replace('.',',')+' mm/ano. O valor de '+fmt(low)+' mm a +10 mm está abaixo da referência e pertence a outra coordenada.')+
        part('05 &nbsp; Limite do método',d['answer']),
        'Avaliação formativa autoral. Discuta os erros antes da prática supervisionada. Nota de aula não confere qualificação profissional.')
    aula('Rastreie a origem de cada decisão',
        part('Fonte consultada diretamente','NR-13 retificada fornecida, edição de 2022. Confira a vigência no Diário Oficial da União. A paginação abaixo conta as folhas do PDF recebido.')+
        table([('Escopo · pp. 1–2','13.2.1 e 13.2.2. Compare serviço e exclusões antes da classificação.'),('Segurança · pp. 3–5','13.3.2 a 13.3.8.2. Verifique responsabilidades, histórico, testes e registros.'),('Ativo · pp. '+d['pages'],d['nr']+'. Confira a lista do relatório em '+nr+'.')])+
        part('Localizadores técnicos a validar na edição contratada',d['design'])+
        part('Avaliação em serviço',d['service'])+
        part('Exames e critérios','ASME BPVC V, artigos 9 e 10, para visual e estanqueidade quando invocados. Para espessura por contato, consulte ASTM E797/E797M. Localize separadamente a regra que aceita ou recusa cada resultado.')+
        box('O que foi criado para a aula','Roteiro, posições, números, tolerâncias, ilustrações e respostas são autorais. Os textos integrais ASME e API não foram verificados. Para validar cada folha, anote edição, parágrafo, domínio de uso, divergência, revisor e data. Consulte também a p. 64.'),
        'Controle de fontes • edição 04. A sequência da oficina é uma proposta pedagógica e depende de procedimento e análise de risco específicos para uso em campo.')
