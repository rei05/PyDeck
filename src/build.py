"""Build standalone files, without network access, on Python 3.12 or later."""
import base64, gzip, json, tarfile, hashlib, html, runpy
from pathlib import Path
from questions import bank,chapters,official
from lessons import read_lessons
from labs import labs
src=Path(__file__).resolve().parent
root=src.parent
out=root/'dist'
out.mkdir(exist_ok=True)
vendor=root/'vendor'
read=lambda p:p.read_text(encoding='utf-8')
def js(x):
    return json.dumps(x,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
def b64(x):
    return base64.b64encode(x).decode('ascii')
def load(lib):
    path=vendor/(lib+'.tgz')
    if not path.is_file():path=root/(lib+'.tgz')
    arc=tarfile.open(path)
    return lambda file:arc.extractfile('package/'+file).read()
py=load('pyodide')
cm=load('codemirror')
def make_worker():
    files={key:b64(py(key)) for key in ['python_stdlib.zip','pyodide.asm.wasm','pyodide-lock.json']}
    w=read(src/'worker.js').replace('__PACKAGE__',js(files))
    w=w.replace('__RUNNER__',js(read(src/'runner.py')))
    w=w.replace('__TERMINAL__',js(read(src/'terminal.py')))
    w=w.replace('__PYODIDE__','\n'.join(py(name).decode() for name in ['pyodide.asm.js','pyodide.js']))
    return b64(gzip.compress(w.encode(),compresslevel=3,mtime=0))
def build():
    lessons=read_lessons()
    if set(lessons)!={q['id'] for q in bank}:
        raise ValueError('Each question must have exactly one lesson')
    for q in bank:
        assert len(q['tests'])>=5
        q['lesson']=lessons[q['id']]
        if q['id'] in labs:
            q['lab']=labs[q['id']]
    info='Pyodide 0.27.7 — https://github.com/pyodide/pyodide/tree/0.27.7\n'+read(vendor/'Pyodide-LICENSE.txt')+'\nCPython 3.12.7 — https://github.com/python/cpython/tree/v3.12.7\n'+read(vendor/'Python-LICENSE.txt')+'\nCodeMirror 5.65.18 — https://codemirror.net/5/\n'+cm('LICENSE').decode()
    editor='\n'.join(cm(f).decode() for f in ['lib/codemirror.js','mode/python/python.js','addon/selection/active-line.js','addon/edit/matchbrackets.js','addon/edit/closebrackets.js','addon/runmode/runmode.js'])
    page=read(src/'index.html')
    app=read(src/'terminal.js')+'\n'+read(src/'app.js')
    css=cm('lib/codemirror.css').decode()+'\n'+read(src/'styles.css')+'\n'+read(src/'terminal.css')
    for k,v in dict(CSS=css,EDITOR=editor.replace('</script','<\\/script'),LICENSES=html.escape(info),QUESTIONS=js(bank),CHAPTERS=js(chapters),WEIGHTS=js(official),APP=app,RUNTIME=make_worker()).items():
        page=page.replace('%%'+k+'%%',v)
    (out/'PyDeck.html').write_text(page,encoding='utf-8')
    print('app:',len(page),'characters')
    if (src/'book.py').exists():
        runpy.run_path(str(src/'book.py'))
if __name__=='__main__':build()
