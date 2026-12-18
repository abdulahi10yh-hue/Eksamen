(() => {
"use strict";
const STORE = "eksamensrom.oka120.sessions.v1";
const modes = {ordinary:"Ordinær",resit:"Kontinuasjon",mixed:"Blandet",weak:"Mine svakeste temaer",cap10:"Kapittel 10",challenge:"A-utfordring"};
const archives={
 historiskV26:{label:'Utsatt vår 2026',count:6,changes:'Oppgave 1–3 er erstattet med to uavhengige grupper, kjikvadrattest og variansanalyse.'},
 historiskH24:{label:'Ordinær høst 2024',count:5,changes:'Oppgave 3 er erstattet med en kjikvadrattest av sammenhengen mellom sektor og transportmiddel.'},
 historiskV25:{label:'Utsatt vår 2025',count:5,changes:'Oppgave 1 er erstattet med en test for forskjell i forventet lønn i to uavhengige grupper.'},
 historiskH25:{label:'Ordinær høst 2025',count:7,changes:'Oppgave 1, 2 og 4 er erstattet med henholdsvis to uavhengige grupper, kjikvadrattest og variansanalyse.'}
};
Object.entries(archives).forEach(([key,value])=>{modes[key]=value.label;});
const statuses = {all:"Alle",ok:"Riktige",bad:"Feil",blank:"Ubesvarte",flag:"Markerte"};
const icon = {ok:"✓ Riktig",bad:"✗ Feil",blank:"— Ubesvart"};
const html = v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt = v=>typeof v==="number"? new Intl.NumberFormat("nb-NO",{maximumFractionDigits:7}).format(v):Array.isArray(v)?"["+v.map(fmt).join("; ")+"]":String(v??"");
const date = t=>new Date(t).toLocaleString("nb-NO",{dateStyle:"short",timeStyle:"short"});
const letter = n=>String.fromCharCode(97+n);
let container, route, selected=null, filter="all", listTopic="", notice="", ticker=0, activeField=null;
let sessions={};
try{sessions=JSON.parse(localStorage.getItem(STORE)||"{}")||{};}catch{notice="Kunne ikke lese lokal historikk.";}
function save(){
  try{localStorage.setItem(STORE,JSON.stringify(sessions));}
  catch{notice="Nettleseren kunne ikke lagre økten. Eksporter historikken før du lukker siden.";
    const alert=container?.querySelector("[data-notice]"); if(alert)alert.textContent=notice;}
}
function scalar(raw,percent=false){
  let s=String(raw??"").trim().replace(/\u2212/g,"-").replace(/×|·/g,"*").replace(/÷/g,"/").replace(/(\d)[\u00a0\u202f ](?=\d{3}(?:[^\d]|$))/g,"$1").replace(/,/g,".").replace(/√/g,"sqrt");
  if(!s || s.length>240 || (!percent && s.includes("%")))return NaN;
  const t=s.match(/(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?|sqrt|pi|[()+*/^%\-]|\S/g)||[];
  let i=0;
  function atom(){const c=t[i++];let n;if(c==="("){n=sum();if(t[i++]!==")")throw 0;}
    else if(c==="sqrt"){if(t[i++]!=="(")throw 0;n=Math.sqrt(sum());if(t[i++]!==")")throw 0;}
    else if(c==="pi")n=Math.PI;else if(c && /^(?:\d|\.)/.test(c))n=Number(c);else throw 0;
    if(t[i]==="%"){i++;n/=100;}return n;}
  function power(){const n=atom();if(t[i]==="^"){i++;return n**unary();}return n;}
  function unary(){if(t[i]==="+"){i++;return unary();}if(t[i]==="-"){i++;return -unary();}return power();}
  function product(){let n=unary();while(t[i]==="*"||t[i]==="/"){const op=t[i++],b=unary();n=op==="*"?n*b:n/b;}return n;}
  function sum(){let n=product();while(t[i]==="+"||t[i]==="-"){const op=t[i++],b=product();n=op==="+"?n+b:n-b;}return n;}
  try{const n=sum();return i===t.length && Number.isFinite(n)?n:NaN;}catch{return NaN;}
}
function grade(p,raw){
  if(!String(raw??"").trim())return "blank";
  const numeric=(x,target)=>ExamRounding.statistic(scalar(x,!!p.percent),target,p);
  if(Array.isArray(p.answer)){
    let s=String(raw).trim().replace(/^[[(]|[\])]$/g,"");
    let bounds=s.includes(";")?s.split(";"):s.includes("..")?s.split(".."):s.split(/,\s+/);
    if(bounds.length!==2&&/^[+\-]?\d+,[+\-]?\d+$/.test(s))bounds=s.split(",");
    return bounds.length===2&&bounds.every((v,i)=>numeric(v,p.answer[i]))?"ok":"bad";
  }
  if(typeof p.answer==="number"){
    return numeric(raw,p.answer)?"ok":"bad";
  }
  return String(raw).trim().toLocaleLowerCase("nb-NO")===String(p.answer).trim().toLocaleLowerCase("nb-NO")?"ok":"bad";
}
const paperCache=new Map();
function questions(s){
 const id=JSON.stringify([s.bank||1,s.mode,s.seed,s.weak]);
 if(!paperCache.has(id)){
  if(paperCache.size>=32)paperCache.delete(paperCache.keys().next().value);
  const make=s.bank===3?window.StatEngine.sourceEdition:s.bank===2?window.StatEngine.make:window.StatEngine.legacy; paperCache.set(id,make(s.mode,s.seed,s.weak));
 }
 return paperCache.get(id);
}
const all=()=>Object.values(sessions).sort((a,b)=>b.updated-a.updated);
function getItems(s){
 const groups=questions(s),items=[];
 groups.forEach((g,gi)=>g.parts.forEach((p,pi)=>{
  const key=gi+"."+pi;if(!s.only||s.only.includes(key))items.push({g,p,gi,pi,key,num:(gi+1)+(p.partId||letter(pi)),r:s.rows[key]||{}});
 }));return items;
}
function regradeSession(s){
 if(!s?.rows||!Object.keys(s.rows).length)return false;
 let changed=false;
 function update(record,p){
  if(!record||record.status===undefined||typeof record.raw!=='string')return;
  const status=grade(p,record.raw);
  if(status!==record.status){record.status=status;changed=true;}
 }
 for(const {p,r} of getItems(s)){update(r,p);update(r.first,p);for(const c of r.checks||[])update(c,p);}
 return changed;
}
function regradeSaved(){
 let changed=false;
 for(const s of Object.values(sessions)){if(regradeSession(s))changed=true;}
 if(changed)save();
}
function counts(items){const c={ok:0,bad:0,blank:0};items.forEach(x=>c[x.r.status||"blank"]++);return c;}
function summary(){
 const topics={},hist=[],ss=all();let correct=0,wrong=0,exams=0,attempts=0,totalTime=0;
 for(const s of ss){
  let examOk=0;for(const [key,r] of Object.entries(s.rows)){
    if(!r.topic||!r.first)continue;
    const t=topics[r.topic]??={topic:r.topic,correct:0,wrong:0,distinct:new Map(),last:0,solved:0};
    if(r.status==="ok"){correct++;t.correct++;examOk++;}else if(r.status==="bad"){wrong++;t.wrong++;}
    const id=[s.bank||1,s.seed,s.mode,s.weak,key].join(":");
    if(!t.distinct.has(id)||t.distinct.get(id).at>r.first.at)t.distinct.set(id,{at:r.first.at,win:r.first.status==="ok"&&!r.first.help});
    t.last=Math.max(t.last,r.first.at);attempts+=r.checks?.length||0;totalTime+=r.time||0;t.solved++;
  }
  if(s.done&&s.kind==="exam"){exams++;hist.push({at:s.done,correct:examOk,total:s.total});}
 }
 const arr=Object.values(topics).map(t=>{
  const n=t.distinct.size,wins=Array.from(t.distinct.values()).filter(e=>e.win).length;
  return {...t,distinct:n,mastery:Math.round(100*wins/Math.max(3,n)),due:t.last+(wins<n?1:3)*86400000};
 }).sort((a,b)=>a.mastery-b.mastery||a.due-b.due);
 return {solved:correct+wrong,correct,wrong,exams,attempts,totalTime,active:ss.some(s=>!s.done),latest:ss[0]?.updated||null,weak:arr[0]?.topic||null,topics:arr,history:hist.sort((a,b)=>a.at-b.at)};
}
function randomSeed(){return crypto.getRandomValues(new Uint32Array(1))[0]||1;}
function makeSession(kind,mode,seed,weak,minutes,only,bank=3){
 const s={bank,id:String(Date.now())+"-"+randomSeed(),kind,mode,seed,weak:weak||"",rows:{},only:only||null,notes:"",start:Date.now(),updated:Date.now(),done:0,minutes:minutes||0};
 s.total=getItems(s).length;if(!s.total){notice="Fant ingen oppgaver for dette valget.";draw();return;}
 sessions[s.id]=s;selected=s.id;filter="all";save();draw();container.scrollIntoView({block:"start"});
}
function row(s,x){const r=s.rows[x.key]??={raw:"",checks:[],help:0,time:0};r.topic=x.g.topic;return r;}
function record(s,x){
 const r=row(s,x),status=grade(x.p,r.raw);if(status==="blank"){r.status="blank";return;}
 if(r.status===status&&r.checks?.at(-1)?.raw===r.raw)return;
 const trial={at:Date.now(),status,raw:r.raw,help:r.help||0};
 r.first??=trial;r.checks??=[];r.checks.push(trial);r.status=status;
}
function account(){if(!activeField)return;const {s,r,at}=activeField;r.time=(r.time||0)+(Date.now()-at);s.updated=Date.now();activeField=null;save();}
function finish(s){if(s.done)return;account();getItems(s).forEach(x=>{if(!x.r.status)record(s,x);});s.done=s.updated=Date.now();save();filter="all";draw();}
const btn=(action,label,attrs="")=>'<button type="button" data-act="'+action+'" '+attrs+'>'+html(label)+'</button>';
function table(headers,rows){return '<div class="ss-table"><table><thead><tr>'+headers.map(v=>'<th>'+html(v)+'</th>').join("")+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(v=>'<td>'+html(typeof v==="number"?fmt(v):v)+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>';}
function shell(content){return '<div class="ss"><div role="status" data-notice>'+html(notice)+'</div>'+content+'</div>';}
const practiceSheets={
 ark42kunde:['Betjeningstid','Uke 42 · oppgave 4'],ark43biler:['Biler på en parkeringsplass','Uke 43 · oppgave 1'],ark44profitt:['Profitt i to bedrifter','Uke 44 · oppgave 1'],ark44bedrift:['Ansatte og omsetning','Uke 44 · oppgave 2'],
 ark45t:['To uavhengige grupper','Uke 45 · oppgave 1'],ark45kji:['Kjikvadrattest','Uke 45 · oppgave 2'],ark45anova:['Variansanalyse','Uke 45 · oppgave 3'],ark46melk:['Tappemaskinen','Uke 46 · oppgave 2']
};
for(const [id,[name]] of Object.entries(practiceSheets))modes[id]=name;
const originals={historiskH24:['Eksamen_OKA120_2024H.pdf',[20,20,20,10,30],[2]],historiskV25:['EksamenOKA120stat_V25utsatt.pdf',[15,15,25,30,15],[0]],historiskH25:['Eksamen_OKA120_25H.pdf',[10,10,10,12.5,12.5,10,35],[0,1,3]],historiskV26:['Eksamen_OKA120_26Vutsatt.pdf',[10,12,15,15,18,30],[0,1,2]]};
const examLinks=()=>'<nav class="study-tabs" aria-label="Oppgavetype"><a href="#stat-practice" '+(route==='practice'?'aria-current="page"':'')+'>Øvingsoppgaver</a><a href="#stat-exams" '+(route!=='practice'?'aria-current="page"':'')+'>Eksamensoppgaver</a></nav>';
function savedRows(list){
 return list.length?'<section class="panel"><h2>Dine besvarelser</h2>'+list.map(s=>'<div class="ss-line"><span>'+html(modes[s.mode])+'<small>'+date(s.updated)+(s.done?' · '+trainingGrade(counts(getItems(s)).ok,s.total):'')+'</small></span>'+btn('open',s.done?'Se besvarelse':'Fortsett','data-id="'+s.id+'"')+'</div>').join('')+'</section>':'';
}
function chooser(){
 const practice=route==='practice';
 const heading='<div class="course-heading"><p>Statistikk · ØKA120</p><h1>'+(practice?'Øvingsoppgaver':'Eksamensoppgaver')+'</h1><p>'+(practice?'Velg en oppgave fra et øvingsark. Hver gang du starter, får du en ny tallvariant med samme fremgangsmåte.':'Velg et eksamenssett. Hver gjennomføring gir deg nye tall.')+'</p>'+examLinks()+'</div>';
 if(practice)return heading+'<div class="panel">'+Object.entries(practiceSheets).map(([key,[name,source]])=>'<div class="ss-line"><span><strong>'+name+'</strong><small>'+source+'</small></span>'+btn('worksheet','Start øving','data-mode="'+key+'"')+'</div>').join('')+'</div>'+savedRows(all().filter(s=>s.kind==='practice'&&!archives[s.mode]));
 const keys=['historiskV26','historiskH25','historiskV25','historiskH24'],initial=keys[0];
 const rows=keys.map(key=>'<label class="exam-option"><input type="radio" name="examChoice" value="'+key+'" '+(key===initial?'checked':'')+'><span class="paper-icon" aria-hidden="true"></span><span><strong>'+html(archives[key].label)+'</strong><small>'+archives[key].count+' hovedoppgaver</small></span></label>').join('');
 return heading+'<div class="exam-picker"><fieldset class="exam-list"><legend>Velg eksamen</legend>'+rows+'</fieldset><section class="exam-start"><small>Valgt eksamen</small><h2 data-exam-title>'+html(archives[initial].label)+'</h2><p>Du kan sjekke ett svar eller be om et hint underveis. Uavrundede tall godtas.</p>'+btn('archiveStart','Start eksamen','class="primary" data-mode="'+initial+'"')+'<details class="exam-settings"><summary>Tilpass eksamen</summary><label>Tidsramme<select name="minutes"><option value="0">Fri tidsbruk</option><option value="120">120 minutter</option><option value="180">180 minutter</option></select></label><label>Variantnummer<input type="number" min="1" max="4294967295" step="1" name="archiveSeed" placeholder="Tilfeldig"></label><small>Bruk samme nummer for å gjenta et sett.</small><p data-exam-changes>'+archives[initial].changes+'</p><small data-exam-source>'+originals[initial][0]+'</small></details></section></div>'+savedRows(all().filter(s=>s.kind==='exam'||archives[s.mode]));
}
function topicNames(){
 const names=new Set(["Beskrivende statistikk","Normalfordeling","Hypotesetesting","Regresjon","Sannsynlighetsfordelinger","To grupper","Kjikvadrattest","ANOVA","Estimering"]);
 if(window.StatEngine.topics)return Array.from(window.StatEngine.topics);
 for(const m of ["ordinary","resit","mixed","cap10"])for(const s of [11,12])window.StatEngine.make(m,s).forEach(g=>names.add(g.topic));
 return Array.from(names).sort((a,b)=>a.localeCompare(b,"nb"));
}
function targeted(topic,kind="practice",givenSeed=randomSeed()){
 const id=Object.keys(practiceSheets).find(id=>window.StatEngine.sourceEdition(id,givenSeed)[0].topic===topic)||({Estimering:'ark43biler','Beskrivende statistikk':'ark44bedrift'})[topic];
 if(id){makeSession(kind,id,givenSeed,'',0);return;}
 notice='Ingen øvingsmal for dette temaet.';draw();
}
function result(s,items){
 const c=counts(items),t=Object.entries(items.reduce((a,x)=>{(a[x.g.topic]??=[]).push(x);return a;},{})).map(([k,v])=>[k,counts(v).ok+" / "+v.length]).sort((a,b)=>a[0].localeCompare(b[0],"nb"));
 const own=items.filter(x=>x.r.first?.status==="ok"&&!x.r.first.help).length;
 return '<section class="panel ss-result"><h2>Resultat</h2><p><strong>'+trainingGrade(c.ok,items.length)+'</strong></p><p><b>'+c.ok+(c.ok===1?' riktig':' riktige')+'</b> · '+c.bad+' feil · '+c.blank+' ubesvarte · '+own+' selvstendig på første forsøk</p>'+
 '<p>'+Math.round((s.done-s.start)/60000)+' min fra start til levering · '+items.filter(x=>x.r.help>0).length+' delfelt med hjelp. Ett poeng per riktig delfelt.</p>'+
 '<details><summary>Resultat per tema og hovedoppgave</summary>'+table(["Tema","Riktige"],t)+table(["Hovedoppgave","Riktige"],[...new Set(items.map(x=>x.gi))].map(i=>{const a=items.filter(x=>x.gi===i);return [i+1,counts(a).ok+" / "+a.length];}))+'</details>'+
 (summary().weak?btn("target","Tren videre på "+summary().weak,'data-topic="'+html(summary().weak)+'"'):'')+'</section>';
}
function ans(p){return fmt(p.answer);}
function solution(x){const p=x.p;return '<div class="ss-solution"><strong>Løsningsforslag</strong><p>'+html(p.label)+'</p><p>'+html(p.formula)+'</p><p>'+html(Array.isArray(p.steps)?p.steps.join("\n"):p.steps)+'</p><b>'+html(ans(p))+'</b>'+(p.source||x.g.source?'<small>'+html(p.source||x.g.source)+'</small>':'')+'</div>';}
function partActions(s,x){
 const level=x.r.help||0, practice=s.kind==='practice';
 const actions=btn('check','Sjekk svar','data-key="'+x.key+'"');
 const names=['Hint',x.p.options?'Neste hint':'Vis formel','Vis løsning'];
 const next=level<(practice?3:2)?btn('help',names[level],'data-key="'+x.key+'"'):'';
 return '<div class="ss-actions part-actions">'+actions+next+'</div>';
}
function part(s,x){
 const {p,r,key,num}=x,status=r.status||"",read=s.done?" disabled":"";
 const choices=p.options;
 const field=choices?'<select data-answer="'+key+'" aria-label="Svar '+num+'"'+read+'><option value="">Velg svar</option>'+choices.map(o=>'<option'+(String(o)===r.raw?' selected':'')+'>'+html(o)+'</option>').join("")+'</select>':'<input data-answer="'+key+'" aria-label="Svar '+num+'" autocomplete="off" value="'+html(r.raw)+'" placeholder="'+(Array.isArray(p.answer)?"[nedre; øvre]":"Ditt svar")+'"'+read+'>';
 const follow=p.follow&&status==="bad"?p.follow(x.g.parts.slice(0,x.pi).map((q,i)=>scalar(s.rows[x.gi+"."+i]?.raw??"",!!q.percent))):null;
 const caveat=typeof follow==="number"&&Number.isFinite(follow)&&grade({...p,answer:follow},r.raw)==="ok"?" Svaret stemmer med din tidligere utregning. Mulig følgefeil.":"";
 return '<section class="ss-part '+(status==="ok"||status==="bad"?"ss-"+status:"")+'" id="ss-'+key.replace(".","-")+'"><div class="ss-line"><label><b>'+num+'</b> '+html(p.label)+'</label>'+btn("flag",r.flag?"★ Markert":"☆ Marker",'data-key="'+key+'" aria-pressed="'+!!r.flag+'"')+'</div>'+field+
 (status?'<strong class="ss-status" role="status">'+(status==="blank"&&!s.done?"Skriv eller velg et svar først.":icon[status])+html(caveat)+'</strong>':'')+
 (!s.done?partActions(s,x):'')+
 ((r.help||0)>=1?'<p class="ss-hint">'+html(p.hint)+'</p>':'')+((r.help||0)>=2?'<p class="ss-hint">'+html(p.formula)+'</p>':'')+
 (s.done?'<details><summary>Løsningsforslag</summary>'+solution(x)+'</details>':(r.help||0)===3&&s.kind==="practice"?solution(x):'')+'</section>';
}
function workspace(s){
 const items=getItems(s),done=!!s.done;
 const filtered=items.filter(x=>filter==="all"||(filter==="flag"?x.r.flag:filter==="blank"?!String(x.r.raw||"").trim():x.r.status===filter));
 const pages=[...new Set(filtered.map(x=>x.gi))],paging=s.kind==='exam'&&!done&&pages.length>0;
 const page=pages.includes(s.pageIndex)?s.pageIndex:pages[0],at=pages.indexOf(page);
 const shown=paging&&!s.fullPaper?filtered.filter(x=>x.gi===page):filtered;
 const pager=paging?'<div class="exam-pager"><span>'+ (s.fullPaper?'Hele eksamenssettet':'Oppgave '+(page+1)+' av '+questions(s).length)+'</span><div>'+(!s.fullPaper?btn('page','Forrige','data-page="'+pages[at-1]+'" '+(at===0?'disabled':''))+btn('page','Neste','data-page="'+pages[at+1]+'" '+(at===pages.length-1?'disabled':'')):'')+btn('paperView',s.fullPaper?'Én oppgave om gangen':'Vis hele settet')+'</div></div>':'';
 const groups=[...new Set(shown.map(x=>x.gi))], original=originals[s.mode];
 return '<div class="ss-line"><div><small>ØKA120 · '+(s.kind==="exam"?"Eksamen":"Trening")+'</small><h1>'+modes[s.mode]+'</h1></div>'+btn("back","Til oversikten")+'</div>'+
 (done?result(s,items):'')+pager+
 '<div class="work-tools"><details class="work-menu"><summary>Visning og verktøy</summary><div class="ss-tools"><label>Vis <select name="filter">'+Object.entries(statuses).map(([v,l])=>'<option value="'+v+'" '+(filter===v?"selected":"")+'>'+l+'</option>').join("")+'</select></label><button type="button" data-calculator aria-haspopup="dialog">Kalkulator</button>'+btn("full","Fullskjerm")+'</div><div class="ss-nav" aria-label="Gå til deloppgave">'+filtered.map(x=>btn("jump",x.num+(x.r.status==="ok"?" ✓":x.r.status==="bad"?" ✗":"")+(x.r.flag?" ★":""),'data-key="'+x.key+'" class="ss-'+(x.r.status||"neutral")+'"')).join("")+'</div></details>'+
 (!done?'<span data-clock></span>'+btn("submit",s.kind==="exam"?"Lever eksamen":"Avslutt økt",'class="primary"'):'')+'</div>'+
 '<div class="ss-desk"><div class="ss-paper '+(original?'exam-white':'')+'">'+(original?'<div class="paper-title"><strong>ØKA120 · Statistikkdelen</strong><span>'+modes[s.mode]+' · tallvariant '+s.seed+'</span></div>':'')+(groups.map(i=>{const g=shown.find(x=>x.gi===i).g;return '<section class="ss-question"><h2>Oppgave '+(i+1)+'　'+html(g.title)+(original?' <span>(' +fmt(original[1][i])+' %)</span>':'')+'</h2><details class="paper-source"><summary>Kilde</summary><small>'+(original?.[2].includes(i)?'Erstatningsoppgave · kapittel 10 · ':'')+html((s.bank>=2?'Tallvariant av ':'')+g.source)+'</small></details><p>'+html(g.intro)+'</p>'+(g.table?table(g.table.headers,g.table.rows):'')+shown.filter(x=>x.gi===i).map(x=>part(s,x)).join("")+'</section>';}).join("")||'<p>Ingen deloppgaver i dette filteret.</p>')+
 '</div><details class="ss-notes"><summary>Notater og hjelpemidler</summary><label>Arbeidsark for denne økten<textarea name="notes" rows="12" '+(done?"readonly":"")+'>'+html(s.notes)+'</textarea></label><small>Lagres på denne enheten. Mellomregning vurderer du selv mot løsningsforslaget.</small></details></div>';
}

function mistakes(){
 const entries=[];
 for(const s of all()){
  if(!Object.values(s.rows).some(r=>r.checks?.some(c=>c.status==="bad")))continue;
  for(const x of getItems(s)){const miss=x.r.checks?.findLast(c=>c.status==="bad");if(miss)entries.push({s,x,miss});}
 }
 return entries.sort((a,b)=>b.miss.at-a.miss.at);
}
function errorPage(){
 const entries=mistakes(),topics=[...new Set(entries.map(e=>e.x.g.topic))].sort(),filtered=entries.filter(e=>!listTopic||e.x.g.topic===listTopic);
 return '<h1>Feilbank</h1>'+(!entries.length?'<p>Feil du gjør på kontrollerte deloppgaver, samles her.</p>':
 '<div class="ss-tools"><label>Tema <select name="errorTopic"><option value="">Alle temaer</option>'+topics.map(t=>'<option '+(t===listTopic?"selected":"")+'>'+html(t)+'</option>').join("")+'</select></label>'+btn("weak","Lag eksamen fra svake temaer")+'</div>'+filtered.map(({s,x,miss})=>{
 const later=all().some(y=>(y.bank||1)===(s.bank||1)&&y.seed===s.seed&&y.mode===s.mode&&y.weak===s.weak&&y.rows[x.key]?.checks?.some(c=>c.at>miss.at&&c.status==="ok"&&!c.help));
 return '<details class="panel"><summary>'+html(x.g.topic)+' · '+x.num+' '+html(x.p.label)+'</summary><p>'+html(x.g.intro)+'</p>'+(x.g.table?table(x.g.table.headers,x.g.table.rows):'')+
 '<p>Ditt svar: <b>'+html(miss.raw)+'</b> · Riktig svar: <b>'+html(ans(x.p))+'</b></p><small>'+x.r.checks.length+' kontroller · '+(later?"Senere løst selvstendig":"Klar til repetisjon")+' · '+date(miss.at)+'</small>'+solution(x)+
 '<div class="ss-actions">'+btn("retry","Gjør samme deloppgave",'data-id="'+s.id+'" data-key="'+x.key+'"')+btn("variant","Ny variant",'data-id="'+s.id+'" data-key="'+x.key+'"')+'</div></details>';}).join(""));
}
function progress(){
 const z=summary();return '<h1>Mestring og repetisjon</h1><p>'+z.correct+' riktige · '+z.wrong+' feil · '+z.exams+' innleverte eksamener</p>'+
 '<p>Mestring bygger på første forsøk uten hjelp. Du trenger minst tre forskjellige deloppgaver i temaet for å nå 100 %.</p>'+
 '<div class="panel ss-skills">'+topicNames().map(t=>{const m=z.topics.find(q=>q.topic===t);return '<div class="ss-line"><span>'+html(t)+'<small>'+(m?m.mastery+' % · '+m.distinct+' forskjellige deloppgaver · repetisjon '+new Date(m.due).toLocaleDateString("nb-NO"):"Ingen registrerte forsøk")+'</small></span>'+btn("target","Tren",'data-topic="'+html(t)+'"')+'</div>';}).join("")+'</div>'+
 (z.history.length?'<section class="panel"><h2>Resultatutvikling</h2>'+table(["Dato","Riktige deloppgaver"],z.history.map(h=>[date(h.at),h.correct+" / "+h.total]))+'</section>':'')+
 '<section class="panel"><h2>Sikkerhetskopi av statistikk</h2><div class="ss-actions">'+btn("export","Last ned historikk")+'<label>Importer sikkerhetskopi <input type="file" name="import" accept=".json,application/json"></label></div></section>';
}
function restore(text){
 const data=JSON.parse(text),plain=o=>!!o&&typeof o==="object"&&!Array.isArray(o),small=s=>typeof s==="string"&&s.length<=20000,
  stamp=v=>Number.isSafeInteger(v)&&v>=0,level=v=>Number.isInteger(v)&&v>=0&&v<=3;
 const fail=()=>{throw Error("Ugyldig sikkerhetskopi for ØKA120.");};
 if(data.subject!=="oka120"||data.version!==1||!plain(data.sessions)||Object.keys(data.sessions).length>2000)fail();
 const next={...sessions};
 for(const [id,s] of Object.entries(data.sessions)){
  if(!plain(s)||!/^\d+-\d+$/.test(id)||s.id!==id||!["practice","exam"].includes(s.kind)||
   (s.bank!==undefined&&![1,2,3].includes(s.bank))||!Object.hasOwn(modes,s.mode)||!stamp(s.seed)||s.seed>4294967295||!small(s.weak)||!small(s.notes)||!stamp(s.start)||
   !stamp(s.updated)||!stamp(s.done)||!Number.isInteger(s.minutes)||s.minutes<0||s.minutes>1440||!plain(s.rows)||
   !(s.only===null||Array.isArray(s.only)&&s.only.length<=150&&s.only.every(k=>/^\d+\.\d+$/.test(k))))fail();
  const items=getItems(s),dict=new Map(items.map(x=>[x.key,x]));
  if(!items.length||s.total!==items.length)fail();
  for(const [k,r] of Object.entries(s.rows)){
   const x=dict.get(k);
   if(!x||!plain(r)||!small(r.raw)||!level(r.help)||!stamp(r.time)||!Array.isArray(r.checks)||
    r.checks.length>5000||(r.flag!==undefined&&typeof r.flag!=="boolean"))fail();
   const trial=c=>plain(c)&&stamp(c.at)&&small(c.raw)&&level(c.help)&&["ok","bad"].includes(c.status);
   if(r.checks.some(c=>!trial(c))||r.first&&!trial(r.first)||r.status!==undefined&&!["ok","bad","blank"].includes(r.status))fail();
   r.topic=x.g.topic;
  }
  regradeSession(s);if(!next[id]||s.updated>next[id].updated)next[id]=s;
 }
 sessions=next;save();return Object.keys(data.sessions).length;
}
function download(){
 const blob=new Blob([JSON.stringify({subject:"oka120",version:1,sessions})],{type:"application/json"});
 const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="eksamensrom-statistikk.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),5000);
}
function clock(s){
 const el=container?.querySelector("[data-clock]");if(!el||!el.isConnected){clearInterval(ticker);return;}
 const elapsed=(Date.now()-s.start)/1000, secs=Math.max(0,Math.floor(s.minutes?s.minutes*60-elapsed:elapsed));
 el.textContent=(s.minutes?"Tid igjen ":"Tid brukt ")+Math.floor(secs/3600)+":"+String(Math.floor(secs/60)%60).padStart(2,"0")+":"+String(secs%60).padStart(2,"0");
 if(s.minutes&&elapsed>=s.minutes*60)finish(s);
}
function draw(){
 clearInterval(ticker);account();if(!container)return;
 const s=sessions[selected];container.innerHTML=shell(s?workspace(s):route==="errors"?errorPage():route==="progress"?progress():chooser());
 const ui=container.querySelector(".ss");
 window.StatTutor.attach(ui,s?getItems(s):[],s?.id,Boolean(s?.done||s?.kind==='practice'),(x,level)=>{if(s&&!s.done){const r=row(s,x);r.help=Math.max(r.help||0,level);save();}});
 const pad=ui.querySelector(".ss-notes");
 if(pad)ui.querySelector(".work-menu")?.append(pad);
 if(pad&&window.StatLab){
   const note=pad.querySelector("label"),tabs=document.createElement("div"),resource=document.createElement("div");
   tabs.className="ss-actions";pad.querySelector("summary").after(tabs);pad.append(resource);
   for(const [id,label] of [["notes","Notater"],["formulas","Formelark"],["tables","Tabellhefte"]]){
     const b=document.createElement("button");b.type="button";b.textContent=label;tabs.append(b);
     b.onclick=()=>{note.hidden=id!=="notes";resource.replaceChildren();
       if(id==="tables")window.StatLab.render(resource,"tables");
       if(id==="formulas")for(const row of window.StatLab.index){const d=document.createElement("details"),h=document.createElement("summary"),p=document.createElement("p");h.textContent=row.title;p.textContent=row.formula;d.append(h,p);resource.append(d)}
     };
   }
 }
 ui.onclick=onClick;ui.oninput=onInput;ui.onchange=onChange;
 ui.onfocusin=e=>{const k=e.target.dataset.answer;if(k&&s&&!s.done){const x=getItems(s).find(v=>v.key===k);activeField={r:row(s,x),s,at:Date.now()};}};
 ui.onfocusout=account;
 if(s&&!s.done){ticker=setInterval(()=>clock(s),1000);clock(s);}
}
function refreshAt(key,action){
 draw();const next=container.querySelector('[data-act="'+action+'"][data-key="'+key+'"]')||container.querySelector('[data-answer="'+key+'"]');next?.focus({preventScroll:true});const e=container.querySelector("#ss-"+key.replace(".","-"));if(e && (e.getBoundingClientRect().bottom<0||e.getBoundingClientRect().top>innerHeight))e.scrollIntoView({block:"center"});
}
function onInput(e){
 const s=sessions[selected];if(!s||s.done)return;
 const k=e.target.dataset.answer;if(k){const x=getItems(s).find(x=>x.key===k);if(!x)return;const r=row(s,x);r.raw=e.target.value;delete r.status;
  const part=e.target.closest(".ss-part");part?.classList.remove("ss-ok","ss-bad");part?.querySelector(".ss-status")?.remove();
  const nav=container.querySelector('[data-act="jump"][data-key="'+k+'"]');if(nav){nav.classList.remove("ss-ok","ss-bad");nav.textContent=nav.textContent.replace(/ [✓✗]/,"");}
 }else if(e.target.name==="notes")s.notes=e.target.value;else return;
 s.updated=Date.now();save();
}
async function onChange(e){
 if(e.target.name==='examChoice'){
  const key=e.target.value,pane=container.querySelector('.exam-start');
  pane.querySelector('[data-exam-title]').textContent=archives[key].label;
  pane.querySelector('[data-exam-changes]').textContent=archives[key].changes;
  pane.querySelector('[data-exam-source]').textContent=originals[key][0];
  pane.querySelector('[data-act=archiveStart]').dataset.mode=key;return;
 }
 if(e.target.name==="import"){
  const file=e.target.files[0];if(!file)return;
  try{if(file.size>16e6)throw Error("Filen er for stor.");const n=restore(await file.text());notice="Lest "+n+" økter. Nyeste kopi av hver økt beholdes.";}
  catch{notice="Importen mislyktes. Velg en gyldig sikkerhetskopi fra statistikkmodulen.";}
  draw();return;
 }
 if(e.target.name==="filter"){filter=e.target.value;draw();}
 if(e.target.name==="errorTopic"){listTopic=e.target.value;draw();}
 if(e.target.dataset.answer && e.target.tagName==="SELECT")onInput(e);
}
function onClick(e){
 const b=e.target.closest("button[data-act]");if(!b)return;
 const a=b.dataset.act,s=sessions[selected],key=b.dataset.key;
 if(a==="export"){download();return;}
 if(a==="worksheet"){makeSession("practice",b.dataset.mode,randomSeed(),"",0);return;}
 if(a==="archiveStart"){
  const input=b.closest('section').querySelector('[name=archiveSeed]');
  if(!input.checkValidity()){input.closest('details').open=true;input.reportValidity();return;}
  notice='';makeSession('exam',b.dataset.mode,input.value?Number(input.value):randomSeed(),'',Number(container.querySelector('[name=minutes]').value));return;
 }
 if(a==="preset"||a==="generate"){
  const v=n=>container.querySelector('[name="'+n+'"]')?.value||"",input=container.querySelector('[name="seed"]');
  if(a==="generate"&&input&&!input.reportValidity())return;
  const seed=a==="preset"?Number(b.dataset.seed):v("seed")?Number(v("seed")):randomSeed(), mode=b.dataset.mode||v("mode"),weak=mode==="weak"?summary().weak:"";
  if(mode==="weak"&&!weak){notice="Løs noen deloppgaver først, slik at et svakt tema kan velges.";draw();return;}
  notice="";if(route==="practice"&&v("topic"))targeted(v("topic"),"practice",seed);
  else makeSession(route==="practice"?"practice":"exam",mode,seed,weak,Number(v("minutes")));return;
 }
 if(a==="open"){selected=b.dataset.id;filter="all";notice="";draw();return;}
 if(a==="back"){selected=null;filter="all";notice="";draw();return;}
 if(a==="page"||a==="paperView"){
  if(!s||s.done)return;
  if(a==="page")s.pageIndex=Number(b.dataset.page);else s.fullPaper=!s.fullPaper;
  save();draw();container.querySelector('.exam-pager')?.scrollIntoView({block:'nearest'});return;
 }
 if(a==="variant"&&b.dataset.id){const prior=sessions[b.dataset.id],gi=Number(b.dataset.key.split('.')[0]);makeSession('practice',prior.mode,randomSeed(),prior.weak,0,getItems(prior).filter(x=>x.gi===gi).map(x=>x.key),prior.bank||1);return;}
 if(a==="target"||a==="variant"){targeted(b.dataset.topic);return;}
 if(a==="retry"){const old=sessions[b.dataset.id],gi=Number(key.split(".")[0]);const only=getItems(old).filter(x=>x.gi===gi).map(x=>x.key);makeSession("practice",old.mode,old.seed,old.weak,0,only,old.bank||1);return;}
 if(a==="weak"){targeted(summary().weak);return;}
 if(a==="full"){if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});else if(container.requestFullscreen)container.requestFullscreen().catch(()=>{container.classList.toggle("ss-expanded");});else container.classList.toggle("ss-expanded");return;}
 if(!s)return;
 if(a==="jump"){const gi=Number(key.split(".")[0]);if(s.kind==="exam"&&!s.done&&!s.fullPaper&&gi!==s.pageIndex){s.pageIndex=gi;save();draw();}const menu=container.querySelector(".work-menu");if(menu)menu.open=false;container.querySelector("#ss-"+key.replace(".","-"))?.scrollIntoView({block:"center"});return;}
 if(a==="submit"){if(confirm("Avslutt og vis resultat? "+getItems(s).filter(x=>!x.r.raw?.trim()).length+" deloppgaver står ubesvart."))finish(s);return;}
 const x=getItems(s).find(p=>p.key===key);if(!x)return;const r=row(s,x);
 if(a==="flag")r.flag=!r.flag;
 else if(s.done)return;
 else if(a==="help")r.help=Math.min(s.kind==="practice"?3:2,(r.help||0)+1);
 else if(a==="check")record(s,x);
 s.updated=Date.now();save();refreshAt(key,a);
}
function render(el,view){
 clearInterval(ticker);account();
 container=el;route=view;selected=null;filter="all";listTopic="";draw();
}
regradeSaved();
window.addEventListener("pagehide",account);
window.StatSim={render,summary,scalar,grade,restore,storageKey:STORE,
 startPreset(el,mode,seed){container=el;route="exams";makeSession("exam",mode,Number(seed),"",0);},
 resume(el){const s=all().find(s=>!s.done);if(!s){render(el,"exams");return;}container=el;route=s.kind==="practice"?"practice":"exams";selected=s.id;filter="all";draw();},
 searchErrors(query){return mistakes().filter(e=>(e.x.g.topic+" "+e.x.p.label).toLowerCase().includes(String(query).toLowerCase())).map(e=>({title:e.x.num+" "+e.x.p.label,topic:e.x.g.topic}));},
 reload(){try{sessions=JSON.parse(localStorage.getItem(STORE)||"{}")||{};regradeSaved();}catch{sessions={};}}
};
})();

