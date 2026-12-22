const tasks=[
['Release gate','A better average hides a regression','Return true only when the candidate gets at least 90% correct and loses no previously correct case. Each row is [expected, old, new]. Empty evaluations must fail closed.',
`function solve(rows) {
  const hits = rows.filter(([y,a,b]) => y === b)
  return hits.length >= rows.length * 0.9
}`,
[[[],false],[[['x','x','x']],true],[Array(9).fill(['a','b','a']).concat([['b','b','a']]),false],[Array(9).fill(['a','b','a']).concat([['b','c','a']]),true],[[['a','b','a'],['a','b','c']],false]],
'Count rows where the old answer was right and the new answer is wrong. What happens with zero rows?','Would you use the same threshold for every class?'],
['Retrieval','The longest vector wins','Given [query, documents], return the index of the highest cosine similarity. Skip zero vectors, return -1 if no comparison is possible and keep the earliest tie. All vectors have equal dimensions.',
`function solve([q, docs]) {
  let best = 0, index = -1
  docs.forEach((d, i) => {
    const score = d.reduce((s,x,j) => s+x*q[j], 0)
    if (score > best) { best = score; index = i }
  })
  return index
}`,
[[[[1,0],[[2,8],[1,0]]],1],[[[1,0],[[0,0],[-1,0]]],1],[[[0,0],[[1,0]]],-1],[[[1,1],[[1,1],[1,1]]],0],[[[0,1],[]],-1]],
'Math.hypot(...v) gives the vector length. A valid best score can be negative.','When could you normalise the vectors ahead of time?'],
['Evaluation','The answer key leaked','Build a model input from {message, expected, labels}. Return a new object containing only message and labels. Sort labels alphabetically without mutating the input. Labels are strings.',
`function solve(ticket) {
  return {...ticket, labels: ticket.labels.sort()}
}`,
[[{message:'ATM',expected:'cash',labels:['card','cash']},{message:'ATM',labels:['card','cash']}],[{message:'',expected:'other',labels:[]},{message:'',labels:[]}],[{message:'hi',labels:['z','a']},{message:'hi',labels:['a','z']}]],
'Copy the labels before sorting and explicitly select the fields sent for inference.','How would you separate a development set from a final holdout?'],
['Observability','A slow request went missing','Return the nearest-rank 95th percentile of non-negative finite latency numbers. Ignore invalid entries. Return null if there are no valid values. Do not mutate the array.',
`function solve(ms) {
  return ms.sort()[Math.floor(ms.length * 0.95)]
}`,
[[[9,100,20],100],[[],null],[Array.from({length:20},(_,i)=>i+1),19],[[null,-1,'7',0],0],[[0,5],5]],
'Sort a filtered copy numerically. A percentile rank starts at 1, an array starts at 0.','Why report cold and warm latency separately?'],
['Analytics','Money disappeared from a CSV','Return total cents by city from [city, decimal string] rows. Inputs have up to two decimals and all sums fit safe integers. Keep refunds and arbitrary city names. Return a plain JSON object.',
`function solve(rows) {
  const totals = {}
  for (const [city, amount] of rows)
    totals[city] = parseInt(amount) * 100
  return totals
}`,
[[[['Pune','1.09'],['Pune','-0.10']],{Pune:99}],[[['A','0.29']],{A:29}],[[],{}],[[['constructor','10']],{constructor:1000}]],
'Round each amount after scaling. Accumulate using a Map or Object.create(null).','What if the input can contain currencies with three fractional digits?'],
['Routing','Retry storms','Return the delays in milliseconds before retries. Retry 429 and 500–599 only. Stop on the first other status, after three retries, or when no responses remain. Start at 250 ms and double each time. Never schedule a retry after the last observed response.',
`function solve(statuses) {
  return statuses.filter(x => x >= 400).map(() => 250)
}`,
[[[429,503,200],[250,500]],[[401,500,200],[]],[[500],[]],[[500,500,500,500,200],[250,500,1000]],[[200,500],[]]],
'Walk the sequence in order. Stop at the first terminal response.','What would you change for a non-idempotent payment request?']
]
if(typeof module!=='undefined')module.exports=tasks
