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
     let i=0,bad=[],count=0
     const to=setTimeout(()=>resolve("timeout"),20000)
     w.onerror=e=>resolve('worker: '+e.message)
     w.onmessage=({data})=>{
      if(data.error)return resolve('worker error: '+data.error.slice(0,1500))
      if(data.results){
        count+=data.results.length
        let fail=data.results.find(r=>r.state!=='AC')
        if(fail)bad.push([i,fail])
      }
      if(i===BANK.length){clearTimeout(to);w.terminate();resolve({i,count,bad});return}
      let q=BANK[i++]
      w.postMessage({code:q.solution,cases:q.tests.map(([x,y])=>[x+'\n',y])})
     }
    })
  })
  console.log(JSON.stringify(result).slice(0,2400))
  if(!result.i || result.bad.length || result.count!==510)process.exitCode=1
 }finally{await b.close()}
})().catch(e=>{console.error(String(e).slice(0,800));process.exitCode=1})
