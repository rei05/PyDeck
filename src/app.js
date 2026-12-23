'use strict'
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const rich=t=>esc(t).replace(/§([^§]+)§/g,'<code>$1</code>')
const num=n=>String(n).padStart(3,'0')
const paths={
book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
flag:'M5 21V4c5-4 9 4 15 0v10c-6 4-10-4-15 0',
code:'m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
history:'M3 11a9 9 0 1 1 2 7M3 5v6h6M12 7v5l3 2',
chart:'M4 20V9m6 11V4m6 16v-7m5 7H2',
question:'M21.5 12A9.5 9.5 0 1 1 2.5 12a9.5 9.5 0 1 1 19 0ZM9 9a3 3 0 1 1 4 2.83c-.8.4-1 1-1 2M12 17v.1',
settings:'M9.5 3 10 1.8h4l.6 2 2.6 1.5 2-.5 2 3.5-1.5 1.6v3.8l1.5 1.7-2 3.4-2.2-.4-2.5 1.4-.6 2.3h-4l-.6-2.3-2.6-1.4-2.1.4-2-3.4L4 13.6V10L2.6 8.2l2-3.4 2.2.5 2.5-1.5Z M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
filter:'M3 7h5m4 0h9M3 17h10m4 0h4M12 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm5 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
side:'M4 3.5h16q1 0 1 1v15q0 1-1 1H4q-1 0-1-1v-15q0-1 1-1M9 4v16',
stacked:'M4 3.5h16q1 0 1 1v15q0 1-1 1H4q-1 0-1-1v-15q0-1 1-1M3 12h18',
split:'M4 3.5h16q1 0 1 1v15q0 1-1 1H4q-1 0-1-1v-15q0-1 1-1M12 3.5v17',
list:'M8 6h13M8 12h13M8 18h13M3 6h.3M3 12h.3M3 18h.3',
chev:'m6 9 6 6 6-6',left:'m15 6-6 6 6 6',right:'m9 6 6 6-6 6',x:'m6 6 12 12M6 18 18 6',
check:'m4 12 5 5 11-11',passed:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM7 12l3 3 7-7',
circle:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Z',
bookmark:'M6 3.5q0-1 1-1h10q1 0 1 1v18l-6-4-6 4Z',
file:'M14 2H6a2 2 0 0 0-2 2v16q0 2 2 2h12q2 0 2-2V8l-6-6v6h6M8 12h8m-8 4h6',
bulb:'M9 18h6m-5 3h4M9 15c0-2-4-3-4-7a7 7 0 1 1 14 0c0 4-4 5-4 7Z',
input:'M3 12h12m-4-4 4 4-4 4M6 6V4h14v16H6v-2',
output:'M9 12h12m-4-4 4 4-4 4M18 6V4H4v16h14v-2',
copy:'M10 8h9q2 0 2 2v9q0 2-2 2h-9q-2 0-2-2v-9q0-2 2-2ZM4 15q-1 0-1-2V5q0-2 2-2h8q2 0 2 1',
reset:'M3 10a9 9 0 1 1 1 7M3 4v6h6',
expand:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
shrink:'M4 9h5V4m6 0v5h5m0 6h-5v5m-6 0v-5H4',
play:'M6 4.8q0-2 1.8-1l12 7.2q1.6 1 0 2L7.8 20.2q-1.8 1-1.8-1Z',
send:'M21.5 2.5 15 21l-4.3-7.7L3 9Z M11 13 21.5 2.5',
terminal:'m4 5 7 7-7 7m9 0h8',
keyboard:'M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2M6 9h.1m3.9 0h.1m3.9 0h.1m3.9 0h.1M6 12h.1m3.9 0h.1m3.9 0h.1m3.9 0h.1M8 15.5h8',
cloud:'M7 18H6a4.5 4.5 0 0 1-.5-9 6.6 6.6 0 0 1 12.8-.8 5 5 0 0 1 .4 9.8H17M9 15l2.5 2.5 4-5',
flask:'M9 3h6m-5 0v6L4 19q-1 2 2 2h12q3 0 2-2L14 9V3M8 14h8',
stop:'M5 5h14v14H5Z',link:'M13 4h7v7m0-7L10 14M9 5H4v15h15v-5',
download:'M12 3v13m-5-5 5 5 5-5M4 16v5h16v-5',upload:'M12 16V3M7 8l5-5 5 5M4 16v5h16v-5',
minus:'M5 12h14',plus:'M5 12h14M12 5v14',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l3 2'
}
const icon=(name,size=18)=>'<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true"><path d="'+paths[name]+'"/></svg>'
const ib=(act,name,label,extra='')=>'<button class="iconbtn '+extra+'" data-do="'+act+'" title="'+esc(label)+'" aria-label="'+esc(label)+'">'+icon(name)+'</button>'
const logo='<svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true"><path fill="#4738cd" d="M3 24l17-9 17 9v6L20 39 3 30z"/><path fill="#8f88ff" d="M3 16l17-9 17 9v6l-17 9-17-9z"/><path fill="#6153ef" d="M3 10l17-9 17 9v4l-17 9-17-9z"/><path d="m15 8-5 3 5 3m10-6 5 3-5 3m-3-8-4 10" fill="none" stroke="white" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round"/></svg>'
const pythonMark='<svg width="21" height="21" viewBox="0 0 32 32" aria-hidden="true"><path fill="#6bb5f5" d="M16 1c-7 0-7 2-7 7h8v1H6c-7 0-7 14 0 14h2v-4c0-3 2-4 5-4h7c2 0 3-2 3-4V5c0-3-3-4-7-4Z"/><path fill="#ffda65" d="M16 31c7 0 7-2 7-7h-8v-1h11c7 0 7-14 0-14h-2v4c0 3-2 4-5 4h-7c-2 0-3 2-3 4v6c0 3 3 4 7 4Z"/><g fill="#1b2032"><circle cx="13" cy="5" r="1.3"/><circle cx="19" cy="27" r="1.3"/></g></svg>'
const illustration='<svg viewBox="0 0 136 79" width="130" height="75" aria-hidden="true"><ellipse cx="68" cy="69" rx="42" ry="4" fill="#eff0fc"/><path d="M20 22h9m-4.5-4.5v9m79 26h10m-5-5v10" stroke="#b9b3ff" stroke-width="2" stroke-linecap="round"/><circle cx="111" cy="14" r="3" fill="#ddd9ff"/><circle cx="17" cy="50" r="2.5" fill="#d5d0ff"/><rect x="41" y="11" width="63" height="46" rx="7" transform="rotate(9 72 34)" fill="#dcd9ff"/><rect x="33" y="16" width="63" height="46" rx="7" fill="#f4f3ff" stroke="#968df3" stroke-width="2"/><path d="M33 28h63" stroke="#b7b1ff" stroke-width="1.6"/><path d="M41 22h.1m5 0h.1m5 0h.1" stroke="#a39bfa" stroke-width="3" stroke-linecap="round"/><path d="m48 37 8 7-8 7m15 0h12" stroke="#7167e4" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>'
const key='pydeck-progress-v1', defaults=()=>({last:1,drafts:{},stars:[],history:[],solved:[],recent:{},font:15,wrap:true,revisions:{},modeSolved:{}})
let state=defaults(),saved=true
try{Object.assign(state,JSON.parse(localStorage.getItem(key)||'{}'))}catch{saved=false}
function migrateProgress(progress){
 const revisions=progress.revisions||{}
 const modeSolved=progress.modeSolved||{}
 for(const item of BANK){
   const id=item.id
   const carryLegacy=COMPATIBLE_UPDATES.has(id)&&revisions[id]!==item.revision
   if(carryLegacy){
     // A compatible update keeps all of the learner's existing progress.
     revisions[id]=item.revision
   }
   if(PREVIOUS[id]&&![1,item.revision].includes(revisions[id])){
     revisions[id]=progress.solved.includes(id)?1:item.revision
     if(revisions[id]===item.revision){
       // Old unfinished drafts remain editable; the revision's tests apply.
       delete progress.recent[id]
       delete modeSolved[id]
     }
   }
   if(item.lab&&progress.solved.includes(id)){
     const revision=revisions[id]||item.revision
     const completed=new Set(modeSolved[id]||[])
     for(const record of progress.history){
       const recordRevision=record.revision||1
       if(record.id===id&&record.verdict==='AC'&&(recordRevision===revision||carryLegacy&&recordRevision===1))
         completed.add(record.kind==='lab'?'lab':'code')
     }
     if(completed.size)modeSolved[id]=[...completed]
   }
 }
 progress.revisions=revisions
 progress.modeSolved=modeSolved
 return progress
}
migrateProgress(state)
function activeQuestion(id){
 return state.revisions[id]===1&&PREVIOUS[id]?PREVIOUS[id]:BANK[id-1]
}
const hasUpdate=id=>!!PREVIOUS[id]&&!COMPATIBLE_UPDATES.has(id)&&state.revisions[id]===1
let q=activeQuestion(state.last)||activeQuestion(1), cm, result=null, tab='lesson', lower='result', inputText='', timer, job=null, selected=0, compact=false, filter='all', search='', chapterFilter=0
let folded=new Set(),sideWidth=matchMedia('(max-width:1100px)')
const layoutKey='pydeck-layout-v1'
let stackedScroll=0
let counts=()=>state.solved.length, isSolved=id=>state.solved.includes(id), starred=id=>state.stars.includes(id)
const levels=['','入門','基本','応用']
const labels={AC:'正解',WA:'不正解',TLE:'実行時間超過',RE:'実行時エラー',CE:'構文エラー',OLE:'出力上限超過',RUN:'実行完了',ERR:'実行環境エラー'}
const filterNames={all:'すべて',new:'未提出',retry:'要復習',solved:'正解済み',star:'ブックマーク',lab:'操作演習'}
function status(id){return state.recent[id]||''}
function updateSave(){
  if($('#save'))$('#save').innerHTML=icon('cloud',16)+(saved?'自動保存':'保存できません')
}
function persist(){
  try{localStorage.setItem(key,JSON.stringify(state));saved=true}catch{if(saved)toast('このブラウザーに保存できません。「設定」から学習データを書き出してください。');saved=false}
  updateSave()
}
function toast(msg){
 clearTimeout(timer);$('#toast').textContent=msg;$('#toast').classList.add('show')
 timer=setTimeout(()=>$('#toast').classList.remove('show'),2600)
}
function setLayout(mode){
 const work=$('#work'), stacked=mode==='stacked'
 if(work.classList.contains('stacked'))stackedScroll=work.scrollTop
 work.classList.toggle('stacked',stacked)
 for(const button of $$('#layout button'))button.setAttribute('aria-pressed',button.dataset.do==='layout:'+mode)
 work.scrollTo(0,stacked?stackedScroll:0)
}
function layout(){
 $('#app').innerHTML='<header><div class="brand">'+logo+'<strong>PyDeck</strong><span>Python 3 基礎試験対策</span></div>'+
 '<nav><button data-do="exercise" class="active">'+icon('code',19)+'問題演習</button><button data-do="history">'+icon('history',18)+'提出履歴</button><button data-do="stats">'+icon('chart',18)+'学習記録</button></nav>'+
 '<div class="grow"></div><button id="summary" data-do="stats" title="学習記録を開く"></button>'+
 '<div id="layout" role="group" aria-label="問題文と解答欄の配置">'+
 '<button data-do="layout:stacked" title="問題文の下に解答欄を表示">'+icon('stacked',17)+'縦並び</button>'+
 '<button data-do="layout:split" title="問題文の右に解答欄を表示">'+icon('split',17)+'横並び</button></div>'+
 '<div class="tools">'+ib('help','question','使い方')+ib('settings','settings','設定')+'</div></header>'+
 '<main><div id="shade" data-do="side"></div><aside><div class="sidehead"><h2>問題一覧</h2>'+ib('side','side','問題一覧を閉じる')+'</div>'+
 '<div class="searchrow"><label>'+icon('search',17)+'<input type="search" placeholder="問題を検索" aria-label="問題を検索" id="search"></label>'+ib('filter','filter','絞り込み','filter')+'</div><div id="applied"></div><div id="list"></div></aside>'+
 '<div id="work"><section id="problem" class="panel"><div id="tabs" class="tabs"></div><article></article><div id="pager"></div></section>'+
 '<div id="right"><section class="panel" id="coding"><div class="dark"><div class="bar"><span class="filename">'+pythonMark+'main.py</span><span class="grow"></span><span id="version"><i></i>Python '+PYTHON_VERSION+'</span>'+ib('reset','reset','初期コードに戻す')+ib('expand','expand','エディターを拡大','zoom')+'</div><div id="editor"></div><div class="statusline"><span id="save"></span><span class="grow"></span><span id="cursor"></span><span>スペース: 4</span></div></div>'+
 '<div id="actions"><span class="shortcut">'+icon('keyboard',17)+'<span>Ctrl + Enter で実行</span></span><div class="grow"></div><button class="btn" id="run" data-do="run"></button><button id="submit" class="btn primary" data-do="submit" title="追加のテストも含めて採点し、提出履歴に保存します">'+icon('send',17)+'提出する</button></div></section>'+
 '<section class="panel" id="console"><div id="lowtabs" class="tabs"></div><div id="output" aria-live="polite"></div></section></div></div></main>'
 let mode='stacked'
 try{if(localStorage.getItem(layoutKey)==='split')mode='split'}catch{}
 setLayout(mode)
 $('#search').oninput=e=>{search=e.target.value.trim().toLowerCase(); list()}
 cm=CodeMirror($('#editor'),{
   mode:'python',lineNumbers:true,indentUnit:4,tabSize:4,indentWithTabs:false,lineWrapping:state.wrap,
   autoCloseBrackets:true,matchBrackets:true,styleActiveLine:true,theme:'pydeck',inputStyle:'contenteditable',
   screenReaderLabel:'Python コードエディター',extraKeys:{
     Tab:c=>c.somethingSelected()?c.indentSelection('add'):c.replaceSelection(' '.repeat(4-c.getCursor().ch%4),'end','+input'),
     'Shift-Tab':c=>c.indentSelection('subtract'),'Ctrl-Enter':()=>start(false),'Cmd-Enter':()=>start(false),
     'Esc':c=>c.getInputField().blur()
   }
 })
 cm.on('cursorActivity',()=>{let p=cm.getCursor();$('#cursor').textContent='Ln '+(p.line+1)+', Col '+(p.ch+1)})
 cm.on('change',(_,change)=>{
    if(change.origin==='setValue')return
    state.drafts[q.id]=cm.getValue();persist()
    if(result)markStale()
 })
 new ResizeObserver(()=>cm.refresh()).observe($('#editor'))
 openProblem(q.id,false)
}
function progress(){
 $('#summary').innerHTML='<span class="total">正解 <b>'+counts()+'</b><span>/ 100 問</span></span><span class="track"><i style="width:'+counts()+'%"></i></span>'
}
function filtered(){
 return BANK.map(item=>activeQuestion(item.id)).filter(p=>
  (!chapterFilter||p.ch===chapterFilter)&&
  (!search||['q'+num(p.id),p.title,p.topic,CHAPTERS[p.ch],p.body,p.given,p.out,p.explain,p.lesson.title,p.lesson.points,p.lesson.usage,p.lesson.basics,p.lesson.detail,p.lesson.tradeoffs,p.lab&&['操作演習',labName(p.lab),p.lab.title,p.lab.topic,p.lab.point,p.lab.usage,p.lab.notes,p.lab.tradeoffs,p.lab.task,...p.lab.goals].join(' ')].join(' ').replaceAll('`','').toLowerCase().includes(search.replaceAll('`','')))&&
  ({all:true,new:!status(p.id),retry:status(p.id)&&status(p.id)!=='AC',solved:isSolved(p.id),star:starred(p.id),lab:!!p.lab})[filter])
}
function list(reveal=false){
 const arr=filtered(), has=filter!=='all'||chapterFilter
 const prev=arr.filter(p=>p.id<q.id).pop(), next=arr.find(p=>p.id>q.id), pos=arr.findIndex(p=>p.id===q.id)
 $('#pager').innerHTML='<button data-do="open:'+(prev?.id||q.id)+'" '+(!prev?'disabled':'')+'>'+icon('left',16)+'前の問題</button><span>'+(pos<0?'対象 '+arr.length+' 問':(pos+1)+' / '+arr.length)+'</span><button data-do="open:'+(next?.id||q.id)+'" '+(!next?'disabled':'')+'>次の問題'+icon('right',16)+'</button>'
 $('.filter').classList.toggle('on',!!has)
 $('#applied').innerHTML=has?'<button data-do="clear">'+(chapterFilter?'第'+chapterFilter+'章 · ':'')+filterNames[filter]+'  '+arr.length+'問 '+icon('x',14)+'</button>':''
 let html=''
 for(let [k,title] of Object.entries(CHAPTERS)){
    const qs=arr.filter(x=>x.ch==k)
    if(!qs.length)continue
    const collapsed=folded.has(k)&&!search
    html+='<button class="chapter" data-do="ch:'+k+'" aria-expanded="'+!collapsed+'">'+icon(collapsed?'right':'chev',15)+'<span>第'+k+'章</span><b>'+title+'</b><small>'+qs.filter(p=>isSolved(p.id)).length+'/'+qs.length+'</small></button>'
    if(!collapsed)for(let p of qs){
      const mark=status(p.id)
      const name=p.lab?.title||p.title
      html+='<button data-do="open:'+p.id+'" title="'+esc((p.lab?labName(p.lab)+'　'+name+'　'+modeSummary(p.id):name)+(hasUpdate(p.id)?'　更新版あり':''))+'" class="row '+(q.id===p.id?'selected ':'')+(p.lab?'lab-row ':'')+(hasUpdate(p.id)?'has-update':'')+'"><span class="mark '+(mark?'filled '+mark:'')+'">'+(mark?icon(mark==='AC'?'check':'x',12):'')+'</span><span class="num">'+num(p.id)+'</span><span class="row-text"><span class="row-title-line"><span class="rtitle">'+esc(name)+'</span>'+(hasUpdate(p.id)?'<span class="update-badge" aria-label="更新版あり">Update!</span>':'')+'</span>'+(p.lab?'<span class="row-mode">'+icon('terminal',13)+modeMarks(p.id)+'</span>':'')+'</span>'+(starred(p.id)?icon('bookmark',13):'')+'</button>'
    }
 }
 $('#list').innerHTML=html||'<div class="none">該当する問題はありません<button data-do="clear">絞り込みを解除</button></div>'
 if(reveal)$('#list .selected')?.scrollIntoView({block:'nearest'})
}
function openProblem(id,reveal=true,preferLab=true){
 terminal?.dispose();terminal=null
 if(job){stop()}
 q=activeQuestion(id);state.last=id
 folded.delete(String(q.ch))
 tab=state.drafts[id]!=null||status(id)?'problem':'lesson'
 lower='result';result=null;inputText='';selected=0;compact=false
 document.body.classList.remove('drawer','zoomed')
 $('#console').classList.remove('small')
 refreshZoom()
 cm.setValue(state.drafts[id]??q.starter);cm.clearHistory()
 cm.setOption('lineWrapping',state.wrap)
 $('#editor').style.fontSize=state.font+'px'
 cm.setCursor(cm.lastLine(),0);cm.refresh()
 setLabMode(preferLab&&!!q.lab)
 updateSave();progress();list(reveal||id>1);problem();renderOutput();persist()
 if(hasUpdate(id))showUpdate()
}
function modeCompleted(id,mode){return (state.modeSolved[id]||[]).includes(mode)}
function modeStatus(id,mode){
 if(modeCompleted(id,mode))return '正解'
 if(isSolved(id)&&!(state.modeSolved[id]||[]).length)return '記録なし'
 return '未正解'
}
function modeSummary(id){return '操作 '+modeStatus(id,'lab')+'、コード '+modeStatus(id,'code')}
function modeMarks(id){
 return '<span class="mode-marks" aria-label="'+modeSummary(id)+'">'+['lab','code'].map(mode=>'<span class="'+(modeCompleted(id,mode)?'met':'')+'" title="'+(mode==='lab'?'操作':'コード')+' '+modeStatus(id,mode)+'">'+(mode==='lab'?'操作':'コード')+(modeCompleted(id,mode)?icon('check',10):'')+'</span>').join('')+'</span>'
}
function updateChanges(id){
 const before=PREVIOUS[id], after=BANK[id-1]
 const different=(a,b)=>JSON.stringify(a)!==JSON.stringify(b)
 const changes=(previous,current,groups)=>groups
   .filter(([,fields])=>fields.some(field=>different(previous?.[field],current?.[field])))
   .map(([label])=>label)
 const code=changes(before,after,[
   ['基礎知識',['lesson']],
   ['題名・テーマ',['title','topic','level']],
   ['問題文',['body']],
   ['入出力形式・条件',['fmt','given','out']],
   ['初期コード',['starter']],
   ['ヒント',['hint']],
   ['解答・解説',['solution','explain']]
 ])
 if(different(before.tests.slice(0,2),after.tests.slice(0,2)))code.push('入出力例')
 if(different(before.tests.slice(2),after.tests.slice(2)))code.push('追加の採点ケース')
 const operation=changes(before.lab,after.lab,[
   ['基礎知識',['point','usage','example','notes','tradeoffs']],
   ['題名・テーマ',['title','topic']],
   ['課題・確認項目',['task','goals']],
   ['練習環境',['mode','files','setup']],
   ['ヒント',['hint']],
   ['解答・解説',['solution','explain']]
 ])
 return [
   {mode:'コード演習',changes:code},
   {mode:'操作演習',changes:operation}
 ].filter(row=>row.changes.length)
}
function showUpdate(){
 if(!hasUpdate(q.id))return
 const summary=updateChanges(q.id).map(row=>
   '<div class="update-change"><b>'+row.mode+'</b><span>'+row.changes.join('、')+'</span></div>').join('')
 dialog('問題のアップデート',
   '<p><strong>Q'+num(q.id)+' に更新版があります。</strong></p>'+
   '<section class="update-changes" aria-label="更新内容"><h3>更新内容</h3>'+summary+'</section>'+
   '<p class="update-warning">この問題の正解済みの記録と下書きはリセットされます。過去の提出履歴と他の問題の記録は残ります。</p>'+
   '<div class="mfoot"><span class="grow"></span><button class="btn" data-do="close">今はしない</button><button class="btn primary" data-do="accept-update">アップデートする</button></div>')
}
function acceptUpdate(){
 const id=q.id
 if(!hasUpdate(id))return
 const wasLab=labMode
 state.revisions[id]=BANK[id-1].revision
 state.solved=state.solved.filter(n=>n!==id)
 delete state.recent[id]
 delete state.drafts[id]
 delete state.modeSolved[id]
 closeDialog()
 openProblem(id,true,wasLab)
 toast('更新版に切り替えました')
}
function navTab(action,which,txt,sym,current){
 return '<button class="tab '+(which===current?'active':'')+'" aria-pressed="'+(which===current)+'" data-do="'+action+':'+which+'">'+icon(sym,17)+txt+'</button>'
}
function block(text,copy=false,name=''){
 return '<div class="block">'+(name?'<div class="label">'+name+'</div>':'')+'<pre>'+esc(text)+'</pre>'+(copy?ib('copy','copy','コピー'):'')+'</div>'
}
function pair(a,b,i){
 return '<div class="pair">'+block(a,true,'入力例 '+i)+block(b,true,'出力例 '+i)+'</div>'
}
function star(){let b=$('#star'); b.classList.toggle('on',starred(q.id)); b.title=starred(q.id)?'ブックマークを外す':'ブックマークに追加'; b.setAttribute('aria-pressed',starred(q.id))}
const lessonText=s=>esc(s).replace(/`([^`]+)`/g,'<code>$1</code>')
function lessonSection(title,text){
 return text?'<section class="lesson-context"><h3>'+title+'</h3><p>'+lessonText(text)+'</p></section>':''
}
function lessonPanel(l){
 const output=block(l.output,false,'出力')
 return '<div class="keypoint"><h3>'+icon('bulb')+'キーポイント</h3><p>'+lessonText(l.points)+'</p></div>'+
   lessonSection('活用場面',l.usage)+
   '<p>'+lessonText(l.basics)+'</p>'+
   '<h3>'+icon('code')+'コード例<span class="grow"></span><button class="try" data-do="try">'+icon('play',14)+'例を試す</button></h3>'+
   '<div class="block solution demo"><pre class="cm-s-pydeck"></pre>'+ib('copy','copy','コード例をコピー')+'</div>'+
   '<div class="sample-output">'+(l.stdin?'<div class="pair">'+block(l.stdin,false,'入力')+output+'</div>':output)+'</div>'+
   '<p>'+lessonText(l.detail)+'</p>'+
   lessonSection('使い分けと注意点',l.tradeoffs)+
   '<section class="quiz"><h3>'+icon('question')+'理解度チェック</h3><p>'+lessonText(l.prompt)+'</p>'+
   '<details><summary>答えを見る'+icon('chev',16)+'</summary><p>'+lessonText(l.answer)+'</p></details></section>'+
   '<button class="btn primary to-problem" data-do="tab:problem">問題文へ進む'+icon('right',16)+'</button>'
}
function taskPanel(text,lab=null){
 const [goal,...notes]=text.split('\n')
 const format=lab?lessonText:rich
 const action=lab?'focus-terminal':'focus-editor'
 return `<section class="task" aria-labelledby="task-heading">
   <div class="task-head">
     <h2 id="task-heading">${icon('flag',18)}課題</h2>
     <button class="btn primary" data-do="${action}">${icon(lab?'terminal':'code',16)}${lab?'端末に入力する':'コードを書く'}</button>
   </div>
   <p class="task-goal">${format(goal)}</p>
   ${notes.map(note=>'<p>'+format(note)+'</p>').join('')}
   ${lab?labGoals(lab,terminal.step)+'<p class="submit-note">すべての項目にチェックが付いたら、端末の下の「提出する」を押してください。</p>':''}
 </section>`
}
function statement(){
 return taskPanel(q.body)+
  '<div class="formats">'+
    '<section><h3>'+icon('input',18)+'入力形式</h3>'+block(q.fmt)+'<p>'+rich(q.given)+'</p></section>'+
    '<section><h3>'+icon('output',18)+'出力形式</h3><p>'+rich(q.out)+'</p></section>'+
  '</div>'+
  '<div class="examples">'+q.tests.slice(0,2).map(([x,y],i)=>pair(x,y,i+1)).join('')+'</div>'+
  '<details><summary>'+icon('bulb',18)+'ヒントを見る<span class="grow"></span>'+icon('chev',16)+'</summary><p>'+esc(q.hint)+'</p></details>'
}
function problem(){
 stackedScroll=0
 $('#work').scrollTo(0,0)
 $('#tabs').innerHTML='<span class="showSide">'+ib('side','side','問題一覧を開く')+'</span>'+
   navTab('tab','lesson','基礎知識','book',tab)+navTab('tab','problem','問題文','file',tab)+navTab('tab','answer','解答・解説','bulb',tab)+
   '<span class="grow"></span>'+(hasUpdate(q.id)?'<button class="btn update-button" data-do="update">'+icon('reset',15)+'アップデート</button>':'')+'<span id="star">'+ib('star','bookmark','ブックマーク')+'</span>'
 star()
 const current=labMode?q.lab:q
 document.title='Q'+num(q.id)+' '+current.title+' | PyDeck'
 let h='<div class="metadata"><span class="qid">Q'+num(q.id)+'</span><span class="level l'+q.level+'"><i></i>'+levels[q.level]+'</span><span class="topic">'+esc(current.topic)+'</span>'+(isSolved(q.id)?'<span class="done">'+icon('passed',15)+'正解済み</span>':'')+'</div><h1>'+esc(!labMode&&tab==='lesson'?q.lesson.title:current.title)+'</h1>'
 if(labMode){
    h+=labArticle(q.lab)
 }else if(tab==='lesson'){
    h+=lessonPanel(q.lesson)
 }else if(tab==='problem'){
    h+=statement()
 }else{
    h+='<h3>'+icon('code')+'解答例</h3><div class="block solution"><pre class="cm-s-pydeck"></pre>'+ib('copy','copy','解答例をコピー')+'</div><h3>'+icon('bulb')+'解説</h3><p>'+esc(q.explain)+'</p><h3>'+icon('flask')+'入力例で確認</h3>'+pair(...q.tests[0],1)+'<p class="muted">採点の対象は標準出力です。解答例と違う書き方でも、すべてのテストで出力が一致すれば正解です。</p>'
 }
 $('article').classList.toggle('lesson',tab==='lesson')
 $('article').innerHTML=h
 $('article').scrollTop=0
 if(!labMode&&tab==='lesson')CodeMirror.runMode(q.lesson.code,'python',$('.demo pre'))
 if(!labMode&&tab==='answer')CodeMirror.runMode(q.solution,'python',$('.solution pre'))
}

function markStale(){
 let target=$('#stale')
 if(target)target.textContent=result.code===cm.getValue()?'':'編集前のコードの結果です'
}
function badge(code){return '<span class="badge '+code+'">'+code+'</span>'}
function setButtons(){
 $('#submit').disabled=!!job
 $('#run').innerHTML=job?icon('stop',16)+'中止':icon('play',16)+(lower==='custom'?'実行する':'テスト実行')
 $('#run').title=job?'実行中の処理を止める':lower==='custom'?'指定した入力で実行します':'2 つの入力例でコードを試します'
}
function renderOutput(){
 const c=$('#console')
 c.classList.toggle('small',compact)
 $('#lowtabs').innerHTML=navTab('low','result','実行結果','terminal',lower)+navTab('low','custom','カスタム入力','keyboard',lower)+'<span class="grow"></span>'+ib('compact',compact?'plus':'minus',compact?'パネルを開く':'パネルを閉じる')
 setButtons()
 let el=$('#output');el.scrollTop=0
 if(lower==='custom'){
    el.innerHTML='<div class="pad custom"><label for="custom">標準入力</label><textarea id="custom" spellcheck="false" maxlength="16384" placeholder="試したい値を入力してください"></textarea><div class="customfoot">「実行する」で出力を確認できます。<button data-do="sample:0">入力例 1</button><button data-do="sample:1">入力例 2</button></div></div>'
    $('#custom').value=inputText
    $('#custom').oninput=e=>{inputText=e.target.value}
    return
 }
 if(job){el.innerHTML='<div class="empty"><span class="spinner"></span>'+(job.submit?'提出したコードを採点しています…':'コードを実行しています…')+'</div>';return}
 if(!result){
    el.innerHTML='<div class="empty">'+illustration+'<b>ここに実行結果が表示されます</b><span>コードを書いたら「テスト実行」で試してみましょう</span></div>'
    return
 }
 const {rows,verdict,submit,total,custom}=result,ok=rows.filter(x=>x.state==='AC').length
 let html='<div class="pad"><div class="verdict">'+badge(verdict)+'<strong>'+(verdict==='AC'&&!submit?'テスト成功':labels[verdict])+'</strong>'+(custom?'':'<span>'+ok+' / '+total+' 件成功</span>')+'<small id="stale"></small></div>'
 if(verdict==='AC'&&submit){
   html+='<div class="successline">すべてのテストで出力が一致しました。<button data-do="tab:answer">解説を見る</button></div>'
 }else if(verdict==='AC'){
   html+='<div class="successline">2 つの入力例で出力が一致しました。「提出する」でほかの入力も含めて採点できます。</div>'
 }
 if(rows.length>1)html+='<div class="casebar">'+rows.map((r,i)=>'<button data-do="case:'+i+'" class="'+(selected===i?'sel ':'')+r.state+'">'+icon(r.state==='AC'?'check':'x',13)+(i<2?'例 '+(i+1):'追加 '+(i-1))+'</button>').join('')+'</div>'
 const r=rows[selected]
 if(r){
   if(r.error)html+='<pre class="err">'+esc(r.error)+'</pre>'
   if(r.state==='RE'||r.state==='CE'){
     const tips={
       IndentationError:'if 文や for 文、関数の中では行頭を半角スペース 4 つ分ずつ下げてみましょう。',
       SyntaxError:'コロンの書き忘れや、括弧と引用符の閉じ忘れがないか確認しましょう。全角の記号が混じっていないかも確認してください。',
       NameError:'変数を使う前に値を代入したか、大文字と小文字を区別して同じ変数名を書いたかを確認しましょう。',
       ValueError:'入力した文字列を整数に変換できるか確認しましょう。split() を使っている場合は、分割した値の数と受け取る変数の数も確認してください。',
       TypeError:'計算に使った値や、関数に渡した引数の型を確認しましょう。input() の戻り値は文字列です。',
       IndexError:'要素が n 個のとき、先頭の添字は 0、末尾は n−1 です。',
       KeyError:'指定したキーが辞書にあるか確認しましょう。',
       EOFError:'入力はすべて読み取りました。初期コードの input() で読んだ行をもう一度読もうとしていないか確認しましょう。',
       ZeroDivisionError:'割り算や余りの計算で、割る数が 0 になっていないか確認しましょう。'
     }
     const hint=Object.keys(tips).find(k=>r.error.includes(k))
     if(hint)html+='<p class="muted">'+tips[hint]+'</p>'
   }
   if(!['CE','ERR','TLE','OLE'].includes(r.state)){
     let showstr=v=>v===''?'<em>（空）</em>':esc(v)
     html+='<div class="compare"><div><small>入力</small><pre>'+showstr(result.cases[selected][0].replace(/\n$/,''))+'</pre></div>'
     if(!custom)html+='<div><small>期待する出力</small><pre>'+showstr(result.cases[selected][1])+'</pre></div>'
     html+='<div><small>あなたの出力</small><pre>'+showstr(r.output.replace(/\n$/,''))+'</pre></div></div>'
     if(r.state==='WA'&&r.output.trim()===result.cases[selected][1].trim())html+='<p class="muted">余分な空白や改行がないか確かめましょう。</p>'
   }
 }
 el.innerHTML=html+'</div>';markStale()
}
function stop(msg){
 if(!job)return
 job.cancel();job=null
 if(msg){renderOutput();toast(msg)}
}
function readCode(editor){
 // CodeMirror 5 batches contenteditable input for 80 ms. Flush pending text
 // before running, without interrupting an active IME composition.
 const input=editor.display.input
 if(input.composing?.done)input.ensurePolled()
 else if(!input.composing&&input.readDOMTimeout!=null)input.pollContent()
 return editor.getValue()
}
function saveSubmission(record){
 const {id,verdict}=record
 record.revision=activeQuestion(id).revision
 state.history.unshift(record)
 state.history=state.history.slice(0,150)
 state.recent[id]=verdict
 if(verdict==='AC'){
   if(!isSolved(id))state.solved.push(id)
   if(activeQuestion(id).lab){
     const mode=record.kind==='lab'?'lab':'code'
     state.modeSolved[id]=[...new Set([...(state.modeSolved[id]||[]),mode])]
     labSwitch()
   }
 }
 persist();progress();list()
 if(verdict==='AC'&&!$('.done'))$('.metadata').insertAdjacentHTML('beforeend','<span class="done">'+icon('passed',15)+'正解済み</span>')
}
function start(submit){
 if(job||labMode)return
 const custom=!submit&&lower==='custom'
 const code=readCode(cm)
 if(code.length>40000){toast('コードは 40,000 文字までです');return}
 const cases=custom?[[inputText+(inputText&&!inputText.endsWith('\n')?'\n':''),null]]:q.tests.slice(0,submit?q.tests.length:2).map(([a,b])=>[a+'\n',b])
 const j=job={submit,code,cases,custom,total:cases.length}
 compact=false;lower='result';renderOutput()
 $('#console').scrollIntoView({block:'nearest',inline:'nearest'})
 function finish(rows){
   if(job!==j)return
   stop()
   const fail=rows.findIndex(r=>!['AC','RUN'].includes(r.state))
   selected=Math.max(fail,0)
   const verdict=rows[selected].state
   result={submit,custom,cases,code,total:cases.length,rows,verdict}
   if(submit&&verdict!=='ERR'){
     saveSubmission({id:q.id,code,verdict,ts:Date.now(),ok:rows.filter(x=>x.state==='AC').length,total:cases.length})
   }
   renderOutput()
 }
 j.cancel=executePython(code,cases,finish)
}
// Each run owns a disposable worker. Trying a lesson never touches the submission state.
function executePython(code,cases,onResult){
 let worker,timeout,closed=false
 function cancel(){
   closed=true
   clearTimeout(timeout)
   worker?.terminate()
 }
 function finish(rows){
   if(closed)return
   cancel()
   onResult(rows)
 }
 const failed=()=>finish([{state:'ERR',error:'Python の起動や実行に失敗しました。Chrome または Edge の最新版でこの HTML ファイルを開き直してください。',output:''}])
 runtimeURL().then(url=>{
   if(closed)return
   worker=new Worker(url)
   timeout=setTimeout(failed,20000)
   worker.onerror=failed
   worker.onmessage=({data})=>{
     if(closed)return
     if(data.ready){
       clearTimeout(timeout)
       timeout=setTimeout(()=>finish([{state:'TLE',error:'実行時間の合計が 3 秒を超えたため、処理を中止しました。ループの終了条件を確認してください。',output:''}]),3000)
       worker.postMessage({code,cases})
     }else if(data.error){console.error(data.error);failed()}
     else if(Array.isArray(data.results)&&data.results.length)finish(data.results)
   }
 }).catch(failed)
 return cancel
}
function tryExample(l){
 dialog('コード例を試す',
   '<p>コードや入力を変えて試せます。ここでの変更は解答の下書きに影響しません。この画面を閉じると元の例に戻ります。</p>'+
   '<div id="trialEditor"></div><label class="label" for="trialInput">入力</label>'+
   '<textarea id="trialInput" spellcheck="false" placeholder="入力がなければ空欄のままで構いません"></textarea>'+
   '<div class="mfoot"><button class="linkbtn" id="trialReset">'+icon('reset',15)+'元の例に戻す</button><span class="grow"></span>'+
   '<button class="btn primary" id="trialRun">'+icon('play',15)+'実行する</button></div>'+
   '<div class="block"><div class="label">実行結果</div><pre id="trialResult" aria-live="polite"></pre></div>','wide trial')
 const input=$('#trialInput'), out=$('#trialResult'), run=$('#trialRun'), reset=$('#trialReset')
 const editor=CodeMirror($('#trialEditor'),{
   value:l.code,mode:'python',theme:'pydeck',lineNumbers:true,lineWrapping:true,indentUnit:4,tabSize:4,
   inputStyle:'contenteditable',screenReaderLabel:'練習用のコード例',
   extraKeys:{'Ctrl-Enter':()=>run.click(),'Cmd-Enter':()=>run.click()}
 })
 input.value=l.stdin
 let cancel
 function idle(){
   cancel=null
   run.innerHTML=icon('play',15)+'実行する'
   reset.disabled=false
 }
 reset.onclick=()=>{
   editor.setValue(l.code)
   input.value=l.stdin
   out.textContent=''
 }
 run.onclick=()=>{
   if(cancel){cancel();idle();out.textContent='実行を中止しました';return}
   const code=readCode(editor)
   if(code.length>40000){out.textContent='コードは 40,000 文字までです';return}
   const s=input.value
   reset.disabled=true
   run.innerHTML=icon('stop',15)+'中止'
   out.textContent='コードを実行しています…'
   cancel=executePython(code,[[s+(s&&!s.endsWith('\n')?'\n':''),null]],([row])=>{
     idle()
     out.textContent=(row.output+row.error)||'出力はありません'
     out.scrollIntoView({block:'nearest'})
   })
 }
 $('#modal').addEventListener('close',()=>{
   cancel?.()
   editor.getWrapperElement().remove()
 },{once:true})
}
function refreshZoom(){
 const yes=document.body.classList.contains('zoomed')
 $('.zoom').innerHTML=icon(yes?'shrink':'expand')
 $('.zoom').title=yes?'拡大を終了':'エディターを拡大'
 $('.zoom').setAttribute('aria-label',$('.zoom').title)
 const b=$('[data-do="term-zoom"]')
 if(b){
   b.innerHTML=icon(yes?'shrink':'expand')
   b.title=yes?'拡大を終了':'端末を拡大'
   b.setAttribute('aria-label',b.title)
 }
}
function dialog(title,content,size=''){
 let m=$('#modal')
 m.className=size
 m.innerHTML='<div class="mhead"><h2>'+title+'</h2>'+ib('close','x','閉じる')+'</div><div class="mbody">'+content+'</div>'
 if(!m.open)m.showModal()
}
function closeDialog(){ $('#modal').close() }
function showFilter(){
 dialog('問題を絞り込む','<h4>表示する問題</h4><div class="filters">'+Object.entries(filterNames).map(([k,t])=>'<button data-do="f:'+k+'" class="btn '+(filter===k?'on':'')+'">'+t+'</button>').join('')+'</div><h4>出題範囲</h4><select id="ch"><option value="0">すべての章</option>'+Object.entries(CHAPTERS).map(([k,t])=>'<option value="'+k+'" '+(chapterFilter==k?'selected':'')+'>第'+k+'章　'+t+'</option>').join('')+'</select><div class="mfoot"><button data-do="clear">すべて解除</button><span class="grow"></span><button class="btn primary" data-do="apply">適用する</button></div>')
}
function stats(){
 dialog('学習記録','<div class="stats"><div>正解した問題<strong>'+counts()+' <small>/ 100</small></strong></div><div>要復習<strong>'+BANK.filter(p=>status(p.id)&&status(p.id)!=='AC').length+' <small>問</small></strong></div><div>未提出<strong>'+(100-Object.keys(state.recent).length)+' <small>問</small></strong></div></div><h4>章ごとの進捗</h4>'+Object.entries(CHAPTERS).map(([id,name])=>{
   let problems=BANK.filter(x=>x.ch==id),ok=problems.filter(x=>isSolved(x.id)).length
   return '<button class="score" data-do="study:'+id+'"><span>第'+id+'章</span><b>'+name+'</b><span class="track"><i style="width:'+100*ok/problems.length+'%"></i></span><small>'+ok+' / '+problems.length+'</small>'+icon('right',15)+'</button>'
 }).join('')+'<p class="muted">一度でも正解した問題は正解数に含まれます。その後の提出で間違えると、再び正解するまで「要復習」にも表示されます。章名を選ぶと、その章の問題を開けます。</p>','wide')
}
function history(){
 dialog('提出履歴','<p class="muted">提出したコードや端末の操作と判定結果を新しい順に最大 150 件保存します。「テスト実行」の結果は履歴に残りません。</p>'+(state.history.length?state.history.map((r,i)=>'<button class="submission" data-do="detail:'+i+'">'+badge(r.verdict)+'<div><b>Q'+num(r.id)+'　'+esc(recordTitle(r))+'</b><small>'+new Date(r.ts).toLocaleString('ja-JP')+'　'+(r.kind==='lab'?'操作演習':'コード演習')+'　'+r.ok+' / '+r.total+' 件成功'+recordEdition(r)+'</small></div>'+icon('right',16)+'</button>').join(''):'<div class="empty">'+illustration+'<b>まだ提出はありません</b>「提出する」を押すと、ここに履歴が表示されます。</div>'),'wide')
}
function recordEdition(r){
 return PREVIOUS[r.id]?'　'+((r.revision||1)===1?'旧版':'更新版'):''
}
function recordTitle(r){
 const item=(r.revision||1)===1&&PREVIOUS[r.id]?PREVIOUS[r.id]:BANK[r.id-1]
 return r.kind==='lab'&&item.lab?item.lab.title:item.title
}
function detail(i){
 const r=state.history[i]
 dialog('Q'+num(r.id)+'　'+esc(recordTitle(r)),'<div class="verdict">'+badge(r.verdict)+labels[r.verdict]+'　'+r.ok+'/'+r.total+' 件成功'+recordEdition(r)+'</div><div class="block solution"><pre class="cm-s-pydeck"></pre>'+ib('copy','copy',r.kind==='lab'?'操作履歴をコピー':'提出コードをコピー')+'</div><div class="mfoot"><button data-do="history">'+icon('left',15)+'履歴へ</button><div class="grow"></div><button class="btn primary" data-do="open:'+r.id+'" data-mode="'+(r.kind==='lab'?'lab':'code')+'">問題を開く</button></div>','wide')
 if(r.kind==='lab')$('#modal pre').textContent=r.code||'操作なし'
 else CodeMirror.runMode(r.code,'python',$('#modal pre'))
}
function help(){
 dialog('PyDeck の使い方','<h4>1　基礎知識を読んで問題を解く</h4>'+
 '<p>初めは「縦並び」で、問題文の下にエディターまたは端末、その下に結果が表示されます。画面上部で「横並び」を選ぶと、解答欄と結果が問題文の右に移ります。「縦並び」で元に戻せます。</p>'+
 '<p>「基礎知識」でコード例と出力を見比べながら文法を学べます。「例を試す」を押すと、解答の下書きを残したままコード例を書き換えて実行できます。実行結果は提出履歴に残りません。</p>'+
 '<p>端末の印が付いた 11 問では「操作演習」が開きます。端末に 1 行ずつ入力し、操作の確認欄にチェックが付いたら提出してください。仮想環境と pip の操作はブラウザー内で再現します。パソコンの設定やファイルには影響しません。問題を移ると端末は初期状態に戻ります。</p>'+
 '<p>操作で解ける問題を探すには、問題一覧の絞り込みで「操作演習」を選んでください。「コード演習」に切り替えると、同じ分野の入出力問題にも挑戦できます。どちらで正解しても 1 問として数えます。</p>'+
 '<p>旧版の解答例で引き続き正解できる問題は自動で更新され、正解済みの記録と下書きが残ります。解答の変更が必要な正解済みの問題には「Update!」が表示されます。アップデートを選ぶと、その問題の正解済みの記録と下書きがリセットされます。「今はしない」で旧版を使い続け、タブの右側からいつでも更新できます。</p>'+
 '<p>コードを書く問題では「問題文」で入出力の形式を確認し、main.py に解答を書いてください。最初に表示されたコードは書き換えて構いません。input() などで入力を読み取り、print() で答えだけを出力します。</p>'+
 '<h4>2　コードを試して提出する</h4><p>コード演習では「テスト実行」を押すと、2 つの入力例でコードを試せます。自分で値を指定するには「カスタム入力」を開いてください。どちらも Ctrl + Enter で実行できます。</p>'+
 '<p>「提出する」を押すと、入力例に加えてほかの入力でも採点し、結果を提出履歴に保存します。採点では標準出力の末尾の改行を 1 つだけ取り除き、残りが期待する出力と完全に一致するかを調べます。指定の文法を使ったかどうかは採点しません。</p>'+
 '<h4>3　判定結果を確認する</h4><p>AC は正解、WA は出力の不一致、CE は構文エラー、RE は実行時エラーです。すべてのテストの実行時間が合計 3 秒を超えると TLE、1 回のテストで出力が 16,384 文字を超えると OLE になります。</p>'+
 '<p>原因が分からないときは「解答・解説」を開き、自分のコードと解答例を比べてみましょう。</p>'+
 '<h4>試験との対応</h4><p>PyDeck は Python 3 エンジニア認定基礎試験の出題比率に合わせて、全 100 問を各章に配分した非公式のオリジナル教材です。第 13 章からの出題はありません。本試験は選択式です。PyDeck ではコードを書いたり、端末を操作したりして練習できます。</p>'+
 '<p><a href="https://pythonic-exam.com/exam/basic" target="_blank" rel="noopener noreferrer">公式の試験範囲 '+icon('link',14)+'</a>　<a href="https://docs.python.org/ja/3.9/tutorial/index.html" target="_blank" rel="noopener noreferrer">Python チュートリアル '+icon('link',14)+'</a></p>'+
 '<h4>実行環境と学習データ</h4><p>Pyodide を使ってブラウザー上で Python '+PYTHON_VERSION+' を実行します。外部パッケージの追加やインターネット接続が必要な処理には対応していません。内容を理解しているコードだけを実行してください。</p>'+
 '<p>提出履歴と下書きはこのブラウザーに保存されます。PyDeck の HTML ファイルを移動する前に「設定」を開き、「書き出す」で学習データを保存してください。</p><button class="linkbtn" data-do="licenses">使用しているライブラリとライセンス</button>','wide')
}
function settings(){
 dialog('設定','<h4>エディター</h4><label class="setline">文字サイズ<div>'+ib('smaller','minus','文字を小さく')+'<span id="font">'+state.font+' px</span>'+ib('larger','plus','文字を大きく')+'</div></label><label class="setline">長い行を折り返す<input id="wrap" type="checkbox" '+(state.wrap?'checked':'')+'></label><h4>学習データ</h4><p class="muted">下書き、正解状況、ブックマーク、提出履歴をこのブラウザーに保存します。バックアップをファイルに書き出せます。</p><div class="filters"><button class="btn" data-do="export">'+icon('download')+'書き出す</button><button class="btn" data-do="import">'+icon('upload')+'読み込む</button></div><input type="file" id="incoming" accept=".json" hidden>')
 $('#wrap').onchange=e=>{state.wrap=e.target.checked;cm.setOption('lineWrapping',state.wrap);persist()}
 $('#incoming').onchange=restore
}
async function restore(e){
 let file=e.target.files[0]; if(!file)return
 try{
   if(file.size>10000000)throw Error()
   const {app,progress:p}=JSON.parse(await file.text())
   const id=n=>Number.isInteger(n)&&!!BANK[n-1], ids=a=>Array.isArray(a)&&a.every(id)&&new Set(a).size===a.length
   const validState=s=>['AC','RE','CE','TLE','WA','OLE'].includes(s)
   if(app!=='PyDeck-v1'||!id(p.last)||!ids(p.stars)||!ids(p.solved)||!Number.isInteger(p.font)||p.font<12||p.font>24||typeof p.wrap!=='boolean')throw Error()
   if(!Array.isArray(p.history)||p.history.length>150||!p.history.every(r=>id(r.id)&&validState(r.verdict)&&typeof r.code==='string'&&Number.isInteger(r.ts)&&Number.isInteger(r.ok)&&Number.isInteger(r.total)))throw Error()
   if(![p.drafts,p.recent].every(obj=>obj&&obj.constructor===Object&&Object.keys(obj).every(k=>id(+k)))||!Object.values(p.drafts).every(x=>typeof x==='string')||!Object.values(p.recent).every(validState))throw Error()
   const objectMap=obj=>obj&&obj.constructor===Object&&Object.keys(obj).every(k=>id(+k))
   if(p.revisions!==undefined&&(!objectMap(p.revisions)||!Object.entries(p.revisions).every(([k,v])=>PREVIOUS[k]&&[1,BANK[k-1].revision].includes(v))))throw Error()
   if(p.modeSolved!==undefined&&(!objectMap(p.modeSolved)||!Object.entries(p.modeSolved).every(([k,v])=>BANK[k-1].lab&&Array.isArray(v)&&v.every(m=>['lab','code'].includes(m)))))throw Error()
   if(!p.history.every(r=>r.revision===undefined||[1,BANK[r.id-1].revision].includes(r.revision)))throw Error()
   if(!confirm('読み込むと、現在の学習データ（進捗や下書きなど）がファイルの内容に置き換わります。読み込みますか？'))return
   state=migrateProgress(p);closeDialog();openProblem(p.last);toast('学習データを読み込みました')
 }catch{alert('PyDeck から書き出した有効な JSON ファイルを選んでください。')}
}

function showSidebar(){
 if(sideWidth.matches)document.body.classList.add('drawer')
 else document.body.classList.remove('hiddenSide')
}
$('#modal').addEventListener('click',e=>{if(e.target===$('#modal')&&!e.target.matches(':hover'))closeDialog()})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
   if($('#modal').open)return
   document.body.classList.remove('drawer','zoomed');refreshZoom()
 }
 if((e.metaKey||e.ctrlKey)&&e.key==='Enter'&&e.target.id==='custom'){e.preventDefault();start(false)}
})
document.addEventListener('click',async e=>{
 const btn=e.target.closest('[data-do]')
 if(!btn||btn.disabled)return
 const [act,arg]=btn.dataset.do.split(':')
 switch(act){
 case 'close':closeDialog();break
 case 'update':showUpdate();break
 case 'accept-update':acceptUpdate();break
 case 'exercise':
   tab='problem';problem()
   if($('#work').classList.contains('stacked')||$('#work').scrollWidth>$('#work').clientWidth)$('#tabs .active').focus({preventScroll:true})
   else if(labMode)terminal.input.focus()
   else cm.focus()
   break
 case 'layout':
   if(btn.getAttribute('aria-pressed')==='true')break
   setLayout(arg)
   try{localStorage.setItem(layoutKey,arg)}catch{}
   break
 case 'mode':
   if(labMode!==(arg==='lab')&&!job){setLabMode(arg==='lab');problem()}
   else if(job)toast('実行を中止してから切り替えてください')
   break
 case 'focus-editor':case 'focus-terminal':
   $('#right').scrollIntoView({block:'start',inline:'nearest'})
   if(labMode)terminal.input.focus()
   else cm.focus()
   break
 case 'term-submit':terminal.submit();break
 case 'term-zoom':document.body.classList.toggle('zoomed');refreshZoom();terminal.input.focus();break
 case 'term-reset':
   if(!terminal.transcript||terminal.failed||confirm('この問題の端末を初期状態に戻しますか？ 提出履歴は残ります。')){
     terminal.dispose();terminal=new PracticeTerminal(q);refreshZoom();terminal.input.focus()
   }
   break
 case 'side':if(sideWidth.matches)document.body.classList.toggle('drawer');else document.body.classList.toggle('hiddenSide');list(true);break
 case 'ch':if(search)break;folded.has(arg)?folded.delete(arg):folded.add(arg);list();break
 case 'open':
    if($('#modal').open&&!filtered().some(p=>p.id===+arg)){filter='all';chapterFilter=0;search='';$('#search').value=''}
    closeDialog()
    if(q.id===+arg&&terminal){
      document.body.classList.remove('drawer')
      if(btn.dataset.mode){setLabMode(btn.dataset.mode==='lab');tab='problem';problem()}
      $('#work').scrollTo(0,0)
      if(hasUpdate(q.id))showUpdate()
    }else openProblem(+arg,true,btn.dataset.mode!=='code')
    break
 case 'tab':
   tab=arg;problem()
   $('#tabs .active').focus({preventScroll:true})
   break
 case 'try':tryExample(q.lesson);break
 case 'low':lower=arg;compact=false;renderOutput();break
 case 'compact':compact=!compact;renderOutput();break
 case 'sample':inputText=q.tests[+arg][0];$('#custom').value=inputText;break
 case 'copy':{
   let val=btn.closest('.block').querySelector('pre').textContent
   try{await navigator.clipboard.writeText(val)}catch{
    let box=document.createElement('textarea');box.value=val;btn.parentNode.append(box);box.select()
    let success=document.execCommand('copy');box.remove()
    if(!success){toast('テキストを選択してコピーしてください');break}
   }
   btn.innerHTML=icon('check',16);setTimeout(()=>btn.innerHTML=icon('copy',16),1300);toast('コピーしました');break
 }
 case 'star':state.stars=starred(q.id)?state.stars.filter(id=>id!==q.id):[...state.stars,q.id];star();persist();list();toast(starred(q.id)?'ブックマークに追加しました':'ブックマークを外しました');break
 case 'expand':document.body.classList.toggle('zoomed');refreshZoom();cm.focus();break
 case 'reset':if(cm.getValue()===q.starter||confirm('この問題のコードを初期状態に戻しますか？')){
   cm.setValue(q.starter);delete state.drafts[q.id];persist();result=null;renderOutput();cm.setCursor(cm.lastLine(),0);cm.focus()
 }break
 case 'run':job?stop('実行を中止しました'):start(false);break
 case 'submit':start(true);break
 case 'case':selected=+arg;renderOutput();break
 case 'filter':showFilter();break
 case 'f':$$('.filters .on').forEach(el=>el.classList.remove('on'));btn.classList.add('on');break
 case 'apply':filter=$('.filters .on').dataset.do.split(':')[1];chapterFilter=+$('#ch').value;folded.clear();closeDialog();list();$('#list').scrollTop=0;break
 case 'clear':filter='all';search='';chapterFilter=0;$('#search').value='';folded.clear();closeDialog();list(true);break
 case 'history':history();break
 case 'detail':detail(+arg);break
 case 'stats':stats();break
 case 'study':{
    filter='all';search='';$('#search').value='';chapterFilter=+arg;closeDialog()
    const arr=filtered()
    openProblem((arr.find(p=>!isSolved(p.id))||arr[0]).id)
    break
 }
 case 'help':help();break
 case 'licenses':dialog('ライセンス',$('#notices').innerHTML,'wide');break
 case 'settings':settings();break
 case 'larger':case 'smaller':state.font=Math.min(24,Math.max(12,state.font+(act==='larger'?1:-1)));$('#font').textContent=state.font+' px';$('#editor').style.fontSize=state.font+'px';cm.refresh();persist();break
 case 'export':{
   const link=document.createElement('a')
   link.href=URL.createObjectURL(new Blob([JSON.stringify({app:'PyDeck-v1',progress:state})],{type:'application/json'}))
   link.download='PyDeck-'+new Date().toISOString().slice(0,10)+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),4000);break
 }
 case 'import':$('#incoming').click();break
 }
})
layout()
