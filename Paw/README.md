# PAW - Hunderaseguide

En komplett, responsiv nettside for hunderaseinformasjon med personalisert quiz og tidslinjer for hundevalps utvikling.

## Innholdsfortegnelse

- [Rask start](#rask-start)
- [Mappestruktur](#mappestruktur)
- [Installasjonsveiledning](#installasjonsveiledning)
- [Firebase-oppsett](#firebase-oppsett)
- [Hvordan redigere innhold](#hvordan-redigere-innhold)
- [Distribuere nettstedet](#distribuere-nettstedet)
- [Feilsøking](#feilsøking)

## Rask start

### Kjør lokalt (testing)

1. Åpne `index.html` direkte i en nettleser
2. Nettstedet vil fungere fullt ut (unntatt Google-innlogging uten Firebase-oppsett)

### Nødvendige verktøy

- VS Code (eller annen teksteditor)
- En moderne nettleser (Chrome, Firefox, Safari, Edge)
- Git (for deploying på Netlify/Vercel)

## Mappestruktur

```
PAW/
├── index.html              # Hjemmeside med rasegrid
├── breed.html              # Dynamisk raseguide-side
├── quiz.html               # Personalisert quiz
├── profile.html            # Brukerprofil (krever innlogging)
├── README.md               # Denne filen
│
├── css/
│   └── style.css           # Custom CSS og animasjoner
│
├── js/
│   ├── app.js              # Hovedapplikasjon, Firebase-oppsett
│   └── quiz.js             # Quiz-logikk og scoring
│
└── data/
    └── breeds.json         # Alle hunderaserdata (REDIGER DETTE!)
```

## Installasjonsveiledning

### Trinn 1: Klone eller last ned prosjektet

```bash
# Hvis du bruker Git
git clone [repo-url] PAW
cd PAW
```

Eller last ned som ZIP og pakk ut.

### Trinn 2: Åpne i VS Code

1. Åpne VS Code
2. Gå til File → Open Folder
3. Velg PAW-mappen

### Trinn 3: Test lokalt

Installer extensionen "Live Server" i VS Code:
1. Gå til Extensions (Ctrl+Shift+X / Cmd+Shift+X)
2. Søk etter "Live Server"
3. Installer av Ritwick Dey
4. Høyreklikk på `index.html` og velg "Open with Live Server"

Nettstedet åpnes på `http://localhost:5500`

## Firebase-oppsett

Google-innlogging krever Firebase-konfigurering. Uten det fungerer alt annet fint, men innlogging vil ikke arbeide.

### Trinn 1: Opprett Firebase-prosjekt

1. Gå til [https://console.firebase.google.com](https://console.firebase.google.com)
2. Klikk "Legg til prosjekt"
3. Navn: "PAW"
4. Velg "Disable Google Analytics" for nå
5. Klikk "Opprett prosjekt"

### Trinn 2: Registrer din webapp

1. Klikk ikonet `</>` for å legge til en web-app
2. Navn: "PAW Website"
3. Klikk "Registrer app"
4. **Kopier hele config-objektet** (APIKey, authDomain, etc.)

### Trinn 3: Oppdater app.js

1. Åpne `js/app.js` i VS Code
2. Finn linja som begynner med `const firebaseConfig = {`
3. Erstatt hele objektet med din Firebase-config
4. **VIKTIG**: Fjern den første linjen som sier `// DUMMY_KEY_REPLACE...`

Eksempel på hvordan det skal se ut:
```javascript
const firebaseConfig = {
    apiKey: "AIzaSyDxxxxxxxx...",
    authDomain: "paw-prosjekt.firebaseapp.com",
    projectId: "paw-prosjekt-xxxxx",
    storageBucket: "paw-prosjekt-xxxxx.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcdef123456"
};
```

### Trinn 4: Aktiver Google-innlogging

1. I Firebase Console, gå til Authentication → Sign-in method
2. Klikk på "Google"
3. Klikk "Enable"
4. Velg en support-e-post
5. Klikk "Save"

### Trinn 5: Legg til autoriserte domener

1. I Authentication → Settings
2. Scroll ned til "Authorized domains"
3. Legg til disse:
   - `localhost`
   - `127.0.0.1`

Når du distribuerer, legg til ditt domene her!

## Hvordan redigere innhold

### Legge til eller redigere raser

Alle rasedata er i `data/breeds.json`. Her er malen for en ny rase:

```json
{
  "id": "breed-id-in-lowercase",
  "name": "Rasens navn",
  "emoji": "🐕",
  "shortDescription": "Kort beskrivelse av rasen",
  "size": "Stor (25-36 kg)",
  "weight": "25-36 kg",
  "lifespan": "10-12 år",
  "originCountry": "Land",
  "temperament": ["Temperament 1", "Temperament 2", "Temperament 3"],
  "energyLevel": 4,
  "familyFriendly": 5,
  "trainingDifficulty": 2,
  "groomingNeeds": 2,
  "barkingTendency": 2,
  "funFacts": [
    "Interessant faktum 1",
    "Interessant faktum 2",
    "Interessant faktum 3",
    "Interessant faktum 4"
  ],
  "healthIssues": [
    {
      "name": "Helseproblemnavn",
      "severity": "High|Medium|Low",
      "description": "Beskrivelse av problemet"
    }
  ],
  "feedingGuide": {
    "puppy": "Valp-ernæringsveiledning...",
    "adult": "Voksen-ernæringsveiledning...",
    "senior": "Senior-ernæringsveiledning..."
  },
  "groomingGuide": "Detaljert pleie- og grooming-guide...",
  "timeline": [
    {
      "phase": "Fasens navn",
      "weeks": "0-4",
      "description": "Beskrivelse av fasen",
      "milestones": ["Milepæl 1", "Milepæl 2", "Milepæl 3"],
      "tips": "Tips for denne fasen",
      "icon": "😀",
      "color": "pink"
    }
  ],
  "relatedBreeds": ["breed-id-1", "breed-id-2"]
}
```

**Rating-verdier:**
- `energyLevel`, `familyFriendly`: 1-5 (5 = høyest)
- `trainingDifficulty`: 1-5 (5 = vanskeligst)
- `groomingNeeds`, `barkingTendency`: 1-5

**Fasefarger:**
- `pink` - Nybakt valp
- `blue` - Ung valp
- `green` - Ungdom
- `purple` - Ung voksen
- `gold` - Voksen/senior

### Redigere tekst på sidene

De fleste tekstene er direkte i HTML-filene. For å endre:

1. Åpne HTML-filen (f.eks. `index.html`)
2. Bruk Ctrl+F / Cmd+F for å søke etter teksten
3. Rediger direkte i VS Code
4. Lagre filen (Ctrl+S / Cmd+S)
5. Nettstedet oppdateres automatisk hvis du bruker Live Server

### Endre farger

Alle farger er definert i `css/style.css` øverst som CSS-variabler:

```css
:root {
    --primary-dark: #1B3A5C;      /* Mørkeblå */
    --accent-coral: #E8364F;      /* Korall rødt */
    --accent-blue: #2E75B6;       /* Himmelblå */
    --light-bg: #F0F4F8;          /* Lys bakgrunn */
    --white: #FFFFFF;
}
```

Endre disse verdiene for å oppdatere hele nettstedet!

## Distribuere nettstedet

### Alternativ 1: Netlify (Anbefalt - Gratis!)

1. Gå til [https://netlify.com](https://netlify.com)
2. Klikk "Sign up"
3. Velg "GitHub" (du må være innlogget på GitHub)
4. Fyll inn som bedt
5. I Netlify-dashbordet: "Add new site" → "Import an existing project"
6. Koble til din GitHub-repo som inneholder PAW
7. Under "Build settings", sett:
   - Build command: (tomt)
   - Publish directory: `.` eller mappen med HTML-filene
8. Klikk "Deploy"

**URLs vil se slik ut:** `your-site.netlify.app`

### Alternativ 2: Vercel

1. Gå til [https://vercel.com](https://vercel.com)
2. Klikk "Sign Up"
3. Velg "GitHub"
4. Godta tillatelses-forespørselen
5. "Import a Git Repository" → velg PAW-repoen
6. Klikk "Deploy"

**URLs vil se slik ut:** `paw.vercel.app`

### Alternativ 3: GitHub Pages (Gratis, enkel)

1. Opprett en GitHub-repo med navn `brukernavn.github.io`
2. Last opp alle PAW-filene til denne repoens root
3. Nettstedet blir live på `https://brukernavn.github.io`

### Etter distribusjon

1. **Oppdater Firebase Authorized Domains:**
   - Firebase Console → Authentication → Settings
   - Legg til ditt nye domene
   - Eksempel: `paw.netlify.app`

2. **Oppdater sosiale media-lenker:**
   - Rediger `index.html` footer
   - Endre `href="#"` til dine sosiale-media-profiler

## Feilsøking

### Spørsmål: "Google-innlogging virker ikke"

**Løsning:**
1. Sjekk at Firebase er aktivert i `js/app.js`
2. Bekrefter du at du har lagt inn riktig config?
3. Sjekk at Google-innlogging er aktivert i Firebase Console
4. Sjekk at ditt domene er i "Authorized domains"

### Spørsmål: "Raser vises ikke på hjemmesiden"

**Løsning:**
1. Åpne Developer Tools (F12)
2. Gå til Console
3. Se etter røde feilmeldinger
4. Kontroller at `data/breeds.json` finnes
5. Kontroller at JSON er gyldig (test på [jsonlint.com](https://jsonlint.com))

### Spørsmål: "Live Server virker ikke"

**Løsning:**
1. Installer Live Server-utvidelsen i VS Code
2. Høyreklikk på `index.html` → "Open with Live Server"
3. Eller: Åpne Command Palette (Ctrl+Shift+P) og søk "Live Server: Open with Live Server"

### Spørsmål: "Nettstedet ser rart ut på mobil"

**Løsning:**
- Nettstedet er fullt responsiv, men sletter cacheen kan hjelpe:
  1. Trykk F12 for Developer Tools
  2. Høyreklikk på refresh-knappen (øverst)
  3. Velg "Empty cache and hard refresh"

## Kodetips for programmering

### Legge til en ny side

1. Opprett en ny HTML-fil (f.eks. `guides.html`)
2. Kopier strukturen fra `index.html`
3. Oppdater `<title>` og innhold
4. Legg til link i navbar på alle sidene

### Bruke JavaScript-funksjoner

Fra `js/app.js` kan du bruke:
- `dataManager.loadBreeds()` - Last alle raser
- `dataManager.getBreedById('labrador-retriever')` - Få en spesifikk rase
- `auth.signInWithGoogle()` - Innloggingsfunksjon
- `utils.shareOnSocial('facebook', 'Din tekst')` - Del på sosiale medier

Eksempel:
```javascript
const breed = dataManager.getBreedById('golden-retriever');
console.log(breed.name); // "Golden Retriever"
```

## Vanlige endringer

### Endre banner "Under utvikling"

I `index.html`, finn:
```html
<div id="devBanner" class="bg-yellow-100...">
    🚧 Denne siden er under utvikling
</div>
```

For å skjule: bytt `id="devBanner"` til `class="hidden"`

### Endre tekst på hvilken som helst side

Bruk Ctrl+F / Cmd+F for å søke etter teksten i HTML-filen, og rediger den direkte.

## Support og ressurser

- **Firebase dokumentasjon:** https://firebase.google.com/docs
- **Tailwind CSS:** https://tailwindcss.com/docs
- **MDN Web Docs:** https://developer.mozilla.org/en-US/
- **Google Fonts:** https://fonts.google.com

## Lisens

Opprettet for privat bruk.

---

**Versjon:** 1.0
**Sist oppdatert:** 2024
**Forfattere:** Daniel & Claude
