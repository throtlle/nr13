import test from 'node:test'
import assert from 'node:assert/strict'
import {vessel,point,params,equipment,component,shell,head,pipe,boiler,tank,local} from '../src/features/docs/engineering.ts'
import {lock,unlock} from '../src/features/docs/secure.ts'
const sample=(type,values)=>({Equipamento:type,...Object.fromEntries(params[type].map((k,i)=>[k,String(values[i]??'')]))})
const f={...sample(vessel,[.8,1000,1,1000,120,.85,.7,1,.85]),'Volume (m³)':'0,5','Classe do fluido':'C'}
const read='Medida (mm)'
const row={[read]:'7,2',[component]:shell}
const close=(x,y)=>assert.ok(Math.abs(x-y)<1e-6,x+' versus '+y)
test('Classe C, duas escalas e fronteiras sem igualdade',()=>{
 assert.match(equipment(f),/categoria preliminar V/)
 for(const p of [1,2.5,30,100])assert.match(equipment({...f,[params[vessel][0]]:String(p*2)}),/fronteira/)
 assert.match(equipment({...f,[params[vessel][0]]:'0.016'}),/Fora/)
 assert.match(equipment({...f,[params[vessel][0]]:'0.016','Classe do fluido':'A'}),/categoria preliminar III/)
})
test('Duas direções e inversão UG-27',()=>{
 const result=point(f,row,0)
 close(result.limit,5.93096647)
 assert.match(result.lines.join(' '),/1,255459/)
 close(point({...f,'E circunferencial':'0.4'},row,0).limit,6.186722)
})
test('Tampo 2:1',()=>close(point(f,{...row,[component]:head},0).limit,5.906771))
test('Tubo B31.3',()=>close(point(sample('Tubulação',[2,114.3,100,1,1,.4,1.9]),{...row,[component]:pipe},0).limit,3.03392857))
test('Cilindro PG-27',()=>close(point(sample('Caldeira',[1800,800,5000,420,2780,1.5,1200,100,.9,.4,1]),{[read]:'12',[component]:boiler},0).limit,10.933775))
test('Anel API 653',()=>close(point(sample('Tanque metálico',[850,8,20,9,.85,120,.85,0]),{...row,[component]:tank},0).limit,7.105))
test('Valor inválido não libera cálculo',()=>{
 for(const value of ['','0','1.4','-1','1,0.4'])assert.ok(point({...f,'E longitudinal':value},row,0).alerts.length)
 assert.ok(point(f,{...row,[read]:'5.8'},0).alerts.length)
})
test('Perda linear e taxa histórica',()=>{
 const r={[read]:'8.1','Mínima de referência (mm)':'6,6',[local[2]]:'8,6',[local[3]]:'2',[local[4]]:'0,1375'}
 assert.match(point(f,r,0).lines.join(' '),/6 anos/)
 assert.doesNotMatch(point(f,{...r,[local[2]]:'8'},0).lines.join(' '),/anos/)
})
test('Senha e integridade do arquivo',async()=>{
 const data=await (await lock('teste','uma senha fictícia')).arrayBuffer()
 assert.equal(await unlock(data,'uma senha fictícia'),'teste')
 await assert.rejects(unlock(data,'senha errada longa'))
 new Uint8Array(data)[34]^=1
 await assert.rejects(unlock(data,'uma senha fictícia'))
})
test('Inversão por componente desconta a reserva uma vez',()=>{
 const run=(asset,values,method,mm)=>point(sample(asset,values),{[component]:method,[read]:String(mm),'Nominal (mm)':'12'},0)
 const tub=run('Tubulação',[2,114.3,100,1,1,.4,1.9],pipe,2.9)
 close(tub.pressure,200/(114.3-.8))
 close(tub.nominal,12)
 const cal=run('Caldeira',[1800,800,5000,420,2780,1.5,1200,100,.9,.4,1],boiler,10)
 close(cal.pressure,1620/(1200-7.2))
 const anel=run('Tanque metálico',[850,8,20,9,.85,120,.85,0],tank,7)
 close(anel.height,.3+7*120*.85/(4.9*20*.85))
 assert.ok(Number.isNaN(anel.pressure))
})
test('A mínima documental maior prevalece e não gera pressão por si só',()=>{
 const dados={...row,'Mínima de referência (mm)':'8'}
 close(point(f,dados,0).margin,-.8)
 assert.ok(Number.isNaN(point(f,{...dados,[component]:'Memorial externo'},0).pressure))
})
import {reportPoint} from '../src/features/docs/engineering.ts'
test('Relatório não mistura divisões e preserva apenas a comparação documental',()=>{
 const key='Código de projeto e edição'
 const fields={...f,Material:'Aço de aula','Tipo do vaso':'Horizontal',[key]:'ASME VIII-1 · edição 2021','Temperatura de projeto (°C)':'80','Fonte de S e E, edição e tabela':'Referência fictícia do teste'}
 close(reportPoint(fields,row,0).calculated,5.93096647)
 for(const code of ['ASME VIII-2 · edição 2021','ASME VIII-1','ASME I · edição 2021','']){
 const res=reportPoint({...fields,[key]:code},{...row,'Mínima de referência (mm)':'8'},0)
 assert.ok(Number.isNaN(res.pressure)&&Number.isNaN(res.calculated))
 close(res.margin,-.8)
 assert.match(res.lines[0],/suspenso/)
 }
})
test('Na espessura requerida a inversão recupera a condição de projeto',()=>{
 for(const [fields,method,target] of [
  [f,shell,1],[f,head,1],
  [sample('Tubulação',[2,114.3,100,1,.9,.4,1.9]),pipe,2],
  [sample('Caldeira',[1800,800,5000,420,2780,1.5,1200,100,.9,.4,1]),boiler,1.5],
  [sample('Tanque metálico',[850,8,20,9,.85,120,.85,.5]),tank,9]
 ]){
  const input={...row,[component]:method}
  const required=point(fields,input,0).calculated
  const result=point(fields,{...input,[read]:String(required)},0)
  close(method===tank?result.height:result.pressure,target)
 }
})
test('Tampo plano não recebe o cálculo de elipsoidal',()=>{
 const fields={...f,Material:'Aço de aula','Tipo do vaso':'Vertical','Tampo 1':'Elipsoidal 2:1','Tampo 2':'Plano','Código de projeto e edição':'ASME VIII-1 · edição 2021','Temperatura de projeto (°C)':'80','Fonte de S e E, edição e tabela':'Aula'}
 const at=id=>reportPoint(fields,{...row,'ID do ponto':id,[component]:head},0)
 assert.ok(Number.isFinite(at('TE06').pressure))
 assert.ok(Number.isNaN(at('TD06').pressure))
 assert.ok(Number.isNaN(at('P1').pressure))
})

import {dossier,extra,reference,dimensions,geometry} from '../src/features/docs/dossier.ts'
const sampleDossier=()=>{
 const fields={...f,'Material':'Aço para teste','Tipo do vaso':'Horizontal','Código de projeto e edição':'ASME VIII-1 · edição 2021','Temperatura de projeto (°C)':'80','Fonte de S e E, edição e tabela':'Tabela de teste','Tampo 1':'Elipsoidal 2:1','Tampo 2':'Elipsoidal 2:1',[reference[0]]:'2',[reference[1]]:'Fictício'}
 const Pontos=['A06','TE06','TD06'].map((id,i)=>({'ID do ponto':id,[component]:i?head:shell,'Nominal (mm)':'8',[read]:i===2?'6,1':'7,2'}))
 for(const part of ['Costado','Tampo 1','Tampo 2'])fields[part+' · '+extra[1]]='0'
 return {fields,rows:{Pontos}}
}
test('Dimensiona sem inventar leitura ou pressão',()=>{
 const data=sampleDossier()
 data.rows.Pontos=[]
 const d=dossier(data)
 close(d.groups[0].design.calculated,5.93096647)
 close(d.groups[1].design.calculated,5.906771)
 assert.ok(d.groups.every(g=>!g.critical&&Number.isNaN(g.design.pressure)&&!g.design.lines.join('').includes('NaN')))
 assert.equal(d.governing,undefined)
})
test('Reconstituição distingue materiais e exige nova tensão e fonte',()=>{
 const data=sampleDossier()
 data.fields['Tampo 2 · Material']='Outra chapa'
 assert.equal(dossier(data).governing,undefined)
 data.fields['Tampo 2 · S admissível (MPa)']='100'
 assert.equal(dossier(data).governing,undefined)
 data.fields['Tampo 2 · Fonte de S e E, edição e tabela']='Outro certificado'
 const d=dossier(data)
 close(d.groups[1].design.calculated,5.906771)
 close(d.groups[2].design.calculated,1000/(2*100*.85-.2)+1)
})
test('Compara na mesma cota e bloqueia conjunto incompleto',()=>{
 const data=sampleDossier()
 data.fields['Tampo 2 · '+extra[1]]='0,08'
 close(dossier(data).governing.value,2*120*.85*5.1/(1000+.2*5.1)-.08)
 data.fields[reference[0]]='0,85'
 close(dossier(data).governing.value,.85)
 data.fields[reference[1]]=''
 assert.equal(dossier(data).governing,undefined)
 data.fields[reference[1]]='teste'
 data.rows.Pontos[0][read]=''
 assert.equal(dossier(data).governing,undefined)
})
test('Perímetro não substitui diâmetro de cálculo e volume depende dos tampos',()=>{
 const {fields}=sampleDossier()
 fields[geometry[0]]=String(Math.PI*1016)
 fields[geometry[1]]='8'
 fields[geometry[2]]='1000'
 assert.match(dimensions(fields).join(' '),/1,047198 m³/)
 fields['Tampo 2']='Plano'
 assert.equal(dimensions(fields).length,2)
})
test('Cilindro da caldeira exige memória das demais partes',()=>{
 const fields={...sample('Caldeira',[1800,800,5000,420,2780,1.5,1200,100,.9,.4,1]),'Material':'Aço de aula','Código de projeto e edição':'ASME I · edição 2021','Temperatura de projeto (°C)':'200','Fonte de S e E, edição e tabela':'Aula',['Cilindro · '+extra[1]]:'0'}
 const d=dossier({fields,rows:{Pontos:[{'ID do ponto':'P01',[component]:boiler,[read]:'12','Nominal (mm)':'14'}]}})
 close(d.groups[0].design.calculated,10.933775)
 assert.equal(d.governing,undefined)
})
import {invalidateStress,materialSource,geo} from '../src/features/docs/engineering.ts'
test('Alteração de temperatura remove tensão e referência antigas em todas as regiões',()=>{
 const {fields}=sampleDossier()
 fields['Tampo 1 · '+geo[2]]='100'
 fields['Tampo 1 · '+materialSource]='Aula'
 invalidateStress(fields,'Temperatura de projeto (°C)','105',(k,v)=>{fields[k]=v})
 for (const prefix of ['','Tampo 1 · ']){
 assert.equal(fields[prefix+geo[2]],'')
 assert.equal(fields[prefix+materialSource],'')
 }
})

import {nextDate,validity,validityText,checkDates,pressureComparison,rating,working} from '../src/features/docs/inspection.ts'
test('Prazo do parecer depende da conclusão e não libera indiscriminadamente',()=>{
 const f={Início:'2026-03-02',Fim:'2026-03-03','Data de emissão':'2026-03-10',[nextDate]:'2027-02-28'}
 const key='Parecer do profissional habilitado'
 assert.equal(validityText(f),'A definir pelo PLH')
 f[key]='Integridade demonstrada até a próxima inspeção nas condições registradas'
 assert.equal(validityText(f),'28/02/2027')
 assert.deepEqual(checkDates(f),[])
 f[key]='Integridade não demonstrada · manter fora de serviço'
 assert.equal(validityText(f),'Sem liberação para operar')
 assert.ok(checkDates({...f,[validity]:f[nextDate]}).length)
 for(const date of ['2026-02-29',f.Fim,'2025-01-01'])assert.ok(checkDates({...f,[nextDate]:date}).length)
})
test('Compara PMTA de placa e trabalho mesmo sem modelo de cálculo',()=>{
 const f={Equipamento:vessel,[rating]:'1,55',[working]:'0,80'}
 close(pressureComparison(f).margin,.75)
 assert.ok(pressureComparison({...f,[working]:'1,6'}).margin<0)
 assert.equal(pressureComparison({...f,[working]:''}),undefined)
})
