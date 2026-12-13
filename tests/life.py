"""Confere os cenários da p. 81 e as barreiras de cálculo no laboratório."""
from playwright.sync_api import sync_playwright
from pathlib import Path
from tempfile import TemporaryDirectory
import os,subprocess
base=os.getenv('DOCS_TEST_URL','http://127.0.0.1:4176')
with sync_playwright() as pw, TemporaryDirectory() as tmp:
    out=Path(os.getenv('DOCS_TEST_OUTPUT',tmp))
    b=pw.chromium.launch(executable_path='/usr/bin/chromium')
    tab=b.new_page(viewport={'width':375,'height':880})
    tab.set_default_timeout(6500)
    errors=[]
    tab.on('pageerror',lambda e:errors.append(str(e)))
    tab.route('**/*',lambda r:r.continue_() if r.request.url.startswith(base+'/') else r.abort())
    if base.startswith('file:'):
        tab.set_content(Path(base.removeprefix('file://')).read_text(),timeout=30000)
    else:
        tab.goto(base+'/docs')
    def click(text):tab.get_by_text(text,exact=True).first.click()
    def check_width():assert tab.evaluate('document.documentElement.scrollWidth<=innerWidth')
    for i,(asset,limit,wall,rate) in enumerate([
        ('vasos',600/101.4+.5,8.4,.2),('caldeiras',1600/198.8+1,11.7,.3),
        ('tubulacoes',4*168.3/(2*101.6)+1,5.5,.2),('tanques',4.9*20*9.7*.9/119+.5,9,.2)]):
        tab.locator('article a').filter(has_text='Iniciar simulação').nth(i).click()
        click('Simular tamanho e vida remanescente')
        check_width()
        if i==0:
            tab.get_by_label('Temperatura de projeto (°C)').fill('90')
            assert tab.get_by_text('Planejar exames',exact=True).is_disabled()
            tab.get_by_label('Temperatura de projeto (°C)').fill('80')
            tab.get_by_label('S admissível na temperatura (MPa)').fill('120')
        click('Planejar exames')
        tab.get_by_label('Campanhas comparáveis').select_option(index=1)
        click('Exame visual e ultrassom de espessura')
        click('Calcular tendência')
        check_width()
        val=f'{(wall-limit)/rate:.6f}'.rstrip('0').replace('.',',')
        assert val in tab.locator('.paper:visible').inner_text()
        tab.get_by_text('Integrar a projeção' if i==1 else 'Documentar a tendência',exact=False).first.click()
        click('Montar relatório')
        path=out/('integridade-'+asset+'.pdf')
        with tab.expect_download() as event:click('Baixar PDF de integridade')
        event.value.save_as(path)
        pdf=subprocess.check_output(['pdftotext',str(path),'-']).decode()
        assert val in pdf and 'SEM VALIDADE' in pdf
        if i==1:assert '13.4.4.6' in pdf
        click('Voltar')
        click('Voltar')
        click('Indicação de trinca')
        click('Exame superficial e dimensionamento volumétrico qualificado')
        click('Calcular tendência')
        assert 'Projeção linear' not in tab.locator('.paper:visible').inner_text()
        tab.locator('.workspace-docs a').first.click()
        print(asset,val,'OK',flush=True)
    assert not errors,errors
    b.close()
