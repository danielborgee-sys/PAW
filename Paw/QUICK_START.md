# PAW - Rask Start Guide

Du trenger ikke programmering-kunnskaper for å kjøre PAW-nettstedet!

## 1. Kjør lokal (Minutter 1-2)

### Åpne i nettleseren

1. Åpne `C:\Users\[dittNavn]\Desktop\PAW\index.html` direkte i nettleseren
2. Klikk på filene som åpnet seg! Eller dra dem til nettleseren.

**Alt fungerer allerede unntatt Google-innlogging!**

## 2. Installer Live Server i VS Code (Minutter 3-5)

Live Server gjør at endringer dine vises øyeblikkelig:

1. Åpne VS Code
2. Gå til **Extensions** (venstre sidebar, eller Ctrl+Shift+X)
3. Søk etter "Live Server"
4. Installer utvidelsen av "Ritwick Dey"
5. Høyreklikk på `index.html` → Velg "Open with Live Server"

Nettstedet åpnes på `http://localhost:5500` - nå vil alle endringer vises med en gang!

## 3. Rediger innhold (Enkel!)

### Endre farger

Åpne `css/style.css` og finn øverst:

```css
:root {
    --primary-dark: #1B3A5C;      /* Bytt denne til ny farge */
    --accent-coral: #E8364F;
    --accent-blue: #2E75B6;
    --light-bg: #F0F4F8;
}
```

Lim inn ny fargekode (f.eks. fra [Color Picker](https://htmlcolorcodes.com/))

### Legg til ny hunderas

1. Åpne `data/breeds.json`
2. Finn det siste `}` i `"breeds": [...]` array
3. Legg til komma `,` før det siste `}`
4. Kopier en av de eksisterende rasene og endre:
   - `"id": "my-new-breed"` (bruk små bokstaver, bindestreker)
   - `"name": "Rasenavn"` (norsk navn)
   - `"emoji": "🐕"` (velg emoji)
   - `"shortDescription": "Kort beskrivelse"`
   - Alt annet etter samme mønster

5. Lagre filen (Ctrl+S)
6. Nettstedet oppdateres automatisk!

### Rediger tekst på sidene

1. Åpne HTML-filen (f.eks. `index.html`)
2. Bruk Ctrl+F for å søke etter teksten du vil endre
3. Rediger direkte og lagre
4. Se resultatet med Live Server!

## 4. Sett opp Google-innlogging (Valgfritt - 10 minutter)

Hvis du vil at brukere skal kunne logge seg inn:

1. Gå til [console.firebase.google.com](https://console.firebase.google.com)
2. Klikk "Legg til prosjekt"
3. Navn: `PAW`, velg "Disable Google Analytics"
4. Klikk `</>` for å legge til web-app
5. Navn: `PAW Website`
6. **Kopier hele config-objektet** (APIKey, authDomain, etc.)
7. Åpne `js/app.js` i VS Code
8. Finn `const firebaseConfig = {` på ca. linje 7
9. Erstatt hele objektet
10. I Firebase Console → Authentication → Sign-in method
11. Klikk "Google" → "Enable" → velg e-post → "Save"
12. I Firebase Console → Authentication → Settings
13. Legg til "localhost" under "Authorized domains"

**Ferdig!** Innlogging skal nå fungere.

## 5. Distribuere på nettet (Gratis!)

### Vercel (enklest - 5 minutter)

1. Gå til [vercel.com](https://vercel.com) → "Sign Up"
2. Velg "GitHub"
3. Lag en ny GitHub-repo med dine PAW-filer
4. I Vercel: "Import Git Repository"
5. Velg din PAW-repo
6. Klikk "Deploy"
7. **Klar!** Nettstedet er live på `your-site.vercel.app`

### Netlify (også gratis)

1. Gå til [netlify.com](https://netlify.com) → "Sign up"
2. Velg "GitHub"
3. "Add new site" → "Import an existing project"
4. Velg din PAW-repo
5. "Deploy"
6. **Klar!** Nettstedet er live på `your-site.netlify.app`

## Filer du trenger å vite om

- **`index.html`** - Hjemmeside
- **`breed.html`** - Raseguide-side (endrer seg basert på URL)
- **`quiz.html`** - Personalisert quiz
- **`profile.html`** - Brukerprofil
- **`data/breeds.json`** - Alle rasedata (REDIGER DENNE!)
- **`js/app.js`** - Firebase-konfig her
- **`css/style.css`** - Farger og styling
- **`README.md`** - Fullstendig dokumentasjon

## Tipps

- **Hvis nettstedet ikke oppdateres:** Trykk Ctrl+Shift+R for "hard refresh"
- **JSON-feil:** Kopier `breeds.json` inn i [jsonlint.com](https://jsonlint.com) for å sjekke
- **Farger:** Bruk [coolors.co](https://coolors.co) for å finne fine farger
- **Emoji:** [emoji-pedia.org](https://emojipedia.org) for å finne emoji-koder
- **Icons:** Se eksisterende emoji-bruk for inspirasjon

## Hva kan jeg endre uten programmering?

✅ Tekst på sidene  
✅ Farger  
✅ Hundedata (navn, størrelse, egenskaper)  
✅ Bilder/emoji  
✅ Lenker i footer  

## Hva krever programmering?

❌ Legge til helt nytt funksjonalitet  
❌ Endre database-struktur  
❌ Legge til nye sider med kompleks logikk  

(Men de fleste endringer er enkle!)

## Trenger du hjelp?

1. Se `README.md` for fullstendig dokumentasjon
2. Sjekk `js/app.js` kommentarer for kodehjelpMal
3. Google "[feature] MDN" - Mozilla Developer Network er fantastisk
4. Bruk GitHub Copilot i VS Code for kodeforslag

---

**Lykke til med PAW! 🐾**

Spørsmål? Se README.md eller prøv å søke på det du ønsker å endre.
