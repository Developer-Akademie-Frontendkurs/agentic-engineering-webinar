# Spec 1 — Projektauswahl & Zuschnitt

## Meta

- **Nummer:** 1
- **Erstellt:** 12.12.2026
- **Status:** Antworten eingearbeitet
- **Quelle:** [`projektbeschreibung/adventskalender-plan.md`](../../projektbeschreibung/adventskalender-plan.md)

## Ausgangslage

In `projektbeschreibung/` liegen drei von `/plan` erzeugte Projekt-Pläne (Adventskalender-Quiz,
Sylvester-Feuerwerk-Batterie, Tres). Vor dem Härten musste entschieden werden, welches Projekt
gegrillt wird, ob weitere Projekte in derselben Session folgen und wie tief die erste Spec geht.

## Design-Tree dieser Runde

### ❓ Q1 — Welcher Plan wird gegrillt?

- **Empfehlung des Agents:** Adventskalender-Quiz (passt zur Adventszeit am 12.12., klarer
  Fortschrittsbogen, viele offene Punkte).
- **Antwort des Nutzers:** Adventskalender-Quiz (`adventskalender-plan.md`).
- **Ergebnis:** Projektordner `project-adventskalender/`.

### ❓ Q2 — Ein Projekt pro Session oder mehrere?

- **Empfehlung des Agents:** Nur dieses eine Projekt in dieser Session; der Design-Baum wird
  vollständig durchgezogen, bevor ein zweites Projekt beginnt.
- **Antwort des Nutzers:** Nur Adventskalender in dieser Session.
- **Ergebnis:** Sylvester und Tres bleiben unangetastet.

### ❓ Q3 — Wie tief geht die erste Spec?

- **Option A (empfohlen):** Architektur + alle Epics auf Akzeptanzniveau, Epic 1 zusätzlich im Detail.
- **Option B:** Nur Epic 1 detailliert, spätere Epics bewusst vage (eigene Runden `spec2.md`,
  `spec3.md`).
- **Option C:** Komplettes Projekt in allen Epics vollständig durchgrillen.
- **Antwort des Nutzers:** **Option B — nur Epic 1.**

## Beschlüsse

1. Gehärtet wird das **Adventskalender-Quiz** aus `projektbeschreibung/adventskalender-plan.md`.
2. In dieser Session wird **kein weiteres Projekt** begonnen.
3. Die Spec-Runde fokussiert **Epic 1 (Kalender & Quiz-Kern)**. Epic 2 (Datums-Logik,
   Mini-Games, Finale) und Epic 3 (Accounts, optional) bleiben bewusst vage und bekommen eigene
   Grill-Runden, bevor sie umgesetzt werden.

### Konsequenz aus Option B

Damit Epic 2 später ohne Umbau passt, muss Epic 1 trotzdem **an den richtigen Stellen erweiterbar**
sein (Datums-Check als austauschbare Funktion, Aufgaben-Typen als Datenfeld, Persistenz als
abstrahierte Schicht). Diese Erweiterbarkeit ist Teil der nächsten Runde, nicht der Umsetzung
späterer Features.

## Frontier / Nächste Runde

Folgende Entscheidungen bauen auf diesem Zuschnitt auf und sind jetzt klärbar (Runde 2, Epic 1):

- Stack (HTML/CSS/JS vs. Vite/TS vs. Angular vs. Django)
- Datenquelle der 24 Aufgaben (statisches JSON vs. `json-server`)
- Anordnung der Türchen im Grid (geordnet vs. gemischt, ggf. stabile Mischung)
- Optische Richtung / Design-Sprache
- Form und Dauer der kleinen Belohnung pro Türchen
- Verhalten nach Türchen 24 in Epic 1 (Finale kommt erst in Epic 2)
- Umfang der Fortschritts-Speicherung (nur gelöste Tage vs. mehr) und Reset-Verhalten

## Änderungsprotokoll

| Spec | Inhalt | Status |
|---|---|---|
| `spec1.md` | Projektauswahl, Session-Scope, Spec-Tiefe (Option B) | Antworten eingearbeitet |
