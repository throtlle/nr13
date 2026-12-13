"""Example, control of absent measurements and separate offline files."""
import os, subprocess, zipfile
from pathlib import Path
from tempfile import TemporaryDirectory
from playwright.sync_api import sync_playwright

base=os.getenv('DOCS_TEST_URL','http://127.0.0.1:4176')
with TemporaryDirectory() as tmp,sync_playwright() as pw:
    folder=Path(os.getenv('DOCS_TEST_OUTPUT',tmp))
    b=pw.chromium.launch(executable_path='/usr/bin/chromium')
    p=b.new_page(viewport={'width':390,'height':860})
    p.set_default_timeout(9000)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.route('**/*',lambda r:r.continue_() if r.request.url.startswith(base+'/') else r.abort())
    if base.startswith('file:'):
        p.set_content(Path(base.removeprefix('file://')).read_text(),timeout=30000)
    else:p.goto(base+'/docs')
    p.get_by_text('Ver prontuário calculado · VP-034',exact=False).click()
    summary=p.get_by_test_id('pressure-summary')
    print(summary.inner_text())
    assert '1,504739' in summary.inner_text() and 'Tampo 2' in summary.inner_text()
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
    def change(v):p.get_by_label('TD06 · Tampo 2 (mm)').fill(v)
    change('6,4')
    assert 'Tampo 1' in summary.inner_text()
    change('')
    assert 'Aguardando dados' in summary.inner_text()
    p.get_by_text('Restaurar exemplo').click()
    for name,ext in [('PDF','pdf'),('Word','docx')]:
        with p.expect_download() as dl:p.get_by_text('Baixar prontuário em '+name,exact=True).click()
        path=folder/('Prontuario-VP034.'+ext)
        dl.value.save_as(path)
        if ext=='pdf':
            text=subprocess.check_output(['pdftotext',str(path),'-']).decode()
            assert all(k in text for k in ['UG-27','UG-32','1,504739','Costado','Tampo 1','Tampo 2','SA-516','TD06','SEM VALIDADE','13.5.1.6'])
            assert 'NaN' not in text and 'undefined' not in text
        else:assert zipfile.is_zipfile(path)
    assert not errors,errors
    print('Prontuário VP-034 OK')
    b.close()
