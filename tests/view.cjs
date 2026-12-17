const {chromium}=require('playwright')
const {pathToFileURL}=require('url'),path=require('path')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
  const page=await b.newPage({offline:true})
  page.on('console',m=>console.log(m.type(),m.text().slice(0,300)))
  page.on('pageerror',e=>console.log('error',e.message.slice(0,300)))
  await page.goto(pathToFileURL(path.resolve('dist/PyDeck.html')).href)
  for(let [width,height] of [[1440,900],[1280,720],[1920,1080]]){
    await page.setViewportSize({width,height})
    await page.waitForTimeout(180)
    await page.screenshot({path:'view'+width+'.png',fullPage:true})
  }
 }finally{await b.close()}
})()
