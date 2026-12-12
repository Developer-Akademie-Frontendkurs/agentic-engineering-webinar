# Spec 2 – Sylvester-Feuerwerk-Batterie: Detail-Entscheidungen

## Meta

- **Nummer:** 2
- **Erstellt:** 2026-12-12
- **Status:** Abgeschlossen (Runde 2) – Antworten eingearbeitet
- **Quelle:** `project-silvester/specs/spec1.md`

## Ausgangslage

Runde 1 hat die Fundament-Entscheidungen festgelegt: Vanilla HTML/CSS/JS ohne Build, zwei Pflicht-Epics, 12 Stufen, agentengeschriebene Inhalte für Kinder von ca. 8–12 Jahren, stilisierte CSS/SVG-Batterie, dreiphasiges stummes Finale, lokale Persistenz und eine standardmäßig deaktivierte Countdown-Logik.

Runde 2 klärt die davon abhängenden Detail-Entscheidungen: konkrete `speedclick`-Mechanik, Hinweis- und Weiter-Flow, Persistenz-Lifecycle, Sound, Datenauslieferung, Testbarkeit der Datumslogik, Reset-Bestätigung und Verifikationsumfang. Alle Empfehlungen des Agents wurden übernommen.

## Design-Tree dieser Runde

### Q1 – `speedclick`-Mechanik & Barrierefreiheit

**Frage:** 5 Ziele erscheinen nacheinander an zufälligen Positionen, werden in Erscheinungsreihenfolge angetippt, Zeitlimit 8 s; Fehlgriff/Zeitablauf = Blindgänger, unbegrenzte Wiederholung. Zusätzlich ein „Ohne Zeitdruck“-Modus (Tab + Enter, kein Timer), umschaltbar und bei `prefers-reduced-motion` automatisch aktiv. Alternativen: beliebige Reihenfolge, reiner Reaktionstest, nur Maus.

**Empfohlene Antwort:** Ja – genau so.

**Antwort des Nutzers:** Ja – Empfehlung übernommen.

### Q2 – Fehlversuche & Hinweise

**Frage:** Freundlicher Blindgänger-Text, unbegrenzte Versuche. Gestufte, generische Hinweise: 1. Fehler = Ermutigung; 2. Fehler = konkreter Hinweis (`mc`: falsche Option ausblenden, `text`: ersten Buchstaben zeigen, `speedclick`: Tipp); 3. Fehler = richtige Lösung markieren, Bestätigung weiterhin nötig. Keine zusätzlichen Hint-Daten pro Frage. Alternativen: keine Hinweise, Lösung sofort, Tipp-Button.

**Empfohlene Antwort:** Ja – gestufte Hinweise ohne zusätzliches Datenfeld.

**Antwort des Nutzers:** Ja – Empfehlung übernommen.

### Q3 – Belohnungs- und Weiter-Flow

**Frage:** Nach richtiger Antwort kurze Belohnungsanimation + Spruch, dann expliziter Button „Weiter zur nächsten Lunte“ (Fokus wandert dorthin, kein Auto-Close). Gelöste Stufen bleiben nicht anklickbar und zeigen nur Zustand und Label. Alternativen: Auto-Close nach 1,2 s, gelöste Stufen anklickbar.

**Empfohlene Antwort:** Ja – expliziter Weiter-Button, gelöste Stufen inert.

**Antwort des Nutzers:** Ja – Empfehlung übernommen.

### Q4 – Persistenz-Lifecycle

**Frage:** (a) Fortschritt pro Saison mit Jahres-Key (z. B. `silvester-battery:2026`), sodass am nächsten Sylvester ein frisches Spiel startet? (b) Bei vollständig gelöster Batterie beim Laden kein Auto-Finale, sondern voll gezündete Batterie mit „Finale erneut ansehen“? Alternativen: jahresübergreifend bis zum manuellen Reset; Finale bei jedem Reload automatisch.

**Empfohlene Antwort:** Ja zu beidem – Saison-Key und kein Auto-Finale beim Reload.

**Antwort des Nutzers:** Ja – Empfehlung übernommen.

### Q5 – Sound

**Frage:** Finale komplett stumm (kein Sound-Code) oder minimaler WebAudio-Sound mit Mute-Button? Alternativen: minimaler Sound mit Mute, Sound nur auf Knopfdruck.

**Empfohlene Antwort:** Ja – komplett stumm.

**Antwort des Nutzers:** Ja – Empfehlung übernommen.

### Q6 – Daten & lokaler Dev-Server

**Frage:** Stufen in `project-silvester/data/stages.json`, per `fetch` geladen, mit winzigem lokalem Static-Server (`server.js`, nur Node-Standardbibliothek, keine Zusatzpakete) und projekt-eigenem `npm run dev`? Alternativen: `stages.js` als ES-Modul, `npx serve`, json-server als Datenquelle, alles hardcoded.

**Empfohlene Antwort:** Ja – `stages.json` + `fetch` + kleiner Node-Server + `npm run dev`.

**Antwort des Nutzers:** Ja – Empfehlung übernommen.

### Q7 – Countdown-Testoverride

**Frage:** Zentrale Konstante `COUNTDOWN_ENABLED` in `config.js` plus URL-Override `?countdown=1` (nur Entwicklung/Demo, im README dokumentiert), damit der echte Modus ohne Code-Änderung testbar ist? Alternativen: nur Konstante, UI-Toggle, Default `true`.

**Empfohlene Antwort:** Ja – Konstante plus URL-Override, kein UI-Toggle.

**Antwort des Nutzers:** Ja – Empfehlung übernommen.

### Q8 – Reset-Bestätigung

**Frage:** „Neues Spiel“ verlangt eine Bestätigung im App-Look („Wirklich neu starten? Der Fortschritt geht verloren.“) statt eines nativen `confirm()`. Alternativen: natives `confirm()`, kein Dialog.

**Empfohlene Antwort:** Ja – eigener kleiner Bestätigungsdialog.

**Antwort des Nutzers:** Ja – Empfehlung übernommen.

### Q9 – Verifikation

**Frage:** Manuelle Akzeptanzprüfung anhand der Checkliste aus dem Plan (plus Browser-Test auf Desktop und Handy), keine automatisierten Tests; Checkliste im Projekt-README dokumentiert. Alternativen: Playwright-Smoke-Test, nur manuell ohne Doku.

**Empfohlene Antwort:** Ja – manuelle Checkliste, keine Test-Abhängigkeiten.

**Antwort des Nutzers:** Ja – Empfehlung übernommen.

## Beschlüsse

1. **`speedclick`:** 5 Ziele erscheinen nacheinander an zufälligen Positionen und müssen in Erscheinungsreihenfolge angetippt werden. Zeitlimit 8 Sekunden. Fehlgriff oder Zeitablauf führt zum Blindgänger; unbegrenzte Wiederholung. Ein „Ohne Zeitdruck“-Modus ist im Dialog umschaltbar, per Tab + Enter bedienbar und bei `prefers-reduced-motion` automatisch aktiv.
2. **Hinweis-Strategie:** Erster Fehler = Ermutigung; zweiter Fehler = konkreter generischer Hinweis (bei `mc` eine falsche Option ausblenden, bei `text` den ersten Buchstaben zeigen, bei `speedclick` einen Tipp); dritter Fehler = richtige Lösung markieren, Bestätigung durch den Spieler bleibt nötig. Keine zusätzlichen Hint-Felder im Stufen-Datenmodell.
3. **Belohnung/Weiter:** Nach richtiger Antwort erscheint die Belohnung im Dialog. Ein expliziter Button „Weiter zur nächsten Lunte“ schließt den Dialog; der Fokus wandert dorthin. Kein Auto-Close. Gelöste Stufen sind nicht anklickbar und zeigen nur Zustand und Label.
4. **Persistenz:** Fortschritt wird pro Saison gespeichert (Key enthält die Saison, z. B. `silvester-battery:2026`). Bei vollständig gelöster Batterie wird beim Laden kein Finale automatisch abgespielt; stattdessen erscheint die voll gezündete Batterie mit „Finale erneut ansehen“.
5. **Sound:** Das Finale bleibt in Epic 1/2 komplett stumm. Es wird kein Sound-Code und kein Mute-Button gebaut.
6. **Daten & Dev-Server:** Die Stufen liegen in `project-silvester/data/stages.json` und werden per `fetch` geladen. Ein kleiner `server.js` (nur Node-Standardbibliothek) liefert die statischen Dateien. Im Projektordner gibt es ein eigenes `package.json` mit `npm run dev`; es sind keine Frontend-Laufzeitabhängigkeiten nötig.
7. **Countdown:** `COUNTDOWN_ENABLED` in `config.js` ist der zentrale Schalter; zusätzlich gibt es einen URL-Override `?countdown=1` für Entwicklung/Demo. Kein UI-Toggle.
8. **Reset:** „Neues Spiel“ verlangt eine Bestätigung im App-Look. Die genaue Platzierung eines jederzeit erreichbaren Reset-Buttons ist noch zu klären (siehe Frontier).
9. **Verifikation:** Manuelle Akzeptanzprüfung anhand der Checkliste aus dem Plan, zusätzlich Browser-Test auf Desktop und Handy. Keine automatisierten Tests; die Checkliste wird im Projekt-README dokumentiert.

## Frontier / Nächste Runde

Die folgenden Punkte sind Konsequenzen aus den bisherigen Beschlüssen und werden in Runde 3 gestellt:

- **Reset jederzeit:** Der Reset im Finale-Overlay reicht nicht, wenn das Spiel mitten im Durchlauf mit Geschwistern neu gestartet werden soll. Braucht es zusätzlich einen „Neu starten“-Button im Header?
- **Saison-Grenze:** Die Saison umfasst den 31.12. und den 1.1. Der Saison-Key sollte deshalb dem Jahr des 31.12. folgen (31.12.2026 + 1.1.2027 = Saison 2026), damit der Fortschritt über Mitternacht erhalten bleibt.
- **Testdatum:** `?countdown=1` aktiviert nur die Logik; außerhalb des Zeitfensters bleibt die Batterie verriegelt. Ein zusätzlicher Dev-Override `?date=...` würde das Testen des aktiven Modus und des Finales ermöglichen.
- **Restliche Implementierungsdetails:** Text-Normalisierung (`acceptedAnswers`, Umlaute, Groß/Klein, Leerzeichen), Datenvalidierung und Fehlerzustände, Fokusmanagement/`aria-live`, exakte Farbpalette/Typografie, keine MC-Options-Shuffle sowie Content-Feinschliff nach dem Nutzer-Review.

## Änderungsprotokoll

| Spec | Inhalt | Status |
| --- | --- | --- |
| `spec1.md` | Runde 1 – Fundament-Entscheidungen | Abgeschlossen, Antworten eingearbeitet |
| `spec2.md` | Runde 2 – Detail-Entscheidungen (Mechanik, Hinweise, Persistenz, Daten, Reset, Verifikation) | Abgeschlossen, Antworten eingearbeitet |
