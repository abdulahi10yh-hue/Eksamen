(() => {
"use strict";
const fmt = n => n.toLocaleString("nb-NO",{maximumFractionDigits:2});
const money = n => fmt(n)+" kr";
const topics = ["Kundesalg og kreditt","Varekjøp og lager","Arbeidskraft","Normal- og standardkost","Produktvalg","ABC-kalkulasjon","Svinn","Nedleggelse","Internprising","Finansiering"];
const refs = ["1 a–b og k","1 c–d","1 e–f","2–11","12","13","14","15","16","1 g–j"];
const field = (name,value,method,wrong=[],unit="kr") => ({name,value,method,wrong,unit});
const pack = (id,title,story,fields) => ({id,title,story,fields,ref:"SFB10613, 19.12.2025 · oppgave "+refs[id]});
function make(id,k,level=1) {
 const s=80000+4000*k, gross=s*1.25, ib=20000+1000*k, qty=80+k*4, cost=100+k*5, pay=30000+500*k;
 if(id===0) {
  const days=level===1?30:15, ub=gross*.8*days/30;
  return pack(id,"Når kommer pengene inn?",'En grossist selger for '+money(s)+' ekskl. 25 % mva. i april. Salget er jevnt fordelt over 30 dager. Kundene betaler 20 % kontant og resten etter '+days+' dager. Hele inngående kundefordring på '+money(ib)+' betales i april.',[
   field("Kundefordringer 30. april",ub,"Bruttosalg × kredittandel × kredittdager / 30.",[[ub/1.25,"Mva. er utelatt"]]),
   field("Innbetaling fra kunder i april",ib+gross-ub,"IB kundefordringer + salg inkl. mva. − UB kundefordringer.",[[gross-ub,"Inngående beholdning er utelatt"]])]);
 }
 if(id===1) {
  const closing=ib+8000, use=s*.6,buy=use+closing-ib, debt=level===1?0:buy*1.25/2;
  return pack(id,"Fra lagerplan til betaling","I mai er varekostnaden "+money(use)+". Varelageret går fra "+money(ib)+" til "+money(closing)+". Varene har 25 % mva. "+(level===1?"Alle nye kjøp betales kontant.":"Halvparten av nye kjøp betales neste måned.")+" Hele inngående leverandørgjeld på 12 000 kr gjøres opp i mai.",[
   field("Varekjøp ekskl. mva.",buy,"Varekostnad + UB lager − IB lager.",[[use,"Lagerendringen er utelatt"],[use-8000,"Feil fortegn på lagerendringen"]]),
   field("Utbetaling til leverandører",12000+buy*1.25-debt,"IB leverandørgjeld + kjøp inkl. mva. − UB leverandørgjeld.")]);
 }
 if(id===2) return pack(id,"Kostnad og betaling for lønn","Bruttolønn er "+money(pay)+". I caset brukes 12 % feriepenger og 14,1 % arbeidsgiveravgift av lønn og feriepenger. Hele bruttolønnen utbetales nå. Ingen feriepenger utbetales. Tidligere skyldig arbeidsgiveravgift på 8 000 kr betales nå. Se bort fra forskuddstrekk.",[
  field("Periodens arbeidskraftkostnad",pay*1.12*1.141,"Lønn × 1,12 × 1,141.",[[pay*1.261,"Avgift på feriepenger er utelatt"]]),
  field("Samlet utbetaling",pay+8000,"Lønn + tidligere skyldig avgift.",[[pay*1.12*1.141,"Kostnad og utbetaling er blandet"]])]);
 if(id===3) {
  const std=qty*2, used=std+8, price=cost+5;
  if(level===1) return pack(id,"Normalkost i verkstedet","Materialavdelingen fordeler indirekte kostnader med et normaltillegg på 20 % av direkte materialkostnad. Direkte materialer er "+money(s)+". Virkelige indirekte kostnader er "+money(s*.2+3500)+".",[
   field("Innkalkulerte indirekte kostnader",s*.2,"Direkte materialer × normalsats."),
   field("Dekningsdifferanse (innkalkulert minus virkelig)",-3500,"Innkalkulert − virkelig. Underdekning får negativt fortegn.",[[3500,"Feil fortegn"]])]);
  return pack(id,"Forklar materialavviket","For "+qty+" ferdigproduserte enheter er standarden 2 kg per enhet til "+money(cost)+" per kg. Virkelig forbruk er "+used+" kg à "+money(price)+". Ingen lagerendring i varer i arbeid. Svar med positivt fortegn for gunstige avvik og negativt for ugunstige.",[
   field("Prisavvik",used*(cost-price),"Virkelig mengde × (standardpris − virkelig pris)."),
   field("Mengdeavvik",(std-used)*cost,"Standardpris × (standardmengde for virkelig produksjon − virkelig mengde)."),
   field("Samlet materialavvik",std*cost-used*price,"Standardkostnad for virkelig produksjon − virkelig kostnad.")]);
 }
 if(id===4) return pack(id,"Hva er flaskehalsen verdt?","Én maskin begrenser produksjonen. Serie A har dekningsbidrag "+money(cost*4)+" og krever to maskintimer per enhet. Serie B krever tre maskintimer og har variable kostnader på "+money(cost*5)+" per enhet. Det er tilstrekkelig etterspørsel.",[
  field("Dekningsbidrag per maskintime for A",cost*2,"DB per enhet / timer per enhet.",[[cost*4,"Feil sammenligningsgrunnlag"]],"kr/time"),
  field("Pris på B som gir samme lønnsomhet per maskintime",cost*11,"Variabel kostnad for B + 3 × DB per time for A.")]);
 if(id===5) return pack(id,"Hvilket produkt bruker omstillingene?","Omstillingsaktiviteten koster "+money(s*3)+" og fordeles på 120 like krevende omstillinger. Serie Nord krever 12 omstillinger for en produksjon på "+qty+" enheter.",[
  field("Kostnad per omstilling",s*3/120,"Aktivitetskostnad / antall kostnadsdriverenheter."),
  field("Omstillingskostnad per produsert enhet i Nord",s*3/120*12/qty,"Kostnad per omstilling × 12 / antall produserte enheter.")]);
 if(id===6) {
  const revenue=s*4,discount=s*.2, actual=(revenue+discount)*.6+4000;
  return pack(id,"Skill rabatter fra svinn","Butikkens ordinære bruttofortjeneste er 40 % av salgsinntekten målt til listepris. Faktisk netto salgsinntekt er "+money(revenue)+". Registrerte rabatter utgjør "+money(discount)+". Varetelling gir en virkelig varekostnad på "+money(actual)+". Alle beløp er ekskl. mva.",[
   field("Forventet varekostnad for solgte varer",(revenue+discount)*.6,"Rekonstruer listeprisen og multipliser med kostnadsandelen 60 %."),
   field("Svinn målt til kostpris",4000,"Virkelig varekostnad − forventet varekostnad.")]);
 }
 if(id===7) {
  const avoid=cost*125+11, restart=cost*15;
  return pack(id,"Bør linjen stenges?","I en to måneders periode kan bedriften spare "+money(avoid)+" i faste kostnader ved å stenge. Oppstart etter stenging koster "+money(restart)+". Øvrige faste kostnader på 35 000 kr påløper i begge alternativer. Dekningsbidrag per enhet er "+money(cost)+".",[
   field("Netto besparelse ved stenging før tapt DB",avoid-restart,"Unngåelige kostnader − oppstartskostnad."),
   field("Minste hele antall enheter som forsvarer drift",Math.ceil((avoid-restart)/cost),"Del netto besparelse på DB per enhet og rund opp.",[],"enheter")]);
 }
 if(id===8) return pack(id,"En intern komponentleveranse","En intern del koster "+money(cost*3)+" i variable kostnader. Faste kostnader er uendret. Hver del krever to maskintimer. Ved full kapasitetsutnyttelse kan eksterne ordrer ellers gi "+money(cost*2)+" i DB per time. Det oppstår ingen andre forskjeller.",[
  field("Laveste internpris ved ledig kapasitet",cost*3,"Variable merkostnader. Alternativkostnaden er null."),
  field("Laveste internpris ved full kapasitet",cost*7,"Variable merkostnader + 2 × tapt DB per time.",[[cost*3,"Alternativkostnaden er utelatt"]])]);
 return pack(9,"Serielån i månedsbudsjettet","Lånet var opprinnelig "+money(s*12)+" og har 60 like månedlige avdrag. Restgjelden ved månedens start er "+money(s*6)+". Årsrenten er 6 %. Renter og avdrag betales ved månedsslutt.",[
  field("Rentekostnad for måneden",s*6*.06/12,"Inngående restgjeld × årsrente / 12."),
  field("Samlet utbetaling på lånet",s*6*.06/12+s*12/60,"Rentekostnad + opprinnelig lån / antall avdrag.")]);
}
function challenge(k) {
 const n=40+k*2, p=800+k*10, v=350+k*5, db=n*(p-v), displaced=n*2*120, cash=n*p*1.25*.25-n*v*1.25;
 return {id:4,title:"A-utfordring · Ekstraordre på kreditt",ref:"Egen tverrfaglig case · SFB10613 19.12.2025, oppgave 1, 12 og 16",story:"En kunde vil kjøpe "+n+" enheter til "+money(p)+" per stykk ekskl. mva. Materialforbruk og kontant varekjøp er "+money(v)+" per enhet ekskl. mva. Produksjonen bruker 2 maskintimer per enhet og fortrenger annet salg med 120 kr i DB per maskintime. Kunden betaler 25 % av fakturaen nå og resten neste måned. Satsen i caset er 25 % mva. Alternativordren ville ha hatt alle inn- og utbetalinger neste måned. Det er ingen lagerendringer, andre merkostnader eller mva.-oppgjør denne måneden.",fields:[
 field("Ekstraordrens DB før alternativkostnad",db,"Antall × (pris − variable kostnader)."),
 field("Netto resultatfordel mot alternativordren",db-displaced,"Trekk fra tapt DB på den knappe maskintiden.",[[db,"Alternativkostnaden er utelatt"]]),
 field("Likviditetsendring denne måneden ved å velge ekstraordren",cash,"25 % av fakturert bruttosalg − hele brutto varekjøpet."),
 field("Ekstra kundefordringer ved månedsslutt",n*p*1.25*.75,"Ubetalt andel av salg inkl. mva.") ]};
}
function original() {
 return {id:6,title:"Handelsbedrift · svinnberegning",ref:"SFB10613 19.12.2025 · oppgave 14, side 26 av 29 · originale tall og delspørsmål, forkortet tekst",story:"En bokhandel budsjetterte med 4 000 000 kr i salgsinntekt og 2 000 000 kr i varekostnad. Virkelig salgsinntekt er 3 450 000 kr og virkelig varekostnad er 1 850 000 kr. Bruk budsjettert bruttofortjenesteprosent ved ordinær pris. Oppgi svinnet til kostpris i hele kroner uten fortegn.",fields:[
 field("a) Svinn dersom ingen rabatter er gitt",125000,"1 850 000 − 3 450 000 × 50 % = 125 000."),
 field("b) Svinn ved registrerte rabatter på 200 000 kr",25000,"1 850 000 − (3 450 000 + 200 000) × 50 % = 25 000.") ]};
}
function historical(id) {
 if(id==="original")return original();
 const choice=(name,choices,value,method)=>({...field(name,value,method,[],"valg"),choices});
 if(id==="abc")return {id:5,title:"Oppgave 13 · ABC",ref:"SFB10613, 19.12.2025 · oppgave 13, side 25 av 29 · forkortet ordlyd og bearbeidede alternativer",story:"Velg ett svar per spørsmål.",fields:[
 choice("Hva kjennetegner en aktivitetsbasert kalkyle?",["Indirekte kostnader tilordnes gjennom aktiviteter og kostnadsdrivere.","Alle faste kostnader fordeles etter produsert mengde.","Alle indirekte kostnader utelates."],0,"Aktivitetene bruker ressurser. Produktets aktivitetsforbruk styrer fordelingen."),
 choice("Hvordan behandles direkte kostnader?",["De fordeles etter antall omstillinger.","De henføres direkte til produktet, som ved tradisjonell tilleggskalkulasjon.","De fordeles som indirekte variable kostnader."],1,"Direkte kostnader kan spores til kostnadsobjektet uten en fordelingsnøkkel.")]};
 const mat=id==="quantity";
 return {id:3,title:mat?"Oppgave 4 · Mengdeavvik":"Oppgave 5 · Tidsavvik",ref:"SFB10613, 19.12.2025 · oppgave "+(mat?"4, side 10":"5, side 12")+" av 29 · forkortet ordlyd og bearbeidede alternativer",story:"En industribedrift analyserer standardkostregnskapet. Velg den direkte forklaringen på det observerte avviket.",fields:[choice(mat?"Hva kan forklare negativt mengdeavvik?":"Hva kan forklare negativt tidsavvik?",["Lavere salgsvolum enn budsjettert.","Større materialforbruk enn standardmengden for faktisk produksjon.","Flere arbeidstimer enn standardtiden for faktisk produksjon.","Høyere materialpris enn standard."],mat?1:2,mat?"Virkelig materialforbruk overstiger standardforbruk for oppnådd produksjon.":"Virkelig tidsforbruk overstiger standardtiden for oppnådd produksjon.")]};
}
function renderField(f,j,value,graded){
 const label='<label>'+esc(f.name);
 if(f.choices)return label+'<select data-answer="'+j+'" '+(graded?'disabled':'')+'><option value="">Velg et svar</option>'+f.choices.map((x,i)=>'<option value="'+i+'" '+(String(i)===String(value)?'selected':'')+'>'+esc(x)+'</option>').join("")+'</select></label>';
 return label+' <small>('+esc(f.unit)+')</small><input inputmode="decimal" autocomplete="off" aria-label="'+esc(f.name)+'" data-answer="'+j+'" value="'+esc(value)+'" '+(graded?'readonly':'')+'></label>';
}
const options = {
 basic:["Grunnprøve","Kortsvar om salg, lønn og finansiering.",20,[0,2,9],1],
 mixed:["Tverrfaglig prøve","Lager, standardkost, kapasitetsvalg, ABC og internprising.",45,[1,3,4,5,8],2],
 advanced:["A-utfordring","Ekstraordre, avvik og beslutning om midlertidig stenging.",45,["challenge",3,7,8],3],
 past:["Historisk oppgaveutvalg","Oppgave 4, 5, 13 og 14 fra desember 2025 i opprinnelig rekkefølge.",20,["quantity","time","abc","original"],1]
};
const esc = s => String(s ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const numeric = s => {
 const v=String(s??"").trim().replace(/[\s\u00a0\u202f]/g,"").replace("−","-").replace(",",".");
 return /^[-+]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(v) && Number.isFinite(Number(v)) ? Number(v) : null;
};
const close = (x,y) => x!==null && Math.abs(x-y)<.00501;
const cache={},key=m=>"budsjett.oving.session.v1."+m;
function read(m) {
 if(cache[m]) return cache[m];
 try { const s=JSON.parse(localStorage.getItem(key(m))); if(s?.version===1 && Array.isArray(s.cases) && s.cases.length && Array.isArray(s.answers)) return cache[m]=s; } catch {}
 return null;
}
function save(m,s) {cache[m]=s;try{if(s)localStorage.setItem(key(m),JSON.stringify(s));else localStorage.removeItem(key(m));}catch{}}
const records=()=>window.getAttempts?.()??[];
function topicStats(id) {
 const list=records().filter(x=>x.topic===topics[id]);
 return {list,rate:list.length?list.filter(x=>x.correct).length/list.length:0};
}
function nextTopic() {
 const data=topics.map((name,id)=>{
  const {list,rate}=topicStats(id),last=list[list.length-1];
  const when=Date.parse(last?.date||last?.timestamp||last?.at||0)||0;
  const age=(Date.now()-when)/86400000;
  const seen=list.length>0;
  const priority=seen?(1-rate)*3+(age>= (rate>.8?7:2)?1:0):5;
  return {id,priority};
 });
 return data.sort((a,b)=>b.priority-a.priority)[0].id;
}
function newSession(mode,choice) {
 let ids,level=1,minutes=0,title,adaptive=false;
 if(mode==="eksamen") {let selected=options[choice]; [title,,minutes,ids,level]=selected;}
 else if(mode==="feiltrening"){
  const failed=new Set(records().filter(a=>!a.correct).map(a=>a.topic)); ids=topics.map((t,i)=>failed.has(t)?i:-1).filter(i=>i>=0);
  if(!ids.length)return null;
  ids.sort((a,b)=>topicStats(a).rate-topicStats(b).rate);ids=ids.slice(0,5);title="Tren på tidligere feil";
 }else if(choice==="diagnose"){ids=[0,3,4,6,9];title="Diagnostisk test";}
 else {ids=[nextTopic()];adaptive=true;title="Tilpasset øving";}
 const seed=()=>1+Math.floor(Math.random()*40);
 const cases=ids.map(id=>id==="challenge"?challenge(seed()):typeof id==="string"?historical(id):make(id,seed(),adaptive && topicStats(id).rate>=.7?2:level));
 const now=Date.now();
 return {version:1,title,adaptive,mode,cases,answers:cases.map(q=>q.fields.map(()=>"")),times:cases.map(()=>0),grades:{},index:0,deadline:minutes?now+minutes*60000:0,done:false,start:now};
}
function judge(f,input) {
 const value=numeric(input);
 const correct=ExamRounding.budget(value,f.value,ExamRounding.budgetKind(f));
 let error="";
 if(!correct)error=String(input??"").trim()===""?"Ubesvart":(f.wrong.find(([n])=>close(n,value))||[])[1]||(f.choices?"Begrepsforståelse":"Årsak uavklart");
 return {correct,error,value};
}
function evaluate(s,i) {
 if(s.grades[i]) return;
 const q=s.cases[i],seconds=(s.times[i]||0)/1000/q.fields.length;
 s.grades[i]=q.fields.map((f,j)=>judge(f,s.answers[i][j]));
 s.grades[i].forEach((g,j)=>window.recordAttempt?.({id:"ex-"+s.mode+"-"+s.start+"-"+i+"-"+j,topic:topics[q.id],question:q.title+" · "+q.fields[j].name,grading:{value:g.value,expected:q.fields[j].value,kind:ExamRounding.budgetKind(q.fields[j])},correct:g.correct,seconds:Math.round(seconds),error:g.error,points:Number(g.correct),maxPoints:1}));
}
let timer,closeView;
function renderExam(root,mode) {
 if(closeView)closeView(); clearInterval(timer);
 let s=read(mode),entered=Date.now(),index=s?.index,active=true;
 function account(){if(s&&!s.done&&index!=null){let end=s.deadline?Math.min(Date.now(),s.deadline):Date.now();s.times[index]=(s.times[index]||0)+Math.max(0,end-entered);} entered=Date.now();}
 const persist=()=>{account();if(s)save(mode,s);};
 const leave=()=>{if(!active)return;active=false;persist();clearInterval(timer);window.removeEventListener("pagehide",persist);observer.disconnect();};
 const observer=new MutationObserver(()=>{if(!root.querySelector("[data-exam-pane]"))leave();});
 observer.observe(root,{childList:true});
 window.addEventListener("pagehide",persist);closeView=leave;
 function start(choice){s=newSession(mode,choice);index=s?.index;entered=Date.now();if(s)save(mode,s);draw();}
 function submit(){account();s.cases.forEach((_,i)=>evaluate(s,i));s.done=true;save(mode,s);draw();}
 function go(i){account();s.index=index=i;save(mode,s);draw();}
 function draw(){
  const isExam=mode==="eksamen";
  let out="";
  if(!s){
   if(isExam) out='<div class="ex-intro">Velg et sett. Tiden løper fra start, og fasiten åpnes ved innlevering. Hvert delfelt gir ett treningspoeng.</div><div class="ex-grid">'+Object.entries(options).map(([k,[title,desc,min,ids]])=>'<section class="card ex-card"><small>'+min+' MIN · '+ids.length+' OPPGAVER</small><h3>'+title+'</h3><p>'+desc+'</p><button class="primary" data-start="'+k+'">Start sett</button></section>').join("")+'</div>';
   else if(mode==="feiltrening"){
    const available=records().some(a=>!a.correct&&topics.includes(a.topic));
    out='<section class="card ex-card"><h3>Ny oppgave på samme tema</h3><p>'+(available?'Økten henter inntil fem temaer fra tidligere feil i treningen og eksamenssimulatoren. Du får nye tall og kontrollerer hvert delsteg.':'Når du har et feilbesvart tema fra simulatoren eller treningen, kan du starte en ny økt her.')+'</p>'+(available?'<button class="primary" data-start="errors">Start feiltrening</button>':'')+'</section>';
   } else {
    const fresh=!records().some(a=>topics.includes(a.topic));
    out='<div class="ex-grid"><section class="card ex-card"><small>KARTLEGGING · 5 OPPGAVER</small><h3>Diagnostisk test</h3><p>Kartlegg periodisering, kostnadsfordeling, produktvalg, svinn og lånebetalinger. Du får tilbakemelding etter hver oppgave.</p><button class="primary" data-start="diagnose">Start diagnostisk test</button></section><section class="card ex-card"><small>PERSONLIG ØVING</small><h3>Tilpasset øving</h3><p>'+ (fresh?'Begynn med kartleggingen for å få et bredere grunnlag.':'Neste tema er '+esc(topics[nextTopic()])+'.')+' Økten veksler mellom temaer og gir et nytt forsøk med andre tall etter feil.</p><button data-start="adaptive">Start øving</button></section></div>';
   }
  }else if(s.done){
   const results=Object.values(s.grades).flat(),p=results.filter(x=>x.correct).length;
   const weak=[...new Set(s.cases.filter((q,i)=>s.grades[i].some(r=>!r.correct)).map(q=>topics[q.id]))];
   out='<section class="card ex-card"><small>ØKTRESULTAT</small><h3>'+esc(s.title)+' · '+p+' / '+results.length+' poeng</h3><p><strong>'+trainingGrade(p,results.length)+'</strong></p><p>'+ (weak.length?'Prioriter '+esc(weak.slice(0,3).join(", "))+' i neste økt.':'Alle delfeltene ble riktig besvart.')+'</p><p>Poengene gjelder disse beregningene. Faglig begrunnelse og valg av metode må vurderes særskilt.</p><button class="primary" data-reset>Velg ny økt</button></section>'+s.cases.map((q,i)=>review(q,i)).join("");
  }else{
   const i=s.index,q=s.cases[i],graded=!!s.grades[i];
   out='<section class="card ex-card"><div class="ex-meta"><small>'+esc(s.title)+' · OPPGAVE '+(i+1)+' AV '+s.cases.length+'</small>'+(s.deadline?'<strong data-clock aria-label="Gjenværende tid"></strong>':'')+'</div><h3>'+esc(q.title)+'</h3><p>'+esc(q.story)+'</p><small>'+esc(q.ref)+'</small><div class="ex-fields">'+q.fields.map((f,j)=>renderField(f,j,s.answers[i][j],graded)).join("")+'</div><p class="ex-note">'+(q.fields.every(f=>f.choices)?'Velg ett alternativ per spørsmål.':'Oppgi tall med inntil to desimaler. Bruk minus for negative beløp.')+'</p><p data-error role="alert"></p><div class="ex-actions">'+(isExam?((i>0?'<button data-prev>Forrige</button>':'')+(i<s.cases.length-1?'<button class="primary" data-next>Neste oppgave</button>':'<button class="primary" data-submit>Lever besvarelsen</button>')+'<button data-full>Fullskjerm</button>'):(!graded?'<button class="primary" data-check>Kontroller svar</button>':(s.adaptive?'<button class="primary" data-adapt>Fortsett øving</button><button data-submit>Avslutt økt</button>':(i<s.cases.length-1?'<button class="primary" data-next>Neste oppgave</button>':'<button class="primary" data-submit>Vis øktresultat</button>'))))+'</div></section>'+(graded?review(q,i):'');
  }
  const fullPaper=isExam&&!s?'<section class="card ex-card"><h3>Hel prøveeksamen på papir</h3><p>Sett av tre timer. Prosjektets tidligere utarbeidede prøveeksamen følger strukturen med 16 hovedoppgaver. Skriv mellomregninger og begrunnelser i dokumentet.</p><a class="action" href="https://budsjettverksted-eksamen.abdulahi10y-h.chatgpt.site/kilder/Ny%20pr%C3%B8veeksamen%20Budsjettering%20og%20driftsregnskap.docx">Last ned prøveeksamen</a></section>':'';
  root.innerHTML='<div data-exam-pane><h1>'+(isExam?'Prøveeksamen':mode==='feiltrening'?'Personlig feiltrening':'Adaptiv trening')+'</h1>'+out+fullPaper+'</div>';
  if(isExam&&!s)window.mountFullPapers(root.querySelector('h1'));
  const on=(name,fn)=>root.querySelector("[data-"+name+"]")?.addEventListener("click",fn);
  root.querySelectorAll("[data-start]").forEach(el=>el.onclick=()=>start(el.dataset.start));
  root.querySelectorAll("[data-answer]").forEach(el=>el.oninput=()=>{s.answers[s.index][+el.dataset.answer]=el.value;save(mode,s);});
  on("reset",()=>{s=null;index=null;save(mode,null);draw();});
  const validate=(blank)=>{const bad=s.answers[s.index].findIndex(x=> (blank||String(x).trim()!=="") && numeric(x)===null); if(bad<0)return true;root.querySelector("[data-error]").textContent="Kontroller svaret i det markerte feltet.";root.querySelector('[data-answer="'+bad+'"]').focus();return false;};
  on("prev",()=>{if(validate(false))go(s.index-1);});on("next",()=>{if(validate(false))go(s.index+1);});
  on("submit",()=>{if(validate(false)){const missing=s.answers.flat().filter(v=>!String(v).trim()).length;if(isExam&&missing&&!window.confirm(missing+" delfelt er ubesvart og gir 0 poeng. Levere likevel?"))return;submit();}});
  on("check",()=>{if(validate(true)){account();evaluate(s,s.index);save(mode,s);draw();}});
  on("adapt",()=>{const current=s.cases[s.index],retry=s.grades[s.index].some(g=>!g.correct);const id=retry?current.id:nextTopic();let q=make(id,1+Math.floor(Math.random()*40),topicStats(id).rate>=.7?2:1);if(q.story===current.story)q=make(id,41,topicStats(id).rate>=.7?2:1);s.cases.push(q);s.answers.push(q.fields.map(()=>""));s.times.push(0);go(s.cases.length-1);});
  on("full",async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await root.requestFullscreen();}catch{root.querySelector("[data-error]").textContent="Nettleseren blokkerer fullskjerm her.";}});tick();
 }
 function review(q,i){return '<section class="card ex-card"><h3>'+esc(q.title)+' · gjennomgang</h3>'+q.fields.map((f,j)=>{const g=s.grades[i][j];return '<div class="ex-result result-'+(g.correct?'ok':'wrong')+'"><strong>'+esc(f.name)+'</strong><span>'+ (g.correct?'✓ Riktig · 1/1':'✗ Feil · 0/1 · '+esc(g.error))+'</span><p>Ditt svar: '+esc(f.choices && s.answers[i][j]!==''?f.choices[+s.answers[i][j]]:s.answers[i][j]||'ubesvart')+' · Fasit: '+(f.choices?esc(f.choices[f.value]):fmt(Math.round(f.value*100)/100)+' '+esc(f.unit))+'</p><p>'+esc(f.method)+'</p></div>';}).join("")+'</section>';}
 function tick(){if(!s||s.done||!s.deadline)return;const n=Math.max(0,Math.ceil((s.deadline-Date.now())/1000));if(n===0){submit();return;}const clock=root.querySelector("[data-clock]");if(clock)clock.textContent=Math.floor(n/60)+":"+String(n%60).padStart(2,"0");}
 if(!document.querySelector("#exam-layout")){
  const style=document.createElement("style");style.id="exam-layout";style.textContent='.ex-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:16px}.ex-card{padding:22px;margin-bottom:16px}.ex-card h3{margin:9px 0;font-size:1.24rem}.ex-card p,.ex-intro{line-height:1.55}.ex-intro{margin-bottom:16px}.ex-meta,.ex-actions{display:flex;gap:12px;justify-content:space-between;align-items:center;flex-wrap:wrap}.ex-actions{justify-content:flex-start}.ex-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:15px;margin-top:20px}.ex-fields label{display:grid;align-content:end;gap:5px}.ex-fields select,.ex-fields input{width:100%;box-sizing:border-box;padding:10px;font:inherit}.ex-result{border-top:1px solid #87969d55;padding:12px 0}.ex-result span{margin-left:15px}.ex-result p{margin:4px 0}.ex-card small,.ex-note{font-size:.86rem}.ex-card button{cursor:pointer}.ex-meta strong{font-variant-numeric:tabular-nums}';document.head.append(style);
 }
 draw();timer=setInterval(tick,1000);
}
window.regradeBudgetSessions=grades=>{
 for(const mode of ['eksamen','trening','feiltrening']){
  const s=read(mode);if(!s)continue;
  let changed=false;
  for(const [i,old] of Object.entries(s.grades||{})){
   const q=s.cases[i];if(!q||!Array.isArray(old)||!Array.isArray(s.answers[i]))continue;
   q.fields.forEach((f,j)=>{
    if(!old[j]||s.answers[i][j]===undefined)return;
    const g=judge(f,s.answers[i][j]);
    grades.set('ex-'+s.mode+'-'+s.start+'-'+i+'-'+j,g);
    if(old[j].correct!==g.correct||old[j].error!==g.error){old[j]=g;changed=true;}
   });
  }
  if(changed)save(mode,s);
 }
};
window.renderExam=renderExam;
})();

