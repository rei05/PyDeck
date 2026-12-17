// Bundled offline runtime. All fetches resolve from in-memory distribution files.
const files = __PACKAGE__;
const indexURL='https://pydeck.invalid/bundle/'
function bytes(s) {
    let t=atob(s), a=new Uint8Array(t.length)
    for(let i=0;i<t.length;i++)a[i]=t.charCodeAt(i)
    return a
}
function asset(url){
    const name=url.slice(indexURL.length)
    if(!url.startsWith(indexURL)||!Object.prototype.hasOwnProperty.call(files,name))throw Error('Offline: '+url)
    return bytes(files[name])
}
self.fetch=async arg=>{
    const url=String(arg.url||arg)
    return new Response(asset(url),{headers:{'Content-Type': url.endsWith('.wasm')?'application/wasm':url.endsWith('.json')?'application/json':'application/octet-stream'}})
}
// The asm loader is already inlined. Supply its preloaded filesystem here
// because this Pyodide release would otherwise use XMLHttpRequest for it.
self.importScripts=url=>{
    if(url!==indexURL+'pyodide.asm.js')throw Error('Offline: '+url)
    self.__pyodide_module.getPreloadedPackage=path=>asset(path).buffer
}
__PYODIDE__
;(async()=>{
    const py=await loadPyodide({indexURL,fullStdLib:false,stdout:()=>{},stderr:()=>{}})
    const version=py.runPython('import sys\nsys.version.split()[0]')
    if(version!==__PYTHON_VERSION__)throw Error('Unexpected Python version: '+version)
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
    self.postMessage({ready:true,version})
})().catch(err=>self.postMessage({error:String(err)}))
