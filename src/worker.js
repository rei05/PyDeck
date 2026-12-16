// Bundled offline runtime. All fetches resolve from in-memory distribution files.
const files = __PACKAGE__;
function bytes(s) {
    let t=atob(s), a=new Uint8Array(t.length)
    for(let i=0;i<t.length;i++)a[i]=t.charCodeAt(i)
    return a
}
self.fetch=async arg=>{
    let f=String(arg.url||arg).split('/').pop()
    if(!Object.prototype.hasOwnProperty.call(files,f))throw Error('Offline')
    return new Response(bytes(files[f]),{headers:{'Content-Type': f.endsWith('.wasm')?'application/wasm':f.endsWith('.json')?'application/json':'application/zip'}})
}
__PYODIDE__
;(async()=>{
    const py=await loadPyodide({indexURL:'https://pydeck.invalid/bundle/',stdout:()=>{},stderr:()=>{}})
    py.runPython(__RUNNER__)
    const run=py.globals.get('judge')
    let terminal
    self.onmessage=({data})=>{
        try {
            if(data.op){
                if(data.op==='init'){
                    py.runPython(__TERMINAL__)
                    py.globals.set('_config',JSON.stringify(data.config))
                    terminal=py.runPython('Terminal(json.loads(_config)).handle')
                }
                self.postMessage({terminal:JSON.parse(terminal(data.op,data.value||''))})
                return
            }
            self.postMessage({results: JSON.parse(run(data.code, JSON.stringify(data.cases)))})
        } catch(err) {
            self.postMessage({error:String(err)})
        }
    }
    self.postMessage({ready:true})
})().catch(err=>self.postMessage({error:String(err)}))
