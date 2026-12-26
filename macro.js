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

const mocks=['A','B','C']
years.push(...mocks)
const label=y=>typeof y==='number'?'Vår '+y:'Øvingssett '+y
const model=y=>['2025','2024','2023'][mocks.indexOf(y)]
group('A',1,20,'Konjunkturer og regnskap',trueFalse,`Faktisk BNP går fra 960 til 990 og potensielt BNP fra 1 000 til 1 020. Økonomien er dermed i høykonjunktur.|Galt. Gapet går fra −4 % til −2,94 %. Vi har oppgang, men BNP er fremdeles under potensielt nivå.
En importert maskin til 12 øker isolert sett BNP med 12 når en norsk bedrift kjøper den.|Galt. I og Q øker begge med 12. Norsk verdiskaping ved eventuell montering må vurderes separat.
Når prisveksten faller fra 5 til 3 %, blir den gjennomsnittlige handlekurven billigere.|Galt. Prisnivået stiger fortsatt. En kurv til 100 koster først 105 og deretter 108,15.
En økning i offentlig kjøp gir alltid samme BNP-effekt som et like stort skattekutt.|Galt. Bare andelen c av skattekuttet brukes til konsum i første runde, mens hele kjøpet inngår i etterspørselen.`)
group('A',2,40,'Eksportfall og finanspolitikk','Y = C + I + G + X − Q, C = 30 + 0,75(Y − T), Q = 0,15Y. I = 60, G = 80, T = 80 og X = 90. Faste priser og ledig kapasitet. Bruk utgangspunktet i a–c. Fra d faller X med 20.',`Utled likevekten og beregn BNP.|Y = 30 + 0,75Y − 60 + 60 + 80 + 90 − 0,15Y. Dermed 0,40Y = 200 og Y = 500.
Beregn konsum og handelsbalanse. Kontroller BNP med etterspørselskomponentene.|C = 30 + 0,75 · 420 = 345. Q = 75 og NX = 15. Kontroll: 345 + 60 + 80 + 15 = 500.
Utled eksportmultiplikatoren. Hvorfor er den lavere enn i en lukket økonomi med samme konsumtilbøyelighet?|ΔY = 0,60ΔY + ΔX gir ΔY/ΔX = 2,5. Import lekker ut av hver inntektsrunde. Uten import er multiplikatoren 1/0,25 = 4.
Beregn ny produksjon og handelsbalanse før tiltak. Hvorfor endres balansen mindre enn eksporten?|ΔY = −20 · 2,5 = −50. Y = 450, Q = 67,5 og NX = 70 − 67,5 = 2,5. Redusert import demper fallet med 7,5.
Hvor mye må skatten kuttes for å gjenopprette BNP uten endret G? Sammenlign med å bruke G alene.|−0,75ΔT = 20 gir ΔT = −26,67. Med offentlige kjøp holder ΔG = 20. Begge gir Y = 500.
Staten krever ΔG = ΔT. Finn tiltaket som gjenoppretter BNP, og drøft handelsbalansen.|ΔG − 0,75ΔT = 20 gir ΔG = ΔT = 80. Budsjettbalansen står stille, men NX = 70 − 75 = −5. BNP er tilbake mens eksporten fortsatt er lav.`)
const framework='Start ved Y = Yⁿ og π = π* med faste inflasjonsforventninger. IS er fallende. PK: π = πᵉ + βg + zπ, der g = (Y − Yⁿ)/Yⁿ. RR: i = zi + d₁(π − π*) + d₂g. Alle helningskoeffisienter er positive.'
group('A',3,40,'Etterspørsel og kostnadssjokk',framework,`Tegn IS–RR og PK med felles BNP-akse. Utled helningen til RR etter innsetting av PK.|Sett PK inn i RR. Koeffisienten foran g er d₁β + d₂. Med Y på vannrett akse blir helningen (d₁β + d₂)/Yⁿ. Marker likevekten på IS–RR og trekk ned til PK.|base
Husholdningene blir mer forsiktige. Vis hva som skifter, og forklar virkningen på renta og ledigheten.|Lavere autonomt konsum flytter IS til venstre. Bevegelse ned langs RR og PK gir lavere rente, BNP og inflasjon. Arbeidsledigheten øker. Rentekuttet demper fallet.|down
Start på nytt. Importerte innsatsvarer blir dyrere. Vis effekten av høyere zπ i begge diagrammene.|PK flyttes opp. Ved gitt Y flyttes RR opp med d₁Δzπ. Langs IS stiger renta og produksjonen faller. Lavere aktivitet demper, men opphever ikke inflasjonsøkningen.|cost
Begge sjokk inntreffer samtidig. Hvilke fortegn er sikre? Forklar hvorfor rente og inflasjon kan være vanskelige å forutsi.|Begge trekker Y ned og ledigheten opp. Konsumfallet trekker rente og inflasjon ned, kostnadssjokket trekker dem opp. Netto avhenger av størrelsene og reaksjonskoeffisientene.`)
group('B',1,20,'Realrente og renteregel','i stiger fra 4 til 5 %. Forventet inflasjon går fra 3 til 2 %. Bruk tilnærmet realrente.',`Beregn realrenten før og etter. Hvorfor undervurderer endringen i nominell rente innstrammingen?|r ≈ i − πᵉ. Før: 1 %. Etter: 3 %. Realrenten øker med 2 prosentpoeng fordi forventet prisvekst også faller.
En husholdning har 2 millioner i flytende lån. Finn endringen i årlige nominelle rentekostnader ved fullt gjennomslag. Hvorfor brukes ikke realrenteendringen her?|2 000 000 · 0,01 = 20 000 kr før skatt. Banken beregner den nominelle betalingen. Realrenten sier noe om kostnaden i kjøpekraft.
Bruk i = 3 + 1,5(π − 2) + 0,5g med alle tall i prosent eller prosentpoeng. Hva blir i ved π = 4 og g = −2? Forklar målkonflikten.|i = 3 + 3 − 1 = 5 %. Inflasjonen tilsier høyere rente, mens lav aktivitet trekker i motsatt retning.`)
group('B',2,30,'Rentemultiplikatoren','Y = C + I. C = 100 + 0,6Y − 8r og I = 80 + 0,2Y − 12r. Mål r i prosentpoeng. Bruk r = 1 før og r = 3 etter endringen.',`Utled Y som funksjon av r. Hvorfor må summen av inntektskoeffisientene være mindre enn én for en stabil multiplikatorprosess?|0,2Y = 180 − 20r, altså Y = 900 − 100r. Andelen 0,8 sendes videre i hver runde. Ved minst én avtar ikke rundene.
Beregn endringen i Y. Skill mellom første etterspørselsfall og samlet virkning.|Y går fra 800 til 600. Direkte fall er −20 · 2 = −40. Multiplikator 5 gir −200 totalt, altså −160 utover første runde.
Fordel fallet på konsum og investeringer og kontroller summen.|ΔC = 0,6(−200) − 8 · 2 = −136. ΔI = 0,2(−200) − 12 · 2 = −64. Summen er −200.
Anta i stedet at investeringene er uavhengige av inntekten. Finn ny effekt av samme renteendring.|Sett inntektskoeffisienten i I lik null. ΔY = −40/(1 − 0,6) = −100. Uten induserte investeringer er multiplikatoren halvert.`)
group('B',3,30,'IS og Phillipskurven','Y = 900 − 100r, Yⁿ = 800. π = 2 + 0,4g, hvor g er produksjonsgapet i prosent. Forventet inflasjon er fast. Start med r = 1.',`Tegn IS med r loddrett. Finn to punkter, og forklar hvorfor økt rente gir bevegelse langs IS.|Ved r = 1 er Y = 800. Ved r = 2 er Y = 700. Høyere rente reduserer C og I uten at autonom etterspørsel endres.
Sentralbanken øker realrenta til 1,2 %. Beregn produksjonsgap og inflasjon. Vis bevegelsen på PK.|Y = 780. g = 100(780 − 800)/800 = −2,5 %. π = 2 − 1 = 1 %. Bevegelse ned langs uendret PK.
Etter renteøkningen stiger autonome investeringer med 4. Bruk multiplikatoren fra opprinnelig modell i oppgave 2. Hva skjer med IS og PK?|IS flyttes 5 · 4 = 20 til høyre. Y = 800, g = 0 og π = 2 %. PK ligger fast, men punktet flyttes tilbake.`)
group('B',4,20,'Valutakurskanalen','Norsk rente øker relativt til utenlandsk rente. EUR går fra 12,00 til 11,40 NOK. Hold utenlandske priser faste.',`Hvor mye faller kursen i prosent? Hva koster en maskin til 50 000 euro før og etter?|Kursen faller 0,60/12 = 5 %. Krona styrker seg. Maskinen går fra 600 000 til 570 000 kr.
Forklar både den direkte og den indirekte virkningen på inflasjonen. Hvorfor kan effekten komme med forsinkelse?|Billigere import trekker konsumprisene direkte ned. Svakere konkurranseevne demper nettoeksport, aktivitet og lønnspress. Valutasikring, kontrakter og endrede marginer kan forsinke gjennomslaget.`)
group('C',1,15,'Påstander om realøkonomien',trueFalse,`Nominelt BNP stiger med 8 % og BNP-deflatoren med 5 %. Reelt BNP har da økt med nøyaktig 3 %.|Galt. 1,08/1,05 − 1 = 2,86 %. Differansen er en tilnærming.
En person uten jobb som slutter å søke, kan bidra til at målt ledighet faller uten at sysselsettingen øker.|Riktig. Hvis personen går ut av arbeidsstyrken, faller både teller og nevner. Fra 10/100 til 9/99 faller ledigheten fra 10 til 9,09 %.
Et offentlig underskudd betyr nødvendigvis handelsunderskudd.|Galt. NX = (S privat − I) + (T − G) i den enkle modellen. Privat spareoverskudd kan være større enn offentlig underskudd.`)
group('C',2,15,'Sparing og nasjonalregnskap','C = 720, I = 260, G = 310, X = 390, Q = 330 og nettoskatt T = 280. Se bort fra inntekter og overføringer fra utlandet.',`Beregn BNP og innenlandsk anvendelse. Forklar forskjellen.|Y = 720 + 260 + 310 + 390 − 330 = 1 350. Innenlandsk anvendelse er 1 290. Forskjellen er nettoeksport på 60.
Finn privat, offentlig og samlet sparing.|Privat: 1 350 − 280 − 720 = 350. Offentlig: 280 − 310 = −30. Samlet: 320.
Kontroller at spareoverskuddet stemmer med handelsbalansen.|S − I = 320 − 260 = 60 = X − Q. Privat sektor har et overskudd på 90 som mer enn dekker offentlig underskudd på 30.`)
group('C',3,30,'Investeringer og stabilisering','Lukket økonomi. Y = C + I + G. C = 50 + 0,6(Y − T) − 5r, I = 40 + 0,2Y. G = 70, T = 50, r = 2. Bruk prosentpoeng for r.',`Utled likevekten. Finn Y, C og I.|0,2Y = 50 − 30 − 10 + 40 + 70 = 120. Y = 600, C = 370 og I = 160. Kontroll: 370 + 160 + 70 = 600.
Den autonome delen av investeringene faller med 12. Finn nytt Y og samlet investeringsfall.|ΔY = −12/0,2 = −60. Ny Y = 540. ΔI = −12 + 0,2(−60) = −24. Halve fallet skyldes lavere aktivitet.
Hvor mye må renta settes ned alene for å nøytralisere sjokket? Anta at r ikke kan gå under null. Hva blir restgapet?|−5Δr = 12 krever Δr = −2,4 prosentpoeng. Fra 2 kan r bare falle med 2. Gjenstående direkte etterspørselsfall er 2, og Y ligger 10 under opprinnelig nivå.
Staten dekker restgapet med en skattefinansiert økning i G. Finn ΔG og forklar virkningen på konsum.|Med ΔG = ΔT blir nettoimpulsen 0,4ΔG = 2. G og T øker med 5. Fra situasjonen med r = 0 og Y = 590 øker C med 0,6(10 − 5) = 3.`)
group('C',4,40,'Arbeidsmarked og pengepolitikk',framework+' Se på hvert sjokk separat med mindre noe annet er oppgitt.',`Bedriftene forventer økt lønnsomhet. Tegn virkningen av økte autonome investeringer på Y, i og π.|IS flyttes til høyre. Rente og BNP stiger langs RR. Høyere sysselsetting gir mer lønnspress og høyere inflasjon langs PK. Renteøkningen demper oppgangen.|up
Vis hva som skjer hvis sentralbanken i stedet øker zi uventet. Hvilken kurve flytter seg først?|RR flyttes opp. Langs IS går renta opp og BNP ned. Inflasjonen faller langs PK, og ledigheten øker. Dette er et skift i regelen, ikke en reaksjon på høyere BNP.
Lønnsveksten blir høyere ved enhver gitt ledighet uten økt produktivitet. Forklar og tegn virkningene.|Økte enhetskostnader kan modelleres som høyere zπ. PK og RR flyttes opp. Produksjonen synker og inflasjonen stiger. Ledigheten øker.|cost
Etter lønnssjokket vil myndighetene stabilisere BNP helt ved hjelp av økt G. Drøft hva som skjer med inflasjonen sammenlignet med uten tiltak.|Økt G flytter IS til høyre. Ved g = 0 er π = πᵉ + zπ. Uten tiltak var g negativt og dempet prisveksten. Full BNP-stabilisering gir dermed høyere inflasjon og høyere rente enn uten tiltak.
Anta β = 0,5, forventet inflasjon 2 % og et positivt kostnadssjokk på 1 prosentpoeng. Hvilket produksjonsgap gir inflasjon på 2 %? Tolk svaret.|0 = 0,5g + 0,01 gir g = −0,02, altså −2 %. Ved Yⁿ = 1 000 må Y være 980. Full prisstabilisering krever lavere aktivitet på kort sikt.`)
const topics={
'Nasjonalregnskap og konjunkturer':[
['BNP går fra 950 til 990. Potensielt BNP går fra 1 000 til 1 050. Er økonomien i oppgang?','Nei. Gapet går fra −5 % til −5,71 %. Produksjonen øker, men saktere enn kapasiteten.'],
['Et importert produkt kjøpes for 80 og selges til husholdninger for 110. Hvor mye øker BNP? Se bort fra avgifter og andre innsatsvarer.','C øker med 110 og Q med 80. Norsk verdiskaping er handelsmarginen på 30.'],
['S privat er 150, I er 100 og G − T er 70. Finn NX.','NX = 150 − 100 − 70 = −20. Landet bruker mer enn det produserer.'],
['Varer til 40 produseres i år, men selges neste år. Når teller de i BNP?','I år øker lagerinvesteringene med 40. Neste år motvirkes salget av lagernedgang, gitt samme verdi.']],
'Keynes og finanspolitikk':[
['C = 20 + 0,8(Y − T), I = 30, G = T = 50. Finn Y i en lukket økonomi.','Y = 60 + 0,8Y gir Y = 300. Kontroll: C = 220.'],
['c = 0,8 og a = 0,2. X faller med 16. Finn ΔY og ΔNX.','ΔY = −16/0,4 = −40. Importen faller med 8 og ΔNX = −8.'],
['Hvorfor flytter et fall i c og et fall i zC etterspørselslinjen forskjellig?','Med disponibel inntekt på vannrett akse endrer c helningen. Et fall i zC flytter linjen parallelt ned.'],
['c = 0,75, a = 0,25. Finn ΔY når G og T begge øker med 20.','Netto impuls er 20 − 15 = 5. Multipliser med 1/0,5 = 2. BNP øker med 10.'],
['Med proporsjonal skatt T = 0,25Y og c = 0,8, hva blir multiplikatoren i en lukket økonomi med gitt I?','1/[1 − 0,8(1 − 0,25)] = 2,5. Uten skatt er den 5. Skatten demper inntektsrundene.']],
'Arbeidsmarked og priser':[
['Arbeidsstyrken er 500 og 470 er i jobb. Ti ledige slutter å søke. Beregn ny ledighetsrate.','Før: 30/500 = 6 %. Etter: 20/490 = 4,08 %. Antall i jobb er uendret.'],
['Nominell lønn øker 5 % og prisene 4 %. Hva skjer med reallønnen?','1,05/1,04 − 1 ≈ 0,96 %. Kjøpekraften øker.'],
['Lønn og produktivitet øker begge 4 %. Må dette gi et kostnadssjokk?','Nei. Lønn per produsert enhet er uendret siden 1,04/1,04 = 1.'],
['Hvorfor kan inflasjonen stige selv om arbeidsledigheten øker?','Et negativt tilbudssjokk flytter PK opp. Dyrere innsatsvarer presser prisene opp mens produksjon og sysselsetting faller.']],
'IS–RR–PK og stabilisering':[
['Renta og BNP faller samtidig. Er et isolert pengepolitisk sjokk en god forklaring?','Nei. En rentelettelse alene ville økt BNP langs IS. Et negativt etterspørselssjokk flytter IS til venstre og kan senke begge.'],
['PK: π = 2 + 0,6g + z. g = −2 og π = 3, alle tall i prosent eller prosentpoeng. Finn z.','3 = 2 − 1,2 + z. Kostnadssjokket er 2,2 prosentpoeng.'],
['Når gir økt G et skift i RR i standardmodellen med uendret PK og renteregel?','Det gir ikke et skift. IS flyttes til høyre og økonomien beveger seg opp langs RR.'],
['RR reagerer med 1,5 på inflasjon og 0,4 på gapet. PK har helning 0,6. Hvor mye endres i når gapet øker ett prosentpoeng langs RR?','1,5 · 0,6 + 0,4 = 1,3 prosentpoeng. Ta med både den indirekte og direkte virkningen.'],
['Hvordan skiller du grafisk et negativt etterspørselssjokk fra et positivt kostnadssjokk når BNP faller i begge tilfeller?','Det første flytter IS til venstre og gir lavere inflasjon langs PK. Det andre flytter PK og RR opp og gir høyere inflasjon.']],
'Penger, rente og valuta':[
['i faller 0,5 prosentpoeng mens forventet inflasjon faller 1,5. Er realrenta lavere?','Nei. Δr ≈ −0,5 − (−1,5) = +1 prosentpoeng.'],
['En eksportør mottar 200 000 euro. Kursen går fra 11 til 12 NOK per euro. Finn virkningen uten sikring.','Inntekten stiger fra 2,2 til 2,4 millioner kroner. Krona har svekket seg.'],
['Pengemengden øker 6 %, omløpshastigheten er fast og realproduksjonen øker 2 %. Finn prisveksten fra MV = PY.','1,06/1,02 − 1 ≈ 3,92 %. Dette er betinget av uendret omløpshastighet.'],
['Hvorfor kan en renteøkning dempe inflasjonen før ledigheten rekker å stige?','Hvis krona styrkes, kan importprisene falle direkte. Etterspørselskanalen via aktivitet og lønn tar ofte lengre tid.']]
}
const extra=Object.values(topics).flat()
const nav={practice:'Øvingsoppgaver',exams:'Eksamensoppgaver',errors:'Feilbank',progress:'Progresjon',cards:'Flashcards',graphs:'Lag grafer',formulas:'Formelark',library:'Pensumbank',history:'Eksamensanalyse',sources:'Kildeoversikt'}
const state=JSON.parse(localStorage.getItem('macro.v1')||'{}'),save=()=>localStorage.setItem('macro.v1',JSON.stringify(state))
const status=b=>state[b.id]?.mark,summary=(arr=bank)=>({solved:arr.filter(status).length,correct:arr.filter(b=>status(b)==='ok').length})
const link=(p,t,c='action')=>'<a class="'+c+'" href="#macro-'+p+'">'+t+'</a>'
const row=b=>link('task?'+b.id,b.year+' · '+b.part+' · '+b.title+' '+({ok:'✓',retry:'· Øv igjen'}[status(b)]||''),'mrow')
const groupNo=t=>String(t.part).match(/^\d+/)[0]
const hasAnswer=t=>!!state[t.id]?.text?.trim()
const fmtPoints=n=>n.toLocaleString('nb-NO',{maximumFractionDigits:2})
function evaluateSet(tasks){
 const groups=[...new Set(tasks.map(groupNo))].map(no=>{
  const parts=tasks.filter(t=>groupNo(t)===no),max=parts[0].weight
  const earned=parts.reduce((sum,t)=>sum+(hasAnswer(t)?state[t.id].credit||0:0),0)*max/(100*parts.length)
  return {no,parts,max,earned}
 })
 const points=Math.round(groups.reduce((s,g)=>s+g.earned,0)*1e8)/1e8
 const answered=tasks.filter(hasAnswer)
 const pending=answered.filter(t=>state[t.id].credit==null)
 const grade=answered.length||state['submitted'+tasks[0].year]?pending.length?'':window.trainingGrade(points,100):''
 return {groups,points,grade,answered,pending}
}
function resultLink(tasks){
 const r=evaluateSet(tasks)
 return link('progress?'+tasks[0].year,r.grade||'Rett svar og se karakter','action')
}
// Hver rad er en liste over delmomenter. Tall i samme gruppe er alternative svar.
const lowerText=s=>s.toLowerCase().normalize('NFKC').replace(/[−–—]/g,'-').replace(/(\d),(?=\d)/g,'$1.').replace(/(\d) (?=\d{3}(?!\d))/g,'$1').replace(/\s+/g,' ').trim()
const concept=(title,re)=>[title,s=>re.test(s)]
const up='øk|stig|går opp|høyere|voks|oppgang|opp(?!gave)|tiltar|heve|løft|større'
const down='kutt|fall|synk|lavere|redus|reduser|lavere|mindre|ned|demp|avtar|svekk|går ned|brems'
function direction(name,variable,verb){
 const v='(?:'+variable+')',d='(?:'+verb+')'
 return [name,s=>s.replace(/lavere rente, bnp og inflasjon/g,'lavere rente, lavere bnp, lavere inflasjon').split(/[,;.!?]|\bmen\b/).some(p=>!/\b(ikke|aldri|ingen)\b/.test(p)&&new RegExp(v+'.{0,27}?'+d+'|'+d+'.{0,19}?'+v).test(p))]
}
const yDown=direction('Lavere produksjon','bnp|produksjon|aktivitet|\\by\\b',down)
const yUp=direction('Økt produksjon','bnp|produksjon|aktivitet|\\by\\b',up)
const iUp=direction('Økt rente','rent|\\bi\\b',up)
const iDown=direction('Lavere rente','rent|\\bi\\b',down+'|kutt')
const pUp=direction('Økt inflasjon','inflasjonsøk|inflasjon|prisvekst|prispress|π',up+'|inflasjonsøk')
const pDown=direction('Lavere inflasjon','inflasjon|prisvekst|prisstigning|prispress|π',down)
const left=direction('IS mot venstre','\\bis\\b','venstre|innover')
const right=direction('IS mot høyre','\\bis\\b','høyre|utover|til høyre')
const labour=concept('Arbeidsmarkedet',/ledig|arbeids|syssels|lønn/)
const goods=concept('Varemarkedet',/produksjonen dekker|varemarked|likevekt|samlet etterspørsel/)
const spending=concept('Konsum og investeringer',/konsum|forbruk|investering/)
const leak=concept('Importlekkasje',/import|utland|lekkasje|\bq\b/)
const multiplier=concept('Multiplikatorvirkning',/multiplik|rund|forsterk|ringvirk|induser|igjen|videre/)
const gap=concept('Produksjonsgap',/produksjonsgap|bnp-gap|potensiel|kapasitet|y\s*-\s*y|output.?gap/)
const inflation=concept('Prisvekst',/inflasjon|prisvekst|prispress|π|prisnivå/)
const stronger=direction('Sterkere krone','kron','styrk|sterk|appresier')
const IS=[goods,concept('Negativ sammenheng mellom rente og aktivitet',/negativ|fallende|øker realrenta|omvendt|motsatt|høyere rente.*lavere|økt rente.*reduser|renta.*opp.*ned/),spending]
const PK=[concept('Positiv sammenheng',/positiv|stigende|stiger|øker|høyere/),labour,inflation]
const rrChecks=[inflation,gap,concept('Rentereaksjon',/rente|sentralbank|styrings|norges bank|i\s*=/)]
const demandFall=[left,yDown,iDown,pDown,labour]
const costShock=[direction('PK opp','pk|phillips','opp|høyere'),direction('RR opp','rr|renteregel','opp|høyere'),yDown,pUp,iUp]
const expansion=[right,yUp,iUp,pUp]
const balance=concept('Statsbudsjett og nasjonalregnskap',/statsbudsjett|hele økonomien|samlet.*aktivitet|verdiskaping|økonomien som helhet/)
const tax=concept('Skatt og disponibel inntekt',/skatt|disponibel|Δt|δt|c1.*t/)
const denominator=concept('Multiplikatorens nevner',/1\s*-\s*(c\s*1?\s*-\s*b\s*1?|b\s*1?\s*-\s*c\s*1?|\(\s*c1\s*\+\s*b1)/)
const formula=concept('Autonome ledd',/zc|z_c|zi|z_i|autonom/)
const expenditure=concept('Etterspørselskomponenter',/konsum|forbruk|investering|offentlig|import|eksport/)
const truth=correct=>[correct?'Riktig påstand':'Gal påstand',s=> (correct?/^(riktig|sant|korrekt|stemmer|ja|enig|rett|sann)(?![a-zæøå])|^påstanden (er (riktig|sann|korrekt)|stemmer)/:/^(feil|galt|gal|uriktig|usant|usann|nei|uenig|ikke (riktig|sant)|stemmer ikke)(?![a-zæøå])|^påstanden (er (feil|gal|usann|ikke riktig)|stemmer ikke)/).test(s)&&!(correct&&/^stemmer ikke/.test(s))]
const T=truth(true),F=truth(false)
const m={
'2025-1a':[F,concept('Vekst i faktisk BNP relativt til potensielt',/faktisk.*(raskere|mer|høyere|fortere).*potensiel|potensiel.*(tregere|saktere|mindre).*faktisk|gap.*(lukk|øker)/)],
'2025-1b':[T,leak,concept('Kjøp eller økt aktivitet',/maskin|kjøp|utstyr|aktivitet|etterspørsel|inntekt/)],
'2025-1c':[F,balance],'2025-1d':[T,concept('Gitt utenfor modellen',/utenfra|utenfor|gitt|bestemme.*endogen|fastsatt/)],'2025-1e':[T,1000,concept('Eksport minus import',/x\s*-\s*q|eksport.*(minus|-).*import|3000\s*-\s*2000/)],
'2025-2a':[goods,tax,leak,concept('Klassifisering',/endogen.*eksogen|bestemmes|modellen|gitt|eksogen.*endogen/)],
'2025-2b':[yDown,leak,multiplier,concept('Eksportmultiplikator',/1\s*-\s*c\s*\+\s*a/)],
'2025-2c':[110,76,22],'2025-2d':[-6],'2025-2e':[[105,-5],[-7,-1]],'2025-2f':[[115,5],[-7,-1]],'2025-2g':[-8,concept('Uendret BNP',/utlign|uendret|oppveier|110|samme bnp/),leak,concept('Målkonflikt',/ledig|syssels|underskudd|svekk|forverr/)],
'2025-3a':IS,'2025-3b':PK,'2025-3c':rrChecks,'2025-3d':demandFall,
'2024-1a':[2,concept('Tidshorisont',/over tid|lang sikt|mellomlang/),labour],
'2024-1b':[iUp,spending,yDown,multiplier],
'2024-2a':[concept('Endogene størrelser',/endogen|modellen bestemmer/),concept('Y, C og I',/\by\b.*\bc\b.*\bi\b|konsum.*invester/),concept('Eksogen rente',/rent|eksogen.*\br\b/)],
'2024-2b':[spending,concept('Inntektseffekt',/ekstra|positiv|inntekt|øk/),concept('Renteeffekt',/rente|c2|b2/)],
'2024-2c':[denominator,formula,concept('Rentekoeffisienter',/c2.*b2|b2.*c2/),concept('Tilvekstform',/δ|endring|tilvekst/)],
'2024-2d':[5,-4.5],'2024-3a':IS,'2024-3b':PK,'2024-3c':[yDown,pDown,concept('Bevegelse langs kurvene',/langs|ligger fast|uendre|ikke skift/)],
'2024-4':[stronger,leak,yDown,pDown],
'2023-1a':[F,balance],'2023-1b':[T,stronger,spending],'2023-1c':[F,labour,concept('Svakere prispress',/lavere|svakere|dempe|svekk|reduser|faller/)],
'2023-2a':[5000],'2023-2b':[[.5,50]],'2023-2c':[700],'2023-2d':[concept('Lavkonjunktur',/lavkonjunktur|negativ.*gap|under potensiel/),[500,-500,-9.09,-.0909]],
'2023-3a':[formula,tax,concept('Marginal konsumtilbøyelighet',/andel|tilbøyelighet|c1/),concept('Realrente',/rente|c2/)],
'2023-3b':[yUp,spending,multiplier],'2023-3c':[tax,spending,concept('Innstramming',/reduser|dempe|fall|kutt|lavere/)],
'2023-3d':[denominator,formula,tax,concept('Rente og offentlig kjøp',/c2.*g|g.*c2/)],
'2023-3e':[denominator,formula,concept('Endringer',/δ|delta/),tax],
'2023-3f':[1000],'2023-3g':[2],'2023-4a':rrChecks,'2023-4b':demandFall,'2023-4c':costShock,'2023-4d':expansion,
'A-1a':[F,concept('Fortsatt negativt gap',/negativ|under potensiel|lavkonjunktur|-2.94/)],
'A-1b':[F,leak,concept('Investering og import utlignes',/begge|utlign|null|oppvei|kanseller|like mye/)],
'A-1c':[F,concept('Fortsatt stigende prisnivå',/fortsatt|stiger|dyrere|øker|positiv/)],
'A-1d':[F,concept('Marginal konsumtilbøyelighet',/andel|tilbøyelighet|sparing|deler av/)],
'A-2a':[500,concept('Utledning',/0?\.4[0 ]*y|200\s*\/|0\.6y/)],'A-2b':[345,15,500],
'A-2c':[2.5,4,leak],'A-2d':[450,2.5,leak],'A-2e':[[26.67,-26.67],20],'A-2f':[80,-5],
'A-3a':[concept('Helning',/d1.*(β|beta).*d2|d2.*d1/),concept('Diagrammer',/is.*rr|pk|phillips/)],
'A-3b':demandFall,'A-3c':costShock,'A-3d':[yDown,labour,concept('Tvetydig effekt',/avheng|usikk|uklar|ubestemt|motsatt|tvetyd/)],
'B-1a':[1,3,2,concept('Forventningskanalen',/forvent|prisvekst|inflasjon/)],'B-1b':[20000,concept('Nominell betaling',/nominell|faktisk betaling/)],'B-1c':[5,inflation,concept('Lav aktivitet',/lav|negativ|motsatt|ned/)],
'B-2a':[900,-100,concept('Stabilitet',/avta|dempe|mindre|konverg|rund/)],'B-2b':[-200,-40],'B-2c':[-136,-64,-200],'B-2d':[-100,multiplier],
'B-3a':[800,700,concept('Bevegelse langs IS',/langs|uendret|uten at|ikke skift/)],'B-3b':[780,-2.5,1,concept('PK',/langs|pk|phillips/)],'B-3c':[20,800,2,right],
'B-4a':[[5,-5],600000,570000],'B-4b':[leak,concept('Indirekte kanal',/aktivitet|nettoeksport|lønn|etterspørsel/),concept('Forsinkelse',/kontrakt|avtale|sikring|margin|treg/)],
'C-1a':[F,2.86],'C-1b':[T,concept('Arbeidsstyrken',/arbeidsstyrk|nevner|søker/)],'C-1c':[F,concept('Privat spareoverskudd',/privat.*spar|spar.*privat/)],
'C-2a':[1350,1290,60],'C-2b':[350,-30,320],'C-2c':[60,concept('Sparing minus investering',/320\s*-\s*260|s\s*-\s*i|spareoverskudd/)],
'C-3a':[600,370,160],'C-3b':[[-60,540],-24],'C-3c':[[2.4,-2.4],[-10,10,590]],'C-3d':[5,3],
'C-4a':expansion,'C-4b':[direction('RR opp','rr|renteregel','opp|høyere'),iUp,yDown,pDown],'C-4c':[...costShock.slice(0,4),labour],
'C-4d':[right,pUp,concept('Stabilisert produksjon',/gap|potensiel|normal|stabilis|tilbake/)],'C-4e':[[-2,-.02],concept('Tolkning',/under|lavere|lavkonjunktur|980/)]
}

function readValues(s){
 const values=[]
 for(const line of s.split(/[\n;]|\.\s+|,\s+|\s+(?=[a-z]+\s*=)|\s+og\s+/)){
  const tail=line.split('=').reverse().find(x=>/\d/.test(x))||''
  if(/^-?\s*\d+\s+[-+]\s*\d+r/.test(tail))values.push(-Number(tail.match(/(\d+)r/)[1]))
  const matches=[...tail.matchAll(/(?<![\d.a-z])([+-]?\s*\d+(?:\.\d+)?)(?![\d]|[a-z])/g)]
  for(const hit of matches){
   let val=Number(hit[1].replace(/\s/g,''))
   const prefix=tail.slice(0,hit.index)
   if(val>0&&/(underskudd|fall|synker|nedgang|reduksjon|reduseres|svekkelse|faller|minus)( på| med| er)?\s*$/.test(prefix))val=-val
   if(Number.isFinite(val))values.push(val)
  }
 }
 return values
}
function localGrade(t,raw){
 const s=lowerText(raw),rules=m[t.id],values=readValues(s)
 if(!s)return {score:0,note:'Ubesvart'}
 const misses=[],hits=[]
 for(const r of rules){
  const num=typeof r==='number'||typeof r[0]==='number'
  const options=num?[r].flat():[]
  const label=num?'Tallverdi '+options.map(fmtPoints).join(' eller '):r[0]
  let pool=values
  if(num&&t.id==='2025-2c'){
   const field={110:'y|bnp',76:'c|konsum',22:'q|import'}[r]
   const found=s.match(new RegExp('(?:^|[^a-z])(?:'+field+')(?:en|et)?\\s*(?:=|:|er)\\s*(-?\\d+(?:\\.\\d+)?)(?=\\s*(?:[,;]|\\.(?!\\d)|$|og |[a-z]+\\s*=))'))
   if(found)pool=[Number(found[1])]
  }
  const ok=num?options.some(n=>pool.some(v=>Math.abs(n-v)<0.00501)):r[1](s)
  ;(ok?hits:misses).push(label)
 }
 const same=s===lowerText(t.a)
 let score=same?100:Math.round(4*hits.length/rules.length)*25
 if(!same&&misses.length)score=Math.min(75,score)
 if([T,F].includes(rules[0])&&misses.includes(rules[0][0]))score=Math.min(score,50)
 if(!same&&rules.length===1&&typeof rules[0]==='number'&&values.length>1&&Math.abs(values.at(-1)-rules[0])>.00501)score=0
 return {score,note:same?'Svaret samsvarer med løsningsforslaget.':(hits.length?'Gjenkjent: '+hits.join(' · ')+'. ':'')+(misses.length?'Sjekk: '+misses.join(' · ')+'.':'Kontroller resonnement og fortegn mot fasiten.')}
}
function autoScore(tasks){
 for(const t of tasks){
  if(!hasAnswer(t))continue
  const item=state[t.id],r=localGrade(t,item.text)
  item.local=r
  if(item.credit==null){item.credit=r.score;item.mark=r.score===100?'ok':'retry'}
 }
 save()
}
function assessment(out,tasks){
 const year=tasks[0].year
 autoScore(tasks)
 const report=evaluateSet(tasks)
 out.innerHTML=link('exams','← Alle eksamener')+'<h2>'+label(year)+'</h2><section class="card" aria-live="polite" id="resultBox"></section>'+
 '<details><summary>Slik beregnes karakteren</summary><p>Vurder både konklusjon, metode og begrunnelse. Gi 100 % for et fullstendig svar, 75 % for riktig metode med en liten feil, 50 % for en delvis riktig løsning, 25 % for en relevant start og 0 % for feil svar. Ved grafoppgaver bør du også sjekke aksene, skiftene og ny likevekt.</p><p>Deloppgaver i samme hovedoppgave teller likt. Ubesvarte gir null. Dette er en treningskarakter basert på lokal retting og eventuelle egne endringer. Sensor kan vekte og vurdere annerledes.</p><p>A ≥ 85 % · B ≥ 75 % · C ≥ 60 % · D ≥ 50 % · E ≥ 40 % · F under 40 %</p></details>'+
 report.groups.map(g=>'<section class="card"><h2>'+g.no+' · '+g.parts[0].title+'</h2><strong id="score'+g.no+'"></strong>'+g.parts.map(t=>{
 const item=state[t.id]||{}
 return '<details data-part="'+t.id+'"><summary>'+t.part+' · <span class="rating"></span></summary><p class="model">'+t.context+'</p><h3>'+t.q+'</h3><b>Ditt svar</b><p class="studentText" style="white-space:pre-wrap;overflow-wrap:anywhere"></p><b>Løsningsforslag</b><p>'+t.a+'</p>'+
 (hasAnswer(t)?'<label>Uttelling for '+t.part+' <select data-credit="'+t.id+'"><option value="">Bruk automatisk retting</option>'+[0,25,50,75,100].map(n=>'<option value="'+n+'" '+(item.credit===n?'selected':'')+'>'+n+' %</option>').join('')+'</select></label> <button type="button" data-next>Neste uvurderte</button> ':'')+link('task?'+t.id,'Åpne oppgave')+'</details>'
 }).join('')+'</section>').join('')+'<div id="bottomGrade" aria-live="polite"></div><button id="reviewNext">Neste uvurderte svar ↓</button>'
 const node=t=>out.querySelector('[data-part="'+t.id+'"]')
 const next=out.querySelector('#reviewNext')
 function update(){
  const r=evaluateSet(tasks)
  const heading=r.grade||(!r.answered.length?'Ingen svar ennå':r.pending.length+' svar gjenstår å vurdere')
  const text='<h2>'+heading+'</h2><p>'+fmtPoints(r.points)+' av 100 poeng · '+r.answered.length+' av '+tasks.length+' besvart · '+(tasks.length-r.answered.length)+' ubesvart</p>'
  out.querySelector('#resultBox').innerHTML=text+'<progress aria-label="Poeng" max="100" value="'+r.points+'"></progress><p>Svarene rettes i nettleseren. Ubesvarte teller som null. Regler for tall og faguttrykk kan feiltolke fritekst, mellomregninger og grafer. Sjekk begrunnelsen og juster delpoeng ved behov.</p>'
  out.querySelector('#bottomGrade').innerHTML=text
  next.hidden=!r.pending.length;out.querySelectorAll('[data-next]').forEach(e=>e.hidden=!r.pending.length)
  for(const g of r.groups){
   out.querySelector('#score'+g.no).textContent=fmtPoints(g.earned)+' av '+g.max+' poeng'
   for(const t of g.parts){
    const n=state[t.id]?.credit
    node(t).querySelector('.rating').textContent=!hasAnswer(t)?'Ubesvart · 0 poeng':n==null?'Vurder svar':n+' % · '+fmtPoints(n*g.max/(100*g.parts.length))+' poeng'
   }
  }
 }
 for(const t of tasks){
  const box=node(t)
  box.querySelector('.studentText').textContent=state[t.id]?.text||'Ubesvart'
  const select=box.querySelector('[data-credit]')
  if(select)select.onchange=()=>{
   const item=state[t.id]
   if(select.value===''){item.credit=item.local.score;item.mark=item.credit===100?'ok':'retry';select.value=item.credit}
   else{item.credit=Number(select.value);item.mark=item.credit===100?'ok':'retry'}
   save();update()
  }
 }
 out.querySelectorAll('[data-next]').forEach(e=>e.onclick=()=>next.click())
 next.onclick=()=>{
  const t=evaluateSet(tasks).pending[0]
  if(t){node(t).open=true;node(t).scrollIntoView({block:'start'})}
 }
 for(const t of report.answered){
  const item=state[t.id],note=document.createElement('p')
  note.className='model'
  note.textContent='Automatisk forslag · '+item.local.score+' %\n'+item.local.note
  node(t).querySelector('.studentText').after(note)
 }
 const first=report.answered.find(t=>state[t.id].credit<100);if(first)node(first).open=true
 update()
}
const fraction=(a,b)=>'<span class="fraction"><span>'+a+'</span><span>'+b+'</span></span>'
const eq=(number,formula)=>'<div class="eq">'+(number?'('+number+')　':'')+formula+'</div>'
const gapTerm='('+fraction('Y − Yₙ','Yₙ')+')'
const startText={
 '2025-1':'Er følgende påstander riktige eller gale. Grunngi svaret kort med makroøkonomisk teori.',
 '2025-2':'Betrakt følgende makroøkonomiske modell for en åpen økonomi med offentlig sektor:'+eq(1,'Y = C + I + G + X − Q')+eq(2,'C = c(Y − T) + z<sup>C</sup>　 der　 0 &lt; c &lt; 1')+eq(3,'Q = aY　 der　 a &gt; 0'),
 '2025-3':'Ta utgangspunkt i den såkalte IS-RR-PK-modellen.'
}
const insert={
 '2025-2b':'Likevektsløsningen for <i>Y</i> i modellen er gitt ved:'+eq(4,'Y = '+fraction('1','1 − c + a')+' [−cT + z<sup>C</sup> + I + G + X]'),
 '2025-2c':'Anta videre at <i>G = 20, T = 20, I = 20, X = 16, c = 0,8, z<sup>C</sup> = 4</i> og <i>a = 0,2</i>.',
 '2025-3b':'La følgende likning definere PK-kurva:'+eq('','π = π<sup>e</sup> + β '+gapTerm+' + z<sup>π</sup>　 β &gt; 0'),
 '2025-3c':'Vi tenker oss at Norges Bank setter renta etter følgende renteregel (RR)'+eq('','i = z<sup>i</sup> + d₁(π − π<sup>∗</sup>) + d₂ '+gapTerm)
}
const questions25=[
'I en oppgangskonjunktur er veksten i potensielt BNP større enn veksten i faktisk BNP.',
'Økte private realinvesteringer kan føre til økt import.',
'Nasjonalregnskapet viser statens inntekter og utgifter for det kommende året.',
'Eksogene variabler er variabler som ikke er styrt av modellen, men der vi tar verdiene som gitte.',
'Dersom BNP = 10 000, Offentlig forbruk = 3 000, Eksporten = 3 000 og Importen = 2 000, da er handelsbalansen 1 000.',
'Forklar relasjonene i modellen og redegjør for hva som er endogene og eksogene variabler.',
'Anta at flere land innfører toll på sin import, og at dette for Norges del betyr at eksporten faller betraktelig. Forklar, innenfor rammen av modellen ovenfor, hvilken virkning dette har for BNP (Y) i Norge? Forklar herunder begrepet multiplikatoreffekten og hvilke forhold som påvirker størrelsen på denne.',
'Hva blir størrelsen på de endogene variablene i modellen?',
'Hva blir størrelsen på handelsbalansen, gitt tallene oppgitt ovenfor?',
'Anta at eksporten faller med 2. Hva blir virkningen på Y og på handelsbalansen ved et fall i eksporten på 2?',
'Se nå bort fra svaret ditt i oppgave 2e. Gitt at offentlige utgifter øker med 2. Hva blir virkningen på Y og på handelsbalansen av en økning i offentlige utgifter på 2?',
'Hva blir størrelsen på handelsbalansen etter at eksporten har falt og myndighetene samtidig har økt offentlige utgifter? Forklar med utgangspunkt i svaret ditt at det kan være en målkonflikt mellom ønsket om lav arbeidsledighet og balanse i handelen med utlandet.',
'Forklar hvilken sammenheng IS-kurva viser i en slik modell.',
'Tegn PK-kurva i en figur. Forklar hva figuren viser.',
'Forklar renteregelen.',
'Dersom nordmenn opplever mindre økonomisk framtidsoptimisme, så kan dette gi seg utslag i mindre privat konsum, og økt sparing. Hvilke konsekvenser vil dette få for BNP, arbeidsledighet, inflasjon og styringsrenta. Bruk IS-, RR- og PK-kurvene til å forklara mekanismene.'
]
bank.filter(t=>t.year===2025).forEach((t,i)=>t.q=questions25[i])
function showPaper(root,out,arr,b,test){
const y=b.year,key=test?'draft':'text',flagKey=key+'Flag',groups=evaluateSet(arr).groups
const one=s=>out.querySelector(s)
root.querySelector('h1').hidden=true
const heading=label(y)+(y===2025?' · SØK1010 · 20.05.2025':typeof y==='number'?' · MAK2000 · Bearbeidet':' · Egenlaget')
out.innerHTML='<div id="examBar">'+link('exams','← Alle sett')+'<select aria-label="Gå til oppgave">'+arr.map(t=>'<option value="'+t.id+'">Oppgave '+t.part+'</option>').join('')+'</select><span id="count"></span><span id="clock"></span><button id="paperPrint">Skriv ut</button>'+(test?'<button class="primary" id="finish">Lever og se karakter</button>':link('progress?'+y,'Rett svar og se karakter','action primary'))+'</div><div class="paperSheet"><div class="paperHead"><b>'+heading+'</b><span>BOKMÅL</span></div><h2>Makroøkonomi</h2><p>'+groups.length+' oppgaver · 4 timer'+(y===2025?' · Godkjent kalkulator':'')+'</p><hr>'+groups.map(g=>{
 const first=g.parts[0]
 const context=startText[y+'-'+g.no]||first.context.split('\n').map((line,i)=>line.includes('=')&&first.context.includes('\n')?eq(i+1,line):line).join('<br>')
 return '<section class="major"><h3>Oppgave '+g.no+' ('+g.max+' %)</h3><div>'+context+'</div>'+g.parts.map(t=>{
 const letter=t.part.slice(g.no.length)
 return '<div class="part" id="part-'+t.id+'"><div class="question"><b>'+(letter?letter+')':'')+'</b><div>'+(insert[t.id]?'<div class="beforeQ">'+insert[t.id]+'</div>':'')+t.q+'</div></div><div class="paperControls"><details class="response"><summary></summary><textarea aria-label="Svar på '+t.part+'" rows="5" placeholder="Skriv svaret ditt her …"></textarea><small></small></details><button class="flagIt" aria-label="Merk '+t.part+'"></button></div>'+(test?'':'<details class="solution"><summary>Løsningsforslag</summary><p>'+t.a+'</p><button data-mark="retry">Øv igjen</button> <button data-mark="ok">Dette kan jeg</button><span class="marked"></span>'+(t.graph?'<details class="draw"><summary>Lag grafer</summary><div></div></details>':'')+'</details>')+'</div>'
 }).join('')+'</section>'
}).join('')+'<div class="paperEnd">'+(test?'<button id="endSubmit" class="primary">Lever og se karakter</button>':link('progress?'+y,'Rett svar og se karakter','action primary'))+' <button id="missing">Neste ubesvarte</button></div></div>'
const block=t=>one('#part-'+t.id)
const remember=t=>{state[(test?'testlast':'last')+y]=t.id;one('select').value=t.id;save()}
function jump(t){
 const target=block(t)
 remember(t)
 const dest=t.part.endsWith('a')||t.part.length===1?target.closest('.major'):target
 dest.scrollIntoView({block:'start'})
}
one('select').onchange=e=>jump(arr.find(t=>t.id===e.target.value))
one('#paperPrint').onclick=()=>window.print()
const answered=t=>!!state[t.id]?.[key]?.trim()
function refresh(){
 one('#count').textContent=arr.filter(answered).length+' / '+arr.length+' besvart'
 one('#missing').hidden=arr.every(answered)
}
one('#missing').onclick=()=>{const t=arr.find(t=>!answered(t));if(t){jump(t);block(t).querySelector('.response').open=true}}
for(const t of arr){
 const item=state[t.id]??={},box=block(t),area=box.querySelector('textarea'),flag=box.querySelector('.flagIt')
 area.value=item[key]||''
 function paint(){
 box.querySelector('.response summary').textContent=answered(t)?'✓ Svar '+t.part:'Skriv svar '+t.part
 flag.textContent=item[flagKey]?'★ Merket':'☆ Merk'
 flag.setAttribute('aria-pressed',!!item[flagKey])
 if(!test)box.querySelector('.marked').textContent=({ok:' Mestret',retry:' I feilbanken'})[item.mark]||''
 }
 area.onfocus=()=>remember(t)
 area.oninput=()=>{
 if(test&&Date.now()>=test){area.value=item[key]||'';return}
 item[key]=area.value
 if(!test){delete item.credit;delete item.local;delete item.mark;delete state['submitted'+y]}
 remember(t);paint();refresh();box.querySelector('small').textContent='Lagret lokalt'
 }
 flag.onclick=()=>{item[flagKey]=!item[flagKey];save();paint()}
 if(!test){
 if(item.previous){const old=document.createElement('details');old.innerHTML='<summary>Tidligere øvingssvar</summary><p></p>';old.querySelector('p').textContent=item.previous;area.after(old)}
 box.querySelectorAll('[data-mark]').forEach(e=>e.onclick=()=>{item.mark=e.dataset.mark;save();paint()})
 const draw=box.querySelector('.draw')
 if(draw)draw.ontoggle=()=>{if(draw.open&&!draw.querySelector('div').childElementCount)graphLab(draw.querySelector('div'),t.graph)}
 }
 paint()
}
refresh();remember(b)
if(b!==arr[0])requestAnimationFrame(()=>{if(out.contains(block(b))&&block(b))jump(b)})
if(test){
 const tick=()=>{const sec=Math.max(0,Math.ceil((test-Date.now())/1000));one('#clock').textContent=sec?Math.floor(sec/60)+' min '+sec%60+' s':'Tiden er ute';if(!sec)out.querySelectorAll('textarea').forEach(a=>a.disabled=true)}
 tick();timer=setInterval(tick,1000)
 one('#endSubmit').onclick=()=>one('#finish').click()
out.querySelector('#finish').onclick=()=>{const missing=arr.filter(t=>!state[t.id]?.draft?.trim()).map(t=>t.part)
if(!confirm((missing.length?'Ubesvart: '+missing.join(', ')+'. ':'Alle oppgaver er besvart. ')+'Avslutte prøven og vise løsningene? Tidligere øvingssvar vises under hvert svar.'))return
for(const t of arr)state[t.id]={textFlag:state[t.id]?.draftFlag,text:state[t.id]?.draft||'',previous:state[t.id]?.text||state[t.id]?.previous||''}
autoScore(arr);state['submitted'+y]=true;delete state.test[y];delete state['testlast'+y];save();location.hash='macro-progress?'+y}

}
}
let timer
function render(root,p,arg){
clearInterval(timer)
root.innerHTML='<div id="mac"><h1>'+(nav[p]||'Eksamensoppgaver')+'</h1><div id="mc"></div></div>'
const out=root.querySelector('#mc')
const card=s=>'<section class="card">'+s+'</section>'
const list=arr=>arr.map(row).join('')
const scores=arr=>{let s=summary(arr);return s.correct+' mestret · '+s.solved+' av '+arr.length+' vurdert'}
if(p==='progress'&&arg){
 const tasks=bank.filter(t=>String(t.year)===arg)
 if(tasks.length){root.querySelector('h1').textContent='Karakter og gjennomgang';return assessment(out,tasks)}
}
if(p==='graphs')return graphLab(out,arg)
if(p==='exams'){
out.innerHTML='<p>Tre tidligere USN-sett og tre nye øvingssett. Velg fri øving eller en firetimers prøve.</p>'+years.map(y=>{
const arr=bank.filter(b=>b.year===y),next=arr.find(b=>!status(b))||arr[0]
return card('<h2>'+label(y)+'</h2><small>'+(mocks.includes(y)?'Egenlaget · etter '+model(y)+'-oppsettet':y===2025?'USN · SØK1010':'USN · MAK2000')+'</small><p>'+scores(arr)+'</p>'+link('task?'+(state['last'+y]||next.id),state['last'+y]?'Fortsett':'Start eksamen','action primary')+' <button data-test="'+y+'">Prøvemodus · 4 t</button>'+resultLink(arr)+'<details><summary>Alle deloppgaver</summary>'+list(arr)+'</details>')}).join('')
out.querySelectorAll('[data-test]').forEach(e=>e.onclick=()=>{const y=Number(e.dataset.test)||e.dataset.test;if(!state.test?.[y]){state.test??={};state.test[y]=Date.now()+14400000;save()}location.hash='macro-test?'+(state['testlast'+y]||y+'-1a')})
return}
if(p==='task'||p==='test'){
const b=bank.find(b=>b.id===arg)
if(!b)return render(root,'exams')
const y=b.year
if(p==='test'&&!state.test?.[y]){
out.innerHTML=card('<small>MAKROØKONOMI · '+label(y)+'</small><h2>Prøveeksamen</h2><p>Du har fire timer fra du starter. Klokken fortsetter hvis du lukker fanen. Svarene lagres i denne nettleseren. Du får se løsningsforslag etter innlevering.</p><button class="primary" id="begin">Start prøve · 4 timer</button> '+link('task?'+b.id,'Øv uten tid'))
out.querySelector('#begin').onclick=()=>{state.test??={};state.test[y]=Date.now()+14400000;save();render(root,p,arg)}
return
}
const test=p==='test'&&state.test?.[y],arr=bank.filter(t=>t.year===y),j=arr.indexOf(b)
return showPaper(root,out,arr,b,test)
}
if(p==='cards'){
const decks=[extra,...Object.values(topics)]
let deck=0,queue
function start(){queue=decks[deck].slice();for(let i=queue.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[queue[i],queue[j]]=[queue[j],queue[i]]}display()}
function display(){
const current=queue[0]
out.innerHTML='<select aria-label="Kortstokk">'+['Alle temaer',...Object.keys(topics)].map((s,i)=>'<option value="'+i+'" '+(i===deck?'selected':'')+'>'+s+' · '+decks[i].length+' kort</option>').join('')+'</select>'+card(current?'<small>'+queue.length+' kort igjen</small><p class="model">'+(current[2]||'')+'</p><h2>'+current[0]+'</h2><button id="flip">Snu kortet</button><div hidden><p>'+current[1]+'</p><button id="again">Øv igjen</button> <button id="know">Kan det</button></div>':'<h2>Alle kortene er gjennomgått</h2><button>Start på nytt</button>')
out.querySelector('select').onchange=e=>{deck=+e.target.value;start()}
if(!current){out.querySelector('button').onclick=start;return}
out.querySelector('#flip').onclick=e=>{e.target.hidden=true;e.target.nextElementSibling.hidden=false}
out.querySelector('#again').onclick=()=>{queue.push(queue.shift());display()}
out.querySelector('#know').onclick=()=>{queue.shift();display()}
}start();return}
if(p==='errors'){out.innerHTML=list(bank.filter(b=>status(b)==='retry'))||'<p>Marker «Øv igjen» under et løsningsforslag for å samle oppgaver her.</p>';return}
if(p==='practice'){out.innerHTML='<p>Velg et tema og jobb med én deloppgave om gangen.</p>'+[...new Set(bank.map(b=>b.title))].map(t=>'<details><summary>'+t+'</summary>'+list(bank.filter(b=>b.title===t))+'</details>').join('');return}
if(p==='progress'||p==='history'){
out.innerHTML=(p==='history'?'<p>Alle tre USN-settene har Keynes og grafisk analyse. I 2025 teller disse til sammen 80 %. I 2024 er renteendringer gjennomgangstemaet, mens 2023 også tester nasjonalregnskap med tall.</p>':'<p>Egenvurdering · '+scores(bank)+'</p>')+years.map(y=>{const arr=bank.filter(b=>b.year===y);return card('<h2>'+label(y)+'</h2>'+ (p==='history'?arr.filter(b=>!b.part.endsWith('b')&&b.part.length===1||b.part.endsWith('a')).map(b=>link('task?'+b.id,b.title+' · '+b.weight+' %','mrow')).join(''):'<progress max="'+arr.length+'" value="'+summary(arr).correct+'"></progress><p>'+scores(arr)+'</p>'+resultLink(arr)+list(arr))) }).join('');return}
if(p==='formulas'){out.innerHTML=card('BNP · Y = C + I + G + X − Q<br>Handelsbalanse · NX = X − Q<br>Produksjonsgap · (Y − Yⁿ) / Yⁿ<br>Realrente · r ≈ i − πᵉ<br>Åpen økonomi med fast skatt · ΔY = ΔG / (1 − c + a) når bare G endres<br>Lukket økonomi med endogene investeringer · m = 1 / (1 − c₁ − b₁)<br>Phillipskurven · π = πᵉ + β(Y − Yⁿ)/Yⁿ + zπ<br>Renteregel · '+rr+'<br>Kvantitetslikningen · MV = PY');return}
out.innerHTML=p==='sources'?card('Sett A, B og C er egenlagde øvingssett med samme vekting som henholdsvis 2025, 2024 og 2023. De er ikke offisielle eksamener.<p>Universitetet i Sørøst-Norge · MAK2000 våren 2023 og 2024, SØK1010 våren 2025. Oppgaver og løsningsforslag er bearbeidet fra eksamenssettene og sensorveiledningene.<p>Forelesninger 1–6 og 8–12 · Introduksjon, nasjonalregnskap, samlet tilbud og etterspørsel, enkel og utvidet Keynes-modell, arbeidsmarked, pengepolitikk, IS–RR–PK, penger og valuta.</p>'):extra.map(([q,a])=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>').join('')
}
window.Macro={render,nav,bank,summary,localGrade,stop:()=>clearInterval(timer)}
})()

