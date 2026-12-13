# Jokkmokks Biograf

## Om projektet

Webbplats för Jokkmokks Biograf, utvecklad som en del av en gruppuppgift inom systemutveckling. Projektet genomförs med Scrum som arbetsmetod, Jira för projektplanering och GitHub för versionshantering.

## Teknik

- HTML5
- CSS och Sass
- JavaScript
- JSON
- Node.js och npm
- Git och GitHub
- GitHub Pages

## Systemkrav

- Git
- Node.js 24 LTS
- npm 11.x
- Valfri kodredigerare, exempelvis VS Code

Projektet är avsett att fungera på Windows, Linux, WSL och macOS. NVM är frivilligt.

## Installation

1. Klona repot:

       git clone https://github.com/Macfatty/jokkmokks-biograf.git

2. Gå in i projektmappen:

       cd jokkmokks-biograf

3. Installera projektets beroenden:

       npm ci

4. Kompilera Sass:

       npm run build

5. Öppna webbplatsen med en lokal webbserver, exempelvis Live Server i VS Code.

## Npm-kommandon

| Kommando | Beskrivning |
|---|---|
| `npm ci` | Installerar projektets låsta beroenden. |
| `npm run build` | Kompilerar SCSS till CSS. |
| `npm run watch` | Kompilerar automatiskt vid ändringar i SCSS. |

## Mappstruktur

| Mapp | Innehåll |
|---|---|
| `assets/` | Bilder och ikoner |
| `scss/` | Sass-filer |
| `css/` | Kompilerad CSS |
| `js/` | JavaScript |
| `data/` | JSON-filer |
| `pages/` | Övriga HTML-sidor |
| `docs/` | Projektdokumentation |

## Gruppmedlemmar

| Namn | Roll |
|---|---|
| Sandra | Scrum Master |
| Andreas | Product Owner |
| Ayuub | Tech Lead |
| Elin | Sekreterare |
| Fabian | Utvecklare |
| Marwa | Utvecklare |
| Yasir | Utvecklare |

## Dokumentation

- [CONTRIBUTING.md](CONTRIBUTING.md) – Git-arbetsflöde och hur vi bidrar till projektet.
- [RULES.md](RULES.md) – Gruppens gemensamma regler.
- [Mötesanteckningar](docs/MEETING_NOTES.md) – Mötesprotokoll och beslut.

## Arbetsmetod

Projektet använder Scrum, Jira och GitHub Flow. Ändringar till huvudbranchen `main` ska ske genom granskade pull requests.
