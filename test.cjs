const tasks=require('./docs/tasks'),grade=require('./docs/runner'),assert=require('node:assert/strict')
const solutions=[
 rows=>rows.length>0&&rows.every(([y,a,b])=>y!==a||y===b)&&rows.filter(([y,a,b])=>y===b).length/rows.length>=.9,
 ([q,docs])=>{let best=-Infinity,idx=-1;docs.forEach((d,i)=>{const x=d.reduce((s,v,j)=>s+v*q[j],0)/(Math.hypot(...q)*Math.hypot(...d));if(x>best){best=x;idx=i}});return idx},
 ({message,labels})=>({message,labels:[...labels].sort()}),
 ms=>{let a=ms.filter(x=>Number.isFinite(x)&&x>=0).sort((a,b)=>a-b);return a[Math.ceil(a.length*.95)-1]??null},
 rows=>{const m=new Map();for(const [k,v] of rows)m.set(k,(m.get(k)||0)+Math.round(Number(v)*100));return Object.fromEntries(m)},
 statuses=>{let a=[];for(const x of statuses.slice(0,-1)){if(a.length===3||!(x===429||x>=500&&x<=599))break;a.push(250*2**a.length)}return a}
]
tasks.forEach(([name,,,src,cases],i)=>{
 const starter=Function(src+';return solve')()
 assert(grade(starter,JSON.parse(JSON.stringify(cases))).some(x=>!x.ok),name)
 assert(grade(solutions[i],cases).every(x=>x.ok),name)
 console.log(name,cases.length,'checks passed')
})
