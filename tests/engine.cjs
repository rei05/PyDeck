const {chromium}=require('playwright')
const {pathToFileURL}=require('url')
const path=require('path')
;(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true})
 try{
  const page=await b.newPage({offline:true})
  page.on('console',m=>console.log(m.type(),m.text().slice(0,500)))
  page.on('pageerror',e=>console.log('error',e.message.slice(0,300)))
  await page.goto(pathToFileURL(path.resolve('dist/PyDeck.html')).href)
  let result=await page.evaluate(async ()=>{
    const w=new Worker(await runtimeURL())
    return new Promise(resolve=>{
     let i=0,bad=[],count=0,compatible=[],compatibilityErrors=[]
     const questions=[...BANK,...Object.values(PREVIOUS)]
     const exercises=questions.flatMap(q=>[
       {code:q.solution,cases:q.tests.map(([x,y])=>[x+'\n',y])},
       {code:q.lesson.code,cases:[[q.lesson.stdin?q.lesson.stdin+'\n':'',q.lesson.output]]}
     ])
     const comparisons=Object.values(PREVIOUS).map(q=>({
       id:q.id,code:q.solution,cases:BANK[q.id-1].tests.map(([x,y])=>[x+'\n',y])
     }))
     const tasks=[...exercises,...comparisons]
     const to=setTimeout(()=>resolve("timeout"),40000)
     w.onerror=e=>resolve('worker: '+e.message)
     w.onmessage=({data})=>{
      if(data.error)return resolve('worker error: '+data.error.slice(0,1500))
      if(data.ready&&data.version!=='3.9.5')return resolve('wrong Python version: '+data.version)
      if(data.results){
        if(i<=exercises.length){
          count+=data.results.length
          let fail=data.results.find(r=>r.state!=='AC')
          if(fail)bad.push([questions[Math.ceil(i/2)-1].id,i%2?'solution':'lesson',fail])
        }else{
          const task=tasks[i-1]
          const passed=data.results.length===task.cases.length&&data.results.every(r=>r.state==='AC')
          if(passed)compatible.push(task.id)
          if(passed!==COMPATIBLE_UPDATES.has(task.id))compatibilityErrors.push(task.id)
        }
      }
     if(i===tasks.length){clearTimeout(to);w.terminate();resolve({i,count,bad,expected:exercises.reduce((n,t)=>n+t.cases.length,0),questions:questions.length,compatible,compatibilityErrors});return}
      w.postMessage(tasks[i++])
     }
    })
  })
  console.log(JSON.stringify(result).slice(0,2400))
  if(result.questions!==145 || result.i!==335 || result.bad.length || result.count!==result.expected ||
     result.compatible.length!==28 || result.compatibilityErrors.length)process.exitCode=1
 }finally{await b.close()}
})().catch(e=>{console.error(String(e).slice(0,800));process.exitCode=1})
