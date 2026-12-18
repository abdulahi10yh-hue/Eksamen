(() => {
  'use strict';
  const conversations=new Map(),modelId='Qwen2.5-1.5B-Instruct-q4f32_1-MLC';
  let pendingEngine=null;
  const node=(tag,txt)=>{const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;return e;};
  const button=label=>{const b=node('button',label);b.type='button';return b;};
  const format=value=>Array.isArray(value)?'['+value.map(format).join('; ')+']':typeof value==='number'?value.toLocaleString('nb-NO',{maximumFractionDigits:6}):String(value);
  async function getEngine(progress){
    if(!pendingEngine)pendingEngine=(async()=>{
      try{
        if(navigator.gpu&&await navigator.gpu.requestAdapter()){
          const lib=await import('https://cdn.jsdelivr.net/npm/@mlc-ai/web-llm@0.2.79/lib/index.js');
          const engine=await lib.CreateMLCEngine(modelId,{initProgressCallback:r=>progress(r.text)},{context_window_size:2048});
          return async messages=>(await engine.chat.completions.create({messages,temperature:.2,max_tokens:250})).choices[0]?.message?.content;
        }
      }catch{progress('Åpner modellen for prosessoren …');}
      return cpuEngine();
    })().catch(err=>{pendingEngine=null;throw err;});
    return pendingEngine;
  }
  function cpuEngine(){
    const worker=new Worker('stat-tutor-worker.js?v=12',{type:'module'});
    return (messages,progress)=>new Promise((resolve,reject)=>{
      const fail=msg=>{worker.terminate();pendingEngine=null;reject(Error(msg));};
      worker.onerror=e=>fail(e.message);
      worker.onmessage=({data})=>{if(data.progress)progress(data.progress);else if(data.error)fail(data.error);else resolve(data.reply);};
      worker.postMessage(messages);
    });
  }
  let exam=null, selectedKey='',conversationId='',busy=false;
  const drafts=new Map();
  const dock=node('div');dock.id='tutor-dock';
  const launch=button('Lær med AI');launch.className='tutor-launch';launch.setAttribute('aria-haspopup','dialog');launch.setAttribute('aria-expanded','false');launch.setAttribute('aria-controls','tutor-panel');
  const panel=node('section');panel.id='tutor-panel';panel.hidden=true;panel.setAttribute('role','dialog');panel.setAttribute('aria-label','Lær med AI');
  const top=node('div');top.className='tutor-top';const close=button('×');close.setAttribute('aria-label','Lukk fagchatten');top.append(node('h2','Lær med AI'),close);
  const context=node('label','Spør om');const selector=node('select');context.append(selector);
  const subtitle=node('p');subtitle.className='tutor-subtitle';
  const log=node('div');log.className='tutor-log';log.setAttribute('role','log');log.setAttribute('aria-live','polite');
  const form=node('form'),input=node('textarea');input.rows=2;input.maxLength=600;input.required=true;input.placeholder='Skriv et spørsmål …';input.setAttribute('aria-label','Ditt spørsmål');
  const actions=node('div');actions.className='tutor-actions';const send=button('Send');send.type='submit';send.className='primary';const facit=button('Vis beregnet fasit');
  const status=node('small');status.setAttribute('role','status');const modelNote=node('small','Lokal AI · omtrent 1 GB lastes ned første gang.');
  actions.append(send,facit);form.append(input,actions,status,modelNote);panel.append(top,context,subtitle,log,form);dock.append(launch,panel);
  function mount(){const target=document.fullscreenElement||document.body;if(dock.parentElement!==target)target.append(dock);}
  function active(){return exam?.ui.isConnected?exam:null;}
  function current(){
    const session=active(),item=session?.items.find(x=>x.key===selectedKey);
    if(item)return {id:session.id+'/'+item.key,subject:'statistikk',session,item,ready:session.ready};
    const sheet=document.querySelector('[data-full-view] .exam-page');
    const subject=document.body.dataset.subject==='stat'?'statistikk':document.body.dataset.subject==='budget'?'budsjettering':'statistikk og budsjettering';
    const title=sheet?.querySelector('h2')?.textContent||'';
    const parent=sheet?.closest('[data-full-view]')?.querySelector('h1')?.textContent||'';
    return {id:subject+'/'+parent+'/'+title,subject,title,sheet};
  }
  function history(id){if(!conversations.has(id))conversations.set(id,[]);return conversations.get(id);}
  function drawLog(){log.replaceChildren();for(const m of history(conversationId)){const p=node('p');p.append(node('strong',m.role==='user'?'Du':m.facit?'Beregnet fasit':'Lær med AI'),node('span',m.content));log.append(p);}log.scrollTop=log.scrollHeight;}
  function update(){
    mount();const session=active();
    if(!session?.items.some(x=>x.key===selectedKey))selectedKey=session?.items[0]?.key||'';
    selector.replaceChildren();for(const x of session?.items||[]){const opt=node('option','Oppgave '+x.num+' · '+x.p.label);opt.value=x.key;selector.append(opt);}
    selector.value=selectedKey;context.hidden=!session;
    const c=current();if(c.id!==conversationId){drafts.set(conversationId,input.value);conversationId=c.id;input.value=drafts.get(c.id)||'';status.textContent=busy?'Et spørsmål behandles …':'';}
    facit.hidden=!c.ready;subtitle.textContent=session?(session.ready?'Spør om metoden, tallene eller ditt eget svar.':'Under eksamen kan du be om hint og forklaringer.'):(c.title||'Spør om '+c.subject+'.');
    drawLog();
  }
  function toggle(show){update();panel.hidden=!show;launch.hidden=show;launch.setAttribute('aria-expanded',String(show));if(show){const calc=document.querySelector('#calculator:popover-open');calc?.hidePopover();input.focus();}else launch.focus();}
  launch.onclick=()=>toggle(true);close.onclick=()=>toggle(false);
  selector.onchange=()=>{selectedKey=selector.value;update();};
  document.addEventListener('keydown',e=>{if(!panel.hidden&&e.key==='Escape'){toggle(false);e.preventDefault();}});
  document.addEventListener('click',e=>{if(!panel.hidden&&e.target.closest('[data-calculator]')){panel.hidden=true;launch.hidden=false;launch.setAttribute('aria-expanded','false');}});
  document.addEventListener('focusin',e=>{const key=e.target.dataset?.answer;if(key&&active()?.items.some(x=>x.key===key)){selectedKey=key;if(!panel.hidden)update();}});
  window.addEventListener('hashchange',()=>queueMicrotask(update));
  document.addEventListener('fullscreenchange',mount);
  input.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();form.requestSubmit();}};
  const Speech=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(Speech){const mic=button('Dikter');actions.append(mic);mic.onclick=()=>{const speech=new Speech();speech.lang='nb-NO';mic.disabled=true;speech.onresult=e=>{input.value=(input.value+' '+e.results[0][0].transcript).trim().slice(0,600);input.focus();};speech.onend=()=>{mic.disabled=false;};speech.onerror=()=>{status.textContent='Diktering er utilgjengelig. Du kan skrive spørsmålet.';};try{speech.start();}catch{mic.disabled=false;}};}
  const solution=p=>format(p.answer)+'\n'+p.formula+'\n'+p.steps;
  facit.onclick=()=>{const c=current();if(!c.ready||!c.item)return;c.session.mark(c.item,3);history(c.id).push({role:'assistant',content:solution(c.item.p),facit:true});drawLog();};
  function modelContext(c){
    if(c.item){const x=c.item,entered=c.session.ui.querySelector('[data-answer="'+x.key+'"]')?.value;
      return JSON.stringify({tema:x.g.topic,oppgave:x.g.intro,tabell:x.g.table,deloppgave:x.p.label,elevsvar:entered,kilde:x.g.source,...(c.ready?{fasit:solution(x.p)}:{hint:x.p.hint})});
    }
    return c.sheet?[c.title,...Array.from(c.sheet.querySelectorAll('.sheet-intro,table,legend,.sheet-answer>span'),e=>e.textContent)].join('\n').slice(0,2200):'Generelt fagspørsmål.';
  }
  form.onsubmit=async e=>{
    e.preventDefault();const question=input.value.trim();if(!question||busy)return;
    update();const c=current(),h=history(c.id),recent=h.filter(m=>!m.facit).slice(-4);
    if(recent[0]?.role==='assistant')recent.shift();
    const messages=[{role:'system',content:'Du er en faglærer i '+c.subject+'. Svar kort på norsk. Følg opp elevens spørsmål. Bruk oppgavens tall når du forklarer. '+(c.ready?'Bruk den beregnede fasiten.':c.item||c.sheet?'Gi metodehjelp under eksamen. La studenten regne ut og velge svaret selv.':'')+'\n'+modelContext(c)},...recent.map(m=>({role:m.role,content:m.content.slice(0,600)})),{role:'user',content:question}];
    const userMessage={role:'user',content:question};busy=true;send.disabled=true;h.push(userMessage);drawLog();input.value='';
    const tell=t=>{if(conversationId===c.id)status.textContent=t;};tell('Åpner språkmodellen …');
    try{const engine=await getEngine(tell);tell('Forbereder AI-svaret …');const reply=(await engine(messages,tell))?.trim();if(!reply)throw Error('Tomt svar');c.session?.mark(c.item,1);h.push({role:'assistant',content:reply});tell('');}
    catch{h.splice(h.indexOf(userMessage),1);drafts.set(c.id,question);if(conversationId===c.id&&!input.value)input.value=question;tell('Kunne ikke laste eller kjøre modellen. Sjekk nettforbindelsen og prøv igjen.');}
    finally{busy=false;send.disabled=false;if(conversationId!==c.id)status.textContent='';drawLog();}
  };
  function attach(ui,items,id,ready,mark){exam=items.length?{ui,items:items.filter(x=>ui.querySelector('#ss-'+x.key.replace('.','-'))),id,ready,mark}:null;if(!exam?.items.length)exam=null;update();}
  mount();window.StatTutor={attach};
})();
