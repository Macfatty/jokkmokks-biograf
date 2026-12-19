# Rules – Jokkmokks Biograf

## 1. Samarbete

- Alla gruppmedlemmar ansvarar för projektets gemensamma resultat.
- Vi kommunicerar respektfullt och hjälper varandra.
- Vi meddelar förhinder i god tid.
- Vi informerar gruppen om problem som kan påverka arbetet.
- Gemensamma beslut dokumenteras i mötesanteckningarna.

## 2. Scrum och Jira

- Jira används för projektplanering och hantering av PBI.
- Alla ansvarar för att hålla sina egna PBI uppdaterade.
- Varje gruppmedlem ska skapa minst fem PBI i Product Backlog.
- Varje gruppmedlem ska implementera minst tre PBI som går hela vägen till Done.
- Alla deltar aktivt i sprintplanering, planning poker och Sprint Review.

## 3. Mötesregler

- Daily Scrum hålls kl. 13.00 varje vardag med start den 14 december.
- Planning poker hålls den 17 december kl. 13.15.
- Möten börjar på utsatt tid även om någon saknas.
- Närvarande gruppmedlemmar har mandat att fatta beslut.
- Vid särskilda frågor sätts en tidsram så att alla hinner svara.
- Mötesanteckningar och beslut sparas i `docs/meetings/`.

## 4. Teknisk standard

- HTML med semantiska element.
- Sass för styling.
- Vanilla JavaScript utan ramverk.
- Återanvändbar data lagras i JSON-format.
- Projektet ska fungera på Windows, Linux och macOS.
- Node.js 24 LTS och npm 11.x används som gemensam utvecklingsmiljö.

## 5. Kodstandard

### HTML

- Använd semantiska HTML-element.
- Använd svenska som webbplatsens språk.
- Använd beskrivande alt-texter för informationsbärande bilder.
- Använd relativa sökvägar för projektets lokala resurser.

### Sass och CSS

- Vi använder BEM för namngivning av CSS-klasser.
- Gemensamma färger och typsnitt hanteras i Sass-variabler.
- Styling delas upp i relevanta SCSS-filer.
- Genererad CSS redigeras inte manuellt.

### JavaScript

- Använd tydliga och beskrivande variabel- och funktionsnamn.
- Använd camelCase för variabler och funktioner.
- Prioritera enkel och begriplig kod.
- Undvik onödig duplicering av kod.
- Kommentera kod när syftet inte är uppenbart.

## 6. Kodformatering

- Använd LF som radslut på alla plattformar. Prettier och `.gitattributes` använder samma inställning för textfiler.

- Använd projektets lokala Prettier med inställningarna i `.prettierrc`.
- Använd fyra mellanslag i HTML och två i övriga filer. Prettier använder dubbla citattecken och semikolon i JavaScript.
- Kör `npm run format:check` före en pull request.

## 7. Tillgänglighet och responsivitet

- följande är endast ett utkast av exempel.
- Webbplatsen ska fungera på mobil, surfplatta och desktop.
- Text ska vara läsbar och ha tillräcklig kontrast mot bakgrunden.
- Interaktiva element ska kunna användas med tangentbord.
- Länkar och knappar ska användas för sina avsedda syften.

## 8. Säkerhet

- Lösenord, API-nycklar och andra känsliga uppgifter får inte laddas upp till repot.
- Personuppgifter och privata diskussioner ska inte publiceras i repot.
- Nya beroenden ska diskuteras med gruppen innan installation.
- Använd inte externa skript från okända eller opålitliga källor.

## 9. Git och GitHub

Vi använder GitHub Flow och följer arbetsflödet som dokumenteras i [CONTRIBUTING.md](CONTRIBUTING.md).

## 10. Ändringar av regler

Reglerna kan uppdateras under projektets gång efter gemensamma beslut. Ändringar ska dokumenteras och kommuniceras till samtliga gruppmedlemmar.

## 11. Dokumentationsstandard

- All projektdokumentation skrivs i Markdown (.md).
- Dokumentationen skrivs på svenska.
- Filnamn skrivs på engelska.
- Projektdokumentation placeras i mappen `docs/`.
- Mötesprotokoll placeras i `docs/meetings/`.
- Varje möte dokumenteras i en separat fil.
- Mötesprotokoll namnges enligt standarden `YYYY-MM-DD-meeting-type.md`.
- Mötesmallen i `docs/MEETING_TEMPLATE.md` används som stöd.
- Befintliga mötesprotokoll ska bevaras.
- Ändringar i dokumentationen följer GitHub Flow.
- Känsliga uppgifter får inte förekomma i dokumentationen.

### Exempel på filnamn

- `2026-12-11-kickoff.md`
- `2026-12-14-daily.md`
- `2026-12-14-wbs.md`
- `2026-12-17-planning-poker.md`
