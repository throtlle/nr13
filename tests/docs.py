"""Smoke test with synthetic data. Launch Vite on 5173 with local PocketBase URL."""
from playwright.sync_api import sync_playwright
import json
import os
from pathlib import Path
from tempfile import TemporaryDirectory

base = os.environ.get('DOCS_TEST_URL', 'http://127.0.0.1:5173')
with sync_playwright() as p, TemporaryDirectory() as temp:
    browser = p.chromium.launch(executable_path='/usr/bin/chromium')
    page = browser.new_page()
    page.set_default_timeout(4500)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.route('**/*', lambda r: r.continue_() if r.request.url.startswith(base + '/') else r.abort())
    page.goto(base + '/minha-conta')
    page.wait_for_url('**/entrar?returnTo=%2Fminha-conta')
    for path in ['/docs/gerador','/docs/gerador?modo=guiado']:
        from urllib.parse import quote
        for entry in [path, '/entrar?returnTo=' + quote(path,safe='')]:
            page.goto(base + entry)
            page.locator('#step-heading').wait_for()
            page.reload()
            page.locator('#step-heading').wait_for()
            assert page.url == base + path
    page.goto(base + '/')
    page.get_by_text('Criar relatório técnico',exact=True).click()
    page.locator('#step-heading').wait_for()
    assert page.url == base + '/docs/gerador'
    for path in ('/entrar', '/cadastrar'):
        page.goto(base + path)
        page.get_by_text('Acessar plataforma sem cadastro',exact=True).click()
        page.get_by_text('Simulador de inspeção',exact=True).wait_for()
        assert page.url == base + '/docs'
    for width in [320,390,768]:
        page.set_viewport_size(dict(width=width,height=800))
        page.goto(base + '/')
        page.locator('header').get_by_role('link',name='Plataforma',exact=True).click()
        page.get_by_text('Simulador de inspeção',exact=True).wait_for()
        assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth')
    page.set_viewport_size(dict(width=1280,height=800))
    page.goto(base + '/docs')
    page.locator('a[href="/docs/gerador"]').first.click()
    page.locator('#step-heading').wait_for()
    requests = []
    page.on('request',lambda r: requests.append(r.url) if r.url.startswith('http') else None)
    def step(n):
        page.get_by_label('Mais detalhes').select_option(str(n))
    def fill(label,value):
        page.get_by_label(label,exact=True).fill(value)
    def save(name):
        with page.expect_download() as download:
            page.get_by_text('Baixar '+name,exact=True).click()
        path = Path(temp)/(name+'.json')
        download.value.save_as(path)
        return path
    page.on('dialog',lambda d: d.accept() if d.message.startswith(('Substituir','Mudar')) else d.dismiss())
    page.get_by_label('Tag',exact=True).fill('RÁPIDO')
    fill('Medida (mm) 1','6,5')
    fill('Mínima de referência (mm) 1','6,0')
    page.get_by_text('Gerar relatório',exact=True).click()
    assert '0,5 mm' in page.locator('.paper').inner_text()
    step(1)
    page.get_by_text('Salvar ou abrir arquivo local').click()
    for model,label in [('Caldeira','Tipo construtivo'),('Tubulação','Isométrico e revisão'),('Tanque metálico','Produto e densidade')]:
        page.locator('section select').first.select_option(label=model)
        step(3)
        page.get_by_label(label,exact=True).wait_for()
        step(1)
    page.locator('section select').first.select_option(label='Vaso de pressão')
    fill('Empresa emissora','Emissora fictícia')
    page.locator('section input[type=file]').last.set_input_files('public/og-image.png')
    page.locator('img[alt=Logotipo]').wait_for()
    step(2)
    fill('Cliente','Cliente fictício')
    fill('Tag','TESTE-123')
    step(3)
    page.get_by_label('Volume (m³)',exact=True).wait_for()
    step(4)
    for button in page.get_by_text('+ Adicionar registro').all():
        button.click()
    step(5)
    page.get_by_text('+ Adicionar registro').click()
    fill('Medida (mm)','6,2')
    fill('Mínima de referência (mm)','6,4')
    step(6)
    page.get_by_text('+ Adicionar registro').click()
    page.locator('section input[type=file]').last.set_input_files('public/og-image.png')
    page.locator('img[alt=Evidência]').wait_for()
    step(7)
    step(8)
    assert 'abaixo da referência' in page.locator('.paper').inner_text()
    draft = save('rascunho')
    page.get_by_label('Senha para .ip13',exact=False).fill('ExemploTesteLocal')
    with page.expect_download() as encrypted:
        page.get_by_text('Salvar com senha').click()
    locked=Path(temp)/'teste.ip13'
    encrypted.value.save_as(locked)
    assert b'TESTE-123' not in locked.read_bytes()
    page.get_by_label('Abrir rascunho').set_input_files(locked)
    page.wait_for_timeout(450)
    import zipfile
    for kind, suffix in [('Word','docx'),('PDF','pdf')]:
        with page.expect_download(timeout=15000) as result:
            page.get_by_text('Baixar '+kind,exact=True).click()
        target=Path(temp)/('relatorio.'+suffix)
        result.value.save_as(target)
        if suffix=='docx':
            with zipfile.ZipFile(target) as z:
                assert b'TESTE-123' in z.read('word/document.xml')
                assert any(x.startswith('word/media/') for x in z.namelist())
        else:
            import subprocess
            assert b'TESTE-123' in subprocess.check_output(['pdftotext',str(target),'-'])

    step(1)
    profile = save('perfil')
    assert 'TESTE-123' not in profile.read_text()
    assert json.loads(profile.read_text())['fields']['imagem'].startswith('data:image/')

    fill('Empresa emissora','Outra')
    page.get_by_label('Abrir perfil').set_input_files(profile)
    from playwright.sync_api import expect
    expect(page.get_by_label('Empresa emissora',exact=True)).to_have_value('Emissora fictícia')
    step(2)
    fill('Tag','Outra')
    page.get_by_label('Abrir rascunho').set_input_files(draft)
    step(8)
    page.locator('.paper').get_by_text('TESTE-123',exact=False).first.wait_for()
    assert page.locator('.paper img').count()==2
    import subprocess
    pdf = page.pdf(format='A4')
    content = subprocess.check_output(['pdftotext','-','-'],input=pdf).decode()
    assert 'TESTE-123' in content and 'Assinatura do PLH' in content and 'Baixar rascunho' not in content
    print('A4',content.count('\f'))
    page.set_viewport_size(dict(width=390,height=844))
    assert page.evaluate('document.documentElement.scrollWidth <= 390')
    assert not page.evaluate("JSON.stringify([localStorage,sessionStorage]).includes('TESTE-123')")
    print('Network', [s.split('?')[0][:65] for s in requests])
    assert not any('/api/' in url or 'TESTE-123' in url for url in requests)
    page.go_back()
    page.wait_for_timeout(350)
    assert page.url.endswith('/docs/gerador') and not errors,errors
    assert page.evaluate("localStorage.getItem('pocketbase_auth') === null")
    print('Docs guest OK')
