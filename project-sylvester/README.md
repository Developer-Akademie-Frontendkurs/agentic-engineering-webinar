# Silvester-Feuerwerksbatterie

Ein Browser-Quiz in Form einer Feuerwerksbatterie: 12 Stufen, die Lunte für Lunte gezündet werden. Jede richtige Antwort lässt den Funken zur nächsten Stufe springen, falsche Antworten erzeugen einen Blindgänger.

## Starten

```bash
npm install                                  # einmalig im Repo-Root
npx json-server project-sylvester/backend/db.json
```

Danach `project-sylvester/index.html` im Browser öffnen. Der Datenserver muss während des Spielens laufen; ohne ihn zeigt das Spiel eine Fehlermeldung mit Retry-Button.

## Spielprinzip

- Nur Stufe 1 ist zu Beginn zündbar; jede weitere Stufe wird erst nach Lösen der vorherigen freigeschaltet.
- Ein Klick auf die bereite Stufe öffnet die Multiple-Choice-Frage.
- **Richtig:** Stufe gilt als gezündet, Belohnung erscheint, nächste Stufe wird frei.
- **Falsch:** „Blindgänger — versuch's noch mal!", die Stufe bleibt bereit.
- Gezündete Stufen bleiben anklickbar und zeigen ihre Belohnung erneut.
- Fortschritt überlebt einen Reload (`localStorage`); „Fortschritt zurücksetzen" verriegelt alles wieder.

## Struktur

```
project-sylvester/
├── index.html
├── styles.css
├── js/
│   ├── config.js      # API-URL, Storage-Key, Toggles
│   ├── api.js         # Stufen von json-server laden
│   ├── state.js       # Fortschritt, Freischalt-Logik, Persistenz
│   ├── render.js      # Batterie und Zustände rendern
│   ├── quiz.js        # Dialog, Antwortprüfung, Belohnung
│   └── main.js        # Start, Reset, Fehlerbehandlung
├── backend/db.json    # 12 Stufen (Datenquelle)
├── docs/adr/          # Architektur-Entscheidungen
├── specs/             # gehärtete Grill-Specs
└── CHANGELOG.md
```

## Konfiguration

`js/config.js`:

- `API_BASE` — Adresse des json-servers (Default `http://localhost:3000`).
- `COUNTDOWN_ENABLED` — noch ohne Wirkung; die Datums-/Countdown-Logik folgt in Epic 2.
- `STORAGE_KEY` — Schlüssel für den lokalen Fortschritt.

## Hintergrund

Die Stufen liegen in `backend/db.json`; die Oberfläche ist reines HTML/CSS/JS ohne Build-Schritt. Details und Entscheidungen siehe `specs/spec1.md`–`spec3.md` und `docs/adr/`.
