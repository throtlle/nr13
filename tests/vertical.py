import os
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium')
 p=b.new_page(viewport={'width':390,'height':850})
 p.set_default_timeout(4000)
 p.goto(os.getenv('DOCS_TEST_URL','http://127.0.0.1:4176')+'/docs/gerador?modo=guiado')
 def select(k,v):p.get_by_label(k,exact=True).first.select_option(v)
 select('Equipamento','Vaso de pressão')
 select('Mais detalhes','3')
 select('Opções · Tipo do vaso','Vertical')
 select('Tampo 1','Elipsoidal 2:1')
 select('Tampo 2','Elipsoidal 2:1')
 select('Mais detalhes','5')
 p.get_by_text('Confirmei costado',exact=False).click()
 p.get_by_text('Adicionar 34 locais',exact=False).click()
 assert p.locator('input[aria-label^="Leitura rápida"]').count()==34
 assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
 for i in [1,17,26]:p.get_by_label('Leitura rápida '+str(i),exact=True).fill('7,2')
 select('Mais detalhes','8')
 assert p.locator('article.paper svg circle[r="15"]').count()==3
 assert 'Tampo superior' in p.locator('article.paper').inner_text()
 assert 'Tampo inferior' in p.locator('article.paper').inner_text()
 print('Vertical 3/34 OK')
