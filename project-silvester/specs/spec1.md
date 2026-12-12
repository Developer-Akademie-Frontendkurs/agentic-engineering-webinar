# Spec 1 – Sylvester-Feuerwerk-Batterie: Fundament-Entscheidungen

## Meta

- **Nummer:** 1
- **Erstellt:** 2026-12-12
- **Status:** Abgeschlossen (Runde 1) – Antworten eingearbeitet
- **Quelle:** `projektbeschreibung/sylvester-plan.md`
- **Projektordner:** `project-silvester/`

## Ausgangslage

Der rohe Plan beschreibt eine mehrstufige Feuerwerks-Batterie als Browser-Spiel: 12 Stufen, sequenzielle Zündung, Quiz-/Mini-Game-Aufgaben, kleine Belohnungen, ein großes Mitternachts-Finale, localStorage-Persistenz, Reset und eine per Toggle abschaltbare Datumslogik. Offen waren insbesondere das Lunten-Design, die Stärke des Finales sowie die grundlegenden Entscheidungen zu Stack, Umfang, Inhalten und Persistenz.

In Runde 1 wurden die Fundament-Entscheidungen geklärt. Alle Empfehlungen des Agents wurden übernommen.

## Design-Tree dieser Runde

### Q1 – Stack & Build

**Frage:** Vanilla HTML/CSS/JS ohne Build-Schritt (ES-Module, kein Framework, Frontend ohne npm-Abhängigkeiten), `json-server` nur bei späteren Profilen? Alternativen: Vite + TypeScript, Angular, Python/Django.

**Empfohlene Antwort:** Ja – Vanilla HTML/CSS/JS, kein Build.

**Antwort des Nutzers:** Ja – Empfehlung übernommen.

### Q2 – Umfang & Persistenz

**Frage:** Nur die zwei Pflicht-Epics (Batterie/Quiz-Kern + Datumslogik/Mini-Games/Finale), Fortschritt ausschließlich in `localStorage`, kein Epic 3/Backend? Alternativen: Epic 3 optional, Epic 3 fest.

**Empfohlene Antwort:** Ja – nur Epic 1 + 2, localStorage, kein Backend.

**Antwort des Nutzers:** Ja – Empfehlung übernommen.

### Q3 – Stufenzahl

**Frage:** 12 Stufen, Stufe 12 als goldenes Finale? Alternativen: 8, 10, 15.

**Empfohlene Antwort:** Ja – 12 Stufen.

**Antwort des Nutzers:** Ja – Empfehlung übernommen.

### Q4 – Inhalte

**Frage:** Soll der Agent die 12 Aufgaben inkl. Belohnungstexten und Lunten-Labels schreiben, mit Review durch den Nutzer nach Epic 1? Alternativen: Nutzer liefert Inhalte, nur Platzhalter.

**Empfohlene Antwort:** Ja – Agent schreibt kuratierte Inhalte, Nutzer reviewt.

**Antwort des Nutzers:** Ja – Empfehlung übernommen.

### Q5 – Zielgruppe & Schwierigkeit

**Frage:** Familien mit Kindern ca. 8–12 Jahre, gemischte Schwierigkeit, keine fiesen Tricks? Alternativen: 6–9, 10–14, Erwachsene.

**Empfohlene Antwort:** Ja – 8–12, familientauglich.

**Antwort des Nutzers:** Ja – Empfehlung übernommen.

### Q6 – Batterie-Look

**Frage:** Stilisiert/grafisch statt fotorealistisch: dunkler Nachthimmel, vertikale CSS/SVG-Batterie von unten nach oben, Lunten als leuchtende Linien; Zustände verriegelt (gedimmt + Schloss), bereit (pulsierender Glow), gezündet (verbrannte Lunte + Funke); keine externen Bild-Assets. Alternativen: fotorealistisch, minimalistisch.

**Empfohlene Antwort:** Ja – stilisiert, CSS/SVG-only; Referenz optional.

**Antwort des Nutzers:** Ja – Empfehlung übernommen.

### Q7 – Finale

**Frage:** Dreiphasiges Mitternachts-Finale, ca. 10–15 s, mehrere Salven, Farbwechsel, „Frohes Neues Jahr!“, Canvas/CSS-Partikel, standardmäßig ohne Sound. Alternativen: solide 5-s-Animation, opulenter mit Sound.

**Empfohlene Antwort:** Ja – dreiphasig, 10–15 s, stumm standardmäßig.

**Antwort des Nutzers:** Ja – Empfehlung übernommen.

### Q8 – Nach dem Finale

**Frage:** Finale-Overlay mit „Feuerwerk erneut ansehen“ und „Neues Spiel (Reset)“; Batterie bleibt bis zum Reset voll gezündet; kein Auto-Reset. Alternativen: automatisch zurück, automatischer Reset.

**Empfohlene Antwort:** Ja – Overlay mit beiden Buttons.

**Antwort des Nutzers:** Ja – Empfehlung übernommen.

### Q9 – Mini-Games

**Frage:** Nur die drei Pflicht-Typen `mc`, `text`, `speedclick`; kein `sequence`/`memory`; Verteilung ca. 6/3/3. Alternativen: + `sequence`, + `memory`, nur `mc`.

**Empfohlene Antwort:** Ja – nur die drei Pflicht-Typen, Verteilung 6/3/3.

**Antwort des Nutzers:** Ja – Empfehlung übernommen.

### Q10 – Countdown-Verhalten

**Frage:** `COUNTDOWN_ENABLED` standardmäßig `false`; echter Modus über zentrale Konstante; spielbar am 31.12. und 1.1. ganztägig mit Nachhol-Logik; außerhalb verriegelt mit Hinweis; Finale erscheint immer sofort nach der letzten Stufe. Alternativen: Default `true`, URL-Toggle, UI-Toggle.

**Empfohlene Antwort:** Ja – Default `false`, Konstante, Finale an das Durchspielen gekoppelt.

**Antwort des Nutzers:** Ja – Empfehlung übernommen.

## Beschlüsse

1. **Stack:** Vanilla HTML/CSS/JS ohne Build-Schritt. Kein Framework, keine Frontend-Abhängigkeiten. `json-server` kommt nur für ein späteres Profile-Epic infrage – das ist nicht Teil dieses Projekts.
2. **Umfang:** Epics 1 und 2 sind verbindlich. Epic 3 (Profile/Familien-Modus) wird nicht gebaut; Persistenz erfolgt ausschließlich lokal.
3. **Stufenzahl:** 12 Stufen. Stufe 12 ist das optisch hervorgehobene Finale.
4. **Inhalte:** Der Agent erstellt 12 deutschsprachige, kindgerechte Sylvester-Aufgaben inkl. Belohnungstexten und Lunten-Labels. Der Nutzer reviewt die Inhalte nach Epic 1.
5. **Zielgruppe:** Familien mit Kindern ca. 8–12 Jahre. Schwierigkeit leicht bis mittel, keine Trickfragen.
6. **Visuals:** Stilisierte, grafische Batterie auf dunklem Nachthimmel, vertikal von Stufe 1 (unten) bis Stufe 12 (oben). Lunten als leuchtende Linien; Zustände über Glow, Zustandsicons und Labels. Keine externen Bild-Assets (CSS/SVG). Referenzen des Nutzers sind willkommen, aber nicht Voraussetzung.
7. **Finale:** Dreiphasige Animation, ca. 10–15 s, mehrere Salven, Farbwechsel, „Frohes Neues Jahr!“, Canvas/CSS-Partikel. Standardmäßig stumm; ein optionaler Sound-Toggle ist nur bei günstiger Umsetzbarkeit vorgesehen.
8. **Nach dem Finale:** Overlay mit „Feuerwerk erneut ansehen“ und „Neues Spiel (Reset)“. Die Batterie bleibt bis zum Reset voll gezündet. Kein automatischer Reset.
9. **Mini-Games:** Ausschließlich `mc`, `text` und `speedclick`; keine Stretch-Typen. Verteilung ca. 6× `mc`, 3× `text`, 3× `speedclick`.
10. **Countdown:** `COUNTDOWN_ENABLED = false` als Standard. Der echte Modus ist über eine zentrale Konstante aktivierbar. Am 31.12. und 1.1. ist die Batterie ganztägig spielbar (Nachhol-Logik), außerhalb ist sie verriegelt. Das Finale wird durch das Lösen der letzten Stufe ausgelöst, nicht durch die Uhrzeit 00:00.

## Frontier / Nächste Runde

Die folgenden Entscheidungen hängen von den Fundament-Beschlüssen ab und werden in Runde 2 gestellt:

- Konkrete `speedclick`-Mechanik und barrierefreie Alternative
- Feedback-/Hinweis-Strategie bei Fehlversuchen und Ablauf nach richtiger Antwort
- Persistenz-Lifecycle über Sylvester-Saisons hinweg sowie Verhalten beim Reload einer vollständig gelösten Batterie
- Umgang mit Sound (komplett stumm vs. minimaler WebAudio-Sound)
- Datenformat und lokaler Dev-Server / Startbefehl
- Testbarkeit des Countdown-Modus (nur Konstante vs. URL-Override)
- Bestätigung beim Reset
- Verifikationsumfang (manuelle Checkliste vs. automatisierte Tests)

## Änderungsprotokoll

| Spec | Inhalt | Status |
| --- | --- | --- |
| `spec1.md` | Runde 1 – Fundament-Entscheidungen (Stack, Umfang, Stufen, Inhalte, Zielgruppe, Visuals, Finale, Mini-Games, Countdown) | Abgeschlossen, Antworten eingearbeitet |
