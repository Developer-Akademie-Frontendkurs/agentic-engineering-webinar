# Spec 8 — Epic 2: Datumsgrenzen, Spielparameter, Türchen 24, Verteilung

## Meta

- **Nummer:** 8
- **Erstellt:** 12.12.2026
- **Status:** Antworten eingearbeitet
- **Quelle:** [`spec7.md`](spec7.md)

## Ausgangslage

Runde 1 hat Standard-Datumslogik (AN), Sammel-Spiel, Shooter, kein Finale-Overlay und die
Persistenz-Einstellungen festgelegt. Runde 2 konkretisiert Grenzen, Spielparameter, Belohnung,
Verteilung und Textvergleich.

## Design-Tree dieser Runde

### ❓ Q1 — Datumsgrenzen

- **Empfehlung:** A) Nachholen bis in den Januar, sequenziell.
- **Antwort:** **C** — **ab dem 24. Dezember sind alle Türchen gleichzeitig offen.**

### ❓ Q2 — Sammel-Spiel: Parameter

- **Empfehlung:** A) 12 Ziele nacheinander, Mindestscore 8, Tastatur.
- **Antwort:** **A** — 12 Ziele nacheinander (je ~1,2 s), 15 s Zeit, Mindestscore 8,
  Fehlklick ohne Strafe, Tastaturfokus, keine Zielbewegung bei `prefers-reduced-motion`.

### ❓ Q3 — Shooter: Parameter

- **Empfehlung:** A) Auftauchende Kugeln, 20 s, Mindestscore 8.
- **Antwort:** **A** — 20 s, Kugeln erscheinen und bleiben ~1,5 s, Mindestscore 8, Fehlschüsse
  ohne Strafe, Tastaturfokus, keine Bewegung bei `prefers-reduced-motion`.

### ❓ Q4 — Belohnung an Türchen 24

- **Empfehlung:** A) Längerer Text + einmaliger Kachel-Effekt + Banner.
- **Antwort:** **C** — A **plus ein dauerhaft leuchtender Stern** in der Kachel.

### ❓ Q5 — Verteilung der Aufgabentypen

- **Empfehlung:** A) 20 mc, 2 text, 1 collect, 1 shooter.
- **Antwort:** **B** — **21 mc, 1 text, 1 collect, 1 shooter**.

### ❓ Q6 — Text-Normalisierung

- **Empfehlung:** A) Nur lowercase/trim/Leerzeichen.
- **Antwort:** **C** — zusätzlich **`ä = ae` und `ß = ss`** (auf Basis von A; Satzzeichen bleiben
  streng).

## Beschlüsse

1. **Datumsgrenzen (Logik AN):** Vor dem 1. Dezember ist kein Türchen offen. Vom 1. bis 23. Dezember
   gilt die sequenzielle Freischaltung mit Datumsbedingung. **Ab dem 24. Dezember sind alle 24
   Türchen gleichzeitig offen** — unabhängig von der Reihenfolge. (Logik AUS bleibt: rein
   sequenziell.)
2. **Sammel-Spiel:** 15 s, 12 Ziele erscheinen nacheinander (je ~1,2 s) an zufälligen Positionen,
   große Klickflächen, Mindestscore **8**, Fehlklicks auf den Hintergrund ohne Strafe. Tastatur:
   das aktuelle Ziel ist fokussierbar, Enter trifft. `prefers-reduced-motion`: Ziele erscheinen
   ohne Bewegung.
3. **Shooter:** 20 s, Kugeln erscheinen an zufälligen Positionen und bleiben ~1,5 s, Mindestscore
   **8**, Fehlschüsse ohne Strafe. Tastatur wie beim Sammel-Spiel. `prefers-reduced-motion`: keine
   Bewegung.
4. **Türchen 24:** längerer festlicher Belohnungstext, einmaliger Ring-/Konfetti-Effekt, Banner
   „Alle Türchen gelöst 🎄" und anschließend ein **dauerhaft leuchtender Stern** in der Kachel.
   Kein Overlay.
5. **Verteilung:** 21 × `mc`, 1 × `text`, 1 × `collect`, 1 × `shooter`. Die konkreten Tage werden
   in Runde 3 festgelegt.
6. **Textvergleich:** `toLowerCase`, trimmen, mehrfache Leerzeichen zusammenfassen, `ä → ae`,
   `ß → ss`; Satzzeichen müssen exakt passen. Die Behandlung von `ö`/`ü` wird in Runde 3 geklärt.

### Konsequenz aus dem All-open-Modus

Ab dem 24. Dezember gibt es kein „nächstes Türchen" mehr. Das Banner kann daher nicht mehr
„Türchen N ist jetzt offen" melden; wie es sich in diesem Modus verhält, klärt Runde 3.

## Frontier / Nächste Runde

1. Banner-Verhalten im All-open-Modus.
2. Zeitpunkt des leuchtenden Sterns an Türchen 24 (ab Lösung oder immer sichtbar).
3. Konkrete Tageszuordnung für `text`, `collect`, `shooter`.
4. Umlaut-Umfang: auch `ö/ü` umschreiben oder nur `ä`/`ß`?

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
