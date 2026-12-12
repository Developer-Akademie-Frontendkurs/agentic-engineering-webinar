# 🎄 Adventskalender-Quiz

Ein digitaler Adventskalender mit 24 Türchen: Jedes Türchen öffnet eine
weihnachtliche Aufgabe. Erst wenn sie gelöst ist, wird das nächste Türchen
spielbar. Gelöste Türchen zeigen eine kleine Belohnung, der Fortschritt bleibt
über einen Reload hinweg erhalten.

Die gehärtete Spezifikation liegt in [`specs/spec1.md`](specs/spec1.md) und
[`specs/spec2.md`](specs/spec2.md).

## Stack

- Angular 22 (Standalone Components, Signals, Zoneless)
- SCSS mit CSS Custom Properties, keine externen Fonts oder Bild-Assets
- Vitest für Unit-Tests
- Kein Router, kein SSR, keine State-Library

## Loslegen

```bash
npm install
npm start
```

Die App läuft danach unter <http://localhost:4200>.

Weitere Befehle:

```bash
npm run build            # Produktions-Build
npm test -- --watch=false # Unit-Tests einmalig
```

## Umfang

**Epic 1 ist umgesetzt:**

- unregelmäßiges 24er-Grid, Türchen 24 als größtes
- Zustände verriegelt / offen / gelöst, nur das nächste Türchen ist spielbar
- Multiple-Choice-Aufgaben mit freundlichem Fehlversuch-Feedback und
  Hinweis-Button nach dem zweiten Fehlversuch
- Belohnungskarte pro Türchen
- Fortschritt in `localStorage`, jahresbezogen; Reset mit Bestätigungsdialog
- Tastaturbedienung, `aria-live`-Rückmeldungen, sichtbarer Fokus,
  `prefers-reduced-motion`

**Epic 2 folgt noch:**

- `DATE_LOCK_ENABLED` mit Advents-Nachhol-Logik und Dev-Zeitoverride
- `text`- und `speedclick`-Aufgaben (aktuell sind alle 24 Türchen
  vorübergehend `mc`, damit Epic 1 vollständig durchspielbar ist)
- dreiphasiges Finale an Türchen 24
- Sound bleibt bewusst aus

## Projektstruktur

```
project-adventskalender/
├── specs/                 # Grill-Protokolle (Quelle der Wahrheit)
├── docs/adr/              # Architektur-Entscheidungen
├── src/
│   ├── app/
│   │   ├── core/          # Daten, Modelle, Fortschritt, Uhr
│   │   └── features/
│   │       ├── calendar/  # 24er-Grid und Türchen
│   │       └── quiz/      # Aufgaben- und Belohnungsdialog
│   ├── styles.scss        # Globale Tokens, Buttons, Dialog-Backdrop
│   └── index.html
└── CHANGELOG.md
```

## Datenmodell

Die 24 Aufgaben stehen typisiert in
`src/app/core/data/questions.ts` (`McQuestion | TextQuestion |
SpeedClickQuestion`). Jede Aufgabe hat Tag, Frage, Hinweis und Belohnung. Beim
Import wird geprüft, dass genau 24 eindeutige Tage vorhanden sind und die
Antwortindizes gültig sind.

## Persistenz

Der Fortschritt liegt unter `adventskalender:v1:<jahr>` im `localStorage`.
Jedes Jahr startet automatisch leer. Defekte oder lückenhafte Daten werden
verworfen, statt den Kalender in einen unmöglichen Zustand zu bringen.
