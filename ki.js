// Load after room.js and before app.js. Never read student answers.
(()=>{
const original=Room.route
const text=v=>String(v??'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim()
const rows=()=>({
 macro:Macro.bank.map(b=>[b.year+' · '+b.part+' · '+b.title,[b.context,b.q,'Løsningsforslag: '+b.a].join('\n')]),
 budget:window.budgetLessons.map(t=>[t.group+' · '+t.title,[t.question,t.formula,t.rule,t.example,t.pitfall,t.source].map(text).join('\n')]),
 stat:StatLab.index.map(t=>[t.week+' · '+t.title,[t.description,t.formula,t.source].map(text).join('\n')])
})
Room.route=function(k,root,nav){
 if(k!=='ki')return original(k,root,nav)
 Macro.stop()
 document.body.classList.remove('landing')
 document.body.dataset.subject='ki'
 document.querySelector('#nav').replaceChildren()
 document.querySelector('#crumb').textContent='KI-klasserom'
 root.innerHTML=`<div id="classroom"><small class="kicker">OpenMAIC · Lokal undervisning</small>
 <h1>KI-klasserom</h1><p>Velg hva du vil lære. Du får en undervisningsplan på norsk som åpnes i OpenMAIC på denne maskinen.</p>
 <section class="card"><label>Fag<select id="kc"><option value="macro">Makroøkonomi</option><option value="budget">Budsjettering</option><option value="stat">Statistikk</option></select></label>
 <label>Oppgave eller pensumtema<select id="kt"></select></label>
 <label>Undervisningsform<select id="km"><option>Forklar trinn for trinn med et gjennomregnet eksempel</option><option>Hold en muntlig eksamen med oppfølgingsspørsmål</option><option>Lag tre nye oppgaver med andre tall og løsninger</option></select></label>
 <details><summary>Se fagstoff og instruksjon</summary><pre></pre></details>
 <div class="launch"><a class="action primary" target="_blank" rel="noopener noreferrer" id="launch">Åpne lokalt klasserom ↗</a> <button id="copyPlan">Kopier instruksjon</button></div>
 <p role="status"></p></section>
 <details open><summary>Første gang? Start den lokale serveren</summary>
 <p>Du trenger OpenMAIC og Ollama. Følg <a href="https://github.com/abdulahi10yh-hue/Eksamen/blob/test/ki-klasserom/klasserom/README.md" target="_blank" rel="noopener">oppskriften for lokal oppstart</a>. Får du «tilkobling avvist», sjekk at serveren kjører på localhost:3217.</p>
 <p>Lenken inneholder valgt fagstoff, uten besvarelsene dine. På den lokale siden logger du inn med din egen tilgangskode og kan legge til forelesningsfiler fra OpenMAIC. Ingen betalt tjeneste er koblet til.</p></details></div>`
 const el=q=>root.querySelector(q),data=rows(),course=el('#kc'),topic=el('#kt'),mode=el('#km')
 function refresh(){
 const [name,source]=data[course.value][topic.selectedIndex]
 const req=['Undervis kun på norsk bokmål, også på lysbilder, i dialoger, spørsmål og fasit. Lag en kort økt på 4–6 lysbilder for en bachelorstudent i økonomi.',course.selectedOptions[0].text+' – '+name,mode.value+'. Vis formler og mellomregninger der det passer. La studenten prøve før du gir fasit. Avslutt med et kontrollspørsmål og forklar en vanlig feil. Bruk vedlagte forelesninger som primærkilder hvis de finnes. Ikke dikt opp kilder.','Fagstoff fra Eksamensrom:',source].join('\n')
 el('pre').textContent=req
 el('#launch').href='http://localhost:3217/eksamen.html#'+encodeURIComponent(req)
 el('[role=status]').textContent=''
 }
 function list(){topic.replaceChildren(...data[course.value].map(([name],i)=>new Option(name,i)));refresh()}
 course.onchange=list;topic.onchange=mode.onchange=refresh;list()
 el('#copyPlan').onclick=async()=>{try{await navigator.clipboard.writeText(el('pre').textContent);el('[role=status]').textContent='Kopiert.'}catch{el('details').open=true;el('[role=status]').textContent='Marker og kopier teksten ovenfor.'}}
 return true
}
})()
