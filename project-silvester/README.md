# Sylvester-Batterie 🎆

Ein kleines Browser-Spiel für den Sylvester-Abend: Zünde eine mehrstufige
Feuerwerksbatterie Lunte für Lunte bis zum Finale. Jede richtige Antwort lässt
den Funken zur nächsten Stufe springen; falsche Antworten werden zum
Blindgänger.

## Schnellstart

Voraussetzung: Node.js (zum Starten des kleinen lokalen Static-Servers).
Es sind **keine** npm-Pakete zu installieren.

```bash
cd project-silvester
npm run dev
```

Danach im Browser öffnen: **http://127.0.0.1:3000**

> Bitte nicht direkt über `file://` öffnen — die Stufen werden per `fetch`
> geladen, dafür braucht es den lokalen Server.

## Steuerung

- Stufen und Antworten sind per Maus, Touch und Tastatur bedienbar.
- **Tab** wechselt den Fokus, **Enter/Leertaste** aktiviert.
- **Esc** schließt den Quiz-Dialog.
- „Neu starten“ im Header setzt den Fortschritt nach einer Bestätigung zurück.

## Was Epic 1 enthält

- Vertikale Batterie mit **12 Stufen** von unten (Stufe 1) nach oben (Finale).
- Klare Zustände: **verriegelt**, **bereit/gezündet** — mit Icon, Text und
  `aria-label`, nicht nur über Farbe.
- Sequenzielle Freischaltung: Nur die nächste Stufe ist zündbar.
- Multiple-Choice-Quiz mit:
  - freundlichem Blindgänger-Feedback und unbegrenzten Versuchen,
  - gestuften Hinweisen (Ermutigung → Hinweis → markierte Lösung),
  - Belohnungstext und explizitem „Weiter“-Button.
- Fortschritt in `localStorage`, **saisonal** gespeichert (31.12. und 1.1.
  gehören zur selben Saison).
- Reset mit Bestätigungsdialog.
- Fortschrittsanzeige im Header und als schwebende Anzeige beim Scrollen.
- Einfaches Abschluss-Overlay nach Stufe 12 (das große Mitternachts-Finale
  folgt in Epic 2).

## Noch nicht enthalten (Epic 2)

- `text`- und `speedclick`-Aufgaben (aktuell sind alle 12 Stufen `mc`).
- Countdown-/Datumslogik (`COUNTDOWN_ENABLED`, `?countdown=1`, `?date=...`).
- Das große dreiphasige Mitternachts-Finale.
- Die finale Verteilung der Aufgabentypen (ca. 6× `mc`, 3× `text`,
  3× `speedclick`).

## Projektstruktur

```
project-silvester/
├── data/
│   └── stages.json          # 12 Stufen (Frage, Optionen, Belohnung, Label)
├── js/
│   ├── app.js               # Bootstrap, UI-Zustand, Reset, Completion
│   ├── battery.js           # Rendering und Zustände der Batterie
│   ├── data.js              # Laden und Validieren von stages.json
│   ├── quiz.js              # Quiz-Dialog, Hinweise, Belohnung
│   ├── storage.js           # Saisonale localStorage-Persistenz
│   ├── config.js            # Zentrale Konfiguration
│   ├── icons.js             # Inline-SVGs für Zustände
│   └── utils.js             # Saisonjahr, nächste Stufe, Reduced Motion
├── styles/
│   ├── base.css             # Palette, Typografie, Header, Buttons
│   ├── battery.css          # Batterie, Lunten, Stufen-Zustände
│   └── dialog.css           # Quiz-, Bestätigungs- und Abschluss-Dialog
├── docs/adr/                # Architektur-Entscheidungen
├── specs/                   # Gehärtete Specs aus /grilling
├── index.html
├── server.js                # Kleiner Static-Server, keine Abhängigkeiten
└── package.json             # npm run dev
```

## Stufen anpassen

Die Inhalte liegen in [`data/stages.json`](data/stages.json). Jede Stufe hat
mindestens:

```json
{
  "stage": 1,
  "type": "mc",
  "question": "…",
  "options": ["…", "…", "…", "…"],
  "correctIndex": 2,
  "reward": "✨ …",
  "fuseLabel": "Boden-Lunte"
}
```

- `stage` muss eindeutig und lückenlos von 1 bis 12 sein.
- `correctIndex` zeigt auf die richtige Option.
- `type` ist in Epic 1 auf `mc` beschränkt; Epic 2 ergänzt `text` und
  `speedclick`.
- `fuseLabel` ist der sichtbare Name der Lunte.

Beim Laden werden die Daten validiert. Bei Fehlern erscheint ein freundlicher
Fehlerzustand statt eines stillen Absturzes.

## Persistenz

- Key: `silvester-battery:<Saisonjahr>`, z. B. `silvester-battery:2026`.
- Saisonjahr = Jahr des 31.12.; im Januar gilt das Vorjahr. Dadurch bleibt der
  Fortschritt über Mitternacht erhalten.
- Gespeichert werden eine Schema-Version und die gelösten Stufennummern.
- Defekte oder lückenhafte Daten werden bereinigt; defektes JSON führt zu einem
  sauberen Neustart.
- Ohne verfügbaren `localStorage` läuft das Spiel mit einem In-Memory-Fallback
  weiter (der Fortschritt geht dann beim Reload verloren).

## Accessibility

- Vollständige Tastaturbedienung, sichtbarer Fokus, native `<dialog>`-Fokussfalle.
- Zustände zusätzlich über Icon und Text, nicht nur über Farbe.
- Rückmeldungen über `aria-live`.
- `prefers-reduced-motion` deaktiviert Puls- und Glow-Animationen.
- Kontraste der relevanten Texte erfüllen WCAG AA (geprüft).
- Mobile Layout bei 390 px ohne horizontalen Overflow (geprüft).

## Manuelle Abnahme-Checkliste (Epic 1)

Automatisiert per Headless-Chrome-E2E und visuell per Screenshot geprüft am
2026-12-12:

- [x] Beim ersten Laden ist nur Stufe 1 zündbar; der Rest ist verriegelt.
- [x] Klick auf eine zündbare Stufe öffnet die zugehörige `mc`-Frage.
- [x] Falsche Antwort: Blindgänger-Hinweis, Stufe bleibt bereit, nächste Stufe
  bleibt verriegelt.
- [x] Richtige Antwort: Stufe wird gezündet, Belohnung erscheint, nächste Stufe
  wird bereit.
- [x] Man kann sich lückenlos von Stufe 1 bis 12 durcharbeiten.
- [x] Nach Reload bleibt der Fortschritt korrekt erhalten.
- [x] Stufe 12 löst das Abschluss-Overlay aus (das große Finale folgt in Epic 2).
- [x] „Neu starten“ setzt den Zustand nach Bestätigung sauber zurück.
- [x] Tastatur, Fokus, `aria-live` und Reduced Motion funktionieren.
- [x] Mobile Darstellung bei 390 px ohne horizontalen Overflow.

## Entwicklungshinweise

- `server.js` liefert nur Dateien aus diesem Ordner und setzt
  `Cache-Control: no-store`, damit Änderungen beim Reload sofort sichtbar sind.
- Der Server bindet standardmäßig an `127.0.0.1:3000`; Port und Host lassen sich
  über `PORT` und `HOST` überschreiben.
- Es gibt keinen Build-Schritt und keine Frontend-Abhängigkeiten.
- Architektur-Entscheidungen: [`docs/adr/`](docs/adr/).
