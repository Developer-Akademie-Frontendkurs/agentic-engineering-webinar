# Spec 2 – Adventskalender-Quiz: Angular-Grundgerüst & Mechanik-Details

## Meta

- **Nummer:** 2
- **Erstellt:** 2026-12-12
- **Status:** Abgeschlossen (Runde 2) – Antworten eingearbeitet
- **Quelle:** `project-adventskalender/specs/spec1.md`
- **Projektordner:** `project-adventskalender/`
- **Branch:** `feature/adventskalender-specs`

## Ausgangslage

Runde 1 legte die Fundament-Entscheidungen fest: Angular als Stack, ausschließlich Epic 1 und 2 mit lokaler Persistenz, 24 selbst geschriebene Weihnachtsaufgaben für Familien mit Kindern ca. 8–12 Jahre, klassisch-gemütliches CSS/SVG-Design, geordnete Türchen 1–24 und eine eingebaute Belohnungskarte pro Türchen.

Runde 2 konkretisiert das Angular-Grundgerüst und alle Mechanik-Details, die von diesen Beschlüssen abhängen. Alle Empfehlungen des Agents wurden übernommen.

## Design-Tree dieser Runde

### Q7 – Angular-Grundgerüst & Architektur

**Frage:** Aktuelle stabile Angular-Version mit Standalone Components, Signals, Zoneless, strict TypeScript, SCSS und Vitest; kein Routing, kein SSR/SSG, kein NgRx/Signals-Store, kein UI-Framework, native `<dialog>` für Aufgaben und Finale, keine externen Fonts/Assets; App im Root von `project-adventskalender/` neben `specs/` und `docs/`.

**Empfohlene Antwort:** Ja – minimalistische Single-Page-App ohne Router/State-Library.

**Antwort des Nutzers:** Ja – Empfehlung übernommen.

### Q8 – Aufgaben-Typen & Verteilung

**Frage:** Nur `mc`, `text` und `speedclick`; kein `shooter`. Verteilung 16× `mc`, 6× `text`, 2× `speedclick`; Türchen 24 hat eine letzte feierliche `mc`-Aufgabe, deren Lösung das Finale auslöst.

**Empfohlene Antwort:** Ja – 16/6/2 ohne Shooter.

**Antwort des Nutzers:** Ja – Empfehlung übernommen.

### Q9 – `speedclick`-Mechanik & Barrierefreiheit

**Frage:** 3×3-Grid mit weihnachtlichen Elementen; nacheinander leuchtet ein Ziel für ca. 1,5 s auf; 6 Treffer lösen das Türchen; Fehlklick oder verpasste Zeit beendet den Versuch (erneut versuchbar). Zusätzlich „Gemütlich – ohne Zeitlimit" als barrierefreie Alternative.

**Empfohlene Antwort:** Ja – Treffer-in-Zeit mit ausdrücklichem Modus ohne Zeitlimit.

**Antwort des Nutzers:** Ja – Empfehlung übernommen.

### Q10 – `text`-Antwortvergleich

**Frage:** Normalisiert vergleichen (trim, Kleinschreibung, Mehrfach-Leerzeichen zusammenfassen, Satzzeichen entfernen, Umlaute transliterieren: ä→ae, ö→oe, ü→ue, ß→ss) plus explizite Alternativantworten pro Frage; keine Fuzzy-/Levenshtein-Toleranz.

**Empfohlene Antwort:** Ja – Normalisierung + Alternativantworten, keine Fuzzy-Logik.

**Antwort des Nutzers:** Ja – Empfehlung übernommen.

### Q11 – Fehlversuch-Feedback & Ablauf

**Frage:** Unbegrenzte Versuche, kein Lockout, keine Strafe. Falsch → Türchen bleibt offen, freundlicher Hinweis, dezente Shake-Animation, `aria-live`-Ansage; nach dem zweiten Fehlversuch erscheint ein Hinweis-Button. Richtig → Belohnungskarte, Türchen „gelöst", „Weiter"-Button zum nächsten Türchen. Dialog jederzeit per Escape/„Schließen" verlassbar, ohne Fortschrittsänderung.

**Empfohlene Antwort:** Ja – unbegrenzt, Hinweis nach zwei Fehlversuchen, frei schließbarer Dialog.

**Antwort des Nutzers:** Ja – Empfehlung übernommen.

### Q12 – Finale & danach

**Frage:** Nach dem Lösen von Türchen 24 einmalig ein dreiphasiges Finale (Schneefall dichter → Christbaumkugeln fallen → Baum leuchtet, Stern erglüht, „Frohe Weihnachten"), ca. 12–15 s, CSS/Canvas ohne Bild-Assets. Danach Overlay mit „Finale erneut ansehen" und „Alles zurücksetzen"; Türchen bleiben gelöst, kein Auto-Reset.

**Empfohlene Antwort:** Ja – dreiphasig, 12–15 s, Overlay mit beiden Buttons.

**Antwort des Nutzers:** Ja – Empfehlung übernommen.

### Q13 – Datums-Logik

**Frage:** `DATE_LOCK_ENABLED = false` als Standard in der Angular-Konfiguration. Bei `true`: Türchen D ab lokalem Tagesbeginn am D. Dezember spielbar; verpasste Tage der Reihe nach nachholbar; zukünftige verriegelt. Vor dem 1. Dezember: alles verriegelt plus Countdown-Hinweis bis 1.12. Ab 25. Dezember: alle 24 Türchen nachholbar. Testbarkeit über injizierbaren Clock-Service und Dev-Override `?simulateDate=YYYY-MM-DD` (nur Dev-Build).

**Empfohlene Antwort:** Ja – lokale Zeit, Countdown vor Dezember, ab 25.12. alles nachholbar, Clock-Service + Dev-Override.

**Antwort des Nutzers:** Ja – Empfehlung übernommen.

### Q14 – Persistenz & Reset

**Frage:** Schlüssel `adventskalender:v1:<jahr>` (Jahr aus dem Clock-Service) mit `{ version: 1, solvedDays: number[] }`; defekte/fehlende Daten gelten als leerer Fortschritt statt zu crashen. Jedes Jahr startet automatisch leer; alte Jahresschlüssel bleiben unangetastet. Reset über eigenen barrierefreien Bestätigungsdialog („Abbrechen" vorfokussiert), löscht nur den aktuellen Jahresschlüssel.

**Empfohlene Antwort:** Ja – jahresbezogener Key, robustes Parsen, Bestätigungsdialog.

**Antwort des Nutzers:** Ja – Empfehlung übernommen.

### Q15 – Datenformat & Verifikation

**Frage:** 24 Aufgaben als typisierte TS-Daten in `src/app/core/data/questions.ts` mit Discriminated Union (`McQuestion | TextQuestion | SpeedClickQuestion`); Dev-Validierung auf genau 24 eindeutige Tage. Vitest-Unit-Tests für Freischaltung, Datums-Logik/Nachholen, Antwort-Normalisierung und Persistenz-Parsing; manuelle Akzeptanz-Checkliste für UI/Accessibility; `ng build` und `ng test` müssen durchlaufen.

**Empfohlene Antwort:** Ja – typisierte TS-Daten, Unit-Tests plus manuelle Checkliste.

**Antwort des Nutzers:** Ja – Empfehlung übernommen.

### Q16 – Sound

**Frage:** Version 1 bleibt komplett stumm – kein WebAudio-Jingle, kein Sound-Toggle.

**Empfohlene Antwort:** Ja – stumm.

**Antwort des Nutzers:** Ja – Empfehlung übernommen.

## Beschlüsse

1. **Angular-Grundgerüst:** Aktuelle stabile Angular-Version mit Standalone Components, Signals, Zoneless, strict TypeScript, SCSS und Vitest. Kein Routing, kein SSR/SSG, keine State-Library, kein UI-Framework. Native `<dialog>`-Elemente für Aufgaben und Finale. Keine externen Fonts oder Bild-Assets. Die App liegt im Root von `project-adventskalender/`; `specs/`, `docs/adr/`, `CHANGELOG.md` bleiben daneben bestehen.
2. **Aufgaben-Typen:** Ausschließlich `mc`, `text` und `speedclick`; kein `shooter`. Verteilung: 16× `mc`, 6× `text`, 2× `speedclick`. Türchen 24 enthält eine letzte feierliche `mc`-Aufgabe; ihre Lösung löst das Finale aus.
3. **`speedclick`:** 3×3-Grid, Ziele leuchten nacheinander ca. 1,5 s auf, 6 Treffer lösen das Türchen. Fehlklick oder Verstreichen der Zeit beendet den Versuch; erneuter Versuch möglich. Ein Schalter „Gemütlich – ohne Zeitlimit" bietet dieselbe Reihenfolge ohne Zeitdruck als barrierefreie Alternative. Bedienung per Maus und Tastatur.
4. **`text`-Vergleich:** Normalisierung (trim, Kleinschreibung, Mehrfach-Leerzeichen zusammenfassen, Satzzeichen entfernen, Umlaut-Transliteration) plus frageindividuelle Alternativantworten. Keine Fuzzy-/Levenshtein-Toleranz.
5. **Fehlversuch-Feedback:** Unbegrenzte Versuche, kein Lockout, keine Strafe. Falsche Antwort: Hinweis, Shake-Animation, `aria-live`-Ansage, Türchen bleibt offen. Nach dem zweiten Fehlversuch erscheint ein Hinweis-Button. Korrekte Antwort: Belohnungskarte, Türchen wird gelöst, „Weiter"-Button führt zum nächsten Türchen. Der Dialog ist jederzeit schließbar, ohne den Fortschritt zu verändern.
6. **Finale:** Dreiphasige CSS/Canvas-Animation, ca. 12–15 s, ohne Bild-Assets. Wird einmalig nach dem Lösen von Türchen 24 ausgelöst. Danach Overlay mit „Finale erneut ansehen" und „Alles zurücksetzen". Kein Auto-Reset; die Türchen bleiben gelöst.
7. **Datums-Logik:** `DATE_LOCK_ENABLED = false` als Standard, zentral konfiguriert. Im echten Modus gilt lokale Zeit: Türchen D ab dem D. Dezember, verpasste Tage der Reihe nach nachholbar, zukünftige verriegelt. Vor dem 1. Dezember ist alles verriegelt, mit Countdown-Hinweis. Ab dem 25. Dezember sind alle 24 Türchen nachholbar. Testbarkeit über einen injizierbaren Clock-Service und den Dev-Override `?simulateDate=YYYY-MM-DD`.
8. **Persistenz:** Schlüssel `adventskalender:v1:<jahr>` mit `{ version: 1, solvedDays: number[] }`. Jahr aus dem Clock-Service. Fehlende oder defekte Daten werden als leerer Fortschritt behandelt. Jedes Jahr startet automatisch leer; alte Jahresschlüssel bleiben bestehen. Reset über einen barrierefreien Bestätigungsdialog, der nur den aktuellen Jahresschlüssel löscht.
9. **Datenformat:** Typisierte TS-Daten in `src/app/core/data/questions.ts` mit Discriminated Union. Dev-Validierung auf 24 eindeutige Tage.
10. **Verifikation:** Vitest-Unit-Tests für Freischaltung, Datums-Logik/Nachholen, Antwort-Normalisierung und Persistenz-Parsing; manuelle Akzeptanz-Checkliste für UI und Accessibility; `ng build` und `ng test` müssen durchlaufen.
11. **Sound:** Keiner. Kein WebAudio-Jingle, kein Sound-Toggle.

## Frontier / Nächste Runde

**Leer.** Alle Zweige des Design-Baums sind besucht:

- Fundament (Stack, Umfang, Inhalte, Design, Anordnung, Belohnung) → Spec 1
- Angular-Grundgerüst, Aufgaben-Typen, `speedclick`, `text`, Feedback, Finale, Datums-Logik, Persistenz, Datenformat, Verifikation, Sound → Spec 2

Die gehärtete Spec ist damit vollständig und bereit für die Umsetzung mit `/implement-spec`.

## Änderungsprotokoll

| Spec | Inhalt | Status |
| --- | --- | --- |
| `spec1.md` | Runde 1 – Fundament-Entscheidungen (Stack Angular, Umfang, Inhalte, Design, Anordnung, Belohnung) | Abgeschlossen, Antworten eingearbeitet |
| `spec2.md` | Runde 2 – Angular-Grundgerüst und Mechanik-Details (Typen, Mini-Games, Feedback, Finale, Datums-Logik, Persistenz, Datenformat, Verifikation, Sound) | Abgeschlossen, Antworten eingearbeitet; Frontier leer |
