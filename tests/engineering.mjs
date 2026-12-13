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
 const fields={...f,[key]:'ASME VIII-1 · edição 2021','Temperatura de projeto (°C)':'80','Fonte de S e E, edição e tabela':'Referência fictícia do teste'}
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
 const fields={...f,'Tipo do vaso':'Vertical','Tampo 1':'Elipsoidal 2:1','Tampo 2':'Plano','Código de projeto e edição':'ASME VIII-1 · edição 2021','Temperatura de projeto (°C)':'80','Fonte de S e E, edição e tabela':'Aula'}
 const at=id=>reportPoint(fields,{...row,'ID do ponto':id,[component]:head},0)
 assert.ok(Number.isFinite(at('TE06').pressure))
 assert.ok(Number.isNaN(at('TD06').pressure))
 assert.ok(Number.isNaN(at('P1').pressure))
})
