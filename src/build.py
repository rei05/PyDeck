"""Build standalone files, without network access, on Python 3.9 or later."""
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
pyodide_version='0.19.1'
python_version='3.9.5'
# Revision 1 answers that still pass revision 2, including the old terminal steps.
# tests/engine.cjs and tests/revisions.cjs verify this policy in the embedded runtime.
compatible_updates = [1, 3, 4, 5, 14, 18, 19, 22, 32, 34, 35, 38, 40, 41,
                      61, 63, 67, 70, 71, 79, 89, 90, 93, 94, 96, 98, 99, 100]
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
    assets={}
    for line in read(vendor/'pyodide.sha256').splitlines():
        digest,filename=line.split()
        data=py(filename)
        if hashlib.sha256(data).hexdigest()!=digest:
            raise ValueError(f'Unexpected Pyodide asset: {filename}')
        assets[filename]=data
    scripts='\n'.join(assets.pop(name).decode() for name in ['pyodide.asm.js','pyodide.js'])
    files={name:b64(data) for name,data in assets.items()}
    w=read(src/'worker.js').replace('__PACKAGE__',js(files))
    w=w.replace('__PYTHON_VERSION__',js(python_version))
    w=w.replace('__RUNNER__',js(read(src/'runner.py')))
    w=w.replace('__TERMINAL__',js(read(src/'terminal.py')))
    w=w.replace('__PYODIDE__',scripts)
    return b64(gzip.compress(w.encode(),compresslevel=3,mtime=0))
def build():
    lessons=read_lessons()
    previous=json.loads(read(src/'questions-v1.json'))
    assert set(compatible_updates)<=set(map(int,previous))
    if set(lessons)!={q['id'] for q in bank}:
        raise ValueError('Each question must have exactly one lesson')
    for q in bank:
        assert len(q['tests'])>=5
        q['revision']=2 if str(q['id']) in previous else 1
        q['lesson']=lessons[q['id']]
        if q['id'] in labs:
            q['lab']=labs[q['id']]
    info=f'Pyodide {pyodide_version} — https://github.com/pyodide/pyodide/tree/{pyodide_version}\n'+read(vendor/'Pyodide-LICENSE.txt')+f'\nCPython {python_version} — https://github.com/python/cpython/tree/v{python_version}\n'+read(vendor/'Python-LICENSE.txt')+'\nCodeMirror 5.65.18 — https://codemirror.net/5/\n'+cm('LICENSE').decode()
    editor='\n'.join(cm(f).decode() for f in ['lib/codemirror.js','mode/python/python.js','addon/selection/active-line.js','addon/edit/matchbrackets.js','addon/edit/closebrackets.js','addon/runmode/runmode.js'])
    page=read(src/'index.html')
    app=read(src/'terminal.js')+'\n'+read(src/'app.js')
    css=cm('lib/codemirror.css').decode()+'\n'+read(src/'styles.css')+'\n'+read(src/'terminal.css')
    for k,v in dict(CSS=css,EDITOR=editor.replace('</script','<\\/script'),LICENSES=html.escape(info),QUESTIONS=js(bank),PREVIOUS=js(previous),COMPATIBLE_UPDATES=js(compatible_updates),CHAPTERS=js(chapters),WEIGHTS=js(official),PYTHON_VERSION=js(python_version),APP=app,RUNTIME=make_worker()).items():
        page=page.replace('%%'+k+'%%',v)
    (out/'PyDeck.html').write_text(page,encoding='utf-8')
    print('app:',len(page),'characters')
    if (src/'book.py').exists():
        runpy.run_path(str(src/'book.py'))
if __name__=='__main__':build()
