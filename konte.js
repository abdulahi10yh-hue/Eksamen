(() => {
"use strict";
const n = x => x.toLocaleString("nb-NO",{maximumFractionDigits:3});
function make(v) {
 const questions=[];
 const field=(label,answer)=>({label,answer:Math.round(answer),tolerance:.500001});
 const choice=(label,choices,right)=>{
   const shift=v%choices.length;
   return {label,choices:choices.slice(shift).concat(choices.slice(0,shift)),answer:(right-shift+choices.length)%choices.length+1,tolerance:0};
 };
 const add=(title,text,...fields)=>questions.push({title,text,fields});
 const kg=6+v, price=75+5*v, hours=2, wage=280+10*v, variable=16+2*v, fixed=36+2*v;
 const output=1500+100*v, adminFix=210+20*v,adminVar=50+10*v, sell=1950+100*v;
 const dm=kg*price,dl=hours*wage, conversion=dl+hours*(variable+fixed),production=dm+conversion;
 const ms=kg*output-10*v,ts=hours*output+10*v,mv=ms-220*v,tv=ts+30*v;
 const realDm=mv*(price+4*v),realDl=tv*(wage-3*v);
 const forcedDm=ms*price-100*v,forcedDl=ts*wage-350*v;
 const norm='Standard per ferdig enhet: '+kg+' kg materialer à '+price+' kr og '+hours+' direkte arbeidstimer à '+wage+' kr. Per direkte time påløper '+variable+' kr variable og '+fixed+' kr faste indirekte tilvirkningskostnader. Salg og administrasjon utgjør '+adminVar+' kr variable og '+adminFix+' kr faste kostnader per enhet ved normalvolum '+n(output)+' enheter. Pris ekskl. mva. er '+n(sell)+' kr.';
 add('Standardkost og direkte kostnadsavvik',norm+'\nJanuar: Produksjon og salg tilsvarer normalvolumet uten lagerendringer. Virkelig forbruk er '+n(mv)+' kg til '+n(realDm)+' kr og '+n(tv)+' timer til '+n(realDl)+' kr. Gunstige avvik føres med positivt fortegn.',
 field('a) Budsjettert resultat (kr)',output*(sell-production-adminVar-adminFix)),field('b) Totalt budsjettert dekningsbidrag (kr)',output*(sell-dm-dl-hours*variable-adminVar)),field('c) Standard mengde (kg)',kg*output),field('d) Standard tid (timer)',hours*output),field('e) Beregn standard materialkostnad når standard mengde særskilt settes til '+n(ms)+' kg.',ms*price),field('f) Mengdeavvik når oppgitt standard materialkostnad settes til '+n(forcedDm)+' kr.',forcedDm-mv*price),field('g) Prisavvik materialer (kr)',mv*price-realDm),field('h) Beregn standard lønnskostnad når standard tid settes til '+n(ts)+' timer.',ts*wage),field('i) Tidsavvik når standard lønnskostnad særskilt settes til '+n(forcedDl)+' kr.',forcedDl-tv*wage),field('j) Lønnssatsavvik (kr)',tv*wage-realDl));
 const options=['Materialforbruket overstiger tillatt mengde ved faktisk produksjon.','Materialprisen overstiger standardsatsen.','Timeforbruket overstiger standard tid ved faktisk produksjon.','Lønnssatsen overstiger standardsatsen.'];
 add('Negativt mengdeavvik','Materialregnskapet viser et negativt mengdeavvik. Velg riktig forklaring.',choice('Årsak',options,0));
 add('Negativt tidsavvik','Lønnsregnskapet viser et negativt tidsavvik. Velg riktig forklaring.',choice('Årsak',options,2));
 const realVar=tv*variable+1500*v, specialStd=ts*variable+100*v, specialFlex=tv*variable-150*v;
 add('Indirekte variable tilvirkningskostnader','Tillatt standardtid er '+n(ts)+' timer. Virkelig tidsforbruk er '+n(tv)+' timer. Standardsatsen er '+variable+' kr per time og virkelig indirekte variabel kostnad er '+n(realVar)+' kr. Bruk positivt fortegn for gunstige avvik.',
 field('a) Standardkostnad',ts*variable),field('b) Fleksibel budsjettkostnad',tv*variable),field('c) Effektivitetsavvik hvis standardkostnad settes til '+n(specialStd)+' kr og fleksibel budsjettkostnad til '+n(specialFlex)+' kr.',specialStd-specialFlex),field('d) Forbruksavvik med den særskilte fleksible budsjettkostnaden i c.',specialFlex-realVar));
 add('Forklaring av effektivitetsavvik','En medstudent mener at et negativt effektivitetsavvik for indirekte variable kostnader skyldes lavere produsert volum enn budsjettert. Hva kan du slutte av avviket når direkte arbeidstimer er aktivitetsmålet?',choice('Velg forklaring',['Det faktiske timeforbruket er høyere enn tillatt for faktisk produksjon.','Det er produsert færre enheter enn budsjettert.','Virkelig sats per time er høyere enn standardsatsen.','Salget er høyere enn produksjonen.'],0));
 const budgetFix=output*hours*fixed,realFix=budgetFix+9000*v, assignedFix=ts*fixed+120*v;
 add('Indirekte faste tilvirkningskostnader','Normalaktivitet '+n(output)+' enheter à '+hours+' timer. Fast standardsats '+fixed+' kr/time. Tillatt standardtid for faktisk produksjon er '+n(ts)+' timer. Virkelige faste kostnader utgjør '+n(realFix)+' kr. Gunstige avvik er positive.',
 field('a) Standardkostnad',ts*fixed),field('b) Volumavvik hvis standardkostnaden særskilt settes til '+n(assignedFix)+' kr.',assignedFix-budgetFix),field('c) Forbruksavvik',budgetFix-realFix));
 add('Negativt forbruksavvik for faste kostnader','Hvilken situasjon forklarer et negativt forbruksavvik på faste indirekte tilvirkningskostnader?',choice('Velg årsak',['Virkelig husleie overstiger budsjettert husleie når øvrige faste poster er som budsjettert.','Lavere aktivitet enn normalvolumet, med faste kostnader som budsjettert.','Færre direkte arbeidstimer enn tillatt for virkelig produksjon.'],0));
 const feb=production*(output-100),extra=15+5*v;
 add('Varer i arbeid og ferdige varer',norm+'\nVarer i arbeid er halvferdige. I februar er tilvirkningskost for ferdigstilte varer '+n(feb)+' kr. Salget overstiger ferdigstilt mengde med '+extra+' enheter. Lageret verdsettes etter samme kalkyle.',
 field('a) Kostnad per halvferdig enhet med jevn tilførsel av alle ressurser.',production/2),field('b) Kostnad per halvferdig enhet når alt materiale tilsettes ved start og resten jevnt.',dm+conversion/2),field('c) Solgte varers tilvirkningskost i februar.',feb+extra*production));
 const started=output+200,done=output-20*v,eq=done+(started-done)/2;
 add('Materialstandard og tidsstandard i mars','Mars starter uten varer i arbeid. '+n(started)+' enheter settes i produksjon, '+n(done)+' ferdigstilles og '+n(done+80)+' selges. Halvferdige enheter ved månedsslutt har fått 50 % bearbeiding. Standardsatsene er '+kg+' kg og '+hours+' timer per ferdig enhet.',
 field('a) Standard mengde ved materialtilførsel ved start (kg).',started*kg),field('b) Standard tid ved jevn bearbeiding (timer).',eq*hours),field('c) Standard mengde ved jevn materialtilførsel (kg).',eq*kg));
 const scale=v+3,mat=[45000,70000,65000,80000].map(x=>x*scale),lab=[65000,82000,94000,43000].map(x=>x*scale);
 const prod=j=>mat[j]*1.35+lab[j]*4.2;
 const opening=120000*scale,over=2200*scale;
 add('Ordreregnskap etter normalkostmetoden','Normale indirekte materialkostnader er 10 % variable og 25 % faste av direkte materialer. Indirekte tilvirkningskostnader er 120 % variable og 200 % faste av direkte lønn.\nOrdre | direkte materialer | direkte lønn (kr)\n'+mat.map((m,j)=>(j+1)+' | '+n(m)+' | '+n(lab[j])).join('\n')+'\nOrdre 1 var i arbeid ved periodestart med verdi '+n(opening)+' kr. Den ferdigstilles og selges. Ordre 2 påbegynnes, ferdigstilles og selges. Ordre 3 ferdigstilles og lagerføres. Ordre 4 er uferdig. Variable indirekte materialkostnader har overdekning på '+n(over)+' kr.',
 field('a) Solgte varers tilvirkningskost, ordre 1.',opening+prod(0)),field('b) Solgte varers tilvirkningskost, ordre 2.',prod(1)),field('c) Solgte varers tilvirkningskost, ordre 3.',0),field('d) Virkelige indirekte variable materialkostnader for perioden.',mat.reduce((a,b)=>a+b)*.1-over));
 const sales=3600000+300000*v, ar=2400000+125000*v,ap=1500000+40000*v,employees=7+v,salary=45000+1000*v,pay=employees*salary,aga=90000+4500*v,loan=4800000+240000*v,pp=5400000+300000*v,capex=120000+12000*v,bank=250000+10000*v,limit=800000+50000*v;
 const gross=sales*1.25,purchases=gross*.6,credit=.8,lg=purchases*20/30;
 add('Budsjettering for januar','Januar har 30 dager. Salg ekskl. 25 % mva. er '+n(sales)+' kr. Salg og kjøp fordeles jevnt. 80 % av salget har 30 dagers kreditt, resten betales kontant. IB kundefordringer '+n(ar)+' kr og IB leverandørgjeld '+n(ap)+' kr betales i januar. Ingen lagerendring. Varekjøp ekskl. mva. er 60 % av salg ekskl. mva. Alt kjøp har 20 dagers kreditt og 25 % mva.\n'+employees+' ansatte tjener '+n(salary)+' kr hver per måned. Feriepenger er 12 % og arbeidsgiveravgift er 14,1 % av lønn og feriepenger. Lønn utbetales nå, feriepenger senere. Tidligere skyldig arbeidsgiveravgift på '+n(aga)+' kr betales i januar.\nSerielån på opprinnelig '+n(loan)+' kr over 120 måneder. 60 avdrag er betalt ved inngangen til januar. Årsrente 5 % på inngående restgjeld, renter og avdrag betales ved månedsslutt.\nAvskrivningsgrunnlag på eksisterende anlegg '+n(pp)+' kr. Nytt utstyr til '+n(capex)+' kr ekskl. 25 % mva. kjøpes kontant ved månedens start. Alle anlegg avskrives lineært over 120 måneder uten restverdi, med hel måneds avskrivning. IB bank er '+n(bank)+' kr samlet, inkludert positiv kassekredittsaldo. Ubenyttet kredittramme i tillegg til positive innskudd er '+n(limit)+' kr.',
 field('a) Kundeinnbetalinger',ar+gross*(1-credit)),field('b) Kundefordringer UB',gross*credit),field('c) Leverandørutbetalinger',ap+purchases-lg),field('d) Leverandørgjeld UB',lg),field('e) Arbeidskraftkostnad',pay*1.12*1.141),field('f) Arbeidskraftutbetaling',pay+aga),field('g) Månedens lånekostnad',loan/2*.05/12),field('h) Låneutbetaling til långiver',loan/2*.05/12+loan/120),field('i) Månedens kostnad for alle anleggsmidler',(pp+capex)/120),field('j) Utbetaling for anleggsmidler',capex*1.25),field('k) Økt innbetaling ved én dag kortere kredittid',gross*credit/30),field('l) Likviditetsreserve ved inngangen til januar',bank+limit));
 const retail=3250000+200000*v,loss=100000+15000*v,discount=120000+10000*v,actual=retail*.5+loss;
 add('Handelsbedrift og svinnberegning','En bokhandel budsjetterer '+n(4000000+100000*v)+' kr i omsetning og 50 % bruttofortjeneste. Virkelig omsetning etter eventuelle rabatter er '+n(retail)+' kr. Virkelig varekostnad er '+n(actual)+' kr. Forutsett uendret sortiment, normalmargin og innkjøpspris. Oppgi positiv svinnverdi til inntakskost.',
 field('a) Svinn uten rabatter',loss),field('b) Svinn ved registrerte rabatter på '+n(discount)+' kr',actual-(retail+discount)*.5));
 const normal=2000+100*v,matBat=7500+100*v,rateBat=1900+50*v,varBat=1950+50*v,fixBat=2600+100*v,salesFix=2000+100*v,priceBat=24500+400*v,reset=450000+25000*v;
 const avoided=(fixBat+salesFix)*normal,db=priceBat-matBat-rateBat-varBat;
 add('Nedleggelseskalkyler','Batterifabrikken vurderer to måneders stans. Normalvolum per måned er '+n(normal)+' batterier. Samtlige direkte kostnader er variable. Kalkylen per batteri består av direkte materialer '+n(matBat)+' kr, direkte lønn '+n(rateBat)+' kr, indirekte variable tilvirkningskostnader '+n(varBat)+' kr, faste tilvirkningskostnader '+n(fixBat)+' kr og faste salgskostnader '+n(salesFix)+' kr. Pris er '+n(priceBat)+' kr. Halvparten av begge faste kostnadssummer kan spares ved stans. Oppgi minste hele antall batterier for begge måneder samlet.',
 field('a) Minste salg som forsvarer drift uten oppstartskostnader',Math.ceil(avoided/db)),field('b) Minste salg hvis en stans også medfører '+n(reset)+' kr i oppstartskostnader',Math.ceil((avoided-reset)/db)));
 const m=250+50*v,l=300+30*v,ind=800+100*v,t=.5,con=2600+200*v,min=m+l+ind*.5;
 add('Internpris','En bilkomponent kjøpes eksternt for '+n(2200+150*v)+' kr. Motorteknikk kan produsere den med direkte material '+n(m)+' kr, direkte lønn '+n(l)+' kr og indirekte tilvirkningskostnader '+n(ind)+' kr per enhet. Alle direkte kostnader og halvparten av de indirekte er variable. Komponenten krever en halv time. Ved full kapasitetsutnyttelse fortrenges eksterne oppdrag som gir '+n(con)+' kr i dekningsbidrag per time.',
 choice('a) Velg selgende avdelings nedre internpris ved ledig kapasitet.',[n(min)+' kr',n(m+l+ind)+' kr',n(m+l)+' kr'],0),field('b) Nedre internpris ved full kapasitet',min+t*con));
 const vol=5000+500*v, dmA=800+30*v,dlA=2800+100*v;
 const acts=['Indirekte lønn (arbeidstimer)','Omstilling (omstillinger)','Kvalitet (inspeksjoner)','Planlegging (ordrer)','Materialhåndtering (mottak)','Maskinavdeling (maskintimer)'];
 const d=[40000,3600,9500,480,620,24000].map(x=>x+20*v),s=[105000,4800,7200,750,1600,35000].map(x=>x+40*v),rates=[20,550,250,2400,1250,95].map(x=>x+v);
 const indirect=d.reduce((total,x,j)=>total+x*rates[j],0);
 add('ABC-kalkulasjon','Delta og Sigma bruker seks aktiviteter. Aktivitetspottens kostnad fordeles på oppgitt driver.\nAktivitet | total kostnad kr | driverforbruk Delta | driverforbruk Sigma\n'+acts.map((a,j)=>a+' | '+n((d[j]+s[j])*rates[j])+' | '+n(d[j])+' | '+n(s[j])).join('\n')+'\nDet produseres '+n(vol)+' Delta og '+n(vol*3)+' Sigma. Per Delta er direkte materialkostnad '+n(dmA)+' kr og direkte lønn '+n(dlA)+' kr.',
 field('a) Enhetskostnad for Delta ved ABC, avrundet til hele kroner.',dmA+dlA+indirect/vol),choice('b) Hvorfor kan enhetskostnaden avvike fra en tradisjonell kalkyle?',['Ulikt forbruk av aktivitetene per enhet gir ulik belastning når flere kostnadsdrivere brukes.','ABC øker alltid de samlede kostnadene.','Tradisjonell kalkulasjon utelater samtlige indirekte kostnader.'],0));
 const table=(caption,headers,rows)=>({caption,headers,rows:rows.map(row=>row.map(cell=>typeof cell==='number'?n(cell):cell))});
 const calc=table('Standardkalkyle per ferdig enhet',['Kalkyle per ferdig enhet','Beregning','Kroner'],[
  ['Direkte materialer',kg+' kg × '+price+' kr',dm],['Direkte lønn i tilvirkningen',hours+' timer × '+wage+' kr',dl],
  ['Indirekte faste tilvirkningskostnader',hours+' timer × '+fixed+' kr',hours*fixed],['Indirekte variable tilvirkningskostnader',hours+' timer × '+variable+' kr',hours*variable],
  ['Tilvirkningskost','',production],['Indirekte salgskostnader, faste','',adminFix],['Indirekte salgskostnader, variable','',adminVar],['Selvkost','',production+adminFix+adminVar]]);
 const actuals=table('Regnskap for januar',['Virkelige kostnader i januar','Kroner','Mengde eller tid'],[
  ['Direkte materialer',realDm,n(mv)+' kg'],['Direkte lønn',realDl,n(tv)+' timer'],['Indirekte faste tilvirkningskostnader',realFix,''],['Indirekte variable tilvirkningskostnader',realVar,''],
  ['Indirekte salgskostnader, faste',output*adminFix+1600*v,''],['Indirekte salgskostnader, variable',output*adminVar+400*v,'']]);
 const setTables=(nr,text,...tables)=>{questions[nr-1].text=text;questions[nr-1].tables=tables;};
 const stdInfo='Direkte arbeidstimer er aktivitetsmålet. Kalkylen bygger på produksjon og salg av '+n(output)+' enheter per måned til '+n(sell)+' kr per enhet ekskl. mva.';
 setTables(1,stdInfo+' I januar tilsvarer produksjon og salg normalvolumet uten lagerendringer. Bruk positivt fortegn for gunstige avvik. Bruk de særskilte forutsetningene som står ved hvert delfelt.',calc,actuals);
 setTables(4,'Standardtiden er '+n(ts)+' timer. Analyser de indirekte variable tilvirkningskostnadene. Bruk de særskilte forutsetningene ved delfeltene. Gunstige avvik er positive.',calc,actuals);
 setTables(6,stdInfo+' Tillatt standardtid for månedens faktiske produksjon er '+n(ts)+' timer. Analyser de faste indirekte tilvirkningskostnadene. Gunstige avvik er positive.',calc,actuals);
 setTables(8,'Varer i arbeid er halvferdige. I februar er tilvirkningskost for ferdigstilte varer '+n(feb)+' kr. Salget overstiger ferdigstilt mengde med '+extra+' enheter. Lageret verdsettes etter kalkylen.',calc);
 setTables(9,'Mars starter uten varer i arbeid. Varer i arbeid er halvferdige ved månedsslutt. Beregn standardforbruk med '+kg+' kg og '+hours+' timer per ferdig enhet.',table('Aktivitet i mars',['Aktivitet','Antall enheter'],[['Satt i produksjon',started],['Ferdig tilvirket',done],['Solgt',done+80]]));
 const sum=values=>values.reduce((a,b)=>a+b,0);
 const turn=[650000*scale,760000*scale,'',''];
 const orderRows=[
  ['Salgsinntekter','',...turn],['Direkte materialer','',...mat],['Direkte lønn','',...lab],
  ['Indirekte variable materialkostnader','10 %',...mat.map(x=>x*.1)],
  ['Indirekte faste materialkostnader','25 %',...mat.map(x=>x*.25)],
  ['Indirekte variable tilvirkningskostnader','120 %',...lab.map(x=>x*1.2)],
  ['Indirekte faste tilvirkningskostnader','200 %',...lab.map(x=>x*2)],
  ['Tilvirkningskost','',...[0,1,2,3].map(prod)],
  ...['Beholdningsendring varer i arbeid','Ferdige varers tilvirkningskost','Beholdningsendring ferdige varer','Solgte varers tilvirkningskost'].map(t=>[t,'','','','',''])];
 const totals=orderRows.slice(0,8).map(([post,,...amounts],i)=>[post,sum(amounts.filter(Number.isFinite)),'',[null,null,null,over,-1200*scale,4200*scale,-2100*scale][i]??'']);
 setTables(10,'Ordre 1 var i arbeid ved periodestart med verdi '+n(opening)+' kr. Den ferdigstilles og selges. Ordre 2 påbegynnes, ferdigstilles og selges. Ordre 3 ferdigstilles og lagerføres. Ordre 4 er uferdig. Materialtillegg beregnes av direkte materialer, tilvirkningstillegg av direkte lønn. Positive dekningsdifferanser betyr overdekning.',
 table('Ordreregnskap for januar',['Post','Sats','Ordre 1','Ordre 2','Ordre 3','Ordre 4'],orderRows),
 table('Normalkostregnskap for perioden',['Post','Normalkost','Virkelig kostnad','Dekningsdifferanse'],totals));
 const assets=3900000+150000*v,stock=650000+25000*v,capital=400000+50000*v,vat=450000+10000*v,accruedAga=210000+10000*v,holiday=720000+20000*v;
 const balance=assets+stock+ar+bank,retained=balance-capital-loan/2-ap-vat-accruedAga-holiday;
 const bal=table('Inngående balanse 1. januar',['Eiendeler','Kroner','Egenkapital og gjeld','Kroner'],[['Anleggsmidler',assets,'Aksjekapital',capital],['Varelager',stock,'Annen egenkapital',retained],['Kundefordringer',ar,'Langsiktig gjeld',loan/2],['Bank',bank,'Leverandørgjeld',ap],['','','Skyldig mva.',vat],['','','Skyldig og påløpt arbeidsgiveravgift',accruedAga],['','','Skyldige feriepenger',holiday],['Sum eiendeler',balance,'Sum egenkapital og gjeld',balance]]);
 setTables(11,'Januar har 30 dager. Salg og kjøp er jevnt fordelt. Alle inngående kunde- og leverandørposter betales i januar. Beregn beløpene i hele kroner.',bal,
 table('Salg og varekjøp',['Forutsetning','Januar'],[['Salgsinntekt ekskl. mva.',n(sales)+' kr'],['Mva. på salg og kjøp','25 %'],['Kredittsalg','80 % med 30 dagers kreditt, resten kontant'],['Varekostnad','60 % av salg ekskl. mva.'],['Varelager','Uendret'],['Betaling for varekjøp','Alt på kreditt, 20 dager']]),
 table('Arbeidskraft',['Forutsetning','Januar'],[['Antall ansatte',employees],['Månedslønn per ansatt',n(salary)+' kr, utbetales i januar'],['Feriepenger','12 % av lønn, utbetales senere'],['Arbeidsgiveravgift','14,1 % av lønn og feriepenger'],['Utbetaling av tidligere skyldig arbeidsgiveravgift',n(aga)+' kr']]),
 table('Lån, anleggsmidler og likviditetsreserve',['Forutsetning','Januar'],[['Opprinnelig serielån',n(loan)+' kr over 120 måneder'],['Avdrag ved månedens start','60 like månedsavdrag er betalt'],['Renter','5 % årlig på inngående restgjeld'],['Betaling av renter og avdrag','Ved månedsslutt'],['Avskrivningsgrunnlag eksisterende anlegg',n(pp)+' kr'],['Nytt utstyr kjøpt ved månedens start',n(capex)+' kr ekskl. 25 % mva., kontant'],['Avskrivning','Alle anlegg lineært over 120 måneder, ingen restverdi, hel måned'],['Bank i inngående balanse','Inkluderer positiv saldo på kassekreditt'],['Ubenyttet kredittramme utover positive innskudd',n(limit)+' kr']]));
 const bud=4000000+100000*v;
 setTables(12,'En bokhandel har uendret sortiment, normalmargin og innkjøpspris. Virkelig salgsinntekt er etter eventuelle rabatter. Beregn svinn til inntakskost. Oppgi positive beløp.',table('Budsjett og regnskap',['Post','Budsjett','Virkelig','Avvik'],[['Salgsinntekt',bud,retail,retail-bud],['Varekostnad',bud*.5,actual,bud*.5-actual],['Bruttofortjeneste',bud*.5,retail-actual,retail-actual-bud*.5]]));
 const batteryCost=matBat+rateBat+varBat+fixBat;
 setTables(13,'Batterifabrikken vurderer to måneders stans. Normalvolum er '+n(normal)+' batterier per måned. Alle direkte kostnader er variable. Halvparten av begge faste kostnadssummer kan spares ved stans. Oppgi minste hele antall batterier for begge måneder samlet.',table('Produktkalkyle',['Kalkyle per batteri','Kroner'],[['Direkte material',matBat],['Direkte lønn',rateBat],['Indirekte tilvirkningskostnader, faste',fixBat],['Indirekte tilvirkningskostnader, variable',varBat],['Tilvirkningskost',batteryCost],['Salgs- og administrasjonskostnader, faste',salesFix],['Selvkost',batteryCost+salesFix],['Pris',priceBat],['Fortjeneste',priceBat-batteryCost-salesFix]]));
 const airMat=4200+100*v,airLab=1400+50*v,airInd=2800+100*v,airAdmin=840+40*v,airCost=airMat+airLab+airInd,airPrice=15000+500*v;
 setTables(14,'Avdeling Airbagteknikk kjøper en komponent til '+n(2200+150*v)+' kr per enhet. Denne komponenten er inkludert i direkte materialer i kalkylen for airbagsystemet. Alternativet er intern produksjon i Motorteknikk. Alle direkte kostnader er variable. Motorteknikk trenger en halv arbeidstime per komponent. Ved full kapasitet fortrenges eksterne oppdrag som gir '+n(con)+' kr i dekningsbidrag per time.',
 table('Airbagteknikk',['Kalkyle per airbagsystem','Kroner'],[['Direkte material',airMat],['Direkte lønn',airLab],['Indirekte tilvirkningskostnader (40 % faste)',airInd],['Tilvirkningskost',airCost],['Salgs- og administrasjonskostnader (faste)',airAdmin],['Selvkost',airCost+airAdmin],['Pris',airPrice],['Fortjeneste',airPrice-airCost-airAdmin]]),
 table('Motorteknikk',['Komponent produsert internt','Kroner'],[['Direkte material',m],['Direkte lønn (0,5 timer)',l],['Indirekte tilvirkningskostnader (50 % faste)',ind],['Tilvirkningskost',m+l+ind]]));
 const drivers=['Direkte arbeidstimer','Antall omstillinger','Antall inspeksjoner','Antall ordrer','Antall materialmottak','Antall maskintimer'];
 const abc=acts.map((a,j)=>[a.slice(0,a.indexOf(' (')),drivers[j],d[j],d[j]*rates[j],s[j],s[j]*rates[j]]);
 abc.push(['Totale indirekte kostnader','','',indirect,'',sum(s.map((x,j)=>x*rates[j]))],['Antall enheter','','',vol,'',vol*3]);
 setTables(15,'En bedrift vurderer å gå over fra tradisjonelle kalkyler til ABC. Per enhet Delta er direkte materialkostnad '+n(dmA)+' kr og direkte lønnskostnad '+n(dlA)+' kr. Fordelte indirekte kostnader og driverforbruk er oppgitt for begge produkter.',table('Aktivitetsbasert kostnadsfordeling',['Aktivitet','Kostnadsdriver','Delta frekvens','Delta kostnad','Sigma frekvens','Sigma kostnad'],abc));
 const materialOptions=['Det er brukt en mindre mengde materialer enn standarden tilsier.','Det er brukt en større mengde materialer enn standarden tilsier.','Det er brukt et mindre antall timer enn standarden tilsier.','Det er brukt et større antall timer enn standarden tilsier.','Det er brukt mer indirekte kostnader, for eksempel strøm, enn det standarden tilsier.','Det er brukt mindre indirekte kostnader, for eksempel strøm, enn det standarden tilsier.','Det er produsert flere enheter enn normalt.'];
 const blocks=nr=>questions[nr-1].blocks ||= [];
 const paragraph=(nr,text)=>blocks(nr).push({type:'text',text});
 const dataTable=(nr,data)=>blocks(nr).push({type:'table',table:data});
 const part=(nr,index,label,choices,answer)=>{const f=questions[nr-1].fields[index];f.label=label;if(choices){f.choices=choices;f.answer=answer;}blocks(nr).push({type:'field',index});};
 const sharedGiven=nr=>{paragraph(nr,'Salget var '+n(output+100)+' enheter i januar. Det var ingen lagerendring i varer i arbeid.');paragraph(nr,'Forutsett i oppgavene nedenfor at standard mengde (Mₛ) var '+n(ms)+' kg og standard tid (Tₛ) var '+n(ts)+' timer, selv om du har beregnet andre tall.');};
 const commonStd=nr=>{dataTable(nr,calc);paragraph(nr,'Direkte arbeidstimer er aktivitetsmålet i tilvirkningsavdelingen. Kalkylen baserer seg på produksjon og salg av '+n(output)+' enheter per måned. Budsjettert salgspris er '+n(sell)+' kr uten MVA.');};
 const commonActual=nr=>{dataTable(nr,actuals);paragraph(nr,'Mᵥ = virkelig mengde. Tᵥ = virkelig tid.');};
 paragraph(1,"En bedrift tilvirker kun ett produkt. Bedriften har to kostnadssteder: en tilvirkningsavdeling og en salgs- og administrasjonsavdeling. Det er utarbeidet følgende standardkalkyle etter selvkostmetoden for én ferdig enhet:");
 commonStd(1);
 part(1,0,"a) Hva er budsjettert resultat for hele produksjonen og salget i januar?");
 part(1,1,"b) Hva er budsjettert totalt dekningsbidrag for hele produksjonen og salget i januar?");
 paragraph(1,"Forutsett en produksjon og et salg på "+n(output)+" enheter i januar, uten lagerendring i varer i arbeid.");
 part(1,2,"c) Beregn standard materialforbruk (Mₛ) i januar. (kg)");
 part(1,3,"d) Beregn standard tidsforbruk (Tₛ) i januar. (timer)");
 commonActual(1);
 paragraph(1,"Materialregnskap");
 paragraph(1,"Forutsett at standard mengde (Mₛ) i januar var "+n(ms)+" kg, selv om du har beregnet et annet tall ovenfor.");
 paragraph(1,"Sett opp materialregnskapet og beregn avvik.");
 part(1,4,"e) Hva er standard materialkostnad denne måneden?");
 paragraph(1,"Forutsett i f og g at standard materialkostnad var "+n(forcedDm)+" kr, selv om dette ikke nødvendigvis er riktig.");
 part(1,5,"f) Hva er mengdeavviket denne måneden?");
 part(1,6,"g) Hva er prisavviket denne måneden?");
 paragraph(1,"Bruk standardkalkylen og de virkelige kostnadene fra oppgave 1. Standard lønnssats er "+n(wage)+" kr per time. Virkelig lønnskostnad er "+n(realDl)+" kr, og virkelig tid er "+n(tv)+" timer.");
 paragraph(1,"Forutsett at standard tid (Tₛ) var "+n(ts)+" timer, selv om du har beregnet et annet tall ovenfor.");
 paragraph(1,"Sett opp lønnsregnskapet og beregn avvik.");
 part(1,7,"h) Hva er standard lønnskostnad denne måneden?");
 paragraph(1,"Forutsett i i og j at standard lønnskostnad var "+n(forcedDl)+" kr, selv om dette ikke nødvendigvis er riktig.");
 part(1,8,"i) Hva er tidsavviket denne måneden?");
 part(1,9,"j) Hva er lønnssatsavviket denne måneden?");
 paragraph(2,"Bruk standardkalkylen i oppgave 1.");
 paragraph(2,"Forutsett at du har satt opp et materialregnskap som viser et negativt mengdeavvik. Hva kan være årsaken til et slikt avvik?");
 part(2,0,"Velg riktig alternativ. Feil svar gir ikke minuspoeng.",materialOptions,2);
 paragraph(3,"Bruk standardkalkylen i oppgave 1.");
 paragraph(3,"Forutsett at du har satt opp et lønnsregnskap som viser et negativt tidsavvik. Hva kan være årsaken til et slikt avvik?");
 part(3,0,"Velg riktig alternativ. Feil svar gir ikke minuspoeng.",materialOptions,4);
 paragraph(4,"Bruk standardkalkylen i oppgave 1. Standardsatsen for indirekte variable tilvirkningskostnader er "+n(variable)+" kr per direkte arbeidstime.");
 commonActual(4);
 sharedGiven(4);
 paragraph(4,"Foreta en analyse av de variable indirekte tilvirkningskostnadene.");
 part(4,0,"a) Hva er standard kostnad for de indirekte variable tilvirkningskostnadene?");
 part(4,1,"b) Hva er fleksibel budsjettkostnad for de indirekte variable tilvirkningskostnadene?");
 paragraph(4,"Forutsett i c og d at svaret på a er "+n(specialStd)+" kr og svaret på b er "+n(specialFlex)+" kr, selv om beløpene ikke nødvendigvis er korrekte.");
 part(4,2,"c) Beregn effektivitetsavviket.");
 part(4,3,"d) Beregn forbruksavviket.");
 paragraph(5,"Bruk standardkalkylen i oppgave 1. Du skal foreta en verbal analyse av avvikene i de indirekte variable kostnadene i tilvirkningsavdelingen.");
 paragraph(5,"Forutsett et negativt effektivitetsavvik. En medstudent forklarer at «negativt effektivitetsavvik skyldes at en bedrift har produsert færre enheter enn budsjettert og derfor har vært mindre effektiv».");
 paragraph(5,"Mener du at medstudenten har rett, velger du alternativet «Riktig». Mener du at et annet svar er riktig, velger du det. Feil svar gir ikke minuspoeng.");
 part(5,0,"Valgt alternativ",["Riktig.","Nei, det betyr at vi har utnyttet materialene mer effektivt.","Nei, det betyr at materialene har vært billigere denne perioden enn det standarden skulle tilsi.","Nei, det kommer av at vi har betalt de ansatte i tilvirkningen en mindre timelønn enn standarden skulle tilsi.","Nei, virkelig tidsforbruk er høyere enn standard tid for den faktiske produksjonen."],5);
 paragraph(6,"Bruk standardkalkylen i oppgave 1. Standardsatsen for indirekte faste tilvirkningskostnader er "+n(fixed)+" kr per direkte arbeidstime. Normal produksjon er "+n(output)+" enheter per måned, med "+n(hours)+" timer per enhet.");
 commonActual(6);
 sharedGiven(6);
 paragraph(6,"Analyser de indirekte faste totale kostnadene i tilvirkningsavdelingen.");
 part(6,0,"a) Hva er standard kostnad for de faste totale indirekte kostnadene denne måneden?");
 paragraph(6,"Forutsett i b og c at svaret på a var "+n(assignedFix)+" kr, selv om dette ikke nødvendigvis er riktig.");
 part(6,1,"b) Hva er volumavviket denne måneden?");
 part(6,2,"c) Hva er forbruksavviket denne måneden?");
 paragraph(7,"Bruk standardkalkylen i oppgave 1.");
 paragraph(7,"Forutsett at du har satt opp et analyseskjema for de indirekte faste kostnadene i tilvirkningsavdelingen som viser et negativt forbruksavvik. Hva kan være årsaken til et slikt avvik?");
 paragraph(7,"Velg riktig alternativ. Feil svar gir ikke minuspoeng.");
 part(7,0,"Valgt alternativ",["Det er brukt mer indirekte kostnader, for eksempel husleie, enn det standarden tilsier.","Det er brukt en mindre mengde direkte materialer enn standarden tilsier.","Det er brukt en større mengde direkte materialer enn standarden tilsier.","Det er brukt et mindre antall timer enn standarden tilsier.","Det er brukt et større antall timer enn standarden tilsier.","Det er brukt mindre indirekte kostnader, for eksempel husleie, enn det standarden tilsier."],1);
 commonStd(8);
 paragraph(8,"Beregn tilvirkningskost for én enhet vare i arbeid under forskjellige forutsetninger.");
 part(8,0,"a) Både materialene og de øvrige tilvirkningskostnadene påløper jevnt. Varer i arbeid har kommet halvveis i produksjonsprosessen. Hva blir tilvirkningskost for én enhet vare i arbeid?");
 part(8,1,"b) Materialene tilsettes straks, mens de øvrige tilvirkningskostnadene påløper jevnt. Varer i arbeid har kommet halvveis i produksjonsprosessen. Hva blir tilvirkningskost for én enhet vare i arbeid?");
 paragraph(8,"Lagerendring for ferdige varer");
 paragraph(8,"I februar hadde bedriften en tilvirkningskost for de ferdigproduserte varene på "+n(feb)+" kr. Bedriften reduserte lageret og solgte "+n(extra)+" enheter mer enn den produserte ferdig denne måneden.");
 part(8,2,"c) Hva blir tilvirkningskost for alle de solgte varene i februar?");
 paragraph(9,"Bruk standardkalkylen i oppgave 1: "+n(kg)+" kg materialer og "+n(hours)+" arbeidstimer per ferdig enhet.");
 paragraph(9,"Vi forlater januar og beveger oss et par måneder frem i tid. For mars foreligger følgende regnskapstall:");
 dataTable(9,questions[8].tables[0]);
 paragraph(9,"Materialene tilsettes straks, og de øvrige tilvirkningskostnadene påløper jevnt. Varer i arbeid antas å ha kommet halvveis i produksjonsprosessen.");
 paragraph(9,"Beregn standard mengde (Mₛ) og standard tid (Tₛ).");
 part(9,0,"a) Hva er Mₛ under disse forutsetningene? (kg)");
 part(9,1,"b) Hva er Tₛ under disse forutsetningene? (timer)");
 paragraph(9,"Forutsett nå at materialene tilsettes jevnt sammen med de øvrige tilvirkningskostnadene.");
 part(9,2,"c) Hva er Mₛ under denne forutsetningen? (kg)");
 paragraph(10,"Nedenfor finner du et delvis utfylt ordreregnskap for januar etter normalkostmetoden. Besvar spørsmålene ved å ta utgangspunkt i dette regnskapet. Beløp er i kroner.");
 dataTable(10,questions[9].tables[0]);
 dataTable(10,questions[9].tables[1]);
 paragraph(10,"Spørsmål til ordreregnskapet");
 paragraph(10,"Ordre 1 ble påbegynt forrige periode, ferdigstilt og solgt denne perioden. Inngående beholdning varer i arbeid per 1. januar for ordre 1 er "+n(opening)+" kr.");
 part(10,0,"a) Hva blir solgte varers tilvirkningskost for ordre 1?");
 paragraph(10,"Ordre 2 ble påbegynt, ferdigstilt og solgt denne perioden.");
 part(10,1,"b) Hva blir solgte varers tilvirkningskost for ordre 2?");
 paragraph(10,"Ordre 3 ble påbegynt og ferdigstilt denne perioden, men ikke solgt.");
 part(10,2,"c) Hva blir solgte varers tilvirkningskost for ordre 3?");
 part(10,3,"d) Hva blir periodens virkelige indirekte variable materialkostnader?");
 paragraph(11,"En bedrift er bekymret for den fremtidige likviditeten og har bestemt seg for å sette opp budsjett for januar. Per 1. januar 20x1 er følgende inngående balanse oppgitt:");
 dataTable(11,questions[10].tables[0]);
 dataTable(11,table("Salg og innbetalinger",["Forutsetning","Januar"],[['Salgsinntekt ekskl. MVA',n(sales)+' kr'],['MVA','25 %'],['Kredittsalg','80 %, 30 dagers kreditt'],['Kontantsalg','20 %'],['År / måned','360 / 30 dager']]));
 part(11,0,"a) Hva er budsjettert innbetaling fra kunder i januar?");
 part(11,1,"b) Hva er budsjetterte kundefordringer per 31. januar 20x1?");
 dataTable(11,table("Varekjøp og leverandører",["Forutsetning","Januar"],[['Varekostnad ekskl. MVA',n(sales*.6)+' kr (60 % av salget)'],['MVA','25 %'],['Kredittkjøp','100 %'],['Kredittid','20 dager'],['Lagerendring','0 kr']]));
 part(11,2,"c) Hva er budsjettert utbetaling til leverandører i januar?");
 part(11,3,"d) Hva er budsjettert leverandørgjeld per 31. januar?");
 dataTable(11,table("Arbeidskraft",["Forutsetning","Januar"],[['Hele årsverk',n(employees)],['Månedslønn per ansatt',n(salary)+' kr'],['Utbetaling av lønn','I opptjeningsmåneden'],['Feriepenger','12 % av lønn, ingen utbetaling i januar'],['Arbeidsgiveravgift','14,1 % av lønn og feriepenger'],['Betaling av skyldig avgift fra 6. termin',n(aga)+' kr']]));
 part(11,4,"e) Hva er budsjettert kostnad knyttet til arbeidskraften i januar?");
 part(11,5,"f) Hva er budsjettert utbetaling knyttet til arbeidskraften i januar?");
 dataTable(11,table("Langsiktig gjeld",["Forutsetning","Januar"],[['Opprinnelig serielån',n(loan)+' kr'],['Låneopptak','For 5 år siden'],['Nedbetaling','120 like månedlige avdrag'],['Årlig fastrente','5 %'],['Renter og avdrag','Betales ved månedsslutt']]));
 part(11,6,"g) Hva er budsjettert kostnad knyttet til langsiktig gjeld i januar?");
 part(11,7,"h) Hva er budsjettert utbetaling knyttet til langsiktig gjeld i januar?");
 dataTable(11,table("Anleggsmidler",["Forutsetning","Januar"],[['Opprinnelig kostpris',n(pp)+' kr'],['Kontantkjøp tidlig i januar',n(capex)+' kr ekskl. 25 % MVA'],['Avskrivning','Lineært over 120 måneder']]));
 part(11,8,"i) Hva er kostnaden knyttet til alle anleggsmidlene i januar?");
 part(11,9,"j) Hva er utbetalingen knyttet til anleggsmidlene i januar?");
 dataTable(11,table("Mer om kredittider",["Forutsetning","Januar"],[['Kunder som omfattes','Kredittkundene (80 % av salget)'],['Reduksjon i kredittid','1 dag'],['Beregningsgrunnlag','30 dager per måned, 360 dager per år']]));
 part(11,10,"k) Hvor mye øker innbetalingen i januar når kredittiden reduseres med én dag?");
 dataTable(11,table("Likviditetsreserve",["Forutsetning","Januar"],[['Bankinnskudd i alt',n(bank)+' kr'],['Positiv saldo på kassekreditt',n(bank-100000)+' kr'],['Andre bankinnskudd','100 000 kr'],['Innvilget kassekreditt',n(limit)+' kr']]));
 part(11,11,"l) Hva er likviditetsreserven per 1. januar?");
 paragraph(12,"En bokhandel har satt opp følgende oversikt over budsjett og virkelige tall for en periode:");
 dataTable(12,questions[11].tables[0]);
 paragraph(12,"Beregn svinnet under ulike forutsetninger om registrerte rabatter. Oppgi svar uten desimaler og uten fortegn.");
 part(12,0,"a) Hva er svinnet dersom det ikke er gitt rabatter?");
 part(12,1,"b) Hva er svinnet dersom det er gitt rabatter på til sammen "+n(discount)+" kr?");
 paragraph(13,"En batterifabrikk har en produksjonslinje som utelukkende fremstiller én type batteri. Batteriene har høy kvalitet, og fabrikken har hittil kunnet selge alt den har produsert. Nå forventes en midlertidig svikt i etterspurt mengde for denne batteritypen.");
 paragraph(13,"Bedriften vurderer å legge ned produksjonen i to måneder for ikke å tape penger. Toppledelsen ønsker likevel en vurdering av hvor mange batterier som må selges for å forsvare fortsatt drift i de to månedene. Batteriene forutsettes solgt til normal pris.");
 dataTable(13,questions[12].tables[0]);
 paragraph(13,"Kalkylen bygger på et normaltall på "+n(normal)+" enheter per måned. Halvparten av de faste kostnadene er driftsavhengige. Dette gjelder både indirekte tilvirkningskostnader og salgs- og administrasjonskostnader.");
 part(13,0,"a) Beregn minste antall batterier som må selges for å forsvare fortsatt produksjon i en tomånedersperiode. Oppgi totalt antall for begge månedene. (enheter)");
 paragraph(13,"Dersom produksjonen legges ned i to måneder, vil det oppstå oppstartskostnader på "+n(reset)+" kr.");
 part(13,1,"b) Hva blir minste antall under forutsetningen om oppstartskostnader? Oppgi totalt antall for begge månedene. (enheter)");
 paragraph(14,"A/S Auto-Prod produserer airbagsystemer som brukes i nye elbiler. Produktet heter Lifesaver og produseres i avdeling Airbagteknikk. Kalkylen ser slik ut:");
 dataTable(14,questions[13].tables[0]);
 paragraph(14,"Kalkylen bygger på et normaltall på "+n(2800+100*v)+" enheter per måned.");
 paragraph(14,"I direkte material på "+n(airMat)+" kr inngår en eksternt kjøpt komponent som koster "+n(2200+150*v)+" kr per enhet. A/S Auto-Prod har ikke lykkes med å forhandle frem en lavere pris. Avdelingssjefen mener derfor at intern produksjon av komponenten må vurderes.");
 paragraph(14,"Bedriften har kompetansen og de tekniske forutsetningene som kreves. En annen avdeling, Motorteknikk, må produsere komponenten. Det er derfor nødvendig å beregne en internpris for leveransen. Følgende kalkyle gjelder ved intern produksjon:");
 dataTable(14,questions[13].tables[1]);
 paragraph(14,"Avdeling Motorteknikk har for tiden ledig kapasitet og foreslår at internprisen settes til "+n(m+l+ind)+" kr, tilsvarende tilvirkningskost. Alle direkte kostnader er variable.");
 paragraph(14,"a Vurder internprisen ved ledig kapasitet");
 paragraph(14,"Ta stilling til påstandene og merk av det riktige svaret.");
 part(14,0,"Ta stilling til påstandene og merk av det riktige svaret.",["Dette er en teoretisk riktig internpris, da den dekker alle tilvirkningskostnader.","Bedriften har ledig kapasitet, og da blir teoretisk riktig internpris "+n(min)+" kr.","Internprisen er for lav, da den ikke dekker fortjeneste til avdelingen.","Teoretisk riktig internpris er summen av direkte kostnader, som er "+n(m+l)+" kr."],2);
 paragraph(14,"b Vurder internprisen ved full kapasitet");
 paragraph(14,"Administrerende direktør mener det er realistisk at etterspørselen etter produktene som lages i avdeling Motorteknikk vil øke betydelig i umiddelbar fremtid. Direktøren ønsker derfor også internprisen beregnet ut fra full kapasitetsutnyttelse. Hvis dette slår til, vil avdelingen oppnå et dekningsbidrag per time på "+n(con)+" kr.");
 part(14,1,"b) Hva bør riktig internpris være under denne forutsetningen?");
 questions[14].title='ABC kalkulasjon';
 paragraph(15,"En bedrift produserer to produkter, Delta og Sigma. Den bruker i dag tradisjonelle kalkyler, men ønsker å gå over til ABC-kalkyler. Bedriften har gjort følgende kostnadsfordeling av aktiviteter:");
 dataTable(15,questions[14].tables[0]);
 paragraph(15,"Direkte materialkostnad for Delta er "+n(dmA)+" kr per enhet, og direkte lønnskostnad er "+n(dlA)+" kr per enhet. Tabellen viser fordelingen av indirekte kostnader ved produksjon av "+n(vol)+" enheter Delta og "+n(vol*3)+" enheter Sigma.");
 part(15,0,"a) Hva er enhetskostnaden for Delta ved bruk av ABC-kalkulasjon? (kr per enhet)");
 paragraph(15,"b) Ved bruk av tradisjonell kalkyle var enhetskostnaden for Delta "+n(5200+100*v)+" kr, mens enhetskostnaden for Sigma var "+n(3580+50*v)+" kr. Hva er vanligvis årsaken til ulik enhetskostnad mellom ABC-kalkyle og tradisjonell kalkyle?");
 part(15,1,"Velg riktig alternativ.",["ABC-kalkyler fordeler indirekte kostnader på flere og mer presise aktivitetsdrivere, noe som ofte gir høyere kostnader til mer komplekse produkter.","ABC-kalkyler gir alltid høyere kostnader enn tradisjonelle kalkyler fordi de bruker flere kostnadsdrivere.","Tradisjonell kalkyle inkluderer ikke indirekte kostnader, mens ABC gjør det."],1);
 for(const q of questions){q.text=q.blocks.filter(b=>b.type==='text').map(b=>b.text).join('\n');q.tables=q.blocks.filter(b=>b.type==='table').map(b=>b.table);}
 
 return {title:'Kontinuasjonseksamen · sett '+['A','B','C'][v-1],questions};
}
window.kontePapers=[1,2,3].map(make);
})();


