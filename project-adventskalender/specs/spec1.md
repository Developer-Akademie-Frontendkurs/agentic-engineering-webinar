# Spec 1 – Adventskalender-Quiz: Fundament-Entscheidungen

## Meta

- **Nummer:** 1
- **Erstellt:** 2026-12-12
- **Status:** Abgeschlossen (Runde 1) – Antworten eingearbeitet
- **Quelle:** `projektbeschreibung/adventskalender-plan.md`
- **Projektordner:** `project-adventskalender/`
- **Branch:** `feature/adventskalender-specs`

## Ausgangslage

Der rohe Plan beschreibt einen digitalen Adventskalender mit 24 Türchen: unregelmäßiges Grid, sequenzielle Freischaltung, eine weihnachtliche Aufgabe pro Türchen, kleine Belohnungen, ein besonderes Finale am 24., `localStorage`-Persistenz, Reset und eine per Toggle abschaltbare Datumslogik. Offene Fragen im Plan betrafen die Anordnung der Türchen, die Form der Belohnung, die Design-Richtung sowie Stack, Umfang und Inhalte.

In Runde 1 wurden die Fundament-Entscheidungen geklärt. Der Nutzer wählte **Angular** als Stack; alle übrigen Empfehlungen wurden übernommen.

## Design-Tree dieser Runde

### Q1 – Stack & Build

**Frage:** Vanilla HTML/CSS/JS ohne Build-Schritt (ES-Module, keine Frontend-Abhängigkeiten), Auslieferung über einen kleinen lokalen Static-Server? Alternativen: Vite + TypeScript, Angular, Python/Django.

**Empfohlene Antwort:** Ja – Vanilla HTML/CSS/JS, kein Build.

**Antwort des Nutzers:** **Angular.** Die konkrete Angular-Konfiguration (Version, Standalone/Signals, Styling, Tests) wird in Runde 2 entschieden.

### Q2 – Umfang & Backend

**Frage:** Nur die zwei Pflicht-Epics (Epic 1: Kalender & Quiz-Kern; Epic 2: Datums-Logik, Mini-Games & Finale); Epic 3 (Accounts/Profile über json-server) entfällt; Fortschritt ausschließlich in `localStorage`? Alternativen: Epic 3 optional oder fest einplanen.

**Empfohlene Antwort:** Ja – nur Epic 1 + Epic 2, kein Backend, keine Profile.

**Antwort des Nutzers:** Ja – Empfehlung übernommen.

### Q3 – Inhalte & Zielgruppe

**Frage:** Der Agent schreibt alle 24 deutschsprachigen, weihnachtlichen Aufgaben inkl. Belohnungstexten selbst – familientauglich für Kinder ca. 8–12 Jahre, Schwierigkeit leicht bis mittel, keine Trickfragen; Review durch den Nutzer nach Epic 1? Alternativen: Nutzer liefert Inhalte, nur Platzhalter.

**Empfohlene Antwort:** Ja – Agent schreibt die Inhalte, Nutzer reviewt nach Epic 1.

**Antwort des Nutzers:** Ja – Empfehlung übernommen.

### Q4 – Design-Richtung & Responsive

**Frage:** Klassisch-gemütliche Weihnachtsstimmung (tiefes Tannengrün/Rot/Gold, dunkler warmer Abendhimmel, Papier-/Holz-Anmutung, dezenter Schneefall), alles per CSS/SVG ohne externe Bild-Assets; Layout Desktop-first, auf kleinen Screens 1–2 Spalten? Alternativen: modern-minimalistisch, verspielt-cartoonhaft.

**Empfohlene Antwort:** Ja – klassisch-gemütlich, CSS/SVG-only, responsive.

**Antwort des Nutzers:** Ja – Empfehlung übernommen.

### Q5 – Türchen-Anordnung

**Frage:** Türchen geordnet 1–24 im unregelmäßigen Grid (verschiedene Kachelgrößen, Türchen 24 am größten), nicht gemischt? Alternativen: einmalig pro Saison gemischt (fix), bei jedem Reload neu gemischt.

**Empfohlene Antwort:** Ja – geordnet 1–24.

**Antwort des Nutzers:** Ja – Empfehlung übernommen.

### Q6 – Belohnung je Türchen

**Frage:** Nach dem Lösen zeigt das Türchen eine kleine eingebaute Belohnungskarte (Emoji + ein kurzer Satz) mit dezenter CSS-Animation; bleibt beim erneuten Öffnen sichtbar; Format für alle Türchen gleich, Texte individuell. Alternativen: Overlay/Toast, aufwändigere Bilder/Animationen pro Türchen.

**Empfohlene Antwort:** Ja – eingebaute Belohnungskarte, CSS-Animation, kein Bild-Asset.

**Antwort des Nutzers:** Ja – Empfehlung übernommen.

## Beschlüsse

1. **Stack:** Angular. Die konkrete Ausprägung (Version, Standalone Components, Signals, Styling, Test-Runner, Routing/SSR) wird in Runde 2 festgelegt.
2. **Umfang:** Ausschließlich Epic 1 und Epic 2. Epic 3 (Accounts/Profile/Backend) wird nicht gebaut. Persistenz ausschließlich lokal in `localStorage`.
3. **Inhalte:** Der Agent erstellt 24 deutschsprachige, weihnachtliche Aufgaben inkl. Belohnungstexten. Zielgruppe sind Familien mit Kindern ca. 8–12 Jahre; Schwierigkeit leicht bis mittel, keine Trickfragen. Der Nutzer reviewt die Inhalte nach Epic 1.
4. **Visuals:** Klassisch-gemütliche Weihnachtsstimmung mit Tannengrün/Rot/Gold, dunklem warmem Hintergrund und Papier-/Holz-Anmutung. Ausschließlich CSS/SVG, keine externen Bild-Assets. Desktop-first; auf kleinen Screens 1–2 Spalten.
5. **Türchen-Anordnung:** Geordnet 1–24 in einem unregelmäßigen Grid mit unterschiedlichen Kachelgrößen; Türchen 24 ist das größte. Kein Mischen der Nummern.
6. **Belohnung:** Jedes gelöste Türchen zeigt eine eingebaute Belohnungskarte mit Emoji und einem kurzen individuellen Satz, eingeblendet per dezenter CSS-Animation und dauerhaft sichtbar. Keine Bild-Assets. Die Belohnung wird per `aria-live` angekündigt.

## Frontier / Nächste Runde

Die folgenden Entscheidungen hängen von den Fundament-Beschlüssen ab und werden in Runde 2 gestellt:

- Angular-Grundgerüst (Version, Standalone/Signals/Zoneless, SCSS, Vitest, Routing/SSR/State-Library)
- Aufgaben-Typen und Verteilung über die 24 Türchen
- Konkrete `speedclick`-Mechanik und barrierefreie Alternative
- `text`-Antwortvergleich (Normalisierung, Alternativantworten)
- Fehlversuch-Feedback und Ablauf nach richtiger Lösung
- Finale-Umfang, Dauer und Verhalten danach
- Datums-Toggle, Verhalten außerhalb des Dezembers, Testbarkeit der Datumslogik
- Persistenz-Schema, Saisonbezug und Reset-Bestätigung
- Datenformat der Aufgaben (typisierte TS-Daten vs. JSON)
- Verifikationsumfang (Unit-Tests vs. manuelle Checkliste)
- Sound

## Änderungsprotokoll

| Spec | Inhalt | Status |
| --- | --- | --- |
| `spec1.md` | Runde 1 – Fundament-Entscheidungen (Stack Angular, Umfang, Inhalte, Design, Anordnung, Belohnung) | Abgeschlossen, Antworten eingearbeitet |
