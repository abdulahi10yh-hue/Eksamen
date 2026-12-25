# KI-klasserom på egen PC

Testgren for én bruker. Eksamenssiden fungerer separat fra KI-tjenesten. GitHub Pages leverer nettsiden, mens [OpenMAIC](https://github.com/THU-MAIC/OpenMAIC/tree/7e3abef39c2c63286d20641a76d8b051bb869600) og Ollama må kjøre lokalt. Ingen API-nøkler eller betalte KI-tjenester trengs. Andre som får lenken til nettsiden får ingen tilgang til din maskin.

## Kom i gang på Windows

1. Installer Git, Node.js 24 og Docker Desktop med Docker Compose v2 og Linux-containere. Bruk en maskin med nok minne og diskplass. Beregn flere GB bare til modellen, i tillegg til Docker og bygging. Første oppstart krever internett. CPU kan være langsom.
2. [Last ned testgrenen](https://github.com/abdulahi10yh-hue/Eksamen/archive/refs/heads/test/ki-klasserom.zip), pakk ut og åpne terminal i mappen der du ser index.html. Start Docker Desktop.
3. Kjør `node klasserom/start.mjs`. Skriptet henter den valgte OpenMAIC-versjonen og Qwen3 8B, bygger med Docker og sjekker at API-et avviser anonyme kall. Vent til du ser nettadressen i terminalen.
4. Åpne [testversjonen](http://127.0.0.1:4180/#ki) i Chrome eller Edge. Velg fag, tema og undervisningsform. Gå til **Åpne lokalt klasserom**. Hent koden fra `%USERPROFILE%\.eksamensrom-ki\tilgang.txt` i Filutforsker. På Mac/Linux ligger den i `~/.eksamensrom-ki/tilgang.txt`. Lim den kun inn på http://localhost:3217.
5. Se over instruksjonen. Velg eventuelt inntil fem filer totalt fra PC eller lokalt bibliotek. Eksporter PowerPoint til PDF først. Trykk **Lag undervisning lokalt**, vent på jobben og åpne undervisningen. **Sjekk forrige jobb** henter siste jobb i samme nettleser.
6. Avslutt nettsiden med Ctrl+C. Kjør også `node klasserom/start.mjs stop` for å stoppe Docker-tjenestene. Lokale data og modell beholdes.

## Kontroll før eventuell publisering

- `node klasserom/start.mjs preview` viser bare nettsiden uten å installere KI. Denne modusen genererer ingen timer.
- Etter full oppstart kjører du `node klasserom/test.mjs` i en ny terminal fra samme mappe. Den kontrollerer tilgang, lokalt bibliotek og genererer en ekte time. Testen lagrer timen lokalt. Åpne den og kontroller norsk språk og utregningen (multiplikator 5, endring i BNP 100).
- Prøv alle tre fag med og uten vedlegg. Kontroller at stoffet følger kilden, at oppfølging virker og at jobben kan hentes etter oppdatering. Sjekk også eksisterende eksamener, karakterberegning, lagring, øvinger og kort før sammenslåing. Lokal test og GitHub Pages har separat nettleserlagring.

## Avgrensning

Fagstoff hentes fra oppgavebanken i makroøkonomi, budsjetteringstemaene og statistikkoversikten. Private forelesninger følger ikke automatisk med. Undervisningen ber om norsk bokmål, men deler av OpenMAIC kan vises på andre språk. Sjekk modellens svar mot pensum. Talesyntese, bilde- og videogenerering og nettsøk er slått av.

Dette er et lokalt enbrukeroppsett. Hold koden, databasepassordet og den private mappen utenfor GitHub. Alle med tilgangskoden og tilgang til denne maskinen deler bibliotek. Bruk kun materialer du stoler på. Ikke publiser portene eller sett opp videresending. Ved oppstartsfeil, sjekk Docker-loggene i prosjektet eksamen-lokal og at portene 3217 og 4180 er ledige. Stopp tjenestene hvis tilgangssjekken feiler.