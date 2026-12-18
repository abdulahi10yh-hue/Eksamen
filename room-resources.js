(() => {
'use strict';
const data=window.CourseIndex;
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>n.toLocaleString('nb-NO',{maximumFractionDigits:4});
const mean=x=>x.reduce((a,b)=>a+b,0)/x.length;
const xs=[14,23,25,17,19,22],ys=[200,400,500,240,350,410];
const deviations=xs.map(x=>x-mean(xs));
const sxx=deviations.reduce((s,d)=>s+d*d,0),sxy=deviations.reduce((s,d,i)=>s+d*(ys[i]-mean(ys)),0);
const baseline='x <- c(14,23,25,17,19,22)\ny <- c(200,400,500,240,350,410)\n';
const lessons=[
['Beskrivende statistikk','uke41.R · temperaturdata fra issalg_og_temperatur.R','Temperaturene summerer til 120. Gjennomsnittet er 120 / 6 = 20 °C. I utvalgsvariansen deler vi summen av de kvadrerte avvikene på 5.',baseline+'mean(x); median(x); var(x); sd(x)\nquantile(x, type=6)\nboxplot(x, ylab="Temperatur (°C)")'],
['Normalfordeling og kvantiler','uke42.R · Arbeidskrav 2, PDF-side 2','Grensen 70 ligger (70 − 50) / 10 = 2 standardavvik over snittet. Venstrearealet er omtrent 0,9772.', 'pnorm(70, mean=50, sd=10)\nqnorm(0.975, mean=50, sd=10)'],
['t-test for ett gjennomsnitt','uke43.R · Arbeidskrav 2, PDF-side 2','H₁ er μ < 500. Med åtte kurver og ukjent σ deler du differansen mellom utvalgssnitt og 500 på s/√8. Sammenlign med nedre t-kvantil for 7 frihetsgrader.', 'g <- c(510,490,475,505,470,460,480,495)\ntobs <- (mean(g)-500)/(sd(g)/sqrt(length(g)))\npt(tobs, df=7); qt(0.05, df=7)\nt.test(g, mu=500, alternative="less")'],
['Korrelasjon og regresjon','uke44.R · issalg_og_temperatur.R','Fra de seks dagene får vi Sxy = '+money(sxy)+' og Sxx = '+money(sxx)+'. Stigningstallet er '+money(sxy/sxx)+' kg per grad.',baseline+'cov(x,y); cor(x,y)\nm <- lm(y ~ x)\nsummary(m); confint(m)\nsum(resid(m)^2)'],
['To uavhengige gjennomsnitt','uke45.R · boligdata.csv','Med felles varians bruker du den samlede variansen og 13 frihetsgrader. Leilighet minus enebolig gir t ≈ 3,161, som er over 2,160 ved en tosidig 5 %-test.', 'bolig <- read.csv("boligdata.csv")\nb <- subset(bolig, boligtype %in% c("Leilighet","Enebolig"))\nb$boligtype <- factor(b$boligtype, levels=c("Leilighet","Enebolig"))\nt.test(pris ~ boligtype, data=b, var.equal=TRUE)'],
['Kjikvadrattest','uke45.R · isdata.csv','Under uavhengighet er forventet antall lik radtotal × kolonnetotal / totalt antall. Summer (O − E)²/E. Her får du 5,256 med én frihetsgrad, over kritisk verdi 3,841.', 'is <- read.csv("isdata.csv")\nobs <- table(is$gruppe,is$is)\ntest <- chisq.test(obs, correct=FALSE)\nobs; test$expected; test'],
['ANOVA','uke45.R · boligdata.csv','For tre boligtyper er MS mellom omtrent 421,9 og MS innen omtrent 76,5. Forholdet 5,517 overstiger kritisk F med 2 og 17 frihetsgrader ved 5 %. Minst ett gjennomsnitt avviker.', 'bolig <- read.csv("boligdata.csv")\nsummary(aov(pris ~ boligtype, data=bolig))\nqf(0.95, df1=2, df2=17)\npf(5.516827, 2, 17, lower.tail=FALSE)']
];
const papers=[
['Høst 2024','Eksamen_OKA120_2024H.pdf',['Normalfordeling','Simultanfordeling','Betinget sannsynlighet','Estimering og hypotesetest for andel','Regresjon'],[20,20,20,10,30]],
['Utsatt vår 2025','EksamenOKA120stat_V25utsatt.pdf',['Total og betinget sannsynlighet','Normalfordeling','Test med kjent og ukjent σ','Regresjon','Simultanfordeling'],[15,15,25,30,15]],
['Høst 2025','Eksamen_OKA120_25H.pdf',['Kombinatorikk','Betinget sannsynlighet','Diskret fordeling','Binomisk fordeling','Normalfordeling','Ensidig t-test','Regresjon'],[10,10,10,12.5,12.5,10,35]],
['Utsatt vår 2026','Eksamen_OKA120_26Vutsatt.pdf',['Kombinatorikk','Sannsynlighet fra krysstabell','Binomisk fordeling','Normalfordeling','Intervall og ensidig test','Regresjon'],[10,12,15,15,18,30]]
];
function history(el){el.innerHTML='<h1>Historiske eksamener</h1><p>Fire offisielle eksamener i matematikkdelen. Regresjon forekommer i alle fire og teller 30–35 % i hvert sett. Vektene gjelder de historiske eksamenene.</p>'+papers.map(([name,file,topics,weights])=>'<details class="card sectiongap"><summary>'+name+' · '+topics.length+' hovedoppgaver</summary><p>'+file+'</p><table><tr><th>Oppgave</th><th>Tema</th><th>Vekt</th></tr>'+topics.map((x,i)=>'<tr><td>'+(i+1)+'</td><td>'+x+'</td><td>'+money(weights[i])+' %</td></tr>').join('')+'</table></details>').join('')+'<section class="card sectiongap"><h2>Prioritering for denne høsten</h2><p>Øv på regresjon fra sumrader og på de tre testene i kapittel 10. Uke 45 og repetisjonen i uke 46 dekker sistnevnte selv om de ikke har egne hovedoppgaver i disse fire settene. Kombinatorikk er tatt ut etter foreleserens beskjed. Nye prøveeksamener erstatter eldre oppgaver i kombinatorikk og binomisk fordeling med oppgavetyper fra uke 45. BKK kapittel 10 er oppført i forelesningsplanen for uke 41, PDF-side 5.</p></section>';}
function rstudio(el){
el.innerHTML='<h1>RStudio</h1><p>Gjennomfør beregningen for hånd, og kontroller den med koden i din egen RStudio-økt.</p><section class="card"><label>Velg beregning <select>'+lessons.map((x,i)=>'<option value="'+i+'">'+x[0]+'</option>').join('')+'</select></label><div class="r-example"></div></section>';
const show=()=>{const [title,src,ex,code]=lessons[Number(el.querySelector('select').value)];const box=el.querySelector('.r-example');box.innerHTML='<h2>'+title+'</h2><p>'+ex+'</p><pre><code>'+escape(code)+'</code></pre><button type="button">Kopier R-kode</button> <span role="status"></span><p>Kilde: '+src+'</p>';box.querySelector('button').onclick=async()=>{try{await navigator.clipboard.writeText(code);box.querySelector('[role=status]').textContent='Kopiert.'}catch{box.querySelector('[role=status]').textContent='Marker koden og kopier den med Ctrl+C.'}};for(const key of ['is','bolig'])if(code.includes(key+'data.csv')){const a=document.createElement('a');a.href='data:text/csv;charset=utf-8,'+encodeURIComponent(data[key]);a.download=key+'data.csv';a.textContent='Last ned '+a.download;box.append(a)}};el.querySelector('select').onchange=show;show();
}
function sources(el){el.innerHTML='<h1>Kilder til ØKA120</h1><section class="card"><h2>Pensum høsten 2026</h2><p>Uke 41, PDF-side og lysbilde 4, oppgir BKK kapittel 1–5 og 10 samt utdelt materiale. I uke 46 er PDF-sidene 3–7 beskrivende statistikk, 9–12 fordelinger, 14–17 estimering og testing, 19–24 regresjon, 26–30 valg av test og 32–36 eksamensteknikk. PDF-side 35 er trykt lysbilde 32.</p><p>Rettelsen fra 28.10 gjelder BKK s. 276. ANOVA bruker varians mellom grupper delt på varians innen grupper, begge beregnet som kvadratsum delt på frihetsgrader.</p></section><section class="card sectiongap"><label>Finn kursfil <input type="search"></label><ul></ul></section>';const input=el.querySelector('input');const show=()=>el.querySelector('ul').innerHTML=data.files.filter(f=>f.name.toLowerCase().includes(input.value.toLowerCase())).map(f=>'<li>'+escape(f.name)+(f.pages?' · '+f.pages+' PDF-sider':'')+'</li>').join('');input.oninput=show;show();}
window.RoomResources={history,rstudio,sources,papers,lessons};
})();


