(()=>{
const bank=[], years=[2025,2024,2023]
function group(year,no,weight,title,context,rows){
 rows.split('\n').forEach((row,j)=>{
 const [q,a,graph]=row.split('|'),part=no+(rows.includes('\n')?String.fromCharCode(97+j):'')
 bank.push({year,part,id:year+'-'+part,weight,title,context,q,a,graph})
 })
}
const trueFalse='Riktig eller galt? Begrunn med økonomisk teori.'
group(2025,1,20,'Påstander',trueFalse,`I en oppgangskonjunktur vokser potensielt BNP raskere enn faktisk BNP.|Galt. Faktisk BNP vokser raskere enn potensielt BNP. Produksjonsgapet kan fortsatt være negativt mens det lukkes.
Økte private realinvesteringer kan øke importen.|Riktig. Bedriften kan kjøpe maskiner fra utlandet. Økt aktivitet kan også gi høyere inntekt og mer import.
Nasjonalregnskapet viser statens inntekter og utgifter for neste år.|Galt. Statsbudsjettet viser planen for staten. Nasjonalregnskapet beskriver produksjon, inntekter og bruk av varer og tjenester i hele økonomien i en periode.
Eksogene variabler har verdier som tas for gitt utenfor modellen.|Riktig. Modellen bruker disse verdiene til å bestemme de endogene variablene. En størrelse kan være eksogen i én modell og endogen i en annen.
BNP er 10 000, G er 3 000, eksporten er 3 000 og importen 2 000. Handelsbalansen er 1 000.|Riktig. NX = X − Q = 3 000 − 2 000 = 1 000. Du trenger bare eksport og import.`)
group(2025,2,40,'Åpen økonomi','Y = C + I + G + X − Q\nC = c(Y − T) + zC   ·   Q = aY\nY = (−cT + zC + I + G + X) / (1 − c + a)\n0 < c < 1, a > 0. Fra del c bruker du G = T = I = 20, X = 16, c = 0,8, zC = 4 og a = 0,2.',`Forklar de tre relasjonene og skill mellom endogene og eksogene variabler.|Produksjonen dekker privat konsum, investeringer, offentlig etterspørsel og eksport fratrukket import. Konsumet øker med c per ekstra enhet disponibel inntekt. Importen øker med a per enhet BNP. Y, C og Q bestemmes i modellen. I, G, X, T og autonomt konsum zC er gitt. c og a er parametere.
Toll i utlandet gir et fall i norsk eksport. Forklar BNP-effekten og hva som bestemmer multiplikatorens størrelse.|ΔY = ΔX / (1 − c + a). Færre eksportordrer gir lavere produksjon og inntekt. Da faller konsumet og produksjonen igjen. Lavere import demper fallet i innenlandsk produksjon. Høyere c forsterker ringvirkningene, høyere a demper dem.|key
Beregn alle endogene variabler.|Y = (−16 + 4 + 20 + 20 + 16) / 0,4 = 110. C = 0,8 · (110 − 20) + 4 = 76. Q = 0,2 · 110 = 22.|key
Hvor stor er handelsbalansen?|NX = X − Q = 16 − 22 = −6. Landet har et handelsunderskudd på 6.
Eksporten faller med 2. Hva skjer med BNP og handelsbalansen?|Multiplikatoren er 1 / (1 − 0,8 + 0,2) = 2,5. ΔY = 2,5 · (−2) = −5. Ny Y = 105 og Q = 21. NX = 14 − 21 = −7, en svekkelse på 1.|export
Start på nytt fra del c. Hva skjer med BNP og handelsbalansen hvis G øker med 2?|ΔY = 2,5 · 2 = 5. Ny Y = 115 og Q = 23. Eksporten ligger fast. NX = 16 − 23 = −7. Balansen svekkes med 1.|gov
La X falle med 2 samtidig som G øker med 2. Finn handelsbalansen og forklar målkonflikten.|Endringene utligner hverandre i etterspørselen. Y blir 110 og importen 22. NX = 14 − 22 = −8. Økt G motvirker ledighet, men holder importen høyere enn ved eksportfallet alene. Dermed øker underskuddet ytterligere.|both`)
const rr='i = zi + d₁(π − π*) + d₂(Y − Yⁿ)/Yⁿ'
const rule='Sentralbanken veier avvik fra inflasjonsmålet mot produksjonsgapet. zi er basisleddet. Med positive d₁ og d₂ gir høyere inflasjon eller høyere produksjon relativt til potensialet høyere rente, alt annet likt. Renta er endogen og RR stiger med Y.'
const is='IS viser likevekt i varemarkedet. Ved gitte inflasjonsforventninger øker realrenta når nominell rente stiger. Konsum og investeringer faller. Lavere etterspørsel trekker BNP ned gjennom multiplikatoren. Dermed heller IS nedover.'
const pk='Med Y vannrett og π loddrett stiger PK. Høyere produksjon krever mer arbeidskraft. Lavere ledighet styrker lønnspresset. Bedriftenes kostnader øker og prisveksten tiltar.'
const demand='IS flyttes mot venstre. BNP faller og ledigheten øker. Svakere lønnspress gir lavere inflasjon langs PK. Renta faller langs RR og demper nedgangen i etterspørselen.'
const accounts='Galt. Nasjonalregnskapet beskriver aktiviteten i hele økonomien i en periode. Statens plan for kommende år står i statsbudsjettet.'
group(2025,3,40,'IS–RR–PK','π = πᵉ + β(Y − Yⁿ)/Yⁿ + zπ   ·   β > 0\n'+rr,`Hvilken sammenheng viser IS-kurven?|${is}|base
Tegn PK og forklar figuren.|${pk} Ved Y = Yⁿ er π = πᵉ + zπ. β måler hvor følsom inflasjonen er for produksjonsgapet. Høyere forventninger eller et positivt kostnadssjokk flytter hele PK opp.|base
Forklar renteregelen.|${rule}|base
Husholdningene blir mindre optimistiske, sparer mer og konsumerer mindre. Bruk alle tre kurvene til å forklare virkningene på BNP, ledighet, inflasjon og rente.|${demand}|down`)
const rate='Fra september 2021 til desember 2023 steg styringsrenta fra 0 til 4,5 %.'
group(2024,1,20,'Pengepolitikk',rate,`Hva innebærer inflasjonsmålet i Norge?|Norges Bank sikter mot årlig konsumprisvekst nær 2 % over tid. Fleksibel inflasjonsstyring gir rom for å ta hensyn til produksjon og sysselsetting når banken velger hvor raskt inflasjonen skal tilbake til målet.
Forklar etterspørselskanalen og multiplikatoreffekten uten en formell modell.|Med uendrede inflasjonsforventninger stiger realrenta. Lån blir dyrere og sparing mer attraktivt. Konsum og investeringer faller. Bedriftene kutter produksjon og sysselsetting. Lavere inntekter gir enda lavere etterspørsel i flere runder. Dette er multiplikatoreffekten.`)
group(2024,2,30,'Rentemultiplikatoren','Y = C + I\nC = c₁Y − c₂r + zC\nI = b₁Y − b₂r + zI\nAlle koeffisienter er positive og 1 − c₁ − b₁ > 0.',`Definer og klassifiser de endogene og eksogene variablene.|Modellen bestemmer Y, C og I samtidig. Disse er endogene. Realrenta r og de autonome leddene zC og zI er eksogene, altså gitt utenfra. c₁, c₂, b₁ og b₂ er faste parametere.
Forklar konsum- og investeringsfunksjonen.|Én ekstra enhet Y øker konsumet med c₁ og investeringene med b₁ når bedriftene trenger større kapasitet. Én enhet høyere realrente reduserer dem med henholdsvis c₂ og b₂. zC og zI fanger opp andre forhold som forventninger.
Finn likevekten, skriv på tilvekstform og forklar effekten av Δr > 0.|Sett C og I inn i Y og samle Y-leddene. Med D = 1 − c₁ − b₁ får du Y = [zC + zI − (c₂ + b₂)r] / D. ΔY = [ΔzC + ΔzI − (c₂ + b₂)Δr] / D. Når bare renta øker, faller først C og I direkte. Lavere Y reduserer begge på nytt og forsterker fallet.
Bruk c₁ = 0,7, c₂ = 0,5, b₁ = 0,1 og b₂ = 0,4. Finn multiplikatoren og endringen i Y når Δr = 1.|1 / (1 − 0,7 − 0,1) = 5. Rentemultiplikatoren er −(0,5 + 0,4) · 5 = −4,5. Dermed er ΔY = −4,5. Det mangler et minustegn i siste parentes i veiledningen.`)
group(2024,3,30,'Rente og produksjon','Start i punkt A på fallende IS og samme BNP på stigende PK. Renta er gitt utenfra.',`Forklar IS-kurven.|${is}|rate0
Forklar PK med utgangspunkt i arbeidsmarkedet.|${pk}|rate0
Illustrer en renteøkning i begge diagrammer. Forklar hva som skjer med produksjon og inflasjon.|Flytt punktet opp og til venstre langs IS. Høyere realrente demper konsum og investeringer. Les av lavere BNP og gå til samme BNP på PK. Ledigheten øker, lønnsveksten dempes og inflasjonen faller. Begge kurvene ligger fast.|rate`)
group(2024,4,20,'Valutakurskanalen',rate,'Hvordan kan renteøkningen påvirke produksjon, sysselsetting og inflasjon gjennom valutakurskanalen?|Høyere norsk rente relativt til utlandet kan gjøre kroneplasseringer mer attraktive. Krona styrker seg. Import blir billigere og norske varer dyrere for utlandet. Lavere nettoeksport demper produksjon og sysselsetting. Både lavere importpriser og svakere lønnspress trekker inflasjonen ned.')
group(2023,1,15,'Påstander',trueFalse,`Nasjonalregnskapet viser neste års statlige inntekter og utgifter.|${accounts}
Høyere rente reduserer normalt konsum, investeringer og valutakurs.|Riktig med kursen målt i NOK per utenlandsk valutaenhet. Høyere realrente gjør lån dyrere og sparing mer attraktivt. Konsum og investeringer dempes. Økt etterspørsel etter kroner kan styrke krona slik at kursen faller.
Ifølge Phillipskurven gir høyere ledighet høyere inflasjon.|Galt. Høyere ledighet svekker lønnspresset. Lavere kostnadsvekst demper inflasjonen ved gitte forventninger og øvrige kostnader.`)
group(2023,2,15,'Nasjonalregnskap','C = 2 500, I = 1 000, G = 800, X = 2 500 og Q = 1 800.',`Beregn BNP.|Y = C + I + G + X − Q = 2 500 + 1 000 + 800 + 2 500 − 1 800 = 5 000.
Hvor stor andel av BNP går til privat konsum?|C / Y = 2 500 / 5 000 = 0,5 = 50 %.
Finn nettoeksporten.|NX = X − Q = 2 500 − 1 800 = 700.
Potensielt BNP er 5 500. Hvilken konjunktursituasjon har vi?|Lavkonjunktur. Faktisk BNP er 500 under potensielt BNP. Produksjonsgapet er −500 / 5 500 ≈ −9,1 %.`)
group(2023,3,30,'Lukket økonomi','Y = C + I + G\nC = zC + c₁(Y − T) − c₂r\nI = zI + b₁Y\n0 < c₁, b₁ < 1, c₂ > 0 og 1 − c₁ − b₁ > 0.',`Forklar konsumfunksjonen.|zC er autonomt konsum. c₁ er andelen av en ekstra enhet disponibel inntekt Y − T som konsumeres. c₂ måler hvor mye konsumet faller når realrenta r = i − πᵉ øker én enhet.
Hvordan påvirker en eksogen investeringsøkning Y? Forklar multiplikatoren.|zI øker. Økte investeringer øker produksjon og inntekt. Nå øker både konsum og investeringer med til sammen (c₁ + b₁) ganger inntektsøkningen. Rundene avtar og totalvirkningen er ΔzI / (1 − c₁ − b₁).
Investeringene ga høykonjunktur. Hvordan kan økt skatt stabilisere økonomien?|Økt T kutter disponibel inntekt og reduserer først konsumet med c₁ΔT. Lavere produksjon demper både konsum og investeringer videre. ΔY = −c₁ΔT / (1 − c₁ − b₁). Det positive produksjonsgapet reduseres.
Utled likevektsløsningen for Y.|Sett inn C og I. Flytt c₁Y og b₁Y til venstre og faktoriser Y. Del på 1 − c₁ − b₁. Da er Y = (G − c₁T − c₂r + zC + zI) / (1 − c₁ − b₁).
Vis likevekten på tilvekstform.|Med faste parametere blir ΔY = (ΔG − c₁ΔT − c₂Δr + ΔzC + ΔzI) / (1 − c₁ − b₁).
Hvor mye øker Y når zI øker med 200, c₁ = 0,6 og b₁ = 0,2?|ΔY = 200 / (1 − 0,6 − 0,2) = 200 · 5 = 1 000.
Bruk tallene fra f og c₂ = 100. Hvor mye må nominell rente opp for å redusere Y med 1 000?|Ved faste inflasjonsforventninger er Δr = Δi. −1 000 = −100 · Δi / 0,2. Løsningen blir Δi = 2 prosentpoeng.`)
group(2023,4,40,'Strømpriser og politikk','Tegn en ny IS–RR–PK-figur for hvert sjokk. Start i normalkonjunktur med inflasjon lik målet.',`Sett opp RR. Forklar avveiningen og helningen.|${rr}. ${rule}|base
Dyrere strøm senker autonomt konsum zC. Vis og forklar den nye konjunktursituasjonen.|${demand} BNP ligger under potensielt nivå. Vi har lavkonjunktur.|down
Se i stedet på høyere strømkostnader for bedriftene. Hva gjør økt zπ med rente, BNP og inflasjon?|PK flytter opp og RR opp fordi banken reagerer på prispress. Renta stiger og BNP faller langs IS. Lavere aktivitet demper det direkte prispresset. Sensorveiledningen ber deg drøfte de to motvirkende effektene og omtaler nettoeffekten som usikker. Med de valgte parameterne i grafen stiger inflasjonen.|cost
Vis hvordan en økning i G påvirker økonomien.|Økt offentlig etterspørsel flytter IS til høyre. BNP øker, arbeidsmarkedet blir strammere og inflasjonen stiger langs PK. Sentralbanken hever renta langs RR og demper oppgangen.|up`)

const extra=`Hva er forskjellen på en strøm og en beholdning?|BNP måles over en periode. Kapitalbeholdningen måles på et tidspunkt.
Hvordan finner du realvekst i BNP?|Sammenlign BNP i faste priser slik at prisendringer ikke teller som økt produksjon.
Hva er potensielt BNP?|Produksjonen ved normal utnyttelse av arbeidskraft og kapital.
Hva er produktivitet per time?|Produksjon delt på antall arbeidstimer. Bedre teknologi kan øke den.
Hva skiller en realinvestering fra en finansinvestering?|Nye maskiner bygger realkapital. Kjøp av aksjer gir et finansielt krav.
Hva er multiplikatoren i en enkel modell med C = zC + cY og Y = C + I?|1 / (1 − c). Når c = 0,75 gir 1 ekstra i investeringer 4 i økt BNP.
Hvorfor er inntektsskatt en automatisk stabilisator?|Når inntekten faller, faller skatten automatisk. Disponibel inntekt og konsum faller mindre.
Hvordan beregnes ledighetsraten?|Antall arbeidsledige delt på arbeidsstyrken, ganger 100. Arbeidsstyrken består av sysselsatte og ledige.
Hva er reallønn?|Nominell lønn delt på prisnivået. Den måler lønnens kjøpekraft.
Hva er realrenta når nominell rente er 5 % og forventet inflasjon er 2 %?|Omtrent 3 %. Bruk r ≈ i − πᵉ.
Når flytter hele IS-kurven seg?|Når etterspørselen ved samme rente endres, for eksempel ved økt G. En renteendring alene gir bevegelse langs IS.
Hvilke tre funksjoner har penger?|Betalingsmiddel, regneenhet og verdioppbevaring.
Hva betyr MV = PY?|Pengemengde ganger omløpshastighet er lik prisnivå ganger reelt BNP.
Hva skjer med krona når eurokursen går fra 11 til 12 NOK per euro?|Krona svekkes. Du trenger flere kroner for å kjøpe én euro.`.split('\n').map(s=>s.split('|'))
const nav={practice:'Øvingsoppgaver',exams:'Eksamensoppgaver',errors:'Feilbank',progress:'Progresjon',cards:'Flashcards',graphs:'Lag grafer',formulas:'Formelark',library:'Pensumbank',history:'Eksamensanalyse',sources:'Kildeoversikt'}
const state=JSON.parse(localStorage.getItem('macro.v1')||'{}'),save=()=>localStorage.setItem('macro.v1',JSON.stringify(state))
const status=b=>state[b.id]?.mark,summary=(arr=bank)=>({solved:arr.filter(status).length,correct:arr.filter(b=>status(b)==='ok').length})
const link=(p,t,c='action')=>'<a class="'+c+'" href="#macro-'+p+'">'+t+'</a>'
const row=b=>link('task?'+b.id,b.year+' · '+b.part+' · '+b.title+' '+({ok:'✓',retry:'· Øv igjen'}[status(b)]||''),'mrow')
let timer
function render(root,p,arg){
clearInterval(timer)
root.innerHTML='<div id="mac"><h1>'+(nav[p]||'Eksamensoppgaver')+'</h1><div id="mc"></div></div>'
const out=root.querySelector('#mc')
const card=s=>'<section class="card">'+s+'</section>'
const list=arr=>arr.map(row).join('')
const scores=arr=>{let s=summary(arr);return s.correct+' mestret · '+s.solved+' av '+arr.length+' vurdert'}
if(p==='graphs')return graphLab(out,arg)
if(p==='exams'){
out.innerHTML='<p>Velg et sett og jobb i eget tempo. Svarene lagres i denne nettleseren.</p>'+years.map(y=>{
const arr=bank.filter(b=>b.year===y),next=arr.find(b=>!status(b))||arr[0]
return card('<h2>Vår '+y+' · '+(y===2025?'SØK1010':'MAK2000')+'</h2><p>'+scores(arr)+'</p>'+link('task?'+(state['last'+y]||next.id),state['last'+y]?'Fortsett':'Start eksamen','action primary')+' <button data-test="'+y+'">Prøvemodus · 4 t</button><details><summary>Alle deloppgaver</summary>'+list(arr)+'</details>')}).join('')
out.querySelectorAll('[data-test]').forEach(e=>e.onclick=()=>{const y=+e.dataset.test;if(!state.test?.[y]){state.test??={};state.test[y]=Date.now()+14400000;save()}location.hash='macro-test?'+(state['testlast'+y]||y+'-1a')})
return}
if(p==='task'||p==='test'){
const b=bank.find(b=>b.id===arg)
if(!b)return render(root,'exams')
const y=b.year
if(p==='test'&&!state.test?.[y]){
out.innerHTML=card('<small>MAKROØKONOMI · VÅR '+y+'</small><h2>Prøveeksamen</h2><p>Du har fire timer fra du starter. Klokken fortsetter hvis du lukker fanen. Svarene lagres i denne nettleseren. Du får se løsningsforslag etter innlevering.</p><button class="primary" id="begin">Start prøve · 4 timer</button> '+link('task?'+b.id,'Øv uten tid'))
out.querySelector('#begin').onclick=()=>{state.test??={};state.test[y]=Date.now()+14400000;save();render(root,p,arg)}
return
}
const test=p==='test'&&state.test?.[y],arr=bank.filter(t=>t.year===y),j=arr.indexOf(b)
state[(test?'testlast':'last')+y]=b.id
const item=state[b.id]??={},key=test?'draft':'text'
save()
out.innerHTML=link('exams','Velg eksamen')+' <select aria-label="Deloppgave">'+arr.map(t=>'<option value="'+t.id+'" '+(t===b?'selected':'')+'>'+t.part+' · '+t.title+'</option>').join('')+'</select><span id="clock"></span>'+card('<small>Vår '+y+' · '+(j+1)+' av '+arr.length+' · Hovedoppgaven teller '+b.weight+' %</small><h2>'+b.part+' · '+b.title+'</h2><p class="model">'+b.context+'</p><h3>'+b.q+'</h3><textarea aria-label="Ditt svar" rows="5" placeholder="Skriv med egne ord eller vis utregningen din …"></textarea><small id="saved"></small>'+(test?'<button id="finish">Avslutt og se løsninger</button>':'<details id="answer"><summary>Vis løsningsforslag</summary><p>'+b.a+'</p><p>Har du med de samme faglige poengene? Ordvalg og rekkefølge kan variere.</p><button data-mark="retry">Øv igjen</button> <button data-mark="ok">Dette kan jeg</button></details><strong id="mark"></strong>')+(b.graph&&!test?'<details><summary>Lag grafer</summary><div id="inlineGraph"></div></details>':''))+'<div class="mbar">'+(j?link(p+'?'+arr[j-1].id,'Forrige'):'')+(arr[j+1]?link(p+'?'+arr[j+1].id,'Neste oppgave','action primary'):test?'':link('progress','Se progresjon'))+'</div>'
root.querySelector('h1').textContent=test?'Prøveeksamen · '+y:'Makroøkonomi · '+y
const area=out.querySelector('textarea')
area.value=item[key]||''
const tools=document.createElement('div')
tools.className='steps'
tools.innerHTML='<div class="line"><strong id="answered"></strong><button id="flag" type="button"></button></div><progress max="'+arr.length+'"></progress><div class="tiles">'+arr.map(t=>link(p+'?'+t.id,t.part,'tile')).join('')+'</div><div class="line"><small>Grønn = besvart · ★ = se over</small><a id="skip">Neste ubesvarte →</a></div>'
out.querySelector('.card').before(tools)
const flag=tools.querySelector('#flag'),flagKey=key+'Flag'
function refresh(){
const done=t=>!!state[t.id]?.[key]?.trim()
const n=arr.filter(done).length
tools.querySelector('#answered').textContent=n+' av '+arr.length+' besvart'
tools.querySelector('progress').value=n
flag.textContent=item[flagKey]?'★ Fjern merking':'☆ Merk for gjennomgang'
flag.setAttribute('aria-pressed',!!item[flagKey])
tools.querySelectorAll('.tile').forEach((a,i)=>{
const t=arr[i]; a.classList.toggle('done',done(t))
if(i===j)a.setAttribute('aria-current','step')
a.textContent=t.part+(state[t.id]?.[flagKey]?' ★':'')
a.title=t.title+(done(t)?' · Besvart':' · Ubesvart')
})
const next=arr.slice(j+1).concat(arr.slice(0,j)).find(t=>!done(t)),skip=tools.querySelector('#skip')
skip.hidden=!next
if(next)skip.href='#macro-'+p+'?'+next.id
}
flag.onclick=()=>{item[flagKey]=!item[flagKey];save();refresh()}
refresh()
area.addEventListener('input',()=>queueMicrotask(refresh))
area.before(Object.assign(document.createElement('strong'),{textContent:'Ditt svar'}))

area.oninput=()=>{item[key]=area.value;if(!test)delete item.mark;save();out.querySelector('#saved').textContent='Lagret lokalt';if(!test)mark()};if(!test&&item.previous){const old=document.createElement('details');old.innerHTML='<summary>Tidligere øvingssvar</summary><p></p>';old.querySelector('p').textContent=item.previous;area.after(old)}
out.querySelector('select').onchange=e=>location.hash='macro-'+p+'?'+e.target.value
function mark(){out.querySelector('#mark').textContent=({ok:'Mestret',retry:'Lagt i feilbanken'})[item.mark]||''}
if(test){
const tick=()=>{const sec=Math.max(0,Math.ceil((test-Date.now())/1000));out.querySelector('#clock').textContent=sec?' · '+Math.floor(sec/60)+' min '+sec%60+' s igjen':' · Tiden er ute';area.disabled=!sec}
tick();timer=setInterval(tick,1000)
out.querySelector('#finish').onclick=()=>{const missing=arr.filter(t=>!state[t.id]?.draft?.trim()).map(t=>t.part)
if(!confirm((missing.length?'Ubesvart: '+missing.join(', ')+'. ':'Alle oppgaver er besvart. ')+'Avslutte prøven og vise løsningene? Tidligere øvingssvar vises under hvert svar.'))return
for(const t of arr)state[t.id]={textFlag:state[t.id]?.draftFlag,text:state[t.id]?.draft||'',previous:state[t.id]?.text||state[t.id]?.previous||''}
delete state.test[y];delete state['testlast'+y];save();location.hash='macro-task?'+arr[0].id}
}else{mark();out.querySelectorAll('[data-mark]').forEach(e=>e.onclick=()=>{item.mark=e.dataset.mark;save();mark()})
if(b.graph)graphLab(out.querySelector('#inlineGraph'),b.graph)}
return}
if(p==='cards'){
const decks=[extra,...years.map(y=>bank.filter(b=>b.year===y).map(b=>[b.part+' · '+b.q,b.a,b.context]))]
let deck=0,queue
function start(){queue=decks[deck].slice();display()}
function display(){
const current=queue[0]
out.innerHTML='<select aria-label="Kortstokk">'+['Pensum',...years].map((s,i)=>'<option value="'+i+'" '+(i===deck?'selected':'')+'>'+s+' · '+decks[i].length+' kort</option>').join('')+'</select>'+card(current?'<small>'+queue.length+' kort igjen</small><p class="model">'+(current[2]||'')+'</p><h2>'+current[0]+'</h2><button id="flip">Snu kortet</button><div hidden><p>'+current[1]+'</p><button id="again">Øv igjen</button> <button id="know">Kan det</button></div>':'<h2>Alle kortene er gjennomgått</h2><button>Start på nytt</button>')
out.querySelector('select').onchange=e=>{deck=+e.target.value;start()}
if(!current){out.querySelector('button').onclick=start;return}
out.querySelector('#flip').onclick=e=>{e.target.hidden=true;e.target.nextElementSibling.hidden=false}
out.querySelector('#again').onclick=()=>{queue.push(queue.shift());display()}
out.querySelector('#know').onclick=()=>{queue.shift();display()}
}start();return}
if(p==='errors'){out.innerHTML=list(bank.filter(b=>status(b)==='retry'))||'<p>Marker «Øv igjen» under et løsningsforslag for å samle oppgaver her.</p>';return}
if(p==='practice'){out.innerHTML='<p>Velg et tema og jobb med én deloppgave om gangen.</p>'+[...new Set(bank.map(b=>b.title))].map(t=>'<details><summary>'+t+'</summary>'+list(bank.filter(b=>b.title===t))+'</details>').join('');return}
if(p==='progress'||p==='history'){
out.innerHTML=(p==='history'?'<p>Alle tre sett har Keynes og grafisk analyse. I 2025 teller disse til sammen 80 %. I 2024 er renteendringer gjennomgangstemaet, mens 2023 også tester nasjonalregnskap med tall.</p>':'<p>Egenvurdering · '+scores(bank)+'</p>')+years.map(y=>{const arr=bank.filter(b=>b.year===y);return card('<h2>Vår '+y+'</h2>'+ (p==='history'?arr.filter(b=>!b.part.endsWith('b')&&b.part.length===1||b.part.endsWith('a')).map(b=>link('task?'+b.id,b.title+' · '+b.weight+' %','mrow')).join(''):'<progress max="'+arr.length+'" value="'+summary(arr).correct+'"></progress><p>'+scores(arr)+'</p>'+list(arr))) }).join('');return}
if(p==='formulas'){out.innerHTML=card('BNP · Y = C + I + G + X − Q<br>Handelsbalanse · NX = X − Q<br>Produksjonsgap · (Y − Yⁿ) / Yⁿ<br>Realrente · r ≈ i − πᵉ<br>Åpen økonomi med fast skatt · ΔY = ΔG / (1 − c + a) når bare G endres<br>Lukket økonomi med endogene investeringer · m = 1 / (1 − c₁ − b₁)<br>Phillipskurven · π = πᵉ + β(Y − Yⁿ)/Yⁿ + zπ<br>Renteregel · '+rr+'<br>Kvantitetslikningen · MV = PY');return}
out.innerHTML=p==='sources'?card('Universitetet i Sørøst-Norge · MAK2000 våren 2023 og 2024, SØK1010 våren 2025. Oppgaver og løsningsforslag er bearbeidet fra eksamenssettene og sensorveiledningene.<p>Forelesninger 1–6 og 8–12 · Introduksjon, nasjonalregnskap, samlet tilbud og etterspørsel, enkel og utvidet Keynes-modell, arbeidsmarked, pengepolitikk, IS–RR–PK, penger og valuta.</p>'):extra.map(([q,a])=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>').join('')
}
window.Macro={render,nav,bank,summary,stop:()=>clearInterval(timer)}
})()

