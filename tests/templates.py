"""Salvar seletivamente, reabrir e iniciar novos documentos sem herdar evidências."""
from playwright.sync_api import sync_playwright
import os, json
base=os.getenv('DOCS_TEST_URL','http://127.0.0.1:4176')
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='/usr/bin/chromium')
    p=b.new_page(viewport={'width':390,'height':870})
    p.set_default_timeout(5000)
    p.on('dialog',lambda d:d.accept())
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.route('**/*',lambda r:r.continue_() if r.request.url.startswith(base+'/') else r.abort())
    p.goto(base+'/docs/gerador?modo=guiado')
    def field(k):
        return p.get_by_label(k,exact=True).first
    def panel():
        p.locator('summary').filter(has_text='Meus modelos').click()
    def submit(name):
        p.get_by_label('Nome do modelo').fill(name)
        p.get_by_text('Salvar modelo neste navegador').click()
        p.get_by_text('Usar em nova ficha').wait_for()
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
    def records():
        return [json.loads(x) for x in p.evaluate("Object.keys(localStorage).filter(k=>k.startsWith('inspressao.modelo.')).map(k=>localStorage[k])")]
    field('Equipamento').select_option('Vaso de pressão')
    field('Mais detalhes').select_option('3')
    field('Fabricante').fill('Oficina fictícia')
    field('Nº de série').fill('S-101')
    field('Tampo 1').select_option('Elipsoidal 2:1')
    field('Tampo 2').select_option('Elipsoidal 2:1')
    assert not records()
    panel()
    submit('Compressor')
    assert records()[0]['fields']=={'Equipamento':'Vaso de pressão','Tampo 1':'Elipsoidal 2:1','Tampo 2':'Elipsoidal 2:1','Fabricante':'Oficina fictícia'}
    p.reload()
    panel()
    p.get_by_label('Escolha um modelo').select_option(index=1)
    p.get_by_role('checkbox',name='Fabricante Oficina fictícia').uncheck()
    p.get_by_text('Usar em nova ficha').click()
    field('Mais detalhes').select_option('3')
    assert not field('Fabricante').input_value() and not field('Nº de série').input_value()
    assert field('Tampo 2').input_value()=='Elipsoidal 2:1'
    p.goto(base+'/docs/gerador?equipamento=valvula')
    p.get_by_text('2 · Válvula e serviço').click()
    field('Fabricante').fill('Fábrica de aula')
    field('Modelo').fill('VS-X')
    field('Nº de série').fill('S-301')
    field('Tag').fill('V-300')
    p.get_by_text('3 · Bancada e leituras').click()
    field('Recebida').fill('10,1')
    panel()
    submit('Válvula de aula')
    assert len(records())==2
    p.reload()
    panel()
    p.get_by_label('Escolha um modelo').select_option(index=2)
    p.get_by_text('Usar em nova ficha').click()
    p.get_by_text('2 · Válvula e serviço').click()
    assert field('Modelo').input_value()=='VS-X' and not field('Tag').input_value()
    assert not field('Nº de série').input_value()
    p.get_by_text('3 · Bancada e leituras').click()
    assert not field('Recebida').input_value()
    panel()
    p.get_by_label('Escolha um modelo').select_option(index=2)
    p.get_by_text('Excluir modelo',exact=True).click()
    assert len(records())==1 and not errors,errors
    print('Modelos de vaso e válvula · seleção, persistência, descarte de resultados, exclusão e largura móvel OK')
