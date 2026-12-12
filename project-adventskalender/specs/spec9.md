# Spec 9 — Epic 2: All-open-Banner, Stern, Tage, Umlaute

## Meta

- **Nummer:** 9
- **Erstellt:** 12.12.2026
- **Status:** Antworten eingearbeitet
- **Quelle:** [`spec8.md`](spec8.md)

## Ausgangslage

Runde 2 hat den All-open-Modus ab dem 24. Dezember, die Mini-Game-Parameter und die Verteilung
festgelegt. Runde 3 schließt die letzten offenen Details.

## Design-Tree dieser Runde

### ❓ Q1 — Banner im All-open-Modus

- **Empfehlung:** A) „Ab heute sind alle Türchen offen." ohne einzelnes Türchen.
- **Antwort:** **A** — informierender Hinweis, kein Türchen wird genannt.

### ❓ Q2 — Zeitpunkt des Sterns an Türchen 24

- **Empfehlung:** A) Erst nach dem Lösen, dann dauerhaft.
- **Antwort:** **B** — der Stern ist **von Anfang an sichtbar** und markiert das Finale.

### ❓ Q3 — Tage der neuen Aufgabentypen

- **Empfehlung:** A) Text an 6, Sammel-Spiel an 12, Shooter an 22.
- **Antwort:** **A**.

### ❓ Q4 — Umlaut-Umfang

- **Empfehlung:** A) `ä → ae`, `ö → oe`, `ü → ue`, `ß → ss`.
- **Antwort:** **A**.

## Beschlüsse

1. **All-open-Banner:** Ab dem 24. Dezember erscheint beim Laden „Ab heute sind alle Türchen offen."
   — ohne Nennung eines einzelnen Türchens.
2. **Stern an Türchen 24:** Der leuchtende Stern ist **von Anfang an** auf der Kachel sichtbar und
   markiert das Finale. (Bewusste Ausnahme vom „nichts verraten"-Prinzip.)
3. **Tage:** `text` an Türchen 6, `collect` an 12, `shooter` an 22. Alle übrigen 21 Türchen sind
   `mc`, Türchen 24 bleibt `mc`.
4. **Textvergleich:** `toLowerCase`, trimmen, mehrfache Leerzeichen zusammenfassen, `ä → ae`,
   `ö → oe`, `ü → ue`, `ß → ss`; Satzzeichen bleiben streng.

## Frontier / Nächste Runde

Ein Banner-Fall ist noch offen, weil Datums-Logik und All-open-Modus das bisherige
„Türchen N ist jetzt offen" nach dem Lösen verändern:

- Nach dem Lösen kann das nächste Türchen **noch nicht** offen sein (Datumsgrenze, z. B. Türchen 12
  gelöst am 12., Türchen 13 öffnet erst am 13.).
- Im **All-open-Modus** gibt es kein „nächstes" Türchen; nach dem Lösen müsste das Banner etwas
  anderes sagen.
- Sind **alle** Türchen gelöst, gilt weiterhin „Alle Türchen gelöst 🎄".

## Änderungsprotokoll

| Spec | Inhalt | Status |
|---|---|---|
| `spec1.md` | Projektauswahl, Session-Scope, Spec-Tiefe (Option B) | Antworten eingearbeitet |
| `spec2.md` | Epic 1: Stack, Datenquelle, Inhalte, Grid, Design, Belohnung, Türchen 24, Persistenz | Antworten eingearbeitet |
| `spec3.md` | Fortschritt, Offline-Fallback, Inhalte, Türchen-Interaktion, Animationen | Antworten eingearbeitet |
| `spec4.md` | Offline-Daten, Synchronisation, Layout, Weiterführung | Antworten eingearbeitet |
| `spec5.md` | Editier-Quelle, Service Worker, Layout-Konflikt | Antworten eingearbeitet |
| `spec6.md` | Reset-Regel, Reset-Bedienung, Abschlusshinweis, Gesamtbild Epic 1 | Frontier leer |
| `spec7.md` | Epic 2: Datums-Logik, Mini-Games, Finale, Persistenz | Antworten eingearbeitet |
| `spec8.md` | Epic 2: Grenzen, Spielparameter, Türchen 24, Verteilung, Textvergleich | Antworten eingearbeitet |
| `spec9.md` | Epic 2: All-open-Banner, Stern, Tage, Umlaute | Antworten eingearbeitet |
