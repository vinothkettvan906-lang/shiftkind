export const slots=['09 · Sort','12 · Pack','15 · Deliver']
export function plan(rows){
 // Keep one maximum matching per occupied-slot mask.
 const states=new Map([[0,Array(3).fill(null)]])
 for(const {name,available} of rows){
  for(const [mask,current] of [...states]){
   available.forEach((yes,i)=>{
    const next=mask|(1<<i)
    if(yes&&!states.has(next)){
     const copy=current.slice()
     copy[i]=name
     states.set(next,copy)
    }
   })
  }
 }
 const score=a=>a.filter(Boolean).length
 const best=[...states.values()].sort((a,b)=>score(b)-score(a))[0]
 return slots.map((shift,i)=>({shift,assigned:best[i],eligible:rows.filter(r=>r.available[i]).map(r=>r.name)}))
}
export function coverage(){
 return plan([...document.querySelectorAll('#roster tr')].map(tr=>({
  name:tr.cells[0].textContent,available:[...tr.querySelectorAll('input')].map(c=>c.checked)
 })))
}
export function registerActions(actions){
 actions.register({name:'coverage',description:'Read the current maximum coverage schedule with eligible aliases. Null means vacant.',effect:'read',inputSchema:{type:'object',properties:{},additionalProperties:false},execute:coverage})
}
