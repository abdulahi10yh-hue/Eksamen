(()=>{
 const all=()=>[...window.ordinaryPapers,...window.kontePapers];
 const key=i=>'bv.fullpaper.original.v2.'+i;
 const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const load=i=>{try{return JSON.parse(localStorage.getItem(key(i)))}catch{return null}};
 let selected=0;
 function select(i){selected=i;try{sessionStorage.setItem('bv.paper',String(i))}catch{}location.hash='helprove'}
 function paperScore(paper,state){
   return paper.questions.reduce((sum,q,k)=>sum+q.fields.filter((f,j)=>grade(f,state.answers[k][j])).length,0);
 }
 window.mountFullPapers=heading=>{
   const panel=document.createElement('section');panel.className='card sectiongap';
   function list(group,start){return group.map((p,j)=>{const saved=load(start+j),file=window.paperFiles?.[p.title];return '<div class="paperrow"><div><b>'+escape(p.title)+'</b><small>'+p.questions.length+' hovedoppgaver · '+p.questions.reduce((n,q)=>n+q.fields.length,0)+' delsvar'+(saved?.done?' · '+trainingGrade(paperScore(p,saved),p.questions.reduce((n,q)=>n+q.fields.length,0)):'')+'</small></div><div>'+(file?'<a class="action" href="'+escape(file)+'" download>Word</a> ':'')+'<button class="primary" data-paper="'+(start+j)+'">'+(saved?.done?'Se besvarelse':saved?'Fortsett':'Åpne sett')+'</button></div></div>'}).join('')}
   panel.innerHTML='<h2>Fullstendige prøveeksamener</h2><details class="budget-sets"><summary>Ordinær eksamen · desember 2025</summary>'+list(window.ordinaryPapers,0)+'</details><details class="budget-sets"><summary>Kontinuasjonseksamen · 2026</summary>'+list(window.kontePapers,window.ordinaryPapers.length)+'</details>';
   heading.after(panel);const short=document.createElement('h2');short.className='sectiongap';short.textContent='Korte øvingssett';panel.after(short);
   panel.querySelectorAll('[data-paper]').forEach(b=>b.onclick=()=>select(Number(b.dataset.paper)));
 };
 function readNumber(raw){const s=String(raw??'').trim().replace(/[\s\u00a0]/g,'').replace('−','-').replace(',','.');return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(s)?Number(s):NaN}
 function grade(f,v){return ExamRounding.budget(readNumber(v),f.answer,ExamRounding.budgetKind(f))}
 function questionSheet(q,index,state){
   const renderTable=t=>{
     const headings=t.headers.map(h=>'<th scope="col">'+escape(h)+'</th>').join('');
     const rows=t.rows.map(row=>'<tr>'+row.map((v,i)=>i===0?'<th scope="row">'+escape(v)+'</th>':'<td>'+escape(v)+'</td>').join('')+'</tr>').join('');
     return '<div class="sheet-table"><table>'+(t.caption?'<caption>'+escape(t.caption)+'</caption>':'')+'<thead><tr>'+headings+'</tr></thead><tbody>'+rows+'</tbody></table></div>';
   };
   const renderField=j=>{
     const f=q.fields[j];
     const val=state.answers[index][j];
     let control;
     if(f.choices){
       control='<fieldset><legend>'+escape(f.label)+'</legend>'+f.choices.map((choice,n)=>'<label><input type="radio" name="choice-'+j+'" data-val="'+j+'" value="'+(n+1)+'" '+(String(n+1)===val?'checked ':'')+(state.done?'disabled':'')+'> '+escape(choice)+'</label>').join('')+'</fieldset>';
     }else{
       control='<label class="sheet-answer"><span>'+escape(f.label)+'</span><input inputmode="decimal" data-val="'+j+'" value="'+escape(val)+'" '+(state.done?'readonly':'')+'></label>';
     }
     const correctAnswer=f.choices?.[f.answer-1]??f.answer.toLocaleString('nb-NO',{maximumFractionDigits:4});
     const blank=String(val).trim()==='';
     const flagged=state.flags?.[index+'-'+j]===true;
     const flag='<button class="sheet-flag" data-flag="'+j+'" aria-pressed="'+flagged+'">'+(flagged?'★ Markert':'☆ Marker')+'</button>';
     if(!state.done)return '<div class="sheet-field">'+control+flag+'</div>';
     const ok=grade(f,val);
     const feedback=ok?'✓ Riktig':(blank?'— Ubesvart':'✗ Feil')+' · Fasit: '+escape(correctAnswer);
     return '<div class="sheet-field result-'+(blank?'empty':ok?'ok':'wrong')+'" data-field="'+j+'">'+control+'<b>'+feedback+'</b>'+flag+'</div>';
   };
   const paragraph=text=>text?'<p class="sheet-intro">'+escape(text)+'</p>':'';
   const content=q.blocks?q.blocks.map(block=>{
     if(block.type==='table')return renderTable(block.table);
     if(block.type==='field')return renderField(block.index);
     return paragraph(block.text);
   }).join(''):paragraph(q.text)+(q.tables||[]).map(renderTable).join('')+q.fields.map((_,j)=>renderField(j)).join('');
   return '<div class="exam-page"><h2>Oppgave '+(index+1)+'　'+escape(q.title)+'</h2>'+content+'</div>';
 }
 window.regradeBudgetPapers=grades=>{
   all().forEach((paper,i)=>{
     const state=load(i);
     if(!state?.done||!Array.isArray(state.answers))return;
     paper.questions.forEach((q,k)=>q.fields.forEach((f,j)=>{
       const raw=state.answers[k]?.[j];
       if(raw===undefined)return;
       const correct=grade(f,raw);
       grades.set(state.id+'-'+k+'-'+j,{correct,error:correct?'':String(raw).trim()?'Feil svar':'Ubesvart'});
     }));
   });
 };
 window.runFullPaper=root=>{
   let i=selected;try{i=Number(sessionStorage.getItem('bv.paper')||0)}catch{}
   const paper=all()[i];if(!paper){location.hash='eksamen';return}
   let state=load(i),timer,filter='all';
   const save=()=>{try{localStorage.setItem(key(i),JSON.stringify(state))}catch{const n=root.querySelector('[data-notice]');if(n)n.textContent='Nettleseren kunne ikke lagre svaret.'}};
   const start=timed=>{const now=Date.now();state={id:crypto.randomUUID(),start:now,deadline:timed?now+180*60000:0,idx:0,done:false,answers:paper.questions.map(q=>q.fields.map(()=>''))};save();draw()};
   function finish(){if(state.done)return;state.done=true;save();paper.questions.forEach((q,k)=>q.fields.forEach((f,j)=>{const correct=grade(f,state.answers[k][j]);window.recordAttempt({id:state.id+'-'+k+'-'+j,topic:q.title,question:paper.title+' · '+f.label,grading:{value:readNumber(state.answers[k][j]),expected:f.answer,kind:ExamRounding.budgetKind(f)},correct,points:+correct,maxPoints:1,seconds:Math.round((state.times?.[k]||0)/1000/q.fields.length),error:correct?'':state.answers[k][j]===''?'Ubesvart':'Feil svar'})}));draw()}
   let last=Date.now();function account(){const now=Date.now();if(state&&!state.done){state.times??={};state.times[state.idx]=(state.times[state.idx]||0)+Math.max(0,Math.min(now,state.deadline||now)-last)}last=now}
   function tick(){if(!root.querySelector('[data-full-view]')){clearInterval(timer);return}if(!state||state.done)return;account();if(state.deadline){const left=Math.ceil((state.deadline-Date.now())/1000);if(left<=0){finish();return}root.querySelector('[data-clock]').textContent=Math.floor(left/60)+' min '+String(left%60).padStart(2,'0')+' sek'}}
   function draw(){let body;const qs=paper.questions;
     if(!state)body='<p>'+qs.length+' hovedoppgaver. Du kan gå mellom oppgavene og endre svar frem til innlevering. Oppgi tall i enheten som etterspørres. Hvert delsvar gir ett treningspoeng. Du kan bruke uavrundede tall. Hele antall må stemme nøyaktig.</p><button class="primary" data-timed>Start med 3 timers treningsfrist</button> <button data-open>Start uten tidsfrist</button>';
     else{const k=state.idx,q=qs[k];const score=state.done?paperScore(paper,state):0;
     body=(state.done?'<h2>Levert · '+score+' av '+qs.reduce((s,q)=>s+q.fields.length,0)+' poeng</h2><p><strong>'+trainingGrade(score,qs.reduce((n,q)=>n+q.fields.length,0))+'</strong></p>':'<strong data-clock>'+(state.deadline?'':'Uten tidsfrist')+'</strong>')+' <button type="button" data-calculator aria-haspopup="dialog">Kalkulator</button><div class="papersteps">'+qs.map((x,n)=>'<button data-jump="'+n+'" aria-label="Oppgave '+(n+1)+'" class="'+(k===n?'primary':'')+'">'+(n+1)+'</button>').join('')+'</div>'+questionSheet(q,k,state)+'<div class="papersteps">'+(k?'<button data-jump="'+(k-1)+'">Forrige</button>':'')+(k+1<qs.length?'<button class="primary" data-jump="'+(k+1)+'">Neste oppgave</button>':'')+(state.done?'<button data-repeat>Ta settet på nytt</button>':'<button data-submit>Lever eksamen</button>')+'</div>'}
     root.innerHTML='<section data-full-view class="card '+(i<window.ordinaryPapers.length?'ordinary-sheet':'konte-sheet')+' "><a href="#eksamen">Til eksamensoversikten</a><h1>'+escape(paper.title)+'</h1>'+body+'<p data-notice role="status"></p></section>';
     if(state?.done){
       const status=(n,j)=>!String(state.answers[n][j]).trim()?'blank':grade(qs[n].fields[j],state.answers[n][j])?'right':'wrong';
       const match=(n,j)=>filter==='all'||(filter==='flag'?state.flags?.[n+'-'+j]:status(n,j)===filter);
       const bar=document.createElement('label');bar.className='sheet-filter';bar.textContent='Vis delsvar ';
       const sel=document.createElement('select');for(const [v,t] of Object.entries({all:'Alle',right:'Riktige',wrong:'Feil',blank:'Ubesvarte',flag:'Markerte'}))sel.add(new Option(t,v));
       sel.value=filter;bar.append(sel);root.querySelector('.papersteps').before(bar);
       sel.onchange=()=>{filter=sel.value;const first=qs.findIndex((q,n)=>q.fields.some((_,j)=>match(n,j)));if(first>=0)state.idx=first;save();draw()};
       root.querySelectorAll('[data-field]').forEach(f=>f.hidden=!match(state.idx,Number(f.dataset.field)));
       const available=qs.map((q,n)=>q.fields.some((_,j)=>match(n,j)));
       if(!available.some(Boolean)){root.querySelector('.exam-page').hidden=true;bar.append('Ingen delsvar i dette utvalget.')}
       root.querySelectorAll('[data-jump]').forEach(b=>b.hidden=!available[Number(b.dataset.jump)]);
       root.querySelectorAll('button[data-jump][aria-label]').forEach(button=>{
         const n=Number(button.dataset.jump);
         const fields=qs[n].fields;
         const points=fields.filter((f,j)=>grade(f,state.answers[n][j])).length;
         const ok=points===fields.length;
         const none=fields.every((_,j)=>status(n,j)==='blank');
         if(!none)button.classList.add(ok?'result-ok':'result-wrong');
         button.textContent=(n+1)+(none?' —':ok?' ✓':' ✗');
         button.title='Oppgave '+(n+1)+' · '+points+' av '+fields.length+' riktige';
         button.setAttribute('aria-label',button.title);
       });
     }
     root.querySelectorAll('[data-flag]').forEach(b=>b.onclick=()=>{const k=state.idx+'-'+b.dataset.flag;state.flags??={};state.flags[k]=!state.flags[k];save();draw()});
     root.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>{account();state.idx=Number(b.dataset.jump);save();draw();root.scrollIntoView()});
     root.querySelectorAll('[data-val]').forEach(el=>el.oninput=()=>{account();state.answers[state.idx][+el.dataset.val]=el.value;save()});
     const on=(sel,fn)=>root.querySelector(sel)?.addEventListener('click',fn);
     on('[data-timed]',()=>start(true));on('[data-open]',()=>start(false));on('[data-repeat]',()=>{if(confirm('Starte på nytt og erstatte den lagrede besvarelsen? Tidligere treningspoeng beholdes.')){state=null;save();draw()}});
     on('[data-submit]',()=>{const blanks=state.answers.flat().filter(v=>!v.trim()).length;if(confirm('Lever besvarelsen? '+blanks+' delfelt står ubesvart.')){account();finish()}});
   }
   draw();tick();timer=setInterval(tick,1000);
 };
})();



