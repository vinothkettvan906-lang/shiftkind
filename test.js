import {plan,registerActions} from './site-actions.js'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const read=f=>JSON.parse(fs.readFileSync(f))
const manifest=read('agent-manifest.json'),n=manifest.networks[0],graph=read(n.hocon)
assert.equal(graph.tools[0].name,n.front_man)
assert.equal(graph.tools[0].tools[0],graph.tools[1].name)
registerActions({register:a=>assert.ok(manifest.actions.agentTools.includes(a.name))})
for(let bits=0;bits<4096;bits++){
 const rows=[0,1,2,3].map(i=>({name:'v'+i,available:[0,1,2].map(j=>bits>>(3*i+j)&1)}))
 const result=plan(rows),names=result.map(s=>s.assigned).filter(Boolean)
 assert.ok(result.every(s=>!s.assigned||s.eligible.includes(s.assigned)))
 assert.equal(new Set(names).size,names.length)
 function optimum(i,left){
  if(i===3)return 0
  return Math.max(optimum(i+1,left),...left.filter(r=>r.available[i]).map(r=>1+optimum(i+1,left.filter(x=>x!==r))))
 }
 assert.equal(names.length,optimum(0,rows))
}
