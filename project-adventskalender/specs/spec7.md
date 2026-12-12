# Spec 7 — Epic 2: Datums-Logik, Mini-Games, Finale

## Meta

- **Nummer:** 7
- **Erstellt:** 12.12.2026
- **Status:** Antworten eingearbeitet
- **Quelle:** [`spec6.md`](spec6.md), [`projektbeschreibung/adventskalender-plan.md`](../../projektbeschreibung/adventskalender-plan.md) (Epic 2)

## Ausgangslage

Epic 1 (Kalender & Quiz-Kern) ist umgesetzt. Epic 2 ergänzt laut Plan die Datums-Logik, die
Aufgabentypen `text` und `speedclick` (plus optional `shooter`) und das Finale an Türchen 24.
Zusätzlich wird die Persistenz gehärtet.

Wichtig aus Epic 1: Das nächste Türchen ist optisch nicht markiert; die Weiterführung läuft über
das Banner.

## Design-Tree dieser Runde

### ❓ Q1 — Datums-Logik: Standard & Testbarkeit

- **Empfehlung:** A) Standard AUS, Test-Overrides per URL.
- **Antwort:** **B** — **Standard AN** (echter Adventsbetrieb), Test-Overrides per URL
  (`?dateLock=on|off`, `?today=YYYY-MM-DD`); Datum = lokale Gerätezeit.

### ❓ Q2 — Kein Türchen offen

- **Empfehlung:** A) Banner mit Datum des nächsten Türchens.
- **Antwort:** **B** — neutraler Hinweis **„Heute ist kein Türchen dran."** ohne Datum.

### ❓ Q3 — Banner beim Laden

- **Empfehlung:** A) Banner auch beim Laden anzeigen.
- **Antwort:** **A** — Banner erscheint beim Laden, wenn ein Türchen spielbar ist.

### ❓ Q4 — Textaufgaben: Antwortvergleich

- **Empfehlung:** A) Normalisierung plus mehrere akzeptierte Antworten.
- **Antwort:** **B** — nur Groß/Klein und Leerzeichen normalisieren, **genau eine Antwort**.

### ❓ Q5 — Speedclick-Mechanik

- **Empfehlung:** A) Reihenfolge-Spiel mit 20 s.
- **Antwort:** **B** — **Sammel-Spiel**: in 15 s so viele Ziele wie möglich, Mindestscore zum Lösen.

### ❓ Q6 — Shooter (Stretch)

- **Empfehlung:** A) weglassen.
- **Antwort:** **B** — **Shooter wird umgesetzt** (zusätzliches Türchen).

### ❓ Q7 — Finale an Türchen 24

- **Empfehlung:** A) Vollbild-Overlay mit Wiederholen/Schließen.
- **Antwort:** **B** — **kein Finale-Overlay**; Türchen 24 bekommt nur eine größere Belohnung in
  der Kachel.

### ❓ Q8 — Persistenz-Härtung

- **Empfehlung:** A) zusätzlich bei `online` und Tab-Sichtbarkeit synchronisieren.
- **Antwort:** **B** — **keine zusätzliche Synchronisation**; wie bisher bei Start und Lösen.

## Beschlüsse

1. **Datums-Logik:** `DATE_LOCK_ENABLED` ist **standardmäßig AN**. Datum ist die lokale Gerätezeit
   (Tagesgrenze 00:00). Test-Overrides per URL: `?dateLock=on|off` und `?today=YYYY-MM-DD`.
2. **Kein offenes Türchen:** Das Banner zeigt den neutralen Hinweis „Heute ist kein Türchen dran."
   ohne Datum.
3. **Banner beim Laden:** Ist ein Türchen spielbar, erscheint das Banner direkt beim Laden.
4. **Textaufgaben:** Vergleich normalisiert nur Groß/Klein und Leerzeichen; **eine** akzeptierte
   Antwort pro Türchen.
5. **Sammel-Spiel (Speedclick):** 15 Sekunden Zeit, Ziele anklicken, Mindestscore zum Lösen.
6. **Shooter:** wird als zusätzlicher Aufgabentyp und Türchen umgesetzt (Details offen).
7. **Kein Finale-Overlay:** Türchen 24 erhält eine größere Belohnung in der Kachel. Die
   Plan-Anforderung „besonderes weihnachtliches Finale" entfällt damit bewusst.
8. **Persistenz:** bleibt beim bisherigen Verhalten (Start + Lösen).

### Bewusste Abweichungen vom Plan

- Der Workshop-Demo-Betrieb erfordert jetzt `?dateLock=off` (oder Umschalten der Config), weil der
  Standard AN ist. Bei heutigem Datum (12.12.) sind sonst nur Türchen 1–12 erreichbar.
- Das große Finale aus dem Plan wird durch eine größere Kachel-Belohnung ersetzt.
- `shooter` (im Plan Stretch) wird verbindlich Teil von Epic 2.

## Frontier / Nächste Runde

1. **Datumsgrenzen:** Was passiert vor dem 1. Dezember und nach dem 24. Dezember?
2. **Sammel-Spiel:** konkrete Parameter (Zielanzahl, Mindestscore, Erscheinungsverhalten,
   Fehlklick-Strafe, Tastatur/Bedienung).
3. **Shooter:** konkrete Parameter, Bewegungsverhalten und barriereärmere Bedienung.
4. **Größere Belohnung an Türchen 24:** Umfang (nur Text/Emoji oder zusätzliche Kachel-Animation?).
5. **Verteilung der Aufgabentypen** auf die 24 Türchen.
6. **Text-Normalisierung:** Detailumfang (Satzzeichen? Umlaute?).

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
