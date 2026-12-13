import os,subprocess
from pathlib import Path
from tempfile import TemporaryDirectory
from playwright.sync_api import sync_playwright

with TemporaryDirectory() as tmp,sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='/usr/bin/chromium')
    page=b.new_page(viewport={'width':390,'height':840})
    page.set_default_timeout(7000)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    base=os.getenv('DOCS_TEST_URL','http://127.0.0.1:4176')
    page.route('**/*',lambda r:r.continue_() if r.request.url.startswith(base+'/') else r.abort())
    if base.startswith('file:'):
        page.set_content(Path(base.removeprefix('file://')).read_text(),timeout=30000)
        page.locator('article a').filter(has_text='Iniciar simulação').first.click()
    else:page.goto(base+'/docs/simulador/vasos')
    page.get_by_text('Carregar 34 leituras de aula').click()
    paper=page.locator('article.paper:visible')
    assert 'Restrição' in paper.inner_text()
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
    with page.expect_download() as d:page.get_by_text('Baixar relatório calculado').click()
    path=Path(os.getenv('DOCS_TEST_OUTPUT',tmp))/'VP-34.pdf'
    d.value.save_as(path)
    txt=subprocess.check_output(['pdftotext',str(path),'-']).decode()
    for value in [335*1.55/(93.5-.93)+.5,670*1.55/(187-.31)+.5,187*5.4/(670+.2*5.4),93.5*5.7/(335+.6*5.7)]:
        assert f'{value:.6f}'.replace('.',',') in txt,value
    assert all(key in txt for key in ['TE06','TD06','B06','UG-27','UG-32','SEM VALIDADE'])
    page.locator('#vp-TD06').fill('')
    assert not paper.count()
    page.locator('#vp-TD06').fill('6,40')
    assert 'Margens positivas' in paper.inner_text()
    page.get_by_label('Temperatura de projeto (°C)',exact=True).fill('150')
    assert not paper.count()
    assert not errors,errors
    print('VP-34 OK')
