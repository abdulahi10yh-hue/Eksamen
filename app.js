(()=>{
'use strict';
const pages={helprove:'Full prøveeksamen',oversikt:'Oversikt',trening:'Adaptiv trening',lab:'Budsjettlab',eksamen:'Prøveeksamen',feil:'Feilbank',analyse:'Eksamensanalyse',pensum:'Pensumbank',formler:'Formelark',kilder:'Kildearkiv',feiltrening:'Tren på tidligere feil'};
const paths={oversikt:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',trening:'M3 13h4l3-8 4 14 3-7h4',lab:'M3 4h18v16H3z M3 9h18 M9 9v11 M15 9v11 M3 15h18',eksamen:'M5 3h14v18H5z M8 8h8 M8 12h8 M8 16h5',feil:'M12 3l10 17H2z M12 9v5 M12 17v.3',analyse:'M3 3v17h18 M7 16v-4 M12 16V8 M17 16V5',pensum:'M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2z M12 6v15',formler:'M4 17l4-7 4 8 4-14h6',kilder:'M2 6h8l2 2h10v12H2z'};
const icon=k=>'<svg class="ico" aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const root=document.querySelector('#root');
const key='budsjettverksted.attempts.v1';
let attempts=[];
try{const saved=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(saved))attempts=saved.filter(valid)}catch{}
function valid(a){return a&&typeof a.id==='string'&&typeof a.topic==='string'&&typeof a.question==='string'&&typeof a.correct==='boolean'&&Number.isFinite(a.seconds)&&a.seconds>=0&&Number.isFinite(a.points)&&a.points>=0&&Number.isFinite(a.maxPoints)&&a.maxPoints>0&&a.points<=a.maxPoints&&Number.isFinite(Date.parse(a.at))}
function persist(list){try{localStorage.setItem(key,JSON.stringify(list))}catch{alert('Nettleseren kunne ikke lagre progresjonen. Eksporter en kopi fra Oversikt før du lukker siden.')}attempts=list}
window.getAttempts=()=>attempts.map(a=>({...a}));
window.recordAttempt=a=>{const item={...a,id:a.id||crypto.randomUUID(),at:a.at||new Date().toISOString(),seconds:Number(a.seconds)||0,points:a.points??Number(a.correct),maxPoints:a.maxPoints??1};if(valid(item)&&!attempts.some(old=>old.id===item.id))persist([...attempts,item])};
function regradeAttempts(){
 const grades=new Map();
 window.regradeBudgetPapers(grades);
 window.regradeBudgetSessions(grades);
 let changed=false;
 const revised=attempts.map(a=>{
  let result=grades.get(a.id);
  const g=a.grading;
  if(!result&&g&&Number.isFinite(g.value)&&Number.isFinite(g.expected)&&['exact','unit','money'].includes(g.kind)){
   const correct=ExamRounding.budget(g.value,g.expected,g.kind);
   result={correct,error:correct?'':a.error||'Feil svar'};
  }
  if(!result||result.correct===a.correct)return a;
  changed=true;return {...a,correct:result.correct,points:result.correct?a.maxPoints:0,error:result.error};
 });
 if(changed)persist(revised);
}
regradeAttempts();
const groups=[['Arbeidsområde',['oversikt','trening','lab','eksamen','feil']],['Fagressurser',['analyse','pensum','formler','kilder']]];
document.querySelector('#nav').innerHTML=groups.map(([title,keys])=>'<small>'+title+'</small>'+keys.map(k=>'<a href="#'+k+'">'+icon(k)+pages[k]+'</a>').join('')).join('');
try{document.body.classList.toggle('dark',localStorage.getItem('bv.theme')==='dark')}catch{}
document.querySelector('#theme').onclick=()=>{const dark=document.body.classList.toggle('dark');try{localStorage.setItem('bv.theme',dark?'dark':'light')}catch{}};
function stats(){const map=new Map();for(const a of attempts){const s=map.get(a.topic)||{points:0,max:0,n:0};s.points+=a.points;s.max+=a.maxPoints;s.n++;map.set(a.topic,s)}return [...map].sort((a,b)=>a[1].points/a[1].max-b[1].points/b[1].max)}
const link=(k,caption)=>'<a href="#'+k+'"><span class="tile-icon">'+icon(k)+'</span><span><b>'+pages[k]+'</b><small>'+caption+'</small></span></a>';
function dashboard(){
const topics=stats(),n=attempts.length,pct=n?Math.round(100*attempts.reduce((v,a)=>v+a.points,0)/attempts.reduce((v,a)=>v+a.maxPoints,0)):null;
root.innerHTML='<h1>Min studieoversikt</h1><p>Budsjettering og driftsregnskap</p><section class="hero"><svg viewBox="0 0 300 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="#517596" stroke-width=".7"/></pattern></defs><rect width="300" height="160" fill="url(#grid)"/><g fill="#467baa"><rect x="95" y="102" width="19" height="58"/><rect x="129" y="86" width="19" height="74"/><rect x="163" y="94" width="19" height="66"/><rect x="197" y="68" width="19" height="92"/><rect x="231" y="49" width="19" height="111"/><rect x="265" y="34" width="19" height="126"/></g><path d="m60 120 43-39 34 6 36-30 34 4 34-38 38-9" fill="none" stroke="#a9d5f4" stroke-width="2.5"/></svg><div><small>Din neste økt</small><h2>'+(n?'Fortsett treningen':'Start med en kartlegging')+'</h2><p>'+(n?'Lavest poengandel så langt er i '+esc(topics[0][0])+'. Øv videre og sammenlign forsøkene dine.':'Løs oppgaver på tvers av temaer og se hvor du bør legge inn mest øving.')+'</p><a class="action" href="#trening">'+(n?'Fortsett økten':'Start kartlegging')+'</a></div></section><div class="metrics">'+[['Registrerte delsvar',n],['Poengandel',n?pct+' %':'—'],['Snittid per delsvar',n?Math.round(attempts.reduce((s,a)=>s+a.seconds,0)/n)+' sek':'—']].map(([t,v])=>'<div class="stat"><span>'+t+'</span><strong>'+v+'</strong></div>').join('')+'</div><div class="twocol"><section class="card"><h2>Mestring per tema</h2>'+(n?topics.map(([t,s])=>'<div class="titleline"><b>'+esc(t)+'</b><span>'+Math.round(100*s.points/s.max)+' % · '+s.n+' svar</span></div><div class="meter"><i style="width:'+100*s.points/s.max+'%"></i></div>').join(''):'<p>Etter første økt ser du poengandel og antall vurderte svar for hvert tema her.</p>')+'</section><section class="card"><h2>Treningsrom</h2><div class="shortcuts">'+link('lab','Bygg og kontroller sammenhengende budsjetter')+link('eksamen','Løs et sett under tidspress')+link('feil','Følg opp tidligere feil')+'</div></section></div><section class="card sectiongap"><h2>Resultatutvikling</h2>'+(n?'<div class="history" aria-label="Poengandel per delsvar fra eldst til nyest">'+attempts.slice(-30).map(a=>'<i class="'+(a.correct?'':'miss')+'" style="height:'+Math.max(5,100*a.points/a.maxPoints)+'%" title="'+esc(a.topic)+' · '+a.points+'/'+a.maxPoints+'"></i>').join('')+'</div><small>Siste '+Math.min(n,30)+' delsvar i tidsrekkefølge. Høyden viser andel oppnådde poeng.</small>':'<p>Ingen besvarelser registrert.</p>')+'</section><details class="card sectiongap"><summary>Lagring og sikkerhetskopi</summary><p>Resultatene lagres i denne nettleseren. Import legger til forsøk som mangler.</p><div class="files"><button id="export">Eksporter progresjon</button><label class="filepick">Importer progresjon<input type="file" id="import" accept=".json"></label></div><p id="notice" role="status"></p></details>';
if(n){
 const weakest=topics[0][0],strongest=topics[topics.length-1][0];
 const missed=attempts.filter(a=>a.topic===weakest&&!a.correct).at(-1);
 const route=missed?.question.startsWith('Fjordvare')?'lab':missed?.question.endsWith('formelvalg')?'formler':'trening';
 const plan=document.createElement('section');plan.className='card sectiongap';
 plan.innerHTML='<h2>Studieplan for neste økt</h2><p>Høyest registrerte poengandel: <b>'+esc(strongest)+'</b>. Lavest: <b>'+esc(weakest)+'</b>. Små utvalg kan gi store utslag.</p><ol><li>Gjenkall metoden for '+esc(weakest)+' uten hjelpemidler.</li><li>Løs en ny oppgave i <a href="#'+route+'">'+pages[route]+'</a> og kontroller mellomregningen.</li><li>Gjenta metoden med nye tall etter to dager. Test deretter under tid i prøveeksamen.</li></ol>';root.querySelector('.twocol').after(plan);
}
document.querySelector('#export').onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify({version:1,attempts},null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='budsjettverksted-progresjon.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)};
document.querySelector('#import').onchange=async e=>{try{const f=e.target.files[0];if(!f)return;if(f.size>10e6)throw Error();const data=JSON.parse(await f.text());if(data.version!==1||!Array.isArray(data.attempts)||!data.attempts.every(valid))throw Error();const merged=new Map(attempts.map(a=>[a.id,a]));for(const a of data.attempts)if(!merged.has(a.id))merged.set(a.id,a);persist([...merged.values()].sort((a,b)=>Date.parse(a.at)-Date.parse(b.at)));regradeAttempts();dashboard();document.querySelector('details').open=true;document.querySelector('#notice').textContent='Progresjonen er importert.'}catch{document.querySelector('#notice').textContent='Filen må være en gyldig eksport fra Budsjettverksted.'}};
}
function errors(){const missed=attempts.filter(a=>!a.correct).reverse();root.innerHTML='<h1>Feilbank</h1><p>Gå tilbake til deloppgavene som kostet deg poeng.</p>'+(missed.length?'<a class="action primary" href="#feiltrening">Øv på svake temaer</a><div class="card sectiongap log"><table><thead><tr><th>Tema og oppgave</th><th>Feiltype</th><th>Poeng</th></tr></thead><tbody>'+missed.map(a=>'<tr><td><b>'+esc(a.topic)+'</b><br>'+esc(a.question)+'</td><td>'+esc(a.error||'Ikke klassifisert')+'</td><td>'+a.points+' / '+a.maxPoints+'</td></tr>').join('')+'</tbody></table></div>':'<div class="card"><h2>Ingen registrerte feil</h2><a class="action" href="#trening">Gå til trening</a></div>')}
function sources(){root.innerHTML='<h1>Kildearkiv</h1><p>Forelesninger, oppgavesett, vedlegg og løsningsforslag fra prosjektet.</p><section class="card"><label>Søk etter dokument <input id="findfile" type="search"></label><div id="files"></div></section>';const field=document.querySelector('#findfile');function draw(){const files=window.library.filter(f=>f.toLowerCase().includes(field.value.toLowerCase()));document.querySelector('#files').innerHTML='<p>'+files.length+' dokumenter</p>'+files.map(f=>'<p><a href="https://budsjettverksted-eksamen.abdulahi10y-h.chatgpt.site/kilder/'+encodeURIComponent(f)+'" target="_blank" rel="noopener">'+esc(f)+'</a></p>').join('')}field.oninput=draw;draw()}
const budgetNav=document.querySelector('#nav').innerHTML; function go(){let k=location.hash.slice(1)||'hjem';if(window.Room.route(k,root,budgetNav)){window.scrollTo(0,0);return;}if(!Object.hasOwn(pages,k))k='oversikt';root.replaceChildren();document.querySelector('#crumb').textContent=pages[k];for(const a of document.querySelectorAll('nav a')){const selected=a.hash==='#'+(k==='feiltrening'?'feil':k==='helprove'?'eksamen':k);a.classList.toggle('active',selected);if(selected)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}if(k==='helprove')window.runFullPaper(root);else if(k==='oversikt')dashboard();else if(k==='feil')errors();else if(k==='kilder')sources();else if(k==='lab')renderLab(root);else if(['trening','eksamen','feiltrening'].includes(k))renderExam(root,k);else renderFag(root,k);window.scrollTo(0,0)}
window.addEventListener('hashchange',go);go();
})();


