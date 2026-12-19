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

| Kommando               | Beskrivning                                      |
| ---------------------- | ------------------------------------------------ |
| `npm ci`               | Installerar projektets låsta beroenden.          |
| `npm run build`        | Kompilerar SCSS till CSS.                        |
| `npm run watch`        | Kompilerar automatiskt vid ändringar i SCSS.     |
| `npm run format`       | Formaterar projektets filer med Prettier.        |
| `npm run format:check` | Kontrollerar formateringen utan att ändra filer. |

## Kodformatering med Prettier

Vi använder Prettier för att säkerställa att alla gruppmedlemmar följer samma kodformatering, oavsett operativsystem eller kodredigerare.

### Installation

Prettier är redan inkluderat som ett utvecklingsberoende i projektet. Du behöver därför inte installera det separat eller globalt.

När du har hämtat den senaste versionen av projektet till din branch, kör:

`npm ci`

### Formatera din kod

Innan du gör en commit, kör:

`npm run format`

Prettier formaterar automatiskt projektets filer enligt våra gemensamma regler i `.prettierrc`.

Kontrollera sedan formateringen med:

`npm run format:check`

Granska dina ändringar med `git status` och `git diff` innan du gör din commit.

### Om formateringskontrollen misslyckas på GitHub

GitHub Actions kontrollerar automatiskt formateringen vid pull requests mot `main`.

Om kontrollen misslyckas:

1. Öppna din befintliga feature branch lokalt.
2. Kör `npm run format`.
3. Kör `npm run format:check`.
4. Granska ändringarna.
5. Gör en commit och pusha till samma branch.

GitHub Actions kör då kontrollen igen automatiskt. Du behöver inte skapa en ny pull request.

### Vilka filer formateras inte?

Filer och mappar som anges i `.prettierignore` undantas från formateringen, exempelvis genererad CSS, `package-lock.json` och mötesprotokoll.

### Automatisk formatering i VS Code (frivilligt)

Du kan installera tillägget **Prettier - Code formatter** i VS Code och aktivera **Format on Save** i inställningarna.

Detta är frivilligt. Projektets npm-kommandon fungerar oavsett vilken kodredigerare du använder.

## Mappstruktur

| Mapp      | Innehåll             |
| --------- | -------------------- |
| `assets/` | Bilder och ikoner    |
| `scss/`   | Sass-filer           |
| `css/`    | Kompilerad CSS       |
| `js/`     | JavaScript           |
| `data/`   | JSON-filer           |
| `pages/`  | Övriga HTML-sidor    |
| `docs/`   | Projektdokumentation |

## Gruppmedlemmar

| Namn    | Roll          |
| ------- | ------------- |
| Sandra  | Scrum Master  |
| Andreas | Product Owner |
| Ayuub   | Tech Lead     |
| Elin    | Sekreterare   |
| Fabian  | Utvecklare    |
| Marwa   | Utvecklare    |
| Yasir   | Utvecklare    |

## Dokumentation

- [CONTRIBUTING.md](CONTRIBUTING.md) – Git-arbetsflöde och hur vi bidrar till projektet.
- [RULES.md](RULES.md) – Gruppens gemensamma regler.
- [Mötesanteckningar](docs/meetings/) – Mötesprotokoll och beslut.

## Arbetsmetod

Projektet använder Scrum, Jira och GitHub Flow. Ändringar till huvudbranchen `main` ska ske genom granskade pull requests.
