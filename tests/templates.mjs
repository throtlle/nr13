import { test } from 'node:test'
import assert from 'node:assert/strict'
import { templateFields,parseTemplate } from '../src/features/docs/templates.ts'

for(const [asset,key] of Object.entries({'Vaso de pressão':'Tampo 2',Caldeira:'Tipo construtivo',Tubulação:'Diâmetro e classe de linha','Tanque metálico':'Anéis e geometria','Válvula de segurança':'Tipo de válvula'})){
 test('Modelo seletivo e sem resultados · '+asset,()=>{
  const f={Equipamento:asset,[key]:'Opção A',Cliente:'Não marcado',Tag:'X','Nº de série':'Z','Data de emissão':'2026-01-15','ART / documento de responsabilidade':'123','Nº do certificado':'54','Nº do relatório':'100','Foto da válvula':'img',Recebida:'30','Final 1':'29','Medida (mm)':'8','PMTA de placa (MPa)':'1',Disposição:'Aprovada',pdf:'anexo'}
  const expected={Equipamento:asset,[key]:'Opção A'}
  assert.deepEqual(templateFields(f,Object.keys(f).filter(k=>k!=='Cliente')),expected)
  const fromStorage=parseTemplate(JSON.stringify({format:'modelo-ip-1',name:'A',fields:f,rows:{Pontos:[{id:'x'}]}}))
  assert.deepEqual(fromStorage,{name:'A',fields:{...expected,Cliente:'Não marcado'}})
 })
}
test('Ignora tipos e imagens inválidos na biblioteca',()=>{
 for(const fields of [{Equipamento:'constructor'},{Equipamento:'Tubulação',Modelo:'A',imagem:'https://example.com/1'}]){
   assert.throws(()=>parseTemplate(JSON.stringify({format:'modelo-ip-1',name:'B',fields})))
 }
})
