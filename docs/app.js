const el=id=>document.getElementById(id)
const key='fieldwork-v1'
let log={},id=0,job,timer
try{
  const saved=JSON.parse(localStorage.getItem(key))
  tasks.forEach((_,i)=>{
    const entry=saved?.[i]
    if(typeof entry?.src==='string' && typeof entry.notes==='string'){
      log[i]={src:entry.src,notes:entry.notes,passed:entry.passed===true,
        attempts:Number.isSafeInteger(entry.attempts)?entry.attempts:0}
    }
  })
}catch{}
function stop(){
  clearTimeout(timer)
  if(job)job.terminate()
  job=null
  el('run').disabled=false
}
function save(){
  try{localStorage.setItem(key,JSON.stringify(log))}catch{el('status').textContent='Storage unavailable. Export your work.'}
  el('count').textContent=tasks.filter((_,i)=>log[i]?.passed).length+' / '+tasks.length+' SOLVED'
  Array.from(el('tabs').children).forEach((b,i)=>{
    b.textContent=(log[i]?.passed?'✓ ':i+1+'  ')+tasks[i][0]
    b.className=id===i?'active':''
  })
}
function select(i){
  stop()
  id=i
  const [topic,title,spec,src,,hint,follow]=tasks[i]
  log[i]??={src,notes:'',attempts:0}
  for(const [k,v] of Object.entries({topic,title,spec,hint,follow,status:'',results:''}))el(k).textContent=v
  el('editor').value=log[i].src
  el('notes').value=log[i].notes
  save()
}
tasks.forEach((_,i)=>{const b=document.createElement('button');b.onclick=()=>select(i);el('tabs').append(b)})
el('editor').oninput=()=>{
  stop()
  Object.assign(log[id],{src:el('editor').value,passed:false})
  el('results').replaceChildren()
  el('status').textContent=''
  save()
}
el('notes').oninput=()=>{log[id].notes=el('notes').value;save()}
el('reset').onclick=()=>{
  if(confirm('Restore starter code for this task?')){el('editor').value=tasks[id][3];el('editor').oninput()}
}
el('run').onclick=()=>{
  stop()
  el('results').replaceChildren()
  log[id].attempts++
  save()
  if(log[id].src.length>50000){
    el('status').textContent='Limit your solution to 50,000 characters.'
    return
  }
  const code=log[id].src+'\n;postMessage(('+grade.toString()+')(solve,'+JSON.stringify(tasks[id][4])+'))'
  const url=URL.createObjectURL(new Blob([code],{type:'text/javascript'}))
  try{job=new Worker(url)}catch(e){el('status').textContent=e.message;return}finally{URL.revokeObjectURL(url)}
  el('run').disabled=true
  el('status').textContent='Testing…'
  timer=setTimeout(()=>{stop();el('status').textContent='Timeout · check your loop'},2000)
  job.onerror=e=>{stop();el('status').textContent=e.message}
  job.onmessage=e=>{
    stop()
    const rows=e.data
    if(!Array.isArray(rows)||rows.length!==tasks[id][4].length||rows.some(r=>
      typeof r?.ok!=='boolean'||!['before','want','got'].every(k=>typeof r[k]==='string'))){el('status').textContent='Unexpected result';return}
    const passed=rows.filter(r=>r.ok).length
    log[id].passed=passed===rows.length
    save()
    el('status').textContent=passed+' / '+rows.length+' passed'
    rows.forEach(({ok,before,want,got},i)=>{
      const d=document.createElement('details'),s=document.createElement('summary'),p=document.createElement('pre')
      d.className=ok?'ok':''
      d.open=!ok
      s.textContent=(ok?'Pass':'Fail')+' · case '+(i+1)
      p.textContent='Input     '+before+'\nExpected  '+want+'\nReceived  '+got
      d.append(s,p);el('results').append(d)
    })
  }
}
el('download').onclick=()=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([JSON.stringify(log,null,2)],{type:'application/json'}))
  a.download='fieldwork.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
select(0)
