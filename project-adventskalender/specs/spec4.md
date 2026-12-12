# Spec 4 — Offline-Daten, Synchronisation, Layout, Weiterführung

## Meta

- **Nummer:** 4
- **Erstellt:** 12.12.2026
- **Status:** Antworten eingearbeitet
- **Quelle:** [`spec3.md`](spec3.md)

## Ausgangslage

Runde 3 hat serverseitige Persistenz mit temporärem `localStorage`-Fallback, permanent geöffnete
Türchen und die kindliche Designrichtung beschlossen. Runde 4 klärt, wie Offline-Daten,
Synchronisation, Reset und die Weiterführung im Kalender funktionieren.

## Design-Tree dieser Runde

### ❓ Q1 — Offline-Umfang der Aufgaben

- **Empfehlung:** A) Aufgaben nach dem ersten Laden in `localStorage` cachen.
- **Antwort:** **C** — Aufgaben liegen **zusätzlich als statische Kopie im Repo** (zweite Datenquelle
  neben der Server-DB).

### ❓ Q2 — Konfliktregel bei der Synchronisation

- **Empfehlung:** A) Union der gelösten Türchen.
- **Antwort:** **A** — Union. Lösen ist monoton, damit verlustfrei und idempotent.

### ❓ Q3 — Grid-Mischung & Reset

- **Empfehlung:** A) Layout im `progress`-Datensatz, Reset mischt neu.
- **Antwort:** **B** — Layout im `progress`-Datensatz, **Reset löscht nur den Fortschritt**, die
  Anordnung bleibt gleich.

### ❓ Q4 — Weiterführung zum nächsten Türchen

- **Empfehlung:** A) Automatische Hervorhebung + Scroll + Hinweistext.
- **Antwort:** **C** — **Banner** „Türchen N ist jetzt offen", Klick springt zum Türchen.

## Beschlüsse

1. **Aufgaben-Kopie:** Die 24 Aufgaben existieren zusätzlich als statische Datei im Repo. Damit
   gibt es zwei Datenquellen (Server-DB und statische Kopie).
2. **Synchronisation:** Bei Abweichungen zwischen lokalem und serverseitigem Fortschritt gilt die
   **Union** der gelösten Türchen.
3. **Layout:** Die stabile Grid-Mischung wird im `progress`-Datensatz gespeichert. **Reset** löscht
   nur den gelösten Fortschritt; die Anordnung bleibt unverändert.
4. **Weiterführung:** Nach dem Lösen erscheint ein Banner „Türchen N ist jetzt offen"; ein Klick
   darauf springt zum entsprechenden Türchen.

### Offene Konsequenzen (Runde 5)

- **Zwei Datenquellen:** Es muss festgelegt werden, welche Quelle maßgeblich ist und wie die
  statische Kopie mit der Server-DB abgeglichen wird, damit Inhalte nicht auseinanderlaufen.
- **Offline-Fähigkeit der App:** Die App selbst wird von `json-server` ausgeliefert. Ist der Server
  nicht erreichbar, lässt sich auch `index.html` nicht mehr laden — eine statische Aufgaben-Kopie
  allein ermöglicht also noch keinen Offline-Start. Ob eine Service-Worker-Cache-Schicht dazukommt
  oder der Fallback nur für Verbindungsabbrüche während einer laufenden Sitzung gilt, muss entschieden
  werden.
- **Layout-Konflikt bei der Synchronisation:** Das Layout ist nicht monoton wie `solvedDays`; bei
  offline geändertem Layout (Reset behält Layout, also selten) braucht es eine Regel, welches Layout
  nach dem Abgleich gilt.

## Frontier / Nächste Runde

1. Maßgebliche Aufgaben-Quelle und Abgleich der statischen Kopie.
2. Offline-Startfähigkeit: Service Worker oder nur Sitzungs-Resilienz?
3. Layout-Konfliktregel bei der Synchronisation.

## Änderungsprotokoll

| Spec | Inhalt | Status |
|---|---|---|
| `spec1.md` | Projektauswahl, Session-Scope, Spec-Tiefe (Option B) | Antworten eingearbeitet |
| `spec2.md` | Epic 1: Stack, Datenquelle, Inhalte, Grid, Design, Belohnung, Türchen 24, Persistenz | Antworten eingearbeitet |
| `spec3.md` | Fortschritt, Offline-Fallback, Inhalte, Türchen-Interaktion, Animationen | Antworten eingearbeitet |
| `spec4.md` | Offline-Daten, Synchronisation, Layout, Weiterführung | Antworten eingearbeitet |
