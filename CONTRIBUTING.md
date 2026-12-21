# Contributing – Jokkmokks Biograf

## GitHub Flow

Vi använder GitHub Flow som gemensamt arbetsflöde. Huvudbranchen `main` ska alltid innehålla fungerande och granskad kod.

Vi arbetar inte direkt i `main`. Alla ändringar görs i separata branches och mergas genom pull requests.

## Arbetsflöde

### 1. Uppdatera main

Innan du påbörjar ett nytt PBI ska du utgå från den senaste versionen av main.

    git switch main
    git pull origin main

### 2. Skapa en branch

Skapa en separat branch för ditt PBI.

    git switch -c feature/jiranummer-header

### 3. Implementera ditt PBI

- Arbeta endast med det som tillhör ditt PBI.
- Testa din kod lokalt.
- Kontrollera att webbplatsens befintliga funktioner fortfarande fungerar.
- Kompilera Sass om du har gjort ändringar i SCSS.

Spara textfiler med LF även i Windows. Kör `npm run format:check` innan du gör en commit. Om kontrollen hittar avvikelser kan du köra `npm run format` och sedan granska ändringarna med `git diff`. Kommandot formaterar hela projektet. För en enskild fil kan du använda exempelvis `npx prettier --write index.html`.

Prettier hoppar över genererad CSS i `css/`, npm:s låsfil, mötesprotokoll och Sass-exemplen i `docs/style-guide.md` enligt `.prettierignore`. GitHub Actions kör samma kontroll för pull requests mot `main`.

### 4. Commit och push

Kontrollera dina ändringar:

    git status
    git diff

Lägg till de filer som tillhör ditt arbete och skapa en commit.

    git add <filnamn>
    git commit -m "feat: add header navigation"
    git push -u origin feature/jiranummer-header

### 5. Skapa en pull request

Skapa en pull request på GitHub med `main` som base branch.

En pull request ska innehålla:

- En tydlig titel.
- En kort beskrivning av ändringarna.
- Referens till aktuellt PBI i Jira.
- Information om hur ändringarna har testats.
- Eventuella skärmbilder vid visuella ändringar.

### 6. Code review

Minst en annan gruppmedlem ska granska och godkänna din pull request innan merge.

Vid granskning kontrollerar vi:

- Att ändringarna uppfyller aktuellt PBI.
- Att koden är begriplig och följer projektets regler.
- Att befintliga funktioner inte påverkas negativt.
- Att inga onödiga filer inkluderas.

Feedback ska vara konstruktiv och respektfull.

### 7. Merge och avslut

När en pull request är godkänd och eventuella kommentarer har hanterats kan den mergas till `main`.

- Radera inte branchen på GitHub efter merge.
- Uppdatera aktuellt PBI i Jira till Done när arbetet uppfyller kriterierna.
- Uppdatera din lokala main innan nästa PBI påbörjas.

## Namngivning av branches

| Prefix     | Användning                           |
| ---------- | ------------------------------------ |
| `feature/` | Nya funktioner                       |
| `fix/`     | Buggar och korrigeringar             |
| `docs/`    | Dokumentation                        |
| `setup/`   | Teknisk konfiguration                |
| `chore/`   | Underhåll, utvecklingsverktyg och CI |

Inkludera Jira-kortets ID i branchens namn när arbetet tillhör ett PBI.

Exempel:

    feature/ID-12-header
    feature/ID-13-movie-list
    fix/ID-14-navigation
    docs/update-readme
    setup/boilerplate

ID används här som exempel på en Jira-projektnyckel.

## Commit-meddelanden

Vi använder korta och beskrivande commit-meddelanden.

| Prefix      | Användning                                |
| ----------- | ----------------------------------------- |
| `feat:`     | Ny funktion                               |
| `fix:`      | Korrigering av ett fel                    |
| `docs:`     | Dokumentation                             |
| `style:`    | Kodformatering utan ändrad funktionalitet |
| `refactor:` | Omstrukturering av befintlig kod          |
| `test:`     | Tester                                    |
| `chore:`    | Underhåll och teknisk konfiguration       |

Exempel:

    feat: add movie cards
    fix: correct navigation links
    docs: update installation instructions
    chore: configure sass

## Sass och CSS

Vi skriver styling i SCSS-filerna och kompilerar dem till CSS.

    npm run build

Vid löpande utveckling kan följande kommando användas:

    npm run watch
    kör du wsl eller linux kö dash dash poll så funkar det

## Branch protection

Huvudbranchen main ska skyddas med följande regler:

- Ändringar ska ske genom pull requests.
- Minst ett godkännande krävs.
- Granskningskommentarer ska hanteras innan merge.
- Force push till main är inte tillåtet.
- Main får inte raderas.

Reglerna ska gälla samtliga gruppmedlemmar, inklusive Tech Lead.

## Merge conflicts

Vid merge conflicts ska utvecklarna kommunicera med varandra innan konflikterna löses.

Skriv inte över någon annans kod utan att förstå ändringarna. Kontakta Tech Lead vid behov.

## Säkerhet

- Ladda aldrig upp lösenord, API-nycklar eller andra känsliga uppgifter.
- Installera inte nya beroenden utan att först diskutera behovet med gruppen.
- Respektera projektets `.gitignore`.
- Använd inte force push för att kringgå problem med Git.

## Övrig dokumentation

- [README.md](README.md)
- [RULES.md](RULES.md)
- [Mötesanteckningar](docs/meetings/)
