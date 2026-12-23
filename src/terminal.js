// One worker per exercise. Tab changes keep the terminal and the editor independent.
let labMode=false, terminal=null
const labName=lab=>lab.mode==='repl'?'Python 対話モード':'仮想シェル'
function labGoals(l,step){
 return '<ol class="lab-goals" data-step="'+step+'">'+l.goals.map((goal,i)=>{
    const state=i<step?'met':i===step?'current':''
    const label=(i<step?'完了　':'未完了　')+goal.replaceAll('`','')
    return '<li class="'+state+'" aria-label="'+esc(label)+'"><span>'+lessonText(goal)+'</span></li>'
 }).join('')+'</ol>'
}
function labArticle(l){
 const intro=l.mode==='shell'?'`$` はシェルの入力待ちを示します。':'`>>>` は Python が入力を待っている印です。'
 const files=Object.entries(l.files).map(([file,s])=>block(s,false,esc(file))).join('')
 if(tab==='lesson')return `<div class="keypoint"><h3>${icon('bulb')}キーポイント</h3><p>${lessonText(l.point)}</p></div>
  ${lessonSection('活用場面',l.usage)}
  <h3>${icon('terminal')}操作例</h3><div class="block solution lab-example"><pre>${esc(l.example)}</pre></div>
  <p>${lessonText(l.notes)}</p>
  ${lessonSection('使い分けと注意点',l.tradeoffs)}
  <section class="quiz"><h3>${icon('keyboard')}入力のしかた</h3><p>${lessonText(intro)} 記号の後ろの部分だけを入力し、Enter を押します。実際に使う名前や値は「問題文」で確認してください。</p></section>
  <button class="btn primary to-problem" data-do="tab:problem">問題文へ進む${icon('right',16)}</button>`
 if(tab==='problem')return `${taskPanel(l.task,l)}
  ${files?'<h3>'+icon('file')+'用意したファイル</h3><div class="lab-files">'+files+'</div>':''}
  <details><summary>${icon('bulb')}ヒントを見る<span class="grow"></span>${icon('chev',16)}</summary><p>${lessonText(l.hint)}</p></details>`
 return `<h3>${icon('terminal')}操作手順の例</h3><div class="block solution lab-example"><pre>${esc(l.solution)}</pre></div>
  <p>上から順に 1 行ずつ操作します。</p><h3>${icon('bulb')}解説</h3><p>${lessonText(l.explain)}</p>
  <button class="btn to-problem" data-do="tab:problem">問題文に戻る</button>`
}
function labSwitch(){
 $('#modeSwitch')?.remove()
 if(!q.lab)return
 $('#tabs').insertAdjacentHTML('afterend',`<div id="modeSwitch">
   <button data-do="mode:lab" aria-pressed="${labMode}">${icon('terminal',16)}操作演習<span class="mode-status ${modeCompleted(q.id,'lab')?'met':''}">${modeStatus(q.id,'lab')}</span></button>
   <button data-do="mode:code" aria-pressed="${!labMode}">${icon('code',16)}コード演習<span class="mode-status ${modeCompleted(q.id,'code')?'met':''}">${modeStatus(q.id,'code')}</span></button>
 </div>`)
}
function setLabMode(active){
 labMode=active&&!!q.lab
 $('#right').classList.toggle('in-lab',labMode)
 if(labMode&&!terminal)terminal=new PracticeTerminal(q)
 if(!labMode)cm.refresh()
 labSwitch()
}
class PracticeTerminal {
 constructor(question){
   const l=this.lesson=question.lab
   this.id=question.id
   this.revision=question.revision
   this.mode=l.mode
   this.step=0
   this.queue=[]
   this.prompt=l.mode==='shell'?'$':'>>>'
   this.transcript=''
   const panel=this.panel=document.createElement('section')
   panel.id='terminal'
   panel.innerHTML=`<div class="panel term-window">
     <div class="bar"><span class="term-title">${icon('terminal',19)}${labName(l)}</span>
       <span class="grow"></span><span id="termStatus">準備中</span>
       ${ib('term-reset','reset','端末を初期状態に戻す')}${ib('term-zoom','expand','端末を拡大')}
     </div>
     <div class="term-screen" role="log" aria-label="端末の入出力" aria-live="polite" tabindex="0">
       <div class="term-note">${l.mode==='shell'?'練習用のシェルです。使えるコマンドは help で確認できます。':'Python '+PYTHON_VERSION+'　式を入力し、Enter で実行します。'}</div>
       <pre id="termLog"></pre>
     </div>
     <div id="candidates"></div>
     <div class="command"><label for="termInput" id="prompt">${this.prompt}</label>
       <input id="termInput" aria-label="端末に入力" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" maxlength="4000">
       <button data-key="enter" title="入力を送信">Enter ↵</button>
     </div>
     <div class="term-keys">
       <button data-key="prev" aria-label="前の入力">↑ <span>前の入力</span></button>
       <button data-key="next" aria-label="次の入力">↓ <span>次の入力</span></button>
       <button data-key="complete">Tab 補完</button><button data-key="eof" title="Ctrl + D">入力終了</button>
       <span class="grow"></span><button data-key="interrupt">中断</button>
     </div>
    </div>
    <div class="panel term-score">
     <div class="term-progress">${icon('list')}操作の確認<span class="grow"></span><span id="stepCount"></span></div>
     ${labGoals(l,this.step)}
     <div class="term-footer"><div id="termResult" role="status"></div>
     <button data-do="term-submit" class="btn primary">${icon('send',16)}提出する</button></div>
    </div>`
   $('#right').append(panel)
   this.input=$('#termInput')
   this.input.onkeydown=e=>{
     if(e.isComposing||e.keyCode===229)return
     let op=({ArrowUp:'prev',ArrowDown:'next',Enter:'enter'})[e.key]
     if(e.key==='Tab'&&!e.shiftKey&&this.mode==='repl'&&this.input.value)op='complete'
     if(e.ctrlKey&&e.key==='d'&&this.mode!=='shell')op='eof'
     if(e.ctrlKey&&e.key==='c'&&this.input.selectionStart===this.input.selectionEnd)op='interrupt'
     if(op){e.preventDefault();this.send(op)}
   }
   this.input.oninput=()=>$('#candidates').replaceChildren()
   panel.onclick=e=>{
     const btn=e.target.closest('[data-key]')
     if(btn){
       this.send(btn.dataset.key,btn.dataset.value)
       this.input.focus({preventScroll:true})
     }else if(e.target.closest('.term-screen')&&!window.getSelection().toString()){
       this.input.focus({preventScroll:true})
     }
   }
   this.paint()
   this.boot()
 }
 dispose(){
    this.closed=true
    clearTimeout(this.timer)
    this.worker?.terminate()
    this.panel.remove()
 }
 async boot(){
    this.busy=true
    this.paint()
    this.timer=setTimeout(()=>this.fail('起動に失敗しました。端末をリセットしてください。'),20000)
    try{
      const url=await runtimeURL()
      if(this.closed||this.failed)return
      const w=this.worker=new Worker(url)
      w.onerror=()=>this.fail('実行を続けられません。端末をリセットしてください。')
      w.onmessage=({data})=>{
        if(this.closed||this.failed)return
        if(data.ready){
          const {mode,setup,files}=this.lesson
          w.postMessage({op:'init',config:{id:this.id,revision:this.revision,mode,setup,files}})
        }else if(data.terminal)this.receive(data.terminal)
        else this.fail('端末を起動できませんでした。リセットしてもう一度試してください。')
      }
    }catch{this.fail('端末を起動できませんでした。')}
 }
 fail(message){
    clearTimeout(this.timer)
    this.worker?.terminate()
    this.failed=true
    this.busy=false
    this.log(message,'error')
    this.paint()
 }
 log(text,style=''){
    if(!text)return
    const el=document.createElement('span')
    el.className=style
    el.textContent=text+'\n'
    const log=$('#termLog')
    log.append(el)
    while(log.childElementCount>160)log.firstChild.remove()
    const screen=log.parentElement
    screen.scrollTop=screen.scrollHeight
 }
 send(op,value){
    if(this.failed||this.closed)return
    if(op==='interrupt'&&this.busy&&this.ready){
      this.fail('実行を中断しました。リセットすると最初から試せます。')
      return
    }
    if(this.queue.length>=30)return
    this.queue.push({op,value})
    this.pump()
 }
 pump(){
    if(this.busy||!this.queue.length||this.failed)return
    const {op,value}=this.queue.shift()
    const line=value??this.input.value
    if(['enter','eof','interrupt'].includes(op)){
      const text=this.prompt+' '+(op==='enter'?line:op==='eof'?'^D':'^C')
      this.log(text,'typed')
      this.transcript=(this.transcript+text+'\n').slice(-12000)
      this.input.value=''
    }else if(['prev','next','complete','pick'].includes(op)){
      const key={prev:'↑',next:'↓',complete:'Tab',pick:'↳'}[op]
      this.transcript=(this.transcript+key+' '+line+'\n').slice(-12000)
    }
    this.submitted=false
    this.busy=true
    this.paint()
    $('#candidates').replaceChildren()
    this.timer=setTimeout(()=>this.fail('実行時間が 3 秒を超えました。リセットしてもう一度試してください。'),3000)
    this.worker.postMessage({op,value:line})
 }
 receive(response){
    clearTimeout(this.timer)
    this.ready=true
    this.busy=false
    this.mode=response.mode
    this.step=response.step
    this.prompt=response.prompt
    if(response.clear)$('#termLog').replaceChildren()
    if(response.edit!=null){
      this.input.value=response.edit
      this.input.setSelectionRange(response.edit.length,response.edit.length)
    }
    for(const name of response.choices||[]){
      const b=document.createElement('button')
      b.dataset.key='pick'
      b.dataset.value=name
      b.textContent=name
      $('#candidates').append(b)
    }
    this.log(response.output)
    this.log(response.error,'error')
    this.paint()
    this.pump()
 }
 paint(){
    const n=this.lesson.goals.length
    const full=this.step===n
    $('#stepCount').textContent=this.step+' / '+n
    $('#prompt').textContent=this.prompt
    $('#termStatus').textContent=this.failed?'停止中':!this.ready?'準備中':this.busy?'実行中':this.mode==='stdin'?'標準入力':this.mode==='repl'?'Python':'Shell'
    this.input.placeholder=this.failed?'端末をリセットしてください':this.mode==='stdin'?'1 行ずつ入力':this.mode==='repl'?'Python の式や文を入力':'コマンドを入力'
    this.input.disabled=!!this.failed
    $('#terminal [data-key="complete"]').hidden=this.mode!=='repl'
    $('#terminal [data-key="eof"]').hidden=this.mode!=='stdin'
    $('#terminal [data-do="term-submit"]').disabled=this.busy||!!this.failed||this.mode==='stdin'||this.prompt==='...'
    for(const list of $$('.lab-goals')){
      if(+list.dataset.step!==this.step)list.outerHTML=labGoals(this.lesson,this.step)
    }
    $('#termResult').innerHTML=this.submitted
      ? (full?badge('AC')+' 正解　<button data-do="tab:answer">解説を見る</button>':badge('WA')+' 未完了の項目があります')
      : this.failed?'リセットして再開できます':full?'すべての操作が完了しました':'操作を終えたら提出できます'
 }
 submit(){
    if(this.busy||this.failed)return
    const total=this.lesson.goals.length
    const verdict=this.step===total?'AC':'WA'
    saveSubmission({id:this.id,kind:'lab',code:this.transcript.trimEnd(),verdict,ts:Date.now(),ok:this.step,total})
    this.submitted=true
    this.paint()
 }
}
