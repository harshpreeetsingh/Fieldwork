function grade(fn,cases){
  const canon=x=>JSON.stringify(x,(_,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.entries(v).sort(([a],[b])=>a.localeCompare(b))):v)
  return cases.map(([input,want])=>{
    const before=JSON.stringify(input)
    try{
      const got=fn(input)
      const changed=before!==JSON.stringify(input)
      return {ok:!changed&&canon(got)===canon(want),before,want:canon(want),got:changed?'Input mutated':String(canon(got)).slice(0,200)}
    }catch(e){return {ok:false,before,want:canon(want),got:String(e)}}
  })
}
if(typeof module!=='undefined')module.exports=grade
