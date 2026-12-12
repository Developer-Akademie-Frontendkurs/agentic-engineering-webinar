# Spec 5 — Datenquelle, Service Worker, Layout-Konflikt

## Meta

- **Nummer:** 5
- **Erstellt:** 12.12.2026
- **Status:** Antworten eingearbeitet
- **Quelle:** [`spec4.md`](spec4.md)

## Ausgangslage

Runde 4 hat zwei Datenquellen, Union-Synchronisation, Reset ohne Neumischen und ein Banner zur
Weiterführung beschlossen. Runde 5 legt fest, wie die Datenquellen zusammenspielen, wie Offline-Start
funktioniert und wie Layout-Konflikte aufgelöst werden.

## Design-Tree dieser Runde

### ❓ Q1 — Maßgebliche Aufgaben-Quelle & Abgleich

- **Empfehlung:** A) `data/db.json` ist Editier-Quelle; `questions.fallback.json` wird per Skript
  erzeugt.
- **Antwort:** **A** — DB ist maßgeblich, statische Kopie wird generiert (`npm run sync-data`), nie
  von Hand bearbeitet.

### ❓ Q2 — Offline-Startfähigkeit

- **Empfehlung:** A) Service Worker cached App-Shell, Assets und Fallback-Fragen; Fragen
  network-first.
- **Antwort:** **A** — Service Worker. Nach dem ersten Besuch ist die App auch ohne erreichbaren
  Server startbar.

### ❓ Q3 — Layout-Konflikt bei der Synchronisation

- **Empfehlung:** A) Server-Layout gewinnt, lokales füllt nur die Lücke.
- **Antwort:** **A** — Server-Layout hat Vorrang; lokales Layout wird nur übernommen, wenn der Server
  noch keins hat.

## Beschlüsse

1. **Eine Editier-Quelle:** Aufgaben werden ausschließlich in `project-adventskalender/data/db.json`
   gepflegt. `questions.fallback.json` ist ein generiertes Artefakt (`npm run sync-data`) und wird
   nicht manuell geändert.
2. **Service Worker:** Die App-Shell, statische Assets und die Fallback-Fragen werden gecacht. Ein
   Kaltstart ohne Server ist nach dem ersten Besuch möglich. Fragen werden **network-first** geladen
   (frischer Inhalt hat Vorrang), bei Netzfehler aus dem Cache.
3. **Layout-Synchronisation:** Bei einem Abgleich gewinnt das serverseitige Layout. Das lokale Layout
   wird nur übernommen, wenn der Server noch keins hat (erster Abgleich).

## Neu entdeckte Frontier (Runde 6)

Beim vollständigen Durchlaufen des Baums ist ein Konflikt entstanden, der noch nicht entschieden ist:

- **Reset vs. Union:** Ein Reset löscht gelöste Türchen. Die Union-Synchronisation (spec4) fügt aber
  alles wieder hinzu, was auf irgendeiner Seite als gelöst gilt. Ein **Reset im Offline-Modus** würde
  beim nächsten Abgleich also rückgängig gemacht. Es braucht eine Reset-Regel, die über die Union
  Vorrang hat.
- **Reset-Bedienung:** Ort und Sicherheitsabfrage des Reset-Buttons sind noch nicht festgelegt.
- **Türchen 24:** Das Banner kündigt „Türchen N ist jetzt offen" an — bei Türchen 24 gibt es kein
  nächstes. Was wird dort angezeigt?

## Frontier / Nächste Runde

1. Reset-Regel gegenüber der Union (ausstehender Reset vs. online-only vs. Reset verliert).
2. Reset-Bedienung (Ort, Bestätigung).
3. Abschlusshinweis nach Türchen 24.

## Änderungsprotokoll

| Spec | Inhalt | Status |
|---|---|---|
| `spec1.md` | Projektauswahl, Session-Scope, Spec-Tiefe (Option B) | Antworten eingearbeitet |
| `spec2.md` | Epic 1: Stack, Datenquelle, Inhalte, Grid, Design, Belohnung, Türchen 24, Persistenz | Antworten eingearbeitet |
| `spec3.md` | Fortschritt, Offline-Fallback, Inhalte, Türchen-Interaktion, Animationen | Antworten eingearbeitet |
| `spec4.md` | Offline-Daten, Synchronisation, Layout, Weiterführung | Antworten eingearbeitet |
| `spec5.md` | Editier-Quelle, Service Worker, Layout-Konflikt | Antworten eingearbeitet |
