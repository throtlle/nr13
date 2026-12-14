"""Percursos sem conta com dados fictícios, usando o build servido em DOCS_TEST_URL."""
import os
import subprocess
from pathlib import Path
from tempfile import TemporaryDirectory
from playwright.sync_api import sync_playwright

base = os.getenv('DOCS_TEST_URL', 'http://127.0.0.1:4176')
url = base if base.startswith('file:') else base + '/docs'
cases = [('V-101', 0, '13.5.4.11'), ('CB-04', 1, '13.4.4.12'), ('L-204', 0, '13.6.2.5'), ('TK-07', 1, '13.7.3.4')]

with sync_playwright() as pw, TemporaryDirectory() as tmp:
    out = Path(os.getenv('DOCS_TEST_OUTPUT',tmp))
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium')
    page = browser.new_page(viewport={'width':1360,'height':920})
    page.set_default_timeout(6500)
    errors, requests = [], []
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('request',lambda r:requests.append(r.url) if r.url.startswith('http') else None)
    page.route('**/*',lambda r:r.continue_() if r.request.url.startswith(base) or r.request.url.startswith('file:') else r.abort())
    if base.startswith('file:'):
        page.set_content(Path(base.removeprefix('file://')).read_text(), timeout=30000)

    else:
        page.goto(url)
    def click(name):
        page.get_by_text(name,exact=True).first.click()
    def download(text):
        with page.expect_download(timeout=14000) as event:
            click(text)
        path=out/event.value.suggested_filename
        event.value.save_as(path)
        return subprocess.check_output(['pdftotext',str(path),'-']).decode()
    def fits():
        assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth'), page.url
    page.get_by_text('Simulador de inspeção',exact=True).wait_for()
    page.screenshot(path=out/'plataforma.png')
    book=download('Apostila em PDF Edição 04')
    assert all(word in book for word in ['V-101','Onde medir em cada tampo?', 'Ficha dos dois tampos','Confira as 34 leituras em mm'])
    for i,(tag,_,item) in enumerate(cases+[('VS',0,'13.3.6')]):
        page.set_viewport_size(dict(width=375 if i in (1,4) else 1360,height=900))
        for idx in range(3):
            fits()
            page.locator('article a').filter(has_text='Iniciar simulação').nth(i).click()
            if i<4:click('Três missões guiadas')
            opts=page.locator('section button[aria-pressed]')
            opts.nth(idx).click()
            click('Começar inspeção')
            for step,button in enumerate(['Verificar instrumento','Ir para medições','Comparar','Confirmar achado','Emitir parecer','Definir ações','Gerar relatório'],1):
                fits()
                for c in page.get_by_role('checkbox').all():c.check()
                go=page.get_by_role('button',name=button,exact=True)
                if step==3:
                    assert go.is_disabled()
                    fill='Carregar leituras da bancada' if i==4 else 'Carregar leituras do caso'
                    click(fill)
                    page.locator('input[id^=ut-]').first.fill('-1')
                    assert go.is_disabled()
                    click(fill)
                    if idx==0:page.screenshot(path=out/(tag+'-mapa.png'))
                else:
                    count=opts.count()
                    answer=(-(step+idx))%count
                    opts.nth((answer+1)%count).click()
                    assert go.is_disabled()
                    opts.nth(answer).click()
                go.click()
            fits()
            pdf=download('Baixar PDF da simulação')
            assert all('SEM VALIDADE TÉCNICA' in p for p in pdf.split('\f') if p.strip())
            assert all(t in pdf for t in (item,tag,'Plano de ação','Confirmação e parecer')),pdf
            click('Trocar equipamento')
            print(tag,idx+1,'OK',flush=True)
    page.on('dialog',lambda d:d.accept())
    for kind,(_,_,ref) in zip(['Vaso de pressão','Caldeira','Tubulação','Tanque metálico'],cases):
        click('Criar relatório')
        assert page.get_by_label('Tag',exact=True).count()==0
        section=page.locator('.workspace-docs section')
        section.locator('select').first.select_option(label=kind)
        section.locator('select').nth(1).select_option(label='Periódica')
        section.locator('input[type=file]').last.set_input_files('public/og-image.png')
        page.locator('img[alt=Logotipo]').wait_for()
        vals={'Pressão local de trabalho (MPa)':'0,8','PMTA de placa (MPa)':'1,55','Ano':'2019','Código de projeto e edição':'Código de aula · edição 2019','Volume (m³)':'1','Nominal (mm)':'8','Leitura anterior (mm)':'6,6','Intervalo comparável (anos)':'2','Taxa histórica validada (mm/ano)':'0,25','Posição X (%)':'30','Posição Y (%)':'50','Instrumento / ID':'UT-01','ID / série':'UT-01','Medida (mm)':'6,20','Mínima de referência (mm)':'6,40','Empresa emissora':'Emissora teste','CNPJ da emissora':'11.222.333/0001-81','Cliente':'Cliente teste','CNPJ do cliente':'04.252.011/0001-10','Tag':'VP-900','Responsável técnico':'RT Exemplo','Signatários e funções':'Técnico A\nTécnico B'}
        for i in range(1,8):
            if i==2:
                page.get_by_label('Foto geral do equipamento',exact=False).set_input_files('public/og-image.png')
                page.locator('img[alt="Foto geral do equipamento"]').wait_for()
                section.locator('input[type=file]').last.set_input_files('public/og-image.png')
            if i==3:
                page.get_by_label('Disponível · Prontuário',exact=True).select_option('Não')
                if kind=='Vaso de pressão':
                    for name,value in [('Tampo 1','Elipsoidal 2:1'),('Tampo 2','Elipsoidal 2:1'),('Classe do fluido','C')]:
                        page.get_by_label(name,exact=True).last.select_option(value)
            if i==4:
                page.get_by_label('Medição de espessura realizada?',exact=True).select_option('Sim')
                click('+ Adicionar instrumento')
            if i==5:
                click('+ Adicionar ponto')
                page.get_by_label('Instrumento / ID',exact=True).select_option('UT-01')
            if i==6 and kind=='Caldeira':
                click('+ Adicionar foto')
                section.locator('input[type=file]').last.set_input_files('public/og-image.png')
                page.locator('img[alt=Evidência]').wait_for()
            fits()
            for field in section.locator('input[type=text]:visible,textarea:visible,input[type=date]:visible').all():
                label=field.get_attribute('aria-label')
                if field.get_attribute('type')=='date':
                    field.fill({'Início':'2026-05-12','Data de emissão':'2026-05-18','Data prevista da próxima inspeção':'2027-05-15','Validade do parecer até':'2027-05-10'}.get(label,'2026-05-15'))
                else:field.fill(vals.get(label,'EXEMPLO'))
            click('Próxima')
        page.locator('.paper').wait_for()
        fits()
        assert 'MINUTA' in page.locator('.paper').inner_text()
        assert page.get_by_text('Corrigir →',exact=False).count()==0,section.inner_text()[:900]
        page.get_by_role('checkbox',name='Confirmo a revisão',exact=False).check()
        pdf=download('Baixar PDF')
        assert all(label in pdf for label in [*vals['Signatários e funções'].splitlines(),'VP-900','11.222.333/0001-81','04.252.011/0001-10','PARA ASSINATURA',ref,'UT-01','abaixo da referência'])
        assert 'MINUTA' not in pdf and 'V-101' not in pdf
        pages=[t for t in pdf.split('\f') if t.strip()]
        for sheet in [pages[0],pages[-1]]:
            assert all(d in sheet for d in ['12/05/2026','15/05/2026','18/05/2026','15/05/2027','10/05/2027']),sheet
        assert 'Assinatura do PLH' in pages[-1]
        page.get_by_label('Mais detalhes').select_option('2')
        page.get_by_label('Tag',exact=True).fill('VP-901')
        click('Prévia')
        assert 'MINUTA' in page.locator('.paper').inner_text()
        print(kind,'profissional OK')
        click('Sair do gerador')
    assert not errors,errors
    assert not any('/api/' in r or 'VP-90' in r for r in requests)
    if base.startswith('file:'):
        assert not requests,requests
    print('Professional PDF OK')
    browser.close()
