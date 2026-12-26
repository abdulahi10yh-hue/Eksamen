(()=>{
'use strict'
const route=Room.route
let dispose
// The model runs in an isolated worker, including when opened from a ZIP extract.
function inference(){
 let generate,stream,lib
 self.onmessage=async ({data})=>{
  try{
   if(!generate){
    lib=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/dist/transformers.min.js')
    lib.env.allowLocalModels=false
    lib.env.backends.onnx.wasm.numThreads=1
    lib.env.backends.onnx.wasm.proxy=false
    generate=await lib.pipeline('text-generation','onnx-community/Qwen2.5-0.5B-Instruct',{
     device:'wasm',dtype:'q8',progress_callback:p=>{
      if(p.status==='progress'&&p.file.endsWith('.onnx'))postMessage({mb:Math.round(p.loaded/1000000)})
     }
    })
   }
   postMessage({working:true})
   stream=new lib.TextStreamer(generate.tokenizer,{skip_prompt:true,skip_special_tokens:true,callback_function:text=>postMessage({text})})
   const result=await generate(data,{max_new_tokens:90,no_repeat_ngram_size:3,do_sample:false,repetition_penalty:1.13,return_full_text:false,streamer:stream})
   const value=result[0].generated_text
   postMessage({done:true,answer:typeof value==='string'?value:value.at(-1)?.content})
  }catch(e){postMessage({error:e.message||'Ukjent feil'})}
 }
 postMessage({ready:true})
}
Room.route=function(k,root,nav){
 dispose?.()
 if(k!=='ki')return route(k,root,nav)
 Macro.stop()
 document.body.classList.remove('landing')
 document.body.dataset.subject='ki'
 document.querySelector('#nav').replaceChildren()
 document.querySelector('#crumb').textContent='Makroøkonomi · KI-klasserom'
 root.innerHTML=`<div id="classroom">
 <small class="kicker">Makroøkonomi · Lokal test</small>
 <h1>KI-klasserom</h1>
 <section class="card">
 <div class="ki-grid"><label>Oppgavesett<select id="ks"></select></label><label>Deloppgave<select id="kq"></select></label></div>
 <p id="kc"></p><h2 id="kp"></h2>
 <label>Ditt svar eller spørsmål<textarea id="ka" maxlength="900" rows="4" placeholder="Forklar med egne ord, eller skriv hva du står fast på …"></textarea></label>
 <button class="action primary" id="quick">Sjekk svar uten KI</button>
 <p id="feedback" role="status"></p><p><strong>Eksperimentell KI</strong> · Kan bruke flere minutter og gi svake svar på norsk.</p>
 <div class="launch"><button id="kf">KI-tilbakemelding</button><button id="kh">KI-hint</button><button id="ke">KI-forklaring</button><button hidden id="kx">Stopp</button></div>
 <p id="ksize">KI kan laste ned ca. 550 MB fra Hugging Face og jsDelivr. Bruk gjerne Wi-Fi. Modellen kjører på prosessoren i nettleseren. Svarene dine sendes ikke til en KI-tjeneste.</p>
 <p id="kst" role="status"></p><progress hidden id="kbar"></progress>
 <div id="kr" hidden><strong>KI-svar · Qwen2.5 0.5B</strong><pre id="ko"></pre><small>Modellen kan feile. Sjekk særlig tall og årsakssammenhenger.</small></div>
 <details id="kl"><summary>Sjekk løsningsforslaget</summary><pre id="kv"></pre></details>
 </section></div>`
 const $=id=>root.querySelector('#'+id),sets=$('ks'),qs=$('kq'),bank=Macro.bank
 let worker,job,timer,rows
 const note=s=>$('kst').textContent=s
 function busy(b){
  for(const id of ['ks','kq','ka','quick','kf','kh','ke'])$(id).disabled=b
  $('kx').hidden=$('kbar').hidden=!b
  clearTimeout(timer)
  if(b)timer=setTimeout(()=>fail('Tidsavbrudd. Prøv igjen med andre faner lukket.'),600000)
 }
 let link,boot
 function release(){clearTimeout(boot);if(link)URL.revokeObjectURL(link);link=null}
 function stop(){clearTimeout(timer);worker?.terminate();worker=null;release()}
 dispose=()=>{stop();dispose=null}
 function fail(reason){stop();busy(false);note(reason);$('kr').hidden=true}
 $('kx').onclick=()=>fail('Stoppet. Du kan fortsatt bruke løsningsforslaget.')
 function choose(){
  job=rows[qs.selectedIndex]
  $('kc').textContent=job.context
  $('kp').textContent=job.q
  $('kv').textContent=job.a
  $('feedback').textContent=$('ka').value=$('ko').textContent=''
  $('kl').open=false;$('kr').hidden=true;note('')
 }
 function list(){
  rows=bank.filter(b=>String(b.year)===sets.value)
  qs.replaceChildren(...rows.map(b=>new Option(b.part+' · '+b.title,b.id)))
  choose()
 }
 sets.replaceChildren(...[...new Set(bank.map(b=>b.year))].map(y=>new Option((typeof y==='number'?'Eksamen ':'Øvingssett ')+y,y)))
 sets.onchange=list;qs.onchange=choose;list()
 $('ka').oninput=()=>{$('feedback').textContent='';$('kr').hidden=true;note('')}
 $('quick').onclick=()=>{
  const a=$('ka').value.trim()
  if(job.id==='2025-1a'&&/lavere|høyere|større|mindre/i.test(a)&&!/voks|vekst|øker|stiger/i.test(a)){
   $('feedback').textContent='Faglig hint uten KI · Du sammenligner nivåene. Oppgaven spør om veksten. Hvis faktisk BNP øker fra 90 til 95 og potensielt BNP fra 100 til 102, hvilket vokser raskest? Hvilket ligger fortsatt lavest?'
   return
  }
  $('feedback').textContent=a?'Regelbasert sjekk av tekst og tall. '+Macro.localGrade(job,a).note:'Skriv et svar først.'
 }
 const repeats=s=>/(?:\b[\p{L}]{4,}\b[\s,.]*)/u.test(s)&&/([\p{L}]{4,})(?:[,\s.]+\1){2}/iu.test(s)
 function ask(action,retry=false){
  const answer=$('ka').value.trim()
  if(action==='kf'&&!answer){note('Skriv et svar først, eller be om et hint.');$('ka').focus();return}
  const instruction={kf:'Vurder svaret faglig. Godta egne formuleringer. Nevn ett konkret punkt og still ett oppfølgingsspørsmål. Ikke gi karakter.',kh:'Gi ett lite hint som et spørsmål. Ikke avslør svaret.',ke:'Forklar løsningen i to korte trinn med en enkel begrunnelse.'}[action]
  busy(true);$('kr').hidden=true;$('ko').textContent='';$('kl').open=false
  note(worker?'Leser oppgaven …':'Henter modellen fra nett eller lokal hurtigbuffer …')
  try{
   if(!worker){
    link=URL.createObjectURL(new Blob(['('+inference.toString()+')()'],{type:'text/javascript'}))
    let ready=false
    function startupError(reason){
     if(!ready&&!retry){stop();ask(action,true);return}
     fail((ready?'KI stoppet under kjøring. ':'Kunne ikke starte nettleserens KI-prosess. ')+reason+' Du kan bruke «Sjekk svar uten KI».')
    }
    const type=(location.protocol==='file:')!==retry?'classic':'module'
    try{worker=new Worker(link,{type})}catch(e){startupError(e.message);return}
    const current=worker
    boot=setTimeout(()=>startupError('Ingen respons etter 15 sekunder.'),15000)
    worker.onerror=e=>{if(worker===current)startupError(e.message||'Nettleseren oppga ingen feildetaljer.')}
    worker.onmessage=({data:d})=>{
     if(worker!==current)return
     if(d.ready){ready=true;release();note('Nettleseren er klar. Henter KI-modellen …');return}
     if(d.error){fail('Kunne ikke kjøre modellen. Sjekk nett og ledig minne. '+d.error.slice(0,160));return}
     if(d.mb!=null)note(d.mb>=512?'Starter modellen på prosessoren …':'Henter modellen … '+d.mb+' av 512 MB')
     if(d.working)note('Lager et svar … Dette kan ta litt tid.')
     if(d.text){
      $('ko').textContent+=d.text
      if(repeats($('ko').textContent)){fail('KI gjentok seg. Bruk sjekk uten KI eller åpne løsningsforslaget.');return}
     }
     if(d.done){
      busy(false)
      if(!d.answer?.trim()||repeats(d.answer)||!/(^|\s)(er|en|et|som|å|det|kan|fordi|hva|hvordan|vil|hvis|når|hvorfor|med|i|på|og|hvilken|hvilke|hvilket|du)\s/i.test(d.answer)){fail('Kunne ikke bekrefte et brukbart svar på norsk. Se løsningsforslaget.');return}
      $('kr').hidden=false;$('ko').textContent=d.answer.trim()
      note('Ferdig. Sammenlign med løsningsforslaget under.')
     }
    }
   }
   worker.postMessage([{role:'system',content:'Du er en lærer i makroøkonomi. Skriv kort på norsk bokmål. Bruk bare fagstoffet i oppgaven og fasiten.'},
   {role:'user',content:[job.context,job.q,'Fasit: '+job.a,'Fra studenten: '+answer,instruction,'Svar på norsk.'].join('\n')}])
  }catch(e){fail('Kunne ikke starte KI. '+e.message)}
 }
 for(const id of ['kf','kh','ke'])$(id).onclick=()=>ask(id)
 return true
}
})()