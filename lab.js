(() => {
  'use strict';
  const months = ['Januar', 'Februar'];
  const fmt = value => new Intl.NumberFormat('nb-NO', {maximumFractionDigits: 2}).format(value);
  const defaults = {sales:200000, growth:10, margin:40, cash:30, pay:50, stock:5000};
  const specs = [
    ['sales','Salg i januar ekskl. mva.',0,10000000,'kr'],
    ['growth','Salgsendring i februar',-100,200,'%'],
    ['margin','Bruttofortjeneste i % av salg',0,100,'%'],
    ['cash','Kunder betaler i salgsmåneden',0,100,'%'],
    ['pay','Varekjøp betalt i kjøpsmåneden',0,100,'%'],
    ['stock','Lagerøkning hver måned',0,1000000,'kr']
  ];
  const opening = {bank:80000, inventory:60000, receivables:75000, plant:180000, suppliers:50000, vat:15000, loan:100000, equity:230000};
  function calculate(p) {
    let ib = {...opening};
    return months.map((_, index) => {
      const sales = p.sales * (index ? 1+p.growth/100 : 1);
      const cost = sales * (1-p.margin/100), purchases = cost+p.stock;
      const investment = index ? 0 : 40000, rent = 15000, payroll = 38000;
      const interest = ib.loan * 0.005, instalment = 5000, depreciation = 3000;
      const profit = sales-cost-rent-payroll-depreciation-interest;
      const receipts = ib.receivables+sales*1.25*p.cash/100;
      const payments = ib.suppliers+purchases*1.25*p.pay/100;
      const vatPaid = index ? opening.vat : 0;
      const net = receipts-payments-rent*1.25-payroll-interest-instalment-investment*1.25-vatPaid;
      const cashEnd = ib.bank + net;
      const vatEnd = ib.vat+0.25*(sales-purchases-investment-rent)-vatPaid;
      const balance = {
        bank:cashEnd, inventory:ib.inventory+p.stock,
        receivables:sales*1.25*(1-p.cash/100), plant:ib.plant+investment-depreciation,
        suppliers:purchases*1.25*(1-p.pay/100), vat:vatEnd, loan:ib.loan-instalment, equity:ib.equity+profit
      };
      const total = Math.max(cashEnd,0)+balance.inventory+balance.receivables+balance.plant+Math.max(-vatEnd,0);
      const financing = balance.equity+balance.loan+balance.suppliers+Math.max(vatEnd,0)+Math.max(-cashEnd,0);
      const result = { ...balance, sales,cost,purchases,interest,profit,receipts,payments,net,total,financing,vatPaid, openingBank:ib.bank, openingReceivables:ib.receivables,openingSuppliers:ib.suppliers,openingVat:ib.vat,openingEquity:ib.equity,openingPlant:ib.plant,openingInventory:ib.inventory,openingLoan:ib.loan,investment,rent,payroll,depreciation,instalment };
      ib = balance;
      return result;
    });
  }
  const fields = {
    'Resultat og innkjøp':[
      ['sales','Salgsinntekt','Bruk verdien uten mva.','Salg i januar × vekstfaktor for perioden', (r,p,i)=>i ? fmt(p.sales)+' × (1 + '+fmt(p.growth)+' / 100)' : fmt(p.sales)],
      ['cost','Varekostnad','Hvor stor del av salget gjenstår etter bruttofortjenesten?','Salg × (1 − bruttofortjenesteandel)',(r,p)=>fmt(r.sales)+' × (1 − '+fmt(p.margin)+' / 100)'],
      ['purchases','Varekjøp ekskl. mva.','En lagerøkning krever ekstra innkjøp.','Varekostnad + UB lager − IB lager',(r,p)=>fmt(r.cost)+' + '+fmt(p.stock)],
      ['interest','Rentekostnad','Bruk lånet ved månedens start.','IB lån × 0,5 %',r=>fmt(r.openingLoan)+' × 0,005'],
      ['profit','Resultat før skatt','Avskrivning er kostnad. Avdrag reduserer gjeld.','Salg − varekostnad − leie − lønn − avskrivning − rente',r=>[r.sales,r.cost,r.rent,r.payroll,r.depreciation,r.interest].map(fmt).join(' − ')]
    ],
    'Likviditet':[
      ['receipts','Innbetaling fra kunder','Gamle fordringer kommer i tillegg til kontantandelen.','IB fordringer + fakturert salg × betalingsandel',(r,p)=>fmt(r.openingReceivables)+' + '+fmt(r.sales)+' × 1,25 × '+fmt(p.cash/100)],
      ['payments','Utbetaling til vareleverandører','Ta med inngående leverandørgjeld.','IB leverandørgjeld + kjøp inkl. mva. × betalingsandel',(r,p)=>fmt(r.openingSuppliers)+' + '+fmt(r.purchases)+' × 1,25 × '+fmt(p.pay/100)],
      ['vatPaid','Betalt mva.','Bruk den oppgitte betalingsplanen.','Forfalt mva. i perioden',(r,p,i)=>i?'IB 1. januar, 15 000':'Ingen forfall i januar'],
      ['net','Netto innbetaling','Beregn summen av alle faktiske utbetalinger.','Kundeinnbetaling − varebetaling − leie inkl. mva. − lønn − rente − avdrag − investering inkl. mva. − betalt mva.',r=>[r.receipts,r.payments,r.rent*1.25,r.payroll,r.interest,r.instalment,r.investment*1.25,r.vatPaid].map(fmt).join(' − ')],
      ['bank','Bank ved månedsslutt','Overfør forrige måneds sluttverdi.','IB bank + netto innbetaling',r=>fmt(r.openingBank)+' + ('+fmt(r.net)+')']
    ],
    'Balanse':[
      ['receivables','Kundefordringer UB','Finn den ubetalte delen av månedens fakturaer.','Salg inkl. mva. × ubetalt andel',(r,p)=>fmt(r.sales*1.25)+' × '+fmt(1-p.cash/100)],
      ['suppliers','Leverandørgjeld UB','Bare den ubetalte delen av varekjøpet står igjen.','Varekjøp inkl. mva. × ubetalt andel',(r,p)=>fmt(r.purchases*1.25)+' × '+fmt(1-p.pay/100)],
      ['inventory','Varelager UB','Ta utgangspunkt i lageret ved periodestart.','IB lager + lagerøkning',(r,p)=>fmt(r.openingInventory)+' + '+fmt(p.stock)],
      ['plant','Anleggsmidler UB','Aktiver kjøpet uten mva. og trekk fra avskrivningen.','IB anlegg + investering − avskrivning',r=>fmt(r.openingPlant)+' + '+fmt(r.investment)+' − '+fmt(r.depreciation)],
      ['vat','Skyldig mva. UB','Negativt beløp er mva. til gode.','IB mva. + utgående mva. − inngående mva. − innbetalt mva.',r=>fmt(r.openingVat)+' + '+fmt(r.sales*.25)+' − '+fmt((r.purchases+r.rent+r.investment)*.25)+' − '+fmt(r.vatPaid)],
      ['loan','Langsiktig lån UB','Renten er en kostnad. Avdraget reduserer gjelden.','IB lån − avdrag',r=>fmt(r.openingLoan)+' − 5 000'],
      ['equity','Egenkapital UB','Resultatet tilføres egenkapitalen.','IB egenkapital + resultat',r=>fmt(r.openingEquity)+' + ('+fmt(r.profit)+')'],
      ['total','Sum eiendeler','Flytt negativ bank til kassekreditt og negativ skyldig mva. til eiendeler.','Anlegg + lager + fordringer + positiv bank + mva. til gode',r=>[r.plant,r.inventory,r.receivables,Math.max(0,r.bank),Math.max(0,-r.vat)].map(fmt).join(' + ')],
      ['financing','Sum egenkapital og gjeld','Kontroller mot sum eiendeler.','EK + lån + leverandørgjeld + positiv skyldig mva. + kassekreditt',r=>[r.equity,r.loan,r.suppliers,Math.max(0,r.vat),Math.max(0,-r.bank)].map(fmt).join(' + ')]
    ]
  };
  const key='budsjett-lab-v1';
  const num=s=>typeof s==='string' && /^[+-]?(?:\d+(?:[,.]\d+)?|[,.]\d+)$/.test(s.replace(/[ \u00a0\u202f]/g,'')) ? Number(s.replace(/[ \u00a0\u202f]/g,'').replace(',','.')) : NaN;
  let saved={};
  try { saved=JSON.parse(localStorage.getItem(key))||{}; } catch {}
  const valid = p => p && specs.every(([k,,min,max])=>Number.isFinite(p[k])&&p[k]>=min&&p[k]<=max);
  let params=valid(saved.params)?saved.params:{...defaults}, answers=saved.answers&&typeof saved.answers==='object'?saved.answers:{};
  const revealed = new Set(Array.isArray(saved.revealed) ? saved.revealed : []);
  const seconds = saved.seconds && typeof saved.seconds === 'object' ? saved.seconds : {};
  const idFor = cell => 'lab:v1:'+specs.map(([key])=>params[key]).join('/')+':'+cell;
  const topicFor = key => {
    if (['sales','receivables','receipts'].includes(key)) return 'Kundesalg og kreditt';
    if (['purchases','cost','suppliers','inventory','payments'].includes(key)) return 'Varekjøp og lager';
    if (['loan','interest','bank','net'].includes(key)) return 'Finansiering';
    return 'Sammenhengende budsjetter';
  };
  function recordFirst(cell, label, value, expected) {
    const id=idFor(cell);
    if (!Number.isFinite(value) || revealed.has(id) || window.getAttempts?.().some(a=>a.id===id)) return;
    const [key,index]=cell.split('_');
    const correct=ExamRounding.budget(value,expected,'money');
    window.recordAttempt?.({id,topic:topicFor(key),question:'Fjordvare · '+label+' · '+months[index],grading:{value,expected,kind:'money'},correct,
      seconds:Math.round(Number(seconds[id])||0),error:correct?'':'Uavklart tallavvik',points:Number(correct),maxPoints:1});
  }
  let section = Object.keys(fields)[0], active=null;
  function store(){try{localStorage.setItem(key,JSON.stringify({params,answers,revealed:[...revealed],seconds}));}catch{}}
  function renderLab(root) {
    const data=calculate(params), rows=fields[section];
    root.innerHTML='<h1>Budsjettlab</h1><p>Følg pengene fra salg og innkjøp til bank og balanse. Første kontroll av hvert tallsvar i et scenario teller i progresjonen dersom du har holdt fasiten lukket.</p><section class="card"><h2>Handelsbedriften Fjordvare</h2><p>Sett opp januar og februar i hele kroner. Oppgi kostnader og utbetalinger som positive beløp. Behold desimaler i mellomregningene.</p><details open><summary><strong>Forutsetninger og inngående balanse</strong></summary><p>Alle utestående kunde- og leverandørposter betales måneden etter. Sats i caset er 25 % mva. på salg, varekjøp, leie og investering. Bare varekjøp følger kredittvilkårene.</p><p>Hver måned betales leie på 15 000 kr ekskl. mva., samlet lønnskostnad på 38 000 kr, avdrag på 5 000 kr og renter på 0,5 % av inngående lån. Avskrivning er 3 000 kr hver måned. I januar kjøpes og betales utstyr for 40 000 kr ekskl. mva. Mva. fra inngående balanse betales i februar. Mva. for januar og februar forfaller etter februar. Se bort fra skatt, utbytte og øvrige poster. Negativ bank behandles som rentefri kassekreditt i caset.</p><table><caption>Inngående balanse 1. januar · kroner</caption><thead><tr><th>Eiendeler</th><th>Kr</th><th>Egenkapital og gjeld</th><th>Kr</th></tr></thead><tbody>'+[['Bank','80 000','Egenkapital','230 000'],['Kundefordringer','75 000','Langsiktig lån','100 000'],['Varelager','60 000','Leverandørgjeld','50 000'],['Anleggsmidler','180 000','Skyldig mva.','15 000']].map(r=>'<tr>'+r.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table></details><details><summary><strong>Endre scenario</strong></summary><form data-settings style="display:flex;gap:1rem;flex-wrap:wrap;align-items:end">'+specs.map(([k,label,min,max,unit])=>'<label>'+label+' ('+unit+')<br><input name="'+k+'" type="number" required step="any" min="'+min+'" max="'+max+'" value="'+params[k]+'"></label>').join('')+'<button class="primary">Bruk forutsetningene</button></form><p>Ved endring tømmes svarfeltene for det gamle scenarioet.</p></details><p>'+specs.map(([k,label,,,unit])=>label+' '+fmt(params[k])+' '+unit).join(' · ')+'</p></section><section class="card sectiongap"><div style="display:flex;flex-wrap:wrap;gap:.45rem">'+Object.keys(fields).map(s=>'<button data-tab="'+s+'" aria-pressed="'+(section===s)+'" class="'+(section===s?'primary':'')+'">'+s+'</button>').join('')+'</div><h3>'+section+'</h3><table><thead><tr><th scope="col">Post i kroner</th>'+months.map(m=>'<th scope="col">'+m+'</th>').join('')+'</tr></thead><tbody>'+rows.map(([k,label],ri)=>'<tr><th scope="row">'+label+'</th>'+months.map((m,i)=>'<td><input style="max-width:9rem" inputmode="decimal" autocomplete="off" data-answer="'+k+'_'+i+'" data-row="'+ri+'" data-col="'+i+'" aria-label="'+label+', '+m+'"><span data-mark="'+k+'_'+i+'" aria-live="polite"></span></td>').join('')+'</tr>').join('')+'</tbody></table><button class="primary" data-check>Kontroller denne tabellen</button><p data-feedback role="status"></p><details><summary><strong>Få hjelp til valgt celle</strong></summary><p data-cell></p><div style="display:flex;gap:.5rem;flex-wrap:wrap">'+['Lite hint','Formel','Regnesteg','Fasit'].map((s,i)=>'<button data-help="'+i+'">'+s+'</button>').join('')+'</div><p role="status" data-hint></p></details></section><section class="card sectiongap"><details><summary><strong>Scenarioanalyse · virkningen av endrede betalingsvilkår</strong></summary><p>Beregn først virkningen av at ti prosentpoeng flere kunder betaler i salgsmåneden. Sammenlign deretter med ditt aktive scenario. Andelen begrenses til 100 %.</p><button data-compare>Vis endringene</button><div data-effects></div></details><p><small>Ny øvingscase. Faglig grunnlag: Sett A løsning.xlsx, Oppgave 2, A1–E31 (likviditetsbudsjett og salgsbudsjett).</small></p></section>';
    active=rows[0][0]+'_0';
    const select=(s)=>root.querySelector(s);
    const inputs=[...root.querySelectorAll('[data-answer]')];
    function setCell(id){active=id;const [k,i]=id.split('_');select('[data-cell]').textContent=rows.find(r=>r[0]===k)[1]+' · '+months[i];select('[data-hint]').textContent='';}
    setCell(active);
    inputs.forEach(input=>{
      const id=input.dataset.answer;input.value=typeof answers[id]==='string'?answers[id]:'';
      let entered=0;
      input.onfocus=()=>{setCell(id);entered=Date.now();};
      input.onblur=()=>{if(entered){const attemptId=idFor(id);seconds[attemptId]=(Number(seconds[attemptId])||0)+Math.max(0,(Date.now()-entered)/1000);entered=0;store();}};
      input.oninput=()=>{answers[id]=input.value;select('[data-mark="'+id+'"]').textContent='';select('[data-feedback]').textContent='';store();};
      input.onkeydown=e=>{const step={ArrowDown:[1,0],Enter:[e.shiftKey?-1:1,0],ArrowUp:[-1,0]};if(step[e.key]){const dest=select('[data-row="'+(+input.dataset.row+step[e.key][0])+'"][data-col="'+input.dataset.col+'"]');if(dest){e.preventDefault();dest.focus();dest.select();}}};
    });
    root.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{section=b.dataset.tab;renderLab(root);});
    select('[data-settings]').onsubmit=e=>{e.preventDefault();const next=Object.fromEntries([...new FormData(e.target)].map(([k,v])=>[k,Number(v)]));if(!valid(next))return;if(specs.some(([k])=>params[k]!==next[k])){params=next;answers={};store();}renderLab(root);};
    select('[data-check]').onclick=()=>{let correct=0,attempted=0;inputs.forEach(input=>{const id=input.dataset.answer,[k,i]=id.split('_');const val=num(input.value);const typed=input.value.trim()!=='';const ok=Number.isFinite(val)&&ExamRounding.budget(val,data[i][k],'money');if(typed){attempted++;recordFirst(id,rows.find(row=>row[0]===k)[1],val,data[i][k]);}if(ok)correct++;select('[data-mark="'+id+'"]').textContent=ok?' ✓ Riktig':typed?' Sjekk beløpet':' Ubesvart';});select('[data-feedback]').textContent=correct+' av '+inputs.length+' riktige. '+attempted+' celler besvart.';};
    root.querySelectorAll('[data-help]').forEach(b=>b.onclick=()=>{const [k,i]=active.split('_'),r=rows.find(a=>a[0]===k),level=Number(b.dataset.help);const target=select('[data-hint]');if(level===3&&!Number.isFinite(num(answers[active]))){target.textContent='Skriv inn ditt eget tallforslag først.';return;}if(level===3){revealed.add(idFor(active));store();}target.textContent=[r[2],r[3],r[4](data[i],params,Number(i)),r[4](data[i],params,Number(i))+' = '+fmt(data[i][k])+' kr'][level];});
    select('[data-compare]').onclick=()=>{const changed=calculate({...params,cash:Math.min(params.cash+10,100)});select('[data-effects]').innerHTML='<table><caption>Endring fra ditt scenario, i kroner</caption><thead><tr><th>Post</th><th>Januar</th><th>Februar</th></tr></thead><tbody>'+[['receipts','Kundeinnbetalinger'],['receivables','Kundefordringer UB'],['bank','Bank UB'],['profit','Resultat']].map(([k,l])=>'<tr><th>'+l+'</th>'+changed.map((r,i)=>'<td>'+fmt(r[k]-data[i][k])+'</td>').join('')+'</tr>').join('')+'</tbody></table>';};
  }
  if(typeof window!=='undefined')window.renderLab=renderLab;
  if(typeof module!=='undefined'&&module.exports)module.exports={calculate,defaults,num,recordFirst,idFor,revealed};
})();

