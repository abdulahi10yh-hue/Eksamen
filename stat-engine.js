/* ØKA120: deterministic practice papers, with unrounded answer keys. */
(() => {
  'use strict';
  const sum = a => a.reduce((s,x)=>s+x,0);
  const mean = a => sum(a)/a.length;
  const ss = a => {const m=mean(a);return sum(a.map(x=>(x-m)**2));};
  const f = x => Number(x.toFixed(5)).toLocaleString('nb-NO',{maximumFractionDigits:5});
  const root = Math.sqrt;

  // Regularized incomplete beta (continued fraction) and gamma (series / continued fraction).
  function logGamma(x) {
    const coef=[676.5203681218851,-1259.1392167224028,771.3234287776531,-176.6150291621406,12.507343278686905,-0.13857109526572012,9.984369578019572e-6,1.5056327351493116e-7];
    if(x<0.5)return Math.log(Math.PI)-Math.log(Math.sin(Math.PI*x))-logGamma(1-x);
    x-=1;let a=.99999999999980993;
    for(let i=0;i<coef.length;i++)a+=coef[i]/(x+i+1);
    const t=x+7.5;return .5*Math.log(2*Math.PI)+(x+.5)*Math.log(t)-t+Math.log(a);
  }
  function betaFraction(a,b,x){
    const floor=v=>Math.abs(v)<1e-30?1e-30:v;
    let c=1,d=1/floor(1-(a+b)*x/(a+1)),h=d;
    for(let m=1;m<=250;m++){
      const j=2*m;
      for(const k of [m*(b-m)*x/((a+j-1)*(a+j)), -(a+m)*(a+b+m)*x/((a+j)*(a+j+1))]){
        d=1/floor(1+k*d);c=floor(1+k/c);h*=d*c;
      }
      if(Math.abs(d*c-1)<1e-13)break;
    }
    return h;
  }
  function beta(x,a,b){
    if(x<=0)return 0;if(x>=1)return 1;
    const h=Math.exp(logGamma(a+b)-logGamma(a)-logGamma(b)+a*Math.log(x)+b*Math.log1p(-x));
    return x<(a+1)/(a+b+2)?h*betaFraction(a,b,x)/a:1-h*betaFraction(b,a,1-x)/b;
  }
  function gammaP(a,x){
    if(x<=0)return 0;if(x===Infinity)return 1;
    const weight=Math.exp(-x+a*Math.log(x)-logGamma(a));
    if(x<a+1){let term=1/a,total=term;for(let i=1;i<500;i++){term*=x/(a+i);total+=term;if(term<total*1e-15)break;}return weight*total;}
    let b=x+1-a,c=1e30,d=1/b,h=d;
    for(let i=1;i<500;i++){const an=-i*(i-a);b+=2;d=b+an*d;c=b+an/c;
      if(Math.abs(d)<1e-30)d=1e-30;if(Math.abs(c)<1e-30)c=1e-30;
      d=1/d;h*=d*c;if(Math.abs(d*c-1)<1e-14)break;}
    return 1-h*weight;
  }
  const normalCDF=z=>.5*(1+Math.sign(z)*gammaP(.5,z*z/2));
  const tCDF=(t,d)=>{const v=beta(d/(d+t*t),d/2,.5)/2;return t<0?v:1-v;};
  const chiCDF=(x,d)=>gammaP(d/2,x/2);
  const fCDF=(x,a,b)=>x<=0?0:1-beta(b/(b+a*x),b/2,a/2);
  function quantile(p,cdf){
    if(!(p>0&&p<1))return NaN;
    let lo=-1,hi=1;
    while(cdf(lo)>p&&lo>-1e16)lo*=2;
    while(cdf(hi)<p&&hi<1e16)hi*=2;
    for(let i=0;i<85;i++){const mid=(lo+hi)/2;if(cdf(mid)<p)lo=mid;else hi=mid;}
    return (lo+hi)/2;
  }
  function seeded(seed){
    let h=2166136261;for(const c of String(seed))h=Math.imul(h^c.charCodeAt(0),16777619);
    return (a,b)=>{h=(Math.imul(h,1664525)+1013904223)>>>0;return a+Math.floor(h/4294967296*(b-a+1));};
  }
  const page=(p)=>'ØKA120_forelesning_uke46.pdf, PDF-side '+p;
  function part(label,answer,formula,steps,hint,extra={}){
    return {label,answer,formula,steps,hint,tolerance:.00501,...extra};
  }
  function choice(label,options,index,steps,hint){
    const method = [
      [/uavhengige\?/, 'Velg én celle. Finn hver av de to marginalene og sammenlign produktet med sannsynligheten for cellen. Gjenta hvis de stemmer.'],
      [/nullhypotesen/, 'Skriv først hva en sammenheng mellom rad og kolonne ville bety. Hvilket alternativ beskriver da situasjonen under H₀?'],
      [/variansanalyse/, 'Skriv opp likheten mellom alle gruppenes forventninger under H₀. Spør hva som må til for å bryte den, eller hva som skjer når du tester par for par.'],
      [/hypotes/, 'Skriv forskjellen mellom forventningene, eller mellom forventning og referanseverdi. Velg deretter >, < eller ≠ i H₁ ut fra påstanden.'],
      [/Velg test/, 'Sjekk om målingene er parvise, om responsen er et tall, og hvilke forutsetninger oppgaven gir om varians.'],
      [/mindre utvalg/, 'Sammenlign standardfeilen ved n og ved n/2. Tenk over hvordan den påvirker feilmarginen.'],
      [/korrelasjonskoeffisienten/, 'Se på fortegnet til r. Tenk gjennom om store verdier av den ene variabelen typisk følger store eller små verdier av den andre.'],
      [/stigningstallet|koeffisientene/, 'Skriv modellens forventede Y ved X = 0 og ved X = 1. Hvilken enhet har forskjellen?']
    ].find(([match])=>match.test(label))?.[1] || 'Finn signifikansnivået α. Sammenlign p-verdien med α, eller sjekk om testobservatoren ligger i forkastningsområdet.';
    return part(label,options[index],method,steps,hint,{options});
  }
  function decision(p,conclusion){
    return choice('Hvilken beslutning og tolkning følger på 5 % nivå?',
      ['Forkast H₀. Data gir støtte for '+conclusion+'.','Behold H₀. Data gir utilstrekkelig støtte for '+conclusion+'.'],
      p<.05?0:1,'p = '+f(p)+(p<.05?' < ':' ≥ ')+'0,05. '+(p<.05?'Forkast':'Ikke forkast')+' nullhypotesen.','Sammenlign p-verdien med signifikansnivået.');
  }
  function block(title,topic,intro,headers,rows,parts,p){
    const source=page(p);return {title,topic,intro,table:{headers,rows},source,parts:parts.map(item=>({...item,source}))};
  }
  function descriptive(r){
    const base=r(12,46),step=r(1,4),x=[0,2,2,4,6,8,10,20].map(v=>v*step+base);
    const order=[3,6,1,0,5,2,7,4].map(i=>x[i]),q1=x[1],q3=(x[5]+x[6])/2,v=ss(x)/7;
    return block('Behandlingstid','Beskrivende statistikk','Åtte tilfeldig valgte saker. Bruk medianen i hver halvdel av det sorterte utvalget som kvartil.', ['Sak',...x.map((_,i)=>i+1)],[['Minutter',...order]],[
      part('Finn medianen i minutter.',(x[3]+x[4])/2,'Median = (x₍₄₎ + x₍₅₎)/2','Sorter stigende: '+x.join(', ')+'. Bruk midten mellom '+x[3]+' og '+x[4]+'.','Sorter observasjonene.'),
      part('Finn kvartilbredden.',q3-q1,'IQR = Q₃ − Q₁',f(q3)+' − '+f(q1)+' = '+f(q3-q1)+'.','Del utvalget i to og finn medianen i hver halvdel.'),
      part('Beregn utvalgsgjennomsnittet.',mean(x),'x̄ = Σx/n',sum(x)+' / 8 = '+f(mean(x))+'.','Hver sak har samme vekt.'),
      part('Beregn utvalgsvariansen.',v,'s² = Σ(xᵢ−x̄)²/(n−1)',f(ss(x))+' / 7 = '+f(v)+' min².','Sentrer hver observasjon før du kvadrerer.'),
      part('Beregn standardavviket i minutter.',root(v),'s = √s²','√'+f(v)+' = '+f(root(v))+' minutter.','Ta kvadratroten av variansen.',{follow:a=>a[3]>=0?root(a[3]):null})
    ],'3–7');
  }
  function discrete(r){
    const a=r(1,3),b=r(2,4),d=r(1,2),w=[a,b,10-a-b-d,d].map(i=>i/10),start=r(0,3),x=w.map((_,i)=>start+i);
    const e=sum(x.map((t,i)=>t*w[i])),e2=sum(x.map((t,i)=>t*t*w[i])),v=e2-e*e;
    return block('Daglige hasteordrer','Sannsynlighetsfordelinger','X er antall hasteordrer på en dag.', ['x',...x],[['P(X=x)',...w.map(f)]],[
      part('Beregn E(X).',e,'E(X) = Σx·p(x)',x.map((v,i)=>v+'·'+f(w[i])).join(' + ')+' = '+f(e)+'.','Vekt hvert utfall med sannsynligheten.'),
      part('Beregn E(X²).',e2,'E(X²) = Σx²·p(x)',x.map((v,i)=>v+'²·'+f(w[i])).join(' + ')+' = '+f(e2)+'.','Kvadrer utfallene først.'),
      part('Finn Var(X).',v,'Var(X) = E(X²) − E(X)²',f(e2)+' − '+f(e)+'² = '+f(v)+'.','Bruk begge forventningsverdiene.',{follow:a=>a[1]-a[0]**2}),
      part('Finn standardavviket.',root(v),'SD(X) = √Var(X)','√'+f(v)+' = '+f(root(v))+' ordrer.','Svar i antall ordrer.',{follow:a=>root(a[2])})
    ],'8–10');
  }
  function normal(r,resit=false){
    const m=r(45,85)*10,s=r(3,8)*2,n=[4,9,16][r(0,2)],z=[.5,1,1.25,1.5,2][r(0,4)],upper=m+s*z,lower=m-s,se=s/root(n);
    const prob={percent:true,tolerance:.00051};
    return block(resit?'Vektkontroll':'Ordreverdi','Normalfordeling','Uavhengige målinger fra en normalfordeling. Φ er fordelingsfunksjonen til standardnormalfordelingen.', ['Størrelse','Verdi'],[['Forventning μ',m],['Standardavvik σ',s],['Utvalgsstørrelse n',n]],[
      part('Finn P(X > '+f(upper)+').',1-normalCDF(z),'P(X>u) = 1−Φ((u−μ)/σ)','z = ('+f(upper)+'−'+m+')/'+s+' = '+f(z)+'. Høyre hale = '+f(1-normalCDF(z))+'.','Tabellen viser venstre hale.',prob),
      part('Finn P('+lower+' < X < '+f(upper)+').',normalCDF(z)-normalCDF(-1),'P(l<X<u)=Φ(zᵤ)−Φ(zₗ)','Grensene er −1 og '+f(z)+'. Arealet er '+f(normalCDF(z))+' − '+f(normalCDF(-1))+'.','Trekk fra arealet nedenfor nedre grense.',prob),
      part('Finn standardfeilen til gjennomsnittet.',se,'SE(X̄) = σ/√n',s+' / √'+n+' = '+f(se)+'.','Utvalgets størrelse gjelder gjennomsnittet.'),
      part('Finn P(X̄ > '+f(m+se)+').',1-normalCDF(1),'Z = (X̄−μ)/SE','z = ('+f(m+se)+'−'+m+')/'+f(se)+' = 1. P = 1−Φ(1).','Standardiser med standardfeilen.',prob)
    ],'9–12');
  }
  function oneSample(r,resit=false){
    const n=[9,16,25][r(0,2)],s=r(3,7),old=r(48,70),m=old+r(1,3),df=n-1,se=s/root(n),t=(m-old)/se,p=1-tCDF(t,df),critical=quantile(.95,x=>tCDF(x,df)),ci=quantile(.975,x=>tCDF(x,df))*se;
    const parts=[choice('Velg hypotesene ved en mulig økning.', ['H₀: μ ≤ μ₀. H₁: μ > μ₀.','H₀: μ ≥ μ₀. H₁: μ < μ₀.','H₀: μ = μ₀. H₁: μ ≠ μ₀.'],0,'H₁ uttrykker økning. Beregn testobservatoren ved grensetilfellet μ₀ = '+old+'.','Hva er retningen i forskningspåstanden?'),
      part('Beregn testobservatoren.',t,'T = (x̄ − μ₀)/(s/√n)','Populasjonens σ er ukjent. T = ('+m+'−'+old+')/('+s+'/√'+n+') = '+f(t)+'.','Bruk utvalgsstandardavviket.'),
      part('Finn øvre kritiske verdi ved 5 %.',critical,'t₀,₉₅;ₙ₋₁','Med '+df+' frihetsgrader ligger 5 % over '+f(critical)+'. Forkast når T > '+f(critical)+'.','Dette er en høyresidig test.'),
      decision(p,'høyere gjennomsnittlig skår etter endringen')];
    if(resit)parts.unshift(part('Beregn et tosidig 95 % konfidensintervall for μ.',[m-ci,m+ci],'x̄ ± t₀,₉₇₅;ₙ₋₁·s/√n',m+' ± '+f(ci)+'. Intervallgrensene er '+f(m-ci)+' og '+f(m+ci)+'.','Bruk to haler i intervallet.'));
    return block('Kundevurderinger','Hypotesetesting','Et tilfeldig utvalg etter en endring sammenlignes med tidligere nivå. Anta normalfordelte skårer med ukjent σ.', ['Før (μ₀)','Etter (x̄)','s','n'],[[old,m,s,n]],parts,'14–17');
  }
  function regression(r,resit=false,challenge=false){
    const n=resit?6:5,dx=r(2,6),offset=r(1,8),slope=(challenge?-1:1)*r(1,3),intercept=r(60,95);
    const x=Array.from({length:n},(_,i)=>(i+1)*dx);
    const shape=[-1,2,-2,1,2,-1],amplitude=r(1,4);
    const y=x.map((v,i)=>intercept+slope*v+shape[i]*amplitude);
    const xbar=mean(x),ybar=mean(y),xx=ss(x),yy=ss(y),xy=sum(x.map((v,i)=>(v-xbar)*(y[i]-ybar)));
    const b=xy/xx,a=ybar-b*xbar,rr=xy/root(xx*yy),rss=sum(y.map((v,i)=>(v-a-b*x[i])**2));
    const se=root(rss/(n-2)/xx),t=b/se,tc=quantile(.95,z=>tCDF(z,n-2)),at=x[1]+offset/10;
    const bounds=[b-tc*se,b+tc*se],r2=rr*rr;
    const agree=Math.abs(t)>tc;
    const parts=[
      part('Beregn utvalgsstandardavviket til Y.',root(yy/(n-1)),'sᵧ = √(Sᵧᵧ/(n−1))','Bruk Sᵧᵧ fra sumopplysningene: √('+f(yy)+'/'+(n-1)+') = '+f(root(yy/(n-1)))+'.','n er antall avdelinger.'),
      part('Beregn korrelasjonen.',rr,'r = Sₓᵧ/√(SₓₓSᵧᵧ)',f(xy)+'/√('+f(xx)+'·'+f(yy)+') = '+f(rr)+'. Fortegnet angir retningen.','Bruk de sentrerte summene.'),
      part('Estimer stigningstallet.',b,'b₁ = Sₓᵧ/Sₓₓ',f(xy)+'/'+f(xx)+' = '+f(b)+' tusen kr per time.','Stigningstallet måles i Y-enheter per X-enhet.'),
      part('Estimer konstantleddet.',a,'b₀ = ȳ − b₁x̄',f(ybar)+'−'+f(b)+'·'+f(xbar)+' = '+f(a)+'.','Linjen går gjennom (x̄,ȳ).',{follow:prev=>ybar-prev[2]*xbar}),
      part('Prediker Y for X = '+f(at)+'.',a+b*at,'Ŷ = b₀ + b₁X',f(a)+' + '+f(b)+'·'+f(at)+' = '+f(a+b*at)+' tusen kr.','Sett X inn i den estimerte linjen.',{follow:prev=>prev[3]+prev[2]*at}),
      part('Bestem forklaringsgraden R².',r2,'R² = r² = 1−RSS/TSS',f(rr)+'² = '+f(r2)+'. Modellen forklarer '+f(100*r2)+' % av variasjonen i Y.', 'Kvadrer korrelasjonen.',{percent:true,follow:prev=>prev[1]**2}),
      part('Finn summen av kvadrerte residualer (RSS).',rss,'RSS = TSS − ESS = Sᵧᵧ(1−R²)',f(yy)+'·(1−'+f(r2)+') = '+f(rss)+'.','TSS er den sentrerte kvadratsummen for Y.',{follow:prev=>yy*(1-prev[5])}),
      part('Beregn standardfeilen til det estimerte stigningstallet.',se,'SE(b₁) = √(RSS/((n−2)Sₓₓ))','√('+f(rss)+'/('+ (n-2)+'·'+f(xx)+')) = '+f(se)+'.','Estimer først feilvariansen med n−2 frihetsgrader.',{follow:prev=>root(prev[6]/((n-2)*xx))}),
      part('Test H₀: β₁ = 0 mot H₁: β₁ ≠ 0. Beregn testobservatoren.',t,'T = b₁/SE(b₁)',f(b)+'/'+f(se)+' = '+f(t)+'. Tosidig test med '+(n-2)+' frihetsgrader.','Avstanden fra null måles i standardfeil.',{follow:prev=>prev[2]/prev[7]}),
      choice('Velg konklusjonen på 10 % nivå.', ['Data gir støtte for en lineær sammenheng.','Data gir utilstrekkelig støtte for en lineær sammenheng.'],agree?0:1,'Forkast når |T| > '+f(tc)+'. Her er |T| = '+f(Math.abs(t))+'.','Fordel 10 % på to haler.'),
      part('Beregn 90 % konfidensintervall for β₁.',bounds,'b₁ ± t₀,₉₅;ₙ₋₂·SE(b₁)',f(b)+' ± '+f(tc)+'·'+f(se)+' gir ['+bounds.map(f).join('; ')+'].','Bruk samme kritiske verdi som i testen.')
    ];
    return block('Aktivitet og omsetning','Regresjon','X er bemannede timer, Y er dagsomsetning i tusen kroner. Anta uavhengige normalfordelte feil med konstant varians. Sentrerte summer: Sₓₓ = '+f(xx)+', Sᵧᵧ = '+f(yy)+', Sₓᵧ = '+f(xy)+'.', ['Avdeling','X','Y'],x.map((v,i)=>[String.fromCharCode(65+i),v,y[i]]),parts,'19–24');
  }
  function cross(r){
    const a=r(12,32),b=r(12,26),c=r(10,25),d=r(15,34),n=a+b+c+d;
    const matrix=[a,b,c,d],expected=[(a+b)*(a+c),(a+b)*(b+d),(c+d)*(a+c),(c+d)*(b+d)].map(v=>v/n);
    const q=sum(matrix.map((o,i)=>(o-expected[i])**2/expected[i])),p=1-chiCDF(q,1);
    return block('Avdeling og kundens valg','Kjikvadrattest','Hver kunde er trukket uavhengig og telles én gang. Undersøk om avdeling og leveringsvalg er uavhengige. Bruk Pearson-test uten kontinuitetskorreksjon.', ['Avdeling','Henting','Frakt','Sum'],[['Nord',a,b,a+b],['Sør',c,d,c+d],['Sum',a+c,b+d,n]],[
      part('Finn P(Nord og henting).',a/n,'P(A∩B) = nₐᵦ/N',a+' av '+n+' kunder oppfyller begge kravene.','Bruk cellen øverst til venstre.',{percent:true}),
      part('Finn P(Nord | henting).',a/(a+c),'P(A|B) = nₐᵦ/nᵦ',a+'/'+(a+c)+' = '+f(a/(a+c))+'. Nevneren teller bare dem som valgte henting.','Begrens utvalget til én kolonne.',{percent:true}),
      part('Beregn forventet antall for Nord og henting under H₀.',expected[0],'Eᵢⱼ = radsum·kolonnesum/N',(a+b)+'·'+(a+c)+'/'+n+' = '+f(expected[0])+'.','Bruk marginaltotalene.'),
      part('Beregn testobservatoren for sammenheng.',q,'Q = Σ(O−E)²/E','Forventninger radvis: '+expected.map(f).join('; ')+'. Summer cellebidragene: '+matrix.map((o,i)=>f((o-expected[i])**2/expected[i])).join(' + ')+' = '+f(q)+'.','Alle fire cellene bidrar.'),
      part('Finn antall frihetsgrader.',1,'df = (r−1)(k−1)','(2−1)·(2−1) = 1. H₀ er uavhengighet, H₁ er sammenheng. Forkast for Q > 3,841 ved 5 %.','Ikke tell sumraden eller sumkolonnen.',{tolerance:0}),
      decision(p,'sammenheng mellom avdeling og leveringsvalg')
    ],'26–30');
  }
  function twoGroups(r){
    const n=r(6,10),m=r(6,12),a=r(40,57),b=a-r(-2,6),s=r(3,8),v=r(4,8),df=n+m-2;
    const sp=((n-1)*s*s+(m-1)*v*v)/df, se=root(sp*(1/n+1/m)),t=(a-b)/se,p=2*tCDF(-Math.abs(t),df);
    return block('Gjennomløpstid i to lager','To grupper','Uavhengige tilfeldige utvalg. Anta normalfordeling med samme ukjente populasjonsvarians. Undersøk om forventet tid er ulik i de to lagrene.', ['Lager','n','Gjennomsnitt (min)','Utvalgs-s'],[['A',n,a,s],['B',m,b,v]],[
      choice('Velg test.', ['Paret t-test','Tosidig t-test for uavhengige grupper med felles varians','Test for uavhengighet i en krysstabell'],1,'Ulike personer og samme antatte populasjonsvarians gir en samlet varians. H₀: μA = μB, H₁: μA ≠ μB.','Se både på utvalgsdesign og målenivå.'),
      part('Beregn samlet variansestimat.',sp,'sₚ² = ((nA−1)sA² + (nB−1)sB²)/(nA+nB−2)','('+ (n-1)+'·'+s+'² + '+(m-1)+'·'+v+'²)/'+df+' = '+f(sp)+'.','Vekt utvalgsvariansene med frihetsgradene.'),
      part('Beregn standardfeilen til forskjellen.',se,'SE = √(sₚ²(1/nA+1/nB))','√('+f(sp)+'·(1/'+n+'+1/'+m+')) = '+f(se)+'.','Variansene for de uavhengige gjennomsnittene summeres.',{follow:a=>root(a[1]*(1/n+1/m))}),
      part('Finn T for differansen A minus B.',t,'T = (x̄A−x̄B)/SE','('+a+'−'+b+')/'+f(se)+' = '+f(t)+'. Bruk '+df+' frihetsgrader.','Rekkefølgen bestemmer fortegnet.',{follow:prev=>(a-b)/prev[2]}),
      part('Finn den tosidige p-verdien.',p,'p = 2·P(Tdf ≥ |t|)','2·P(T'+df+' ≥ '+f(Math.abs(t))+') = '+f(p)+'. Kritisk absoluttverdi er '+f(quantile(.975,z=>tCDF(z,df)))+'.','Tell like ekstreme utfall i begge haler.',{percent:true}),
      decision(p,'forskjellig forventet gjennomløpstid')
    ],'26–27');
  }
  function anova(r){
    const base=r(22,46),shifts=[0,r(1,4),r(3,9)],n=4;
    const groups=shifts.map((v,i)=>[-2,-1,1,2].map(d=>base+v+d*(1+i%2))),means=groups.map(mean),grand=mean(means);
    const between=n*sum(means.map(m=>(m-grand)**2)),within=sum(groups.map(ss)),df1=2,df2=9;
    const msb=between/df1,msw=within/df2,F=msb/msw,p=1-fCDF(F,df1,df2);
    return block('Tre leveringsrutiner','ANOVA','Tre uavhengige grupper med fire leveringstider per gruppe. Anta normalfordelte tider med lik varians innen gruppene. Gjennomsnittene er '+means.map(f).join('; ')+' timer. Fyll ut de manglende størrelsene.', ['Variasjonskilde','Kvadratsum','Frihetsgrader','Gj.sn. kvadratsum','F'],[['Mellom grupper','?',df1,'?','?'],['Innen grupper',within,'?','?','—'],['Totalt',f(between+within),11,'—','—']],[
      part('Finn kvadratsummen mellom gruppene.',between,'SSmellom = Σnⱼ(ȳⱼ−ȳ)² = SStotal−SSinnad',f(between+within)+'−'+within+' = '+f(between)+'. Samlet gjennomsnitt er '+f(grand)+'.','Kvadratsummene er additive.'),
      part('Finn frihetsgradene innen gruppene.',df2,'dfᵢ = N−g','3·4−3 = 9.','Tre gruppegjennomsnitt estimeres.',{tolerance:0}),
      part('Beregn gjennomsnittlig kvadratsum mellom gruppene.',msb,'MSmellom = SSmellom/(g−1)',f(between)+'/2 = '+f(msb)+'.','Del på frihetsgradene mellom.',{follow:a=>a[0]/2}),
      part('Beregn gjennomsnittlig kvadratsum innen gruppene.',msw,'MSinnad = SSinnad/(N−g)',within+'/9 = '+f(msw)+'.','Bruk variasjon innen grupper.',{follow:a=>within/a[1]}),
      part('Beregn F-observatoren.',F,'F = MSmellom/MSinnad',f(msb)+'/'+f(msw)+' = '+f(F)+'. H₀: alle forventningene er like. H₁: minst to er ulike. Forkast når F > '+f(quantile(.95,x=>fCDF(x,2,9)))+'.','Del de to variansestimatene.',{follow:a=>a[2]/a[3]}),
      decision(p,'minst én forskjell i forventet leveringstid mellom rutiner')
    ],'28–30');
  }
  function joint(r){
    const x1=r(1,4),x2=x1+r(2,4),y1=r(1,3),y2=y1+r(1,4);
    const a=r(1,3),b=r(1,2),c=r(1,3),d=10-a-b-c;
    const distribution=[a,b,c,d].map(v=>v/10),xs=[x1,x1,x2,x2],ys=[y1,y2,y1,y2];
    const ex=sum(xs.map((v,i)=>v*distribution[i])),ey=sum(ys.map((v,i)=>v*distribution[i]));
    const exy=sum(xs.map((v,i)=>v*ys[i]*distribution[i])),cov=exy-ex*ey;
    const vx=sum(xs.map((v,i)=>(v-ex)**2*distribution[i])),vy=sum(ys.map((v,i)=>(v-ey)**2*distribution[i]));
    return block('Samtidige bestillinger','Sannsynlighetsfordelinger','Tabellen gir sannsynlighetene for antall bestillinger X og Y i to avdelinger.', ['X / Y',y1,y2],[[x1,f(a/10),f(b/10)],[x2,f(c/10),f(d/10)]],[
      part('Beregn E(X).',ex,'E(X) = ΣxP(X=x)',x1+'·'+f((a+b)/10)+' + '+x2+'·'+f((c+d)/10)+' = '+f(ex)+'.','Finn radsummene.'),
      part('Beregn E(Y).',ey,'E(Y) = ΣyP(Y=y)',y1+'·'+f((a+c)/10)+' + '+y2+'·'+f((b+d)/10)+' = '+f(ey)+'.','Finn kolonnesummene.'),
      part('Beregn E(XY).',exy,'E(XY) = ΣxyP(X=x,Y=y)',xs.map((v,i)=>v+'·'+ys[i]+'·'+f(distribution[i])).join(' + ')+' = '+f(exy)+'.','Bruk hver celle én gang.'),
      part('Beregn kovariansen.',cov,'Cov(X,Y)=E(XY)−E(X)E(Y)',f(exy)+'−'+f(ex)+'·'+f(ey)+' = '+f(cov)+'.','Kombiner de tre forventningene.',{follow:a=>a[2]-a[0]*a[1]}),
      part('Finn korrelasjonen.',cov/root(vx*vy),'ρ=Cov(X,Y)/√(Var(X)Var(Y))','Marginalfordelingene gir Var(X)='+f(vx)+' og Var(Y)='+f(vy)+'. ρ = '+f(cov)+'/√('+f(vx)+'·'+f(vy)+').','Standardiser kovariansen.')
    ],'19–20');
  }
  function proportion(r){
    const n=r(8,20)*10,k=Math.round(n*r(42,65)/100),h=k/n,se=root(h*(1-h)/n),t=(h-.5)/root(.25/n),p=1-normalCDF(t);
    return block('Etterspørsel etter kveldskurs','Estimering','Et enkelt tilfeldig utvalg av studenter svarer ja eller nei. Undersøk om mer enn halvparten ønsker kveldskurs.', ['Antall svar','Antall ja'],[[n,k]],[
      part('Estimer andelen som ønsker kveldskurs.',h,'p̂ = x/n',k+'/'+n+' = '+f(h)+'.','Tell antall ja.',{percent:true}),
      part('Beregn et tilnærmet 95 % konfidensintervall for andelen.',[h-1.96*se,h+1.96*se],'p̂ ± 1,96·√(p̂(1−p̂)/n)',f(h)+' ± 1,96·'+f(se)+'.','Bruk den estimerte andelen i intervallet.'),
      part('Beregn Z ved testing av H₀: p ≤ 0,5 mot H₁: p > 0,5.',t,'Z = (p̂−p₀)/√(p₀(1−p₀)/n)','('+f(h)+'−0,5)/√(0,25/'+n+') = '+f(t)+'. Kritisk verdi ved 5 % er 1,645.','Bruk grenseverdien i nullhypotesen.'),
      decision(p,'at et flertall ønsker kveldskurs')
    ],'14–17');
  }
  function make(mode='mixed',seed=1,weakTopic=''){
    const r=seeded(mode+'|'+seed),tests=[twoGroups,cross,anova],chapter=tests[r(0,2)];
    let forms;
    if(mode==='ordinary')forms=[descriptive,joint,discrete,chapter,normal,oneSample,regression];
    else if(mode==='resit')forms=[descriptive,cross,chapter===cross?twoGroups:chapter,g=>normal(g,true),g=>oneSample(g,true),g=>regression(g,true)];
    else if(mode==='cap10')forms=[descriptive,oneSample,twoGroups,cross,anova,regression];
    else if(mode==='challenge')forms=[joint,proportion,g=>oneSample(g,true),chapter,anova===chapter?twoGroups:anova,g=>regression(g,true,true)];
    else forms=[r(0,1)?descriptive:discrete,normal,r(0,1)?proportion:oneSample,r(0,1)?joint:cross,chapter===cross?twoGroups:chapter,regression];
    const exam=forms.map(fn=>fn(r));
    if(mode==='weak'&&weakTopic){
      const focus={ 'Beskrivende statistikk':descriptive,'Normalfordeling':normal,'Hypotesetesting':oneSample,'Regresjon':regression,'Sannsynlighetsfordelinger':joint,'To grupper':twoGroups,'Kjikvadrattest':cross,'ANOVA':anova,'Estimering':proportion }[weakTopic];
      if(focus){const target=exam.findIndex(g=>g.topic!==weakTopic);exam[target]=focus(r);const next=exam.findIndex((g,i)=>i!==target&&g.topic!==weakTopic);if(exam.filter(g=>g.topic===weakTopic).length===1)exam[next]=focus(r);}
    }
    return exam;
  }

  // Version 1 is retained only to reproduce answers in existing local exam sessions.
  function makeCurrent(mode='mixed',seed=1,weakTopic=''){
    const r=seeded('course2|'+mode+'|'+seed);
    const h24='Eksamen_OKA120_2024H.pdf',h25='Eksamen_OKA120_25H.pdf',v25='EksamenOKA120stat_V25utsatt.pdf',v26='Eksamen_OKA120_26Vutsatt.pdf',w45='ØKA120_oppgaver_uke45.pdf';
    const ref=(file,task,page)=>file+' · oppgave '+task+' · PDF-side '+page;
    const Q=(label,answer,formula,steps,hint,extra={})=>part(label,answer,formula,steps,hint,extra);
    const paper=(title,topic,intro,table,parts,source)=>({title,topic,intro,table,source,parts:parts.map(p=>({...p,source}))});
    const table=(headers,rows)=>({headers,rows});
    const prob={percent:true,tolerance:.00051};
    const critical=(a,df)=>quantile(1-a,x=>tCDF(x,df));
    function sectors(){
      const na=r(9,17),nb=r(8,15),a=r(43,53),b=a-r(-2,5),sa=r(3,6),sb=r(3,6);
      const df=na+nb-2,sp=((na-1)*sa**2+(nb-1)*sb**2)/df,t=(a-b)/root(sp*(1/na+1/nb)),p=2*tCDF(-Math.abs(t),df);
      return paper('Månedslønn','To grupper','En analytiker sammenligner månedslønnen i sektor A og sektor B. Utvalgene er uavhengige og tilfeldig trukket. Anta normalfordelte lønninger med lik varians. Lønn er målt i tusen kroner.',
        table(['Sektor','Antall','Gjennomsnitt','Standardavvik'],[['A',na,a,sa],['B',nb,b,sb]]),[
        choice('Sett opp hypotesene for å undersøke om forventet månedslønn er forskjellig i de to sektorene.', ['H₀: μA = μB. H₁: μA ≠ μB.','H₀: μA ≤ μB. H₁: μA > μB.','H₀: μA ≥ μB. H₁: μA < μB.'],0,'Forskjell i begge retninger er relevant.','Marker ordet «forskjellig». Spør oppgaven etter en bestemt retning, eller kan forskjellen gå begge veier?'),
        Q('Beregn den estimerte felles variansen.',sp,'s² = [(nA−1)sA² + (nB−1)sB²]/(nA+nB−2)','('+ (na-1)+'·'+sa+'² + '+(nb-1)+'·'+sb+'²)/'+df+' = '+f(sp)+'.','Vekt med frihetsgradene.'),
        Q('Beregn testobservatoren. Bruk sektor A minus sektor B.',t,'T = (x̄A−x̄B)/√[s²(1/nA+1/nB)]','('+a+'−'+b+') / √['+f(sp)+'·(1/'+na+'+1/'+nb+')] = '+f(t)+'.','Bruk felles varians fra b.'),
        {...decision(p,'forskjell i forventet månedslønn mellom sektorene'),label:'Gjennomfør testen på 5 % signifikansnivå. Hvilken konklusjon følger?',steps:'Med '+df+' frihetsgrader er kritiske verdier ±'+f(critical(.025,df))+'. |T| = '+f(Math.abs(t))+'. p = '+f(p)+'.'}
        ],ref(w45,1,1));
    }
    function transport(){
      const rows=Array.from({length:2},()=>Array.from({length:3},()=>r(12,48))),rt=rows.map(sum),ct=rows[0].map((_,j)=>rows[0][j]+rows[1][j]),n=sum(rt);
      const exp=rows.map((row,i)=>row.map((_,j)=>rt[i]*ct[j]/n)),q=sum(rows.flatMap((row,i)=>row.map((o,j)=>(o-exp[i][j])**2/exp[i][j]))),p=1-chiCDF(q,2);
      return paper('Reise til jobb','Kjikvadrattest','En kommune har registrert sektor og transportmiddel for '+n+' tilfeldig valgte arbeidstakere. Undersøk om valg av transportmiddel avhenger av sektoren man arbeider i.',
        table(['Sektor','Bil','Kollektivt','Sykkel/gange','Totalt'],[['Offentlig',...rows[0],rt[0]],['Privat',...rows[1],rt[1]],['Totalt',...ct,n]]),[
        choice('Formuler nullhypotesen.', ['Sektor og transportmiddel er uavhengige.','Valg av transportmiddel avhenger av sektor.','Alle tre transportmidler er like vanlige.'],0,'H₁ er at det er sammenheng mellom variablene.','Hva sammenlignes i tabellen?'),
        Q('Beregn forventet antall i offentlig sektor som reiser kollektivt under nullhypotesen.',exp[0][1],'E = radtotal · kolonnetotal / n',rt[0]+'·'+ct[1]+'/'+n+' = '+f(exp[0][1])+'.','Finn riktig rad og kolonne.'),
        Q('Beregn testobservatoren for tabellen.',q,'Q = Σ(O−E)²/E','Forventede antall, radvis: '+exp.flat().map(f).join('; ')+'. Summen av de seks bidragene er '+f(q)+'.','Bruk alle seks cellene.'),
        choice('Gjennomfør testen på 1 % signifikansnivå. Hva blir konklusjonen?', ['Data gir støtte for sammenheng.','Data gir utilstrekkelig støtte for sammenheng.'],p<.01?0:1,'Frihetsgrader: (2−1)(3−1) = 2. Sammenlign '+f(q)+' med 9,210. p = '+f(p)+'.','Bruk høyre hale.')
        ],ref(w45,2,2)+'; ØKA120_oppgaver_uke46.pdf · oppgave 5 · PDF-side 4');
    }
    function campaigns(){
      const k=r(5,8),base=r(90,129),m=[base,base+r(4,18),base+r(-5,8)],s=[r(7,12),r(8,13),r(6,11)],grand=mean(m),between=k*ss(m)/2,within=mean(s.map(x=>x*x)),F=between/within,p=1-fCDF(F,2,3*k-3);
      return paper('Markedsføringskampanjer','ANOVA','En butikkjede prøver tre kampanjer i forskjellige butikker. Tabellen viser ukentlig salg i tusen kroner. Anta uavhengige normalfordelte observasjoner med samme populasjonsvarians.',
        table(['Kampanje','Antall butikker','Gjennomsnitt','Standardavvik'],m.map((x,i)=>[i+1,k,x,s[i]])),[
        choice('Hvilken alternativ hypotese undersøker en variansanalyse av ukesalget?', ['Minst to forventede salg er forskjellige.','Alle tre forventede salg er forskjellige.','Alle tre variansene er forskjellige.'],0,'H₀: μ₁ = μ₂ = μ₃. Én forskjell er tilstrekkelig for at H₁ skal gjelde.','Hva er felles nullhypotese?'),
        Q('Beregn variansen mellom gruppene.',between,'MS mellom = Σnⱼ(x̄ⱼ−x̄)²/(g−1)','Samlet gjennomsnitt er '+f(grand)+'. Kvadratsummen er '+f(2*between)+'. Del på 2.','Vekt hvert kvadrerte avvik med antall butikker.'),
        Q('Beregn F-observatoren fra opplysningene i tabellen.',F,'F = MS mellom / MS innad','MS innad = ('+s.map(x=>x+'²').join('+')+')/3 = '+f(within)+', siden gruppene er like store. F = '+f(between)+'/'+f(within)+'.','Sammenlign variasjonen mellom gruppene med variasjonen innen gruppene.'),
        {...decision(p,'forskjell i forventet ukesalg mellom kampanjene'),label:'Gjennomfør testen med 5 % signifikansnivå og konkluder.',steps:'Høyresidig F-test med 2 og '+(3*k-3)+' frihetsgrader. Kritisk F = '+f(quantile(.95,x=>fCDF(x,2,3*k-3)))+'. Observert F = '+f(F)+'. p = '+f(p)+'.'}
        ],ref(w45,3,2));
    }
    function weight(){
      const archived=mode==='historiskV25',n=archived?16:9,mu=r(14,22)*10,sigma=r(3,6),a=r(1,3);
      const deviations=archived?[-3,0,1,-1,3,-2,2,1,-1,3,0,-3,2,-2,1,0]:[-3,0,1,-1,3,-2,2,1,-1];
      const x=deviations.map(v=>mu-a+v*r(1,3)),m=mean(x),s=root(ss(x)/(n-1)),z=(m-mu)/(sigma/root(n)),t=(m-mu)/(s/root(n));
      return paper('Nettovekt','Hypotesetesting','En produsent oppgir at posene inneholder '+mu+' gram. En kunde mener at forventet nettovekt er lavere. Hun veier '+(archived?'16 tilfeldig valgte godteposer':'ni tilfeldig valgte poser')+'. Anta uavhengige og normalfordelte vekter.'+(archived?' Gjennomsnittet er '+f(m)+' g og summen av kvadrerte avvik fra gjennomsnittet er '+f(ss(x))+'.':''),
        table(['Pose',...x.map((_,i)=>i+1)],[['Gram',...x]]),[
        Q('Bruk målingene til å estimere standardavviket i nettovekten.',s,'s = √[Σ(xᵢ−x̄)²/(n−1)]','Gjennomsnitt '+f(m)+' g. Kvadratsum '+f(ss(x))+'. Del på '+(n-1)+' og ta kvadratroten.','Beregn utvalgsstandardavviket.'),
        Q('Anta først at σ = '+sigma+' gram. Sett opp hypotesene og beregn testobservatoren for kundens påstand.',z,'Z = (x̄−μ₀)/(σ/√n)','H₀: μ ≥ '+mu+', H₁: μ < '+mu+'. Z = ('+f(m)+'−'+mu+')/('+sigma+'/'+root(n)+') = '+f(z)+'.','Kjent populasjonsstandardavvik.'),
        choice('Hvilken konklusjon trekker du ved 1 % signifikansnivå?', ['Forkast H₀.','Ikke forkast H₀.'],normalCDF(z)<.01?0:1,'Nedre kritiske grense er −2,326. Z = '+f(z)+'.','Se på venstre hale.'),
        Q('Gjennomfør testen når σ er ukjent. Beregn testobservatoren.',t,'T = (x̄−μ₀)/(s/√n)','T = ('+f(m)+'−'+mu+')/('+f(s)+'/'+root(n)+') = '+f(t)+'. Frihetsgrader: '+(n-1)+'.','Bruk estimatet i første deloppgave.'),
        choice('Gir dataene grunnlag for kundens påstand når σ er ukjent? Bruk 1 % nivå.', ['Ja.','Nei.'],tCDF(t,n-1)<.01?0:1,'Venstresidig test: forkast ved T < '+f(-critical(.01,n-1))+'. Her er T = '+f(t)+'.','Bruk t-tabellen.')
        ],ref(v25,3,1));
    }
    function gaussian(){
      const m=r(14,19)*5,s=r(2,4)*5,z=r(7,18)/10,k=r(1,2),p=normalCDF(k)-normalCDF(-k);
      const lower=mode==='historiskH24'?m-r(1,4)*s/5:null;
      return paper('Normalfordeling','Normalfordeling','La Z være standard normalfordelt. La X være vekten i kg til en tilfeldig valgt person. Anta at X er normalfordelt med forventning '+m+' kg og standardavvik '+s+' kg.',null,[
        Q('Bestem P(−1,28 < Z < '+f(z)+').',normalCDF(z)-normalCDF(-1.28),'Φ(z₂) − Φ(z₁)','Φ('+f(z)+') − Φ(−1,28) = '+f(normalCDF(z)-normalCDF(-1.28))+'.','Slå opp venstrearealene.',prob),
        Q('Bestem a slik at P(Z > a) = 0,975.',quantile(.025,normalCDF),'a = Φ⁻¹(0,025)','Arealet til venstre er 1 − 0,975. a ≈ −1,96.','Tegn høyre hale.'),
        Q('Bestem sannsynligheten for at personen veier mellom '+(m-k*s)+' kg og '+(m+k*s)+' kg.',p,'Z = (X−μ)/σ','Grensene standardiseres til '+(-k)+' og '+k+'. Sannsynlighet '+f(p)+'.','Standardiser begge grensene.',prob),
        ...(lower===null?[]:[Q('Bestem P(X < '+lower+').',normalCDF((lower-m)/s),'P(X<x) = Φ((x−μ)/σ)','z = ('+lower+'−'+m+')/'+s+' = '+f((lower-m)/s)+'. Bruk venstre hale.','Standardiser grensen.',prob)])
      ],ref(h24,1,2));
    }
    function adapted(fn,src,configure){
      const g=fn(r);configure?.(g);g.source=src;g.parts=g.parts.map(p=>({...p,source:src}));return g;
    }
    const sales=()=>adapted(discrete,ref(h25,3,'1–2'),g=>{
      g.title='Salg per dag';g.intro='La X være antall salg en selger gjennomfører i løpet av en arbeidsdag. Tabellen viser sannsynlighetsfordelingen til X.';
      g.parts=[{...g.parts[0],label:'Beregn forventningen til antall salg per dag.'},{...g.parts[3],follow:undefined,label:'Beregn standardavviket til antall salg per dag.',steps:g.parts.slice(1).map(p=>p.steps).join(' ')}];
    });
    const gain=()=>adapted(joint,ref(h24,2,3)+'; '+ref(v25,5,2),g=>{
      g.intro='X og Y er antall bestillinger i to avdelinger samme dag. Tabellen gir simultanfordelingen. Vis beregningene ved hjelp av marginalfordelingene.';});
    const poll=()=>{const n=r(8,14)*100,k=r(20,52),h=k/n,z=(h-.04)/root(.04*.96/n);
      return paper('Meningsmåling','Estimering','I en meningsmåling ble '+n+' tilfeldig valgte velgere spurt hvilket parti de ville stemme på. Av disse svarte '+k+' at de ville stemme på partiet. La p være andelen blant alle velgere som ville stemt på partiet.',null,[
        Q('Estimer p ut fra resultatet av meningsmålingen.',h,'p̂ = x/n',k+'/'+n+' = '+f(h)+'.','Bruk antallet som svarte ja.',prob),
        Q('Undersøk om oppslutningen ligger under sperregrensen på 4 %. Formuler hypotesene og beregn testobservatoren.',z,'Z = (p̂−p₀)/√[p₀(1−p₀)/n]','H₀: p ≥ 0,04. H₁: p < 0,04. ('+f(h)+'−0,04)/√(0,04·0,96/'+n+') = '+f(z)+'.','Beregn standardfeilen ved grensen i H₀.'),
        choice('Trekk en konklusjon på 1 % signifikansnivå.', ['Data gir støtte for oppslutning under 4 %.','Data gir utilstrekkelig støtte for oppslutning under 4 %.'],normalCDF(z)<.01?0:1,'Forkast for Z < −2,326. Observert Z = '+f(z)+'.','Bruk nedre hale.')
      ],ref(h24,4,5));};
    const purchase=()=>adapted(normal,ref(h25,5,2)+'; ØKA120_oppgaver_uke46.pdf · oppgave 1 · PDF-side 1',g=>{
      const [[,m],[,s]]=g.table.rows;g.title='Inntekt fra enkeltsalg';g.intro='Inntekten fra et enkeltsalg i en klesbutikk er normalfordelt med forventning '+m+' kr og standardavvik '+s+' kr.';g.table=null;g.parts=g.parts.slice(0,2);const u=g.parts[0].label.match(/> ([^)]+)/)[1];
      g.parts[0].label='Hva er sannsynligheten for at et tilfeldig salg er over '+u+' kr?';g.parts[1].label='Hva er sannsynligheten for at et tilfeldig salg ligger mellom '+(m-s)+' kr og '+u+' kr?';
    });
    const service=()=>adapted(rr=>oneSample(rr,true),ref(v26,5,'2–3'),g=>{g.intro='En butikkjede har lagt om kundeservicen. Tabellen viser tidligere gjennomsnittlig kundetilfredshet og resultatene fra et tilfeldig utvalg etter omleggingen. Anta normalfordelte skårer med ukjent standardavvik.';g.parts[0].label='Beregn et 95 % konfidensintervall for forventet kundetilfredshet etter omleggingen.';});
    const fit=()=>adapted(rr=>regression(rr,mode==='resit',mode==='challenge'),ref(h25,7,3)+'; '+ref(v26,6,3)+'; ØKA120_oppgaver_uke44.pdf · oppgave 2–3 · PDF-side 1–2',g=>{
      g.parts[1].label='Beregn korrelasjonen mellom X og Y. Kommenter styrke og retning i mellomregningen.';g.parts[3].label='Estimer konstantleddet. Gi en tolkning av begge regresjonskoeffisientene i denne sammenhengen.';
      g.parts[5].label='Hvor stor andel av variasjonen i dagsomsetningen forklares av modellen?';
    });

    function archiveRegression(term){
      const race=term==='v25',product=term==='h24';
      const n=race?7:5,start=r(32,42),base=r(23,32),step=r(3,5),noise=r(1,3);
      const x=Array.from({length:n},(_,i)=>race?start+i:product?450-i*step*8:(i+1)*step);
      const y=x.map((v,i)=>race?(base*10+i*4+[1,-2,3,1,-1,2,-3][i]*noise)/10:product?base*10+i*step*3+[1,-2,2,-1,1][i]*noise:base+i*step+[1,-2,2,-1,1][i]*noise);
      const mx=mean(x),my=mean(y),xx=ss(x),yy=ss(y),xy=sum(x.map((v,i)=>(v-mx)*(y[i]-my)));
      const sy=root(yy/(n-1)),corr=xy/root(xx*yy),b=xy/xx,a=my-b*mx,rss=sum(y.map((v,i)=>(v-a-b*x[i])**2)),se=root(rss/(n-2)/xx),c=critical(.05,n-2);
      const avg=Q('Estimer gjennomsnittet til Y.',my,'ȳ = ΣYᵢ/n',f(sum(y))+' / '+n+' = '+f(my)+'.','Summer Y-kolonnen.'),
        sd=Q('Estimer standardavviket til Y.',sy,'sᵧ = √[Sᵧᵧ/(n−1)]','√('+f(yy)+'/'+(n-1)+') = '+f(sy)+'.','Bruk utvalgsstandardavviket.'),
        cor=Q('Beregn korrelasjonen mellom X og Y. Kommenter styrken og retningen.',corr,'r = Sₓᵧ/√(Sₓₓ Sᵧᵧ)',f(xy)+'/√('+f(xx)+'·'+f(yy)+') = '+f(corr)+'. Fortegnet viser '+(corr>0?'positiv':'negativ')+' samvariasjon.','Bruk de sentrerte summene.'),
        slope=Q('Estimer stigningstallet i regresjonen av Y på X.',b,'b₁ = Sₓᵧ/Sₓₓ',f(xy)+'/'+f(xx)+' = '+f(b)+'. Y endres med dette antallet Y-enheter per ekstra X-enhet.','Del kryssproduktsummen på kvadratsummen for X.'),
        intercept=Q('Estimer konstantleddet. Tolk begge koeffisientene i oppgavens sammenheng.',a,'b₀ = ȳ − b₁x̄',f(my)+' − '+f(b)+'·'+f(mx)+' = '+f(a)+'. Konstantleddet er modellens Y-verdi ved X = 0.','Linjen går gjennom utvalgsgjennomsnittene.'),
        r2=Q('Hvor stor andel av variasjonen i Y forklares av modellen?',corr**2,'R² = r²',f(corr)+'² = '+f(corr**2)+'.','Bruk korrelasjonen.',{percent:true}),
        ci=Q('Beregn et 90 % konfidensintervall for stigningstallet.',[b-c*se,b+c*se],'b₁ ± t · SE(b₁)','RSS = '+f(rss)+'. SE = √[RSS/('+ (n-2)+'·'+f(xx)+')] = '+f(se)+'. Intervallet er '+f(b)+' ± '+f(c)+'·'+f(se)+'.','Bruk n−2 frihetsgrader.');
      let parts,intro,title,headers,source;
      if(product){
        const old=Math.floor(my)-r(10,20),t=(my-old)/(sy/root(n));
        title='Salg av Alfa og Beta';intro='Tabellen viser årlig salg av produktene Alfa (Y) og Beta (X). Før perioden ble det i gjennomsnitt solgt '+old+' enheter Alfa per år. Anta normalfordelte observasjoner.';
        parts=[avg,sd,Q('Test om forventet salg av Alfa har økt. Oppgi testobservatoren og begrunn konklusjonen ved 1 % signifikansnivå.',t,'T = (ȳ−μ₀)/(sᵧ/√n)','H₁: μ > '+old+'. T = ('+f(my)+'−'+old+')/('+f(sy)+'/√5) = '+f(t)+'. Kritisk grense = '+f(critical(.01,4))+'. '+(t>critical(.01,4)?'Forkast H₀.':'Ikke forkast H₀.'),'Bruk en høyresidig t-test.'),cor,slope,intercept];
        headers=['År','Beta (X)','Alfa (Y)'];source=ref(h24,5,'6–7');
      }else if(race){
        title='Tid i mosjonsløpet';intro='En løper har deltatt i samme mosjonsløp sju år på rad. X er alder og Y er anvendt tid målt i minutter. Tidene er angitt som desimaltall.';
        parts=[cor,slope,intercept,Q('Bruk modellen til å anslå løperens tid neste år.',a+b*(start+7),'Ŷ = b₀ + b₁X',f(a)+' + '+f(b)+'·'+(start+7)+' = '+f(a+b*(start+7))+' minutter.','Sett inn alderen neste år.'),r2,ci];headers=['År','Alder (X)','Tid (Y)'];source=ref(v25,4,2);
      }else{
        title='Salg og synlighet';intro='Fem skobutikker har registrert antall innlegg i sosiale medier (X) og månedlig salg i tusen kroner (Y). Anta en enkel lineær regresjonsmodell med uavhengige normalfordelte feil med lik varians.';
        parts=[avg,sd,cor,slope,intercept,r2,Q('Test om stigningstallet er forskjellig fra null på 10 % nivå. Oppgi testobservatoren og begrunn konklusjonen.',b/se,'T = b₁/SE(b₁)','H₀: β₁ = 0. RSS = '+f(rss)+'. SE = '+f(se)+'. |T| = '+f(Math.abs(b/se))+' sammenlignes med '+f(c)+'. '+(Math.abs(b/se)>c?'Forkast H₀.':'Ikke forkast H₀.'),'Bruk en tosidig t-test med tre frihetsgrader.'),ci];headers=['Butikk','Innlegg (X)','Salg (Y)'];source=ref(h25,7,3);
      }
      return paper(title,'Regresjon',intro+' Sentrerte summer: Sₓₓ = '+f(xx)+', Sᵧᵧ = '+f(yy)+', Sₓᵧ = '+f(xy)+'.',table(headers,x.map((v,i)=>[product?2020+i:race?i+1:String.fromCharCode(65+i),v,y[i]])),parts,source);
    }
    function archiveJoint(term){
      const race=term==='v25',xs=[1,2,3],ys=race?[0,2,4]:[0,1];
      // Sample positive integer percentages so that the printed probabilities sum to one exactly.
      const counts=xs.map(()=>ys.map(()=>r(3,9)));counts[2][ys.length-1]+=100-sum(counts.flat());
      const px=counts.map(row=>sum(row)/100),py=ys.map((_,j)=>sum(counts.map(row=>row[j]))/100);
      const ex=sum(xs.map((x,i)=>x*px[i])),ey=sum(ys.map((y,j)=>y*py[j]));
      const vx=sum(xs.map((x,i)=>(x-ex)**2*px[i])),vy=sum(ys.map((y,j)=>(y-ey)**2*py[j]));
      const exy=sum(counts.flatMap((row,i)=>row.map((c,j)=>xs[i]*ys[j]*c/100))),cov=exy-ex*ey;
      const parts=[];
      if(race){for(const [values,probs,name] of [[xs,px,'X'],[ys,py,'Y']])values.forEach((v,i)=>parts.push(Q('Finn marginalsannsynligheten P('+name+' = '+v+').',probs[i],'Summer over den andre variabelen.','Summen er '+f(probs[i])+'.','Bruk riktig rad eller kolonne.',prob)));}
      else{for(const [name,m,variance,values,probs] of [['X',ex,vx,xs,px],['Y',ey,vy,ys,py]]){parts.push(Q('Beregn E('+name+').',m,'E(U) = Σu p(u)',values.map((v,i)=>v+'·'+f(probs[i])).join(' + ')+' = '+f(m)+'.','Finn marginalfordelingen.'),Q('Beregn Var('+name+').',variance,'Var(U) = Σ(u−μ)²p(u)','Bruk gjennomsnittet '+f(m)+' og marginalene '+probs.map(f).join('; ')+'. Resultat '+f(variance)+'.','Vekt hvert kvadrerte avvik.'));}}
      parts.push(Q('Finn kovariansen mellom X og Y.',cov,'Cov(X,Y) = E(XY)−E(X)E(Y)',f(exy)+' − '+f(ex)+'·'+f(ey)+' = '+f(cov)+'.','Summer xy ganger cellesannsynligheten.'));
      if(race){const independent=counts.every((row,i)=>row.every((v,j)=>Math.abs(v/100-px[i]*py[j])<1e-12));parts.push(choice('Er X og Y uavhengige? Begrunn svaret i mellomregningen.', ['Ja','Nei'],independent?0:1,'Uavhengighet krever P(X=x,Y=y) = P(X=x)P(Y=y) i hver celle. '+(independent?'Alle celler oppfyller kravet.':'Minst én celle avviker fra produktet.'),'Sammenlign cellesannsynlighetene med produktene av marginalene.'));}
      else parts.push(Q('Beregn korrelasjonen mellom X og Y.',cov/root(vx*vy),'ρ = Cov(X,Y)/√(Var(X)Var(Y))',f(cov)+'/√('+f(vx)+'·'+f(vy)+') = '+f(cov/root(vx*vy))+'.','Standardiser kovariansen.'));
      return paper('Simultanfordeling','Sannsynlighetsfordelinger',race?'X og Y har simultanfordelingen i tabellen.':'X er bedriftens fortjeneste i prosent. Y er 1 ved høykonjunktur og 0 ved lavkonjunktur.',table(['X / Y',...ys],counts.map((row,i)=>[xs[i],...row.map(v=>f(v/100))])),parts,race?ref(v25,5,2):ref(h24,2,3));
    }
    function archiveNormal(){
      const m=r(68,82),s=r(8,12),a=m+s*r(1,2),b=m-s*r(1,2);
      return paper('Studentenes vekt','Normalfordeling','Anta at vekten til studentene er normalfordelt med forventning '+m+' kg og standardavvik '+s+' kg.',null,[
        Q('Hva er sannsynligheten for at en tilfeldig student veier over '+a+' kg?',1-normalCDF((a-m)/s),'P(X>a) = 1−Φ((a−μ)/σ)','z = ('+a+'−'+m+')/'+s+'. Les av høyre hale.','Standardiser grensen.',prob),
        Q('Hva er sannsynligheten for at studenten veier mindre enn '+b+' kg?',normalCDF((b-m)/s),'P(X<b) = Φ((b−μ)/σ)','z = ('+b+'−'+m+')/'+s+'. Les av venstre hale.','Standardiser grensen.',prob)],ref(v25,2,1));
    }
    function satisfaction(){
      const n=[16,25,36][r(0,2)],before=r(54,66),after=before+r(1,4),s=r(6,12),t=(after-before)/(s/root(n)),crit=critical(.10,n-1);
      return paper('Kundetilfredshet','Hypotesetesting','Før en produktendring var forventet kundetilfredshet '+before+' poeng. Bedriften undersøker om tilfredsheten har økt. Et tilfeldig utvalg etter endringen gir følgende tall. Anta normalfordelte skårer.',table(['Antall kunder','Gjennomsnitt','Utvalgsstandardavvik'],[[n,after,s]]),[
        Q('Sett opp hypotesene og beregn testobservatoren.',t,'T = (x̄−μ₀)/(s/√n)','H₀: μ ≤ '+before+', H₁: μ > '+before+'. T = ('+after+'−'+before+')/('+s+'/√'+n+') = '+f(t)+'.','Er σ kjent?'),
        choice('Hva blir konklusjonen ved 10 % signifikansnivå?', ['Data gir støtte for økt forventet tilfredshet.','Data gir utilstrekkelig støtte for økt forventet tilfredshet.'],t>crit?0:1,'Forkast når T > '+f(crit)+' ('+(n-1)+' frihetsgrader). Her er T = '+f(t)+'.','Testen er ensidig.')],ref(h25,6,2));
    }
    const week=(w,id,page)=>ref('ØKA120_oppgaver_uke'+w+'.pdf',id,page);
    function normalCase(type){
      const milk=type==='milk',coffee=type==='coffee',m=milk?1000:coffee?r(4,6)*100:r(85,112),s=milk?r(35,55):coffee?r(4,8):r(10,18);
      const unit=milk?'ml':coffee?'g':'sekunder',lo=m-r(4,9),hi=m+r(5,12);
      const c=(x,sd=s)=>normalCDF((x-m)/sd);
      const upper=(x,sd=s)=>Q('Hva er sannsynligheten for mer enn '+x+' '+unit+'?',1-c(x,sd),'1 − Φ((x−μ)/σ)','1 − Φ(('+x+'−'+m+')/'+sd+') = '+f(1-c(x,sd))+'.','Bruk høyre hale.',prob);
      const less=x=>Q('Hva er sannsynligheten for mindre enn '+x+' '+unit+'?',c(x),'Φ((x−μ)/σ)','Φ(('+x+'−'+m+')/'+s+') = '+f(c(x))+'.','Bruk venstre hale.',prob);
      const range=(a,b)=>Q('Hva er sannsynligheten for en verdi mellom '+a+' og '+b+' '+unit+'?',c(b)-c(a),'Φ((b−μ)/σ) − Φ((a−μ)/σ)','Standardiser begge grensene. Φ('+f((b-m)/s)+') − Φ('+f((a-m)/s)+') = '+f(c(b)-c(a))+'.','Trekk fra arealet under nedre grense.',prob);
      let fields;
      if(milk){fields=[less(lo),range(2*m-hi,hi),upper(hi,s/2)];fields[2].label='En ny tappemaskin har samme forventning og halvparten så stort standardavvik. '+fields[2].label;}
      else if(coffee){fields=[upper(hi),range(.99*m,1.01*m),less(lo)];fields[1].label='Hva er sannsynligheten for at vekten avviker mindre enn ±1 % fra '+m+' g?';}
      else fields=[upper(hi),range(lo,hi-2)];
      return paper(milk?'Tappemaskinen':coffee?'Kaffeposer':'Betjeningstid','Normalfordeling',(milk?'Et meieri fyller melkekartonger. Fyllvolumet er':coffee?'Vekten på en kaffepose er':'Tiden det tar å betjene en kunde er')+' normalfordelt med forventning '+m+' '+unit+' og standardavvik '+s+' '+unit+'.',null,fields,milk?week(46,2,'1–2'):coffee?ref(v26,4,2):week(42,4,2));
    }
    function cars(){
      const rows=Array.from({length:20},(_,i)=>[i+1,r(1,21),r(0,1),r(1,10)]);rows[0][3]=3;rows[1][3]=9;
      const n=rows.length,avg=j=>mean(rows.map(row=>row[j])),clean=avg(3),sd=root(ss(rows.map(row=>row[3]))/(n-1)),age=avg(1),share=avg(2),mu=r(9,12),p0=r(30,38)/100;
      const tests=[[clean,5,sd/root(n),'T','renheten er høyere enn 5',critical(.10,n-1),1],[age,mu,4/root(n),'Z','alderen er lavere enn '+mu+' år',-quantile(.9,normalCDF),-1],[share,p0,root(p0*(1-p0)/n),'Z','elbilandelen er høyere enn '+f(p0),quantile(.9,normalCDF),1]];
      const parts=tests.flatMap(([est,target,se,stat,claim,crit,dir])=>{const t=(est-target)/se;return [Q('Test om '+claim+'. Beregn testobservatoren.',t,stat+' = (estimat − verdi under H₀) / standardfeil','('+f(est)+' − '+f(target)+') / '+f(se)+' = '+f(t)+'.','Velg standardfeil for parameteren du tester.'),choice('Hva blir konklusjonen ved 10 % signifikansnivå?', ['Forkast H₀.','Ikke forkast H₀.'],dir*t>dir*crit?0:1,'Sammenlign '+f(t)+' med kritisk verdi '+f(crit)+'.','Bruk riktig hale.')];});
      return paper('Biler på en parkeringsplass','Hypotesetesting','Renhet måles fra 1 til 10. Elbil kodes 1 for ja og 0 for nei. Anta normalfordelt alder med kjent standardavvik 4 år. Bruk normaltilnærming for andelen.',table(['Bil','Alder','Elbil','Renhet'],rows),parts,week(43,1,'1–2'));
    }
    function companies(){
      const x=[2,3,5,4,6].map(i=>i+r(1,2)),base=r(2,6),slope=r(2,4),y=x.map((v,i)=>base+slope*v+[1,-1,2,-2,1][i]*r(1,2)),mx=mean(x),my=mean(y),xx=ss(x),yy=ss(y),xy=sum(x.map((v,i)=>(v-mx)*(y[i]-my))),b=xy/xx,a=my-b*mx,c=xy/root(xx*yy),pred=a+b*x[3];
      const field=(label,answer,formula,steps)=>Q(label,answer,formula,steps+' = '+f(answer)+'.','Bruk observasjonene i tabellen.');
      return paper('Ansatte og omsetning','Regresjon','Fem små bedrifter har registrert antall ansatte X og årlig omsetning Y i millioner kroner.',table(['Bedrift','Ansatte','Omsetning'],x.map((v,i)=>[i+1,v,y[i]])),[
        field('Beregn gjennomsnittlig antall ansatte.',mx,'x̄ = Σx/n',sum(x)+'/5'),field('Beregn gjennomsnittlig omsetning.',my,'ȳ = Σy/n',sum(y)+'/5'),field('Finn utvalgskovariansen.',xy/4,'sₓᵧ = Sₓᵧ/(n−1)',f(xy)+'/4'),field('Finn korrelasjonen.',c,'r = Sₓᵧ/√(Sₓₓ Sᵧᵧ)',f(xy)+'/√('+f(xx)+'·'+f(yy)+')'),field('Estimer stigningstallet.',b,'b₁ = Sₓᵧ/Sₓₓ',f(xy)+'/'+f(xx)),field('Estimer konstantleddet. Tolk estimatene.',a,'b₀ = ȳ − b₁x̄',f(my)+' − '+f(b)+'·'+f(mx)),field('Prediker omsetningen til bedrift 4.',pred,'ŷ = b₀ + b₁x',f(a)+' + '+f(b)+'·'+x[3]),field('Hva blir residualen for bedrift 4?',y[3]-pred,'e = y − ŷ',y[3]+' − '+f(pred)),field('Bestem forklaringsgraden.',c*c,'R² = r²',f(c)+'²')],week(44,2,'1–2'));
    }
    function profits(){
      const xs=[10,20,30,40],ys=[10,60,90],counts=ys.map(()=>xs.map(()=>r(1,6)));
      counts[2][3]+=100-sum(counts.flat());const probs=counts.map(row=>row.map(v=>v/100));
      const calc=fn=>sum(probs.flatMap((row,i)=>row.map((p,j)=>p*fn(xs[j],ys[i]))));
      const ex=calc(x=>x),ey=calc((x,y)=>y),vx=calc(x=>(x-ex)**2),vy=calc((x,y)=>(y-ey)**2),cov=calc((x,y)=>(x-ex)*(y-ey));
      const fields=[],field=(l,a,formula)=>fields.push(Q(l,a,formula,formula+' gir '+f(a)+'.','Bruk sannsynlighetene fra den samme tabellen.'));
      xs.forEach((x,j)=>field('Finn marginalen P(X='+x+').',sum(probs.map(row=>row[j])),'Summer kolonnen.'));ys.forEach((y,i)=>field('Finn marginalen P(Y='+y+').',sum(probs[i]),'Summer raden.'));
      field('Beregn forventet profitt for bedrift A.',ex,'E(X)=Σx·P(X=x)');field('Beregn variansen for A.',vx,'Var(X)=Σ(x−E(X))²·P(X=x)');field('Beregn forventet profitt for B.',ey,'E(Y)=Σy·P(Y=y)');field('Beregn variansen for B.',vy,'Var(Y)=Σ(y−E(Y))²·P(Y=y)');
      [...new Set(xs.flatMap(x=>ys.map(y=>x+y)))].sort((a,b)=>a-b).forEach(z=>field('Finn P(X+Y='+z+').',calc((x,y)=>Number(x+y===z)),'Summer cellene med X+Y='+z+'.'));field('Beregn forventningen til samlet profitt.',ex+ey,'E(X+Y)=E(X)+E(Y)');field('Beregn kovariansen.',cov,'Cov(X,Y)=E(XY)−E(X)E(Y)');field('Beregn korrelasjonen.',cov/root(vx*vy),'ρ=Cov(X,Y)/√(Var(X)Var(Y))');
      return paper('Profitt i to bedrifter','Sannsynlighetsfordelinger','To konkurrerende bedrifter har profitt X og Y målt i tusen dollar. Tabellen viser simultansannsynlighetene.',table(['Y / X',...xs],ys.map((y,i)=>[y,...probs[i].map(f)])),fields,week(44,1,1));
    }
    const exercises={ark42kunde:()=>normalCase('service'),ark43biler:cars,ark44profitt:profits,ark44bedrift:companies,ark45t:sectors,ark45kji:transport,ark45anova:campaigns,ark46melk:()=>normalCase('milk')};
    if(Object.hasOwn(exercises,mode)){
      const g=exercises[mode]();
      if(mode==='ark45kji'){g.source=week(45,2,2);const q=g.parts.splice(2,1)[0];g.parts[2].label='Testobservatoren er '+f(q.answer)+'. '+g.parts[2].label;}
      if(mode==='ark45anova'){g.parts[0]=choice('Hvorfor bruke variansanalyse når tre kampanjer sammenlignes?', ['Den samlede testen kontrollerer signifikansnivået.','Alle individuelle t-tester blir uavhengige.','Variansanalyse sammenligner bare standardavvik.'],0,'Flere parvise tester på samme nivå kan øke sannsynligheten for minst én feilaktig forkastelse.','Tenk på samlet sannsynlighet for type I-feil.');const within=mean(g.table.rows.map(row=>row[3]**2));g.parts[2].label='Variansen innad i gruppene er '+f(within)+'. Beregn F-observatoren.';}
      g.parts.forEach(p=>p.source=g.source);return [g];
    }
    if(mode==='historiskV26'){
      const coffee=normalCase('coffee'),svc=service();
      svc.parts.push(choice('Hvordan vil et mindre utvalg påvirke intervallet og testen, alt annet likt?', ['Bredere intervall og lavere teststyrke.','Smalere intervall og høyere teststyrke.','Samme bredde og teststyrke.'],0,'Et mindre utvalg gir høyere standardfeil.','Se på nevneren i s/√n.'));
      const reg=regression(r,true,false),rss=reg.parts[6].answer,variance=rss/4;reg.title='Markedsføring og omsetning';reg.intro=reg.intro.replace('X er bemannede timer, Y er dagsomsetning i tusen kroner.','Seks sportsbutikker har registrert månedlige markedsføringskostnader X i tusen kroner og omsetning Y i hundre tusen kroner.');reg.table.headers=['Butikk','Markedsføring (X)','Omsetning (Y)'];
      reg.parts[2].steps=reg.parts[2].steps.replace('tusen kr per time','hundre tusen kroner i omsetning per ekstra tusen kroner til markedsføring');
      reg.parts=[...reg.parts.slice(0,4),choice('Hvordan tolkes stigningstallet?', ['Endring i forventet Y når X øker med én enhet.','Forventet X når Y er null.','Andelen av variasjonen forklart av modellen.'],0,'Konstantleddet er forventet Y ved X = 0. Stigningstallet måles i Y-enheter per X-enhet.','Hold enhetene for X og Y fra hverandre.'),reg.parts[5],Q('Gitt RSS = '+f(rss)+', estimer feilvariansen.',variance,'σ̂² = RSS/(n−2)',f(rss)+'/4 = '+f(variance)+'.','Trekk fra antall estimerte parametre.'),...reg.parts.slice(7,10)];
      reg.source=ref(v26,6,3);reg.parts.forEach(p=>{delete p.follow;p.source=reg.source;});svc.parts.forEach(p=>p.source=svc.source);
      return [sectors(),transport(),campaigns(),coffee,svc,reg];
    }
    if(mode==='historiskH24')return [gaussian(),archiveJoint('h24'),transport(),poll(),archiveRegression('h24')];
    if(mode==='historiskV25')return [sectors(),archiveNormal(),weight(),archiveRegression('v25'),archiveJoint('v25')];
    if(mode==='historiskH25'){
      const groups=[sectors(),transport(),sales(),campaigns(),purchase(),satisfaction(),archiveRegression('h25')];
      const seller=groups[2];seller.intro=seller.intro.replace('en selger','en dørselger');
      seller.parts[1].steps=seller.parts[1].steps.replace('ordrer','salg');
      seller.parts[1].hint='Svar i antall salg.';
      return groups;
    }

    const chapter=[sectors,transport,campaigns],j=r(0,2);
    const ordinary=[chapter[j],gain,sales,chapter[(j+1)%3],purchase,service,fit];
    const resit=[chapter[j],chapter[(j+1)%3],weight,gaussian,service,fit];
    const mixed=[r(0,1)?purchase:gaussian,r(0,1)?gain:sales,poll,chapter[j],weight,fit];
    let forms=mode==='ordinary'?ordinary:mode==='resit'?resit:mode==='cap10'?[sectors,transport,campaigns,poll,weight,fit]:mode==='challenge'?[gain,weight,transport,campaigns,poll,fit]:mixed;
    if(mode==='weak'&&weakTopic){const focus={'Beskrivende statistikk':weight,Hypotesetesting:weight,Regresjon:fit,Estimering:poll,Normalfordeling:gaussian,Sannsynlighetsfordelinger:gain,'To grupper':sectors,Kjikvadrattest:transport,ANOVA:campaigns}[weakTopic];if(focus)forms=[focus,...forms.filter(fn=>fn!==focus).slice(0,4),focus];}
    return forms.map(fn=>fn());
  }

  // Preserve archived attempts while displaying the original letter groups in new papers.
  function sourceEdition(mode,seed,weak){
    const groups=makeCurrent(mode,seed,weak);
    const letters={
      historiskH24:['abcd','ababcd','abcd','abb','aabcef'],
      historiskV25:['abcd','ab','abbcc','abbcde','aaaaaabb'],
      historiskH25:['abcd','abcd','ab','abcd','ab','aa','aabcc efg'.replace(/ /g,'')],
      historiskV26:['abcd','abcd','abcd','abc','abcccd','abccdeffgg']
    }[mode];
    if(!letters)return groups;
    if(mode==='historiskH24'){
      const g=groups[4],corr=g.parts[3].answer,b=g.parts[4].answer;
      g.parts.splice(4,0,choice('Hva forteller korrelasjonskoeffisienten om forholdet mellom salget av de to produktene?', ['Høyere salg av Beta henger sammen med lavere salg av Alfa.','Høyere salg av Beta henger sammen med høyere salg av Alfa.'],corr<0?0:1,'Korrelasjonen er '+f(corr)+'. Fortegnet angir retningen.','Se på fortegnet.'));
      g.parts[6].label='Beregn konstantleddet i den enkle regresjonsmodellen.';
      g.parts.push(choice('Gi en tolkning av de estimerte koeffisientene.', ['Stigningstallet er endringen i forventet salg av Alfa per ekstra solgte Beta. Konstantleddet er modellens verdi ved null solgte Beta.','Stigningstallet viser salget av Beta når salget av Alfa er null.'],0,'Stigningstallet er '+f(b)+'. Tolk konstantleddet med forsiktighet utenfor de observerte verdiene.','Hvilket produkt er avhengig variabel?'));
      letters[4]='aabcdeef';
      const joint=groups[1],rows=joint.table.rows.map(row=>row.slice(1).map(v=>Number(String(v).replace(',','.'))));
      joint.table.headers.push('P(X=x)');joint.table.rows.forEach((row,i)=>row.push(f(sum(rows[i]))));joint.table.rows.push(['P(Y=y)',...rows[0].map((_,j)=>f(sum(rows.map(row=>row[j])))),'1']);
      [joint.parts[1],joint.parts[2]]=[joint.parts[2],joint.parts[1]];letters[1]='aabbcd';
    }
    if(mode==='historiskH25'||mode==='historiskV25'){
      const i=mode==='historiskH25'?6:3,g=groups[i];
      if(mode==='historiskH25'){
        g.parts.splice(5,0,choice('Gi en tolkning av de estimerte koeffisientene.', ['Stigningstallet angir forventet endring i salg, i tusen kroner, per ekstra innlegg. Konstantleddet angir forventet salg ved null innlegg.','Stigningstallet viser hvor mange innlegg som trengs per ekstra tusen kroner i salg.'],0,'X er antall innlegg og Y er salg i tusen kroner.','Bruk måleenhetene i tabellen.'));letters[i]='aabccdefg';
        const sale=groups[4];sale.source='Eksamen_OKA120_25H.pdf · oppgave 5 · PDF-side 2';
      }
    }
    groups.forEach((g,gi)=>{const codes=[...letters[gi]],seen={};
      g.parts.forEach((p,i)=>{const code=codes[i];if(!code)return;seen[code]=(seen[code]||0)+1;p.partId=code+(codes.filter(c=>c===code).length>1?'·'+seen[code]:'');p.source=g.source;});
    });
    return groups;
  }
  window.StatEngine={make:makeCurrent,sourceEdition,legacy:make,topics:['Hypotesetesting','Normalfordeling','Estimering','Regresjon','Sannsynlighetsfordelinger','To grupper','Kjikvadrattest','ANOVA'],math:{normalCDF,tCDF,chiCDF,fCDF,quantile}};
})();
