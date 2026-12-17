"""Single-file printable reading companion, generated from the same problem bank."""
from html import escape as h
from pathlib import Path
from questions import bank,chapters,official

def text(s):
    return ''.join('<code>'+h(x)+'</code>' if i%2 else h(x) for i,x in enumerate(s.split('§')))
def sample(x):
    return '<pre>'+h(x)+'</pre>' if x else '<pre><i>（空行）</i></pre>'

header="""<!doctype html>
<html lang="ja">
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>PyDeck | Python 基礎演習 100問・解答解説集</title>
<style>
:root{font:16px/1.8 "Segoe UI","Yu Gothic UI","Meiryo",sans-serif;color:#1a2540;background:#f4f6fb;scroll-padding-top:90px}
body,h1,h2,h3,p,pre{margin:0}*{box-sizing:border-box}
main,nav{max-width:920px;margin:auto;padding:0 24px}
header{position:sticky;top:0;background:#fff;border-bottom:1px solid #e4e8f1;z-index:1}
nav,.row,.tag{display:flex;align-items:center;gap:12px}
nav{height:68px}nav a{margin-right:auto;font-weight:750;letter-spacing:-.6px;font-size:23px;color:#242a50}
nav a span{font-size:17px;color:#6858e7;margin-right:8px}
button,input{font:inherit;font-size:14px;background:white;color:#414d6d;border-radius:8px;border:1px solid #d8ddeb;padding:6px 14px}
button{cursor:pointer;font-weight:600}button:last-child{background:#594add;color:white;border-color:#594add}
button:hover{box-shadow:0 0 0 2px #dcd6ff}
a{color:#584ad6;text-decoration:none}
a:hover{text-decoration:underline}
section{padding:42px 2px 18px}h1{font-size:32px;line-height:1.5;margin:6px 0 12px}
section small,.tag{color:#5a4bdd;font-weight:650}section p{font-size:15px;color:#53617d}
#topics{display:flex;flex-wrap:wrap;gap:6px;margin:20px 0}
#topics a{border-radius:6px;padding:4px 10px;font-size:13px;background:#e9e8fb;color:#484996}
input{width:100%;padding:10px 15px}#count{flex:none;color:#5c6784;font-size:14px}
article{background:white;padding:30px 36px;margin:0 0 20px;border:1px solid #e2e6f0;border-radius:14px}
.tag{font-size:14px;flex-wrap:wrap;line-height:1.5}
.tag span{padding:2px 8px;background:#efeefe;border-radius:5px}
.tag b{font-weight:500;color:#62718c;margin-left:auto}
h2{font-size:24px;margin:8px 0}h3{font-size:16px;margin:15px 0 5px}
p{overflow-wrap:anywhere}pre,code{font-family:Consolas,monospace;line-height:1.5;font-size:15px;background:#f4f6fb;padding:11px 14px;white-space:pre-wrap;overflow-wrap:anywhere;border-radius:7px}
code{color:#5646cc;padding:2px 4px}
pre+p{margin-top:6px}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:15px}
.grid small{font-weight:600;color:#65728d}
.grid>div{min-width:0}
.task{border-left:3px solid #584ad6;padding:9px 14px;background:#f4f3ff}
.task b{display:block;color:#5144c5;font-size:14px}
.format{white-space:pre-line}
details{border-top:1px solid #dfe3ef;margin-top:20px}
summary{cursor:pointer;color:#5949d3;font-weight:700;padding:14px 0 2px}
details pre{margin-top:12px;padding:16px 22px;background:#1b2137;color:#f5f5fc}
.hint{font-size:14px;color:#576888;margin-top:15px}
@media(max-width:640px){article{padding:20px}main,nav{padding:0 12px}nav{gap:6px}nav button{font-size:12px;padding:6px}nav a{font-size:20px}nav a span{display:none}h1{font-size:25px}body{font-size:15px}.tag b{margin-left:0}h2{font-size:21px}}
@page{size:A4;margin:16mm 16mm 14mm}
@media print{
 :root{font-size:10.5pt;line-height:1.55;background:white}
 header,section{display:none}main{max-width:none;padding:0}
 article{margin:0;padding:0;border:0;break-after:page}
 article:last-child{break-after:auto}
 h2{font-size:16pt}h3{font-size:11pt;margin:9px 0 4px}
 .tag:after{content:"PyDeck  /  Python 3 基礎試験対策";color:#77849b;font-size:9pt}
 pre,details pre{color:#182441;background:white;border:1px solid #dde3ef;line-height:1.35;font-size:10pt;padding:7px 10px}
 .grid{gap:5px 10px;margin-top:8px}summary{list-style:none;padding-top:8px}details{margin-top:10px}
 .hint{margin-top:9px}
 .task{padding:4px 10px}
}
</style>
<header><nav><a href="#top"><span>&lt;/&gt;</span>PyDeck</a><button id="toggle">解答をすべて開く</button><button onclick="window.print()">印刷する</button></nav></header>
<main id="top"><section><small>Python 3 エンジニア認定基礎試験 対策</small>
<h1>Python 基礎演習 100問・解答解説集</h1>
<p>どの問題でも、標準入力からデータを読み取り、答えだけを標準出力に書いてください。各問の「解答例と解説」を開くと、解き方と実行できるコードを確認できます。印刷すると、画面に表示しているすべての問題に解答と解説が付きます。</p>
<p>PyDeck は<a href="https://pythonic-exam.com/exam/basic">公式の出題範囲と出題比率</a>を参考にした非公式のオリジナル教材です。第13章は試験で出題されないため省きました。復習には<a href="https://docs.python.org/ja/3.9/tutorial/index.html">Python 3.9 チュートリアル</a>もお使いください。</p>
<div id="topics">"""
blocks=[]
for k,v in chapters.items():
    qs=[q for q in bank if q['ch']==k]
    header+=f'<a href="#q{qs[0]["id"]}">第{k}章　{v}（{len(qs)}）</a>'
    for q in qs:
        x1,x2=q['tests'][:2]
        ex=''.join(f'<div><small>{name}例 {i}</small>{sample(x)}</div>' for i,s in enumerate((x1,x2),1) for name,x in zip(('入力','出力'),s))
        blocks.append(f"""<article id="q{q['id']}">
<div class="tag"><span>Q{q['id']:03}</span>第{k}章　{v}<b>{h(q['topic'])}</b></div>
<h2>{h(q['title'])}</h2>
<div class="task"><b>課題</b><p class="format">{text(q['body'])}</p></div>
<h3>入力形式</h3><pre>{h(q['fmt'])}</pre><p>{text(q['given'])}</p>
<h3>出力形式</h3><p class="format">{text(q['out'])}</p>
<div class="grid">{ex}</div>
<p class="hint"><b>ヒント　</b>{text(q['hint'])}</p>
<details><summary>解答例と解説</summary><pre>{h(q['solution'])}</pre><p>{text(q['explain'])}</p></details>
</article>""")
header+='</div><div class="row"><input type="search" id="search" placeholder="番号・キーワードで絞り込み" aria-label="絞り込み"><span id="count">100 問</span></div></section>'
footer="""</main><script>
const entries=[...document.querySelectorAll('article')],answers=entries.map(p=>p.querySelector('details'))
const input=document.querySelector('#search'),toggle=document.querySelector('#toggle')
function update(){
 let term=input.value.toLowerCase().trim()
 entries.forEach(p=>p.hidden=!p.textContent.toLowerCase().includes(term))
 document.querySelector('#count').textContent=entries.filter(p=>!p.hidden).length+' 問'
}
input.oninput=update
document.querySelectorAll('#topics a').forEach(link=>link.onclick=()=>{input.value='';update()})
function relabel(){toggle.textContent=answers.every(a=>a.open)?'解答をすべて閉じる':'解答をすべて開く'}
answers.forEach(a=>a.ontoggle=relabel)
toggle.onclick=()=>{let to=!answers.every(a=>a.open);answers.forEach(a=>a.open=to);relabel()}
let prev
window.onbeforeprint=()=>{prev=answers.map(a=>a.open);answers.forEach(a=>a.open=true)}
window.onafterprint=()=>{if(prev)answers.forEach((a,i)=>a.open=prev[i])}
</script></html>"""
(Path(__file__).resolve().parents[1]/'dist'/'PyDeck-100.html').write_text(header+'\n'.join(blocks)+footer,encoding='utf-8')

