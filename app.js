import {coverage,slots} from './site-actions.js'
const el=id=>document.getElementById(id)
function render(){
 const shifts=coverage(),open=shifts.filter(s=>!s.assigned)
 el('total').textContent=(3-open.length)+' of 3 covered'
 el('result').innerHTML=shifts.map(s=>`<p>${s.shift}<b>${s.assigned||'Open'}</b></p>`).join('')
 el('note').textContent=open.length?'Help wanted for '+open.map(s=>s.shift).join(', ')+'. Can you join us?':'All set. Nobody is double-booked.'
}
function setup(masks){
 el('roster').innerHTML=['Ari','Bo','Dee','Kai'].map((name,i)=>`<tr><th>${name}</th>${slots.map((s,j)=>`<td><input type="checkbox" aria-label="${name} ${s}" ${masks[i]&(1<<j)?'checked':''}></td>`).join('')}</tr>`).join('')
 render()
}
el('roster').onchange=render
el('reset').onclick=()=>setup([3,1,4,2])
el('gap').onclick=()=>setup([3,1,0,2])
el('reset').click()
try{
 const {boot}=await import('./runtime/index.js')
 await boot('#agent-app',{originUrl:new URL('./',import.meta.url).href,sandboxWorkerUrl:new URL('./runtime/sandbox-worker.js',import.meta.url).href})
 el('status').textContent=''
}catch(e){el('status').textContent='Chat unavailable. '+e.message}
