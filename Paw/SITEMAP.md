# PAW Sitemap & Navigasjon

Komplett oversikt over alle sider og hvordan de henger sammen.

## Navigasjonsstruktur

```
┌─────────────────────────────────────────────────────┐
│                    HJEMMESIDE                       │
│                   index.html                        │
│   (Oversikt over all rasene, søk og filter)        │
└──────┬──────────────────┬──────────────────┬────────┘
       │                  │                  │
       ▼                  ▼                  ▼
   ┌─────────┐      ┌──────────┐      ┌──────────┐
   │  RASEGUIDE    │   QUIZ    │      │  PROFIL  │
   │ breed.html    │ quiz.html │      │profile.html
   │ (se detaljer) │ (test deg)│      │(innlogget)
   └────────────────────────────────────────────────┘
```

## Sidefunksjoner

### 1. index.html (HJEMMESIDE)

**URL:** `/index.html` eller bare `/`

**Innhold:**
- Navigasjonsbar (øverst fast)
  - Logo og navn "PAW"
  - Lenker: Raser, Quiz, Om oss
  - Innloggingsknapp (Google)
- Helotekst med CTA
  - "Følg hundens utvikling — uke for uke"
  - Knapper: "Utforsk raser" og "Ta quizen"
- "Slik fungerer det" seksjon (3 kolonner)
- Rasegrid (søkbar og filtrerbar)
  - Alle raser fra `data/breeds.json`
  - Klikkbar for å gå til breed.html
  - Viser: emoji, navn, kort beskrivelse, temperament, ratings
- Newsletter signup
- Footer med lenker

**Datakilde:** `data/breeds.json`

---

### 2. breed.html (RASEGUIDE)

**URL:** `/breed.html?id=labrador-retriever`

**Parameter:** `?id=[breed-id]`

**Innhold:**
- Breadcrumb-navigasjon (Hjem > Raser > Rasenavn)
- Hero-seksjon
  - Stor emoji
  - Rasenavn og kort beskrivelse
  - Quick facts (størrelse, vekt, levetid, land)
- Rating-visuell (stjerner/streker) for:
  - Energinivå
  - Familie-vennlighet
  - Trenings-vanskelighetsgrad
  - Pleie-behov
- "Visste du at...?" seksjon
  - Utvidbare blytetider
  - Interessante fakta om rasen
- **INTERACTIVE TIMELINE** (stjernefunksjonen!)
  - Visuell tidslinje med ikoener
  - Klikk for å utvide/kollapps faser
  - Hver fase viser:
    - Fase-navn og uke-rekkevidde
    - Beskrivelse
    - Milepæler
    - Tips
- Ernæringsveiledning med faner
  - Valp / Voksen / Senior
- Helseproblem som kort (med alvorlighetsgrad)
- Pleie- og grooming-guide
- Del-knapper (sosiale medier)
- Relaterte raser (lenker til andre breed.html)
- Footer

**Datakilde:** `data/breeds.json` - leser `?id=` parameter

---

### 3. quiz.html (PERSONALISERT QUIZ)

**URL:** `/quiz.html`

**Innhold:**
- Progresjonslinje (øverst)
  - Spørsmål X av Y
  - Prosentvis fremgang
- Spørsmål ett av gangen
  - 10 spørsmål totalt
  - Visual kort-stil svar-alternativer
  - Med ikoner og tekst
  - Valgt alternativ fremheves
- Navigasjonsknapper
  - Forrige (disabled på første)
  - Neste / Se resultater
- **Resultater-siden** (efter siste spørsmål)
  - Topp 3 matchende raser
  - Match-prosent for hver
  - Link til full raseguide
  - Del-knapp for sosiale medier
  - "Ta quizen igjen"-knapp

**Spørsmål:**
1. Bolig (Leilighet / Hus med hage / Gård)
2. Aktivitetsnivå (Sofakos / Daglige turer / Aktiv / Ekstremsport)
3. Erfaring (Aldri / Som barn / Erfaren)
4. Familie (Alene / Par / Små barn / Store barn)
5. Tid daglig (1-2 timer / 3-4 timer / 5+ timer)
6. Størrelse (Liten / Mellomstor / Stor / Spiller ingen rolle)
7. Pelspleie (Minimal / Moderat / Høyt)
8. Bråk (Stille / Litt ok / Bryr meg ikke)
9. Formål (Familie / Trening / Vakt / Terapi)
10. Viktigst (Lett å trene / God med barn / Lojalitet / Morsom)

**Datakilde:** `js/quiz.js` (scoring), `data/breeds.json` (resultater)

---

### 4. profile.html (BRUKERPROFIL)

**URL:** `/profile.html` (krever innlogging)

**Funksjonalitet:**
- Sjekker om bruker er innlogget
- Hvis ikke innlogget → omdirigeres til `index.html`
- Hvis innlogget:

**Innhold:**
- Bruker-info
  - Profilbilde (fra Google)
  - Navn (fra Google)
  - E-postadresse (fra Google)
- "Mine hunder" seksjon
  - Liste over registrerte hunder
  - Knapp "Legg til hund" (åpner modal)
  - For hver hund vises:
    - Navn, rase, alder
    - Link til raseguide
    - Slett-knapp
- Modal "Legg til hund"
  - Input: Hundens navn
  - Dropdown: Velg rase
  - Datepicker: Fødselsdato
  - Lagre / Avbryt-knapper
- "Favoritttraser" seksjon
  - Raser bruker har marked som favoritt
  - Link til full raseguide
  - Slett-knapp
- "Quiz-historikk" seksjon
  - Liste over tidligere quiz-resultater
  - Dato, beste match, link til resultat

**Datakilde:**
- `localStorage` for brukerprofil-data
- `data/breeds.json` for raseopplister

---

## Dataflyt

### Brukerprofil

```
Google OAuth (Firebase)
    ↓
localStorage['pawUser'] = {
    uid, displayName, email, photoURL
}
    ↓
profile.html (leser fra localStorage)
```

### Raseguide

```
URL Parameter: ?id=labrador-retriever
    ↓
breed.html JS: leser parameter
    ↓
fetch('data/breeds.json')
    ↓
Finn breed med matchende id
    ↓
Render all info på siden
```

### Quiz

```
Svar på 10 spørsmål
    ↓
Lagre alle svar i Quiz.answers
    ↓
Beregn score for hver rase (scoring-algoritme)
    ↓
Sorter og vis topp 3
    ↓
Hvis innlogget: save resultat til localStorage
```

## Lenk-oversikt

### Internt (relativ)

| Fra | Til | Link |
|-----|-----|------|
| Alle | index.html | `<a href="index.html">` eller `<a href="#">` |
| index.html | breed.html | `<a href="breed.html?id={breedId}">` |
| index.html | quiz.html | `<a href="quiz.html">` |
| breed.html | index.html | `<a href="index.html">` |
| breed.html | breed.html (annen rase) | `<a href="breed.html?id={relatedId}">` |
| quiz.html | resultater | Internt på siden |
| profil.html | breed.html | `<a href="breed.html?id={breedId}">` |

### Ekstern (Full URL)

| Funksjon | Kode |
|----------|------|
| Facebook | `https://www.facebook.com/sharer/sharer.php?u=[URL]` |
| Twitter | `https://twitter.com/intent/tweet?text=[TEXT]&url=[URL]` |
| WhatsApp | `https://wa.me/?text=[TEXT]%20[URL]` |
| Firebase | `https://console.firebase.google.com` |

## Fileavhengigheter

```
index.html
├── css/style.css
├── data/breeds.json
└── js/app.js
    ├── Firebase SDK
    └── Google Auth

breed.html
├── css/style.css
├── data/breeds.json
└── js/app.js

quiz.html
├── css/style.css
├── data/breeds.json
├── js/app.js
└── js/quiz.js
    └── Scoring algoritme

profile.html
├── css/style.css
├── data/breeds.json
└── js/app.js
    └── localStorage
```

## Query Parameters

| Parameter | Verdi | Eksempel | Side |
|-----------|-------|----------|------|
| `id` | breed-id | `?id=labrador-retriever` | breed.html |

## localStorage Datastruktur

```javascript
// Bruker-data
localStorage['pawUser'] = {
    uid: "google-user-id",
    displayName: "Daniel",
    email: "daniel@example.com",
    photoURL: "https://..."
}

// Bruker-spesifikk data
localStorage['pawUserData_[uid]'] = {
    dogs: [
        {
            id: 1234567890,
            name: "Rex",
            breedId: "labrador-retriever",
            birthdate: "2024-01-15",
            addedDate: "2024-04-15T10:00:00Z"
        }
    ],
    favorites: ["golden-retriever", "labrador-retriever"],
    quizHistory: [
        {
            date: "2024-04-15T10:00:00Z",
            topBreed: { id, name, emoji },
            allResults: [...],
            answers: {...}
        }
    ],
    preferences: {}
}
```

## Sikkerhet og Innlogging

**Innlogging-flow:**

1. Bruker klikker "Logg inn"-knapp
2. Firebase-popup åpnes
3. Bruker logger inn med Google
4. Callback lagrer `pawUser` i localStorage
5. UI oppdateres med bruker-info
6. Profil.html sjekker `localStorage['pawUser']` - hvis ikke innlogget, redirect til index

**Ingen sikker server-side lagring** - alt er localStorage (for demo). I produksjon skulle dette være Firestore.

---

**Sist oppdatert:** 2024-04-15
