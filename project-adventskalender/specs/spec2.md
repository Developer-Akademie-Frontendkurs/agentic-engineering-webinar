# Spec 2 — Epic 1: Stack, Daten, Grid, Design, Belohnung, Persistenz

## Meta

- **Nummer:** 2
- **Erstellt:** 12.12.2026
- **Status:** Antworten eingearbeitet
- **Quelle:** [`spec1.md`](spec1.md), [`projektbeschreibung/adventskalender-plan.md`](../../projektbeschreibung/adventskalender-plan.md)

## Ausgangslage

Nach Runde 1 steht fest: gehärtet wird das Adventskalender-Quiz, nur Epic 1 (Kalender & Quiz-Kern)
wird im Detail entschieden. Runde 2 klärt die technischen und gestalterischen Grundentscheidungen,
die Epic 1 direkt prägen.

## Design-Tree dieser Runde

### ❓ Q1 — Stack

- **Empfehlung:** A) Vanilla HTML/CSS/JS (ES Modules), kein Build-Schritt.
- **Antwort:** **A** — Vanilla HTML/CSS/JS.

### ❓ Q2 — Datenquelle & Auslieferung

- **Empfehlung:** A) `json-server` liefert API und statische Dateien (`--static`), ein Startbefehl.
- **Antwort:** **A** — json-server als einziger Server.
- **Details:** Aufgaben unter dem Top-Level-Key `questions` (Route `GET /questions`), Projekt-DB
  unter `project-adventskalender/data/db.json`, statische Auslieferung des Projektordners per `-s`.

### ❓ Q3 — Inhalt der 24 Türchen

- **Empfehlung:** A) Agent schreibt alle 24 Fragen, Nutzer reviewt.
- **Antwort:** **B** — **Der Nutzer liefert die Inhalte, der Agent baut nur die Mechanik.**

### ❓ Q4 — Grid-Anordnung

- **Empfehlung:** A) Einmal gemischt, stabil gespeichert, aktuelles Türchen hervorgehoben.
- **Antwort:** **A** — gemischte, stabile Anordnung.

### ❓ Q5 — Optische Richtung

- **Empfehlung:** A) Gemütlich-klassisch (Tannengrün/Creme/Rot/Gold, Serif, CSS-Schneefall).
- **Antwort:** **C** — **Verspielt-kindlich**: bunte Farben, große Emojis, Animationen.

### ❓ Q6 — Kleine Belohnung pro Türchen

- **Empfehlung:** A) Overlay nach richtiger Antwort.
- **Antwort:** **C** — **Belohnung erscheint direkt in der Kachel** (Türchen klappt auf).

### ❓ Q7 — Verhalten nach Türchen 24 in Epic 1

- **Empfehlung:** A) Einfacher Abschluss-Screen, Finale in Epic 2.
- **Antwort:** **B** — **Kein eigener Abschluss-Screen; Türchen 24 bekommt eine größere Belohnung.**
  Das große Finale bleibt Epic 2.

### ❓ Q8 — Fortschritt speichern & zurücksetzen

- **Empfehlung:** A) Versioniertes `localStorage`-Objekt.
- **Antwort:** **C** — **Fortschritt von Anfang an über json-server.**

## Beschlüsse

1. **Stack:** Vanilla HTML/CSS/JS mit ES Modules, ohne Framework und ohne Build-Schritt.
2. **Server:** `json-server` (v1) ist der einzige Server: REST-API für Aufgaben/Fortschritt und
   statische Auslieferung der App (`-s ./project-adventskalender`). Start über ein npm-Skript.
3. **Inhalte:** Die 24 Aufgaben werden **vom Nutzer geliefert**. Der Agent implementiert Datenmodell,
   Lade-Logik und alle Aufgabentypen; Inhalte sind austauschbare Daten, kein Code.
4. **Grid:** Die 24 Türchen sind gemischt angeordnet. Die Mischung ist **stabil** (gespeichert, nicht
   bei jedem Reload neu) und das aktuelle Türchen wird hervorgehoben.
5. **Design:** Verspielt-kindliche Richtung — kräftige Farben, große Emojis, Animationen. Die
   Barrierefreiheitsvorgaben des Plans (Kontrast 4.5:1, Tastaturbedienung, Zustände nicht nur über
   Farbe, `aria-live`) gelten weiterhin.
6. **Belohnung:** Die Belohnung wird **im Türchen selbst** aufgedeckt (Kachel klappt auf), nicht als
   Overlay oder Toast. Pro Türchen individuell aus dem `reward`-Feld.
7. **Türchen 24:** Größere Belohnung, kein separater Abschluss-Screen, keine Finale-Animation in
   Epic 1. Das Finale bleibt Epic 2.
8. **Persistenz:** Fortschritt wird **serverseitig über json-server** gespeichert, nicht in
   `localStorage`.

### Bewusste Abweichungen vom Plan (dokumentiert)

- Der Plan sieht für Epic 1 „einfache Persistenz" (implizit `localStorage`) und `localStorage` als
  Fallback ohne Accounts vor. Beschluss 8 zieht die Backend-Persistenz in Epic 1 vor. **Konsequenz:**
  Epic 1 setzt einen laufenden json-server voraus; Offline-Betrieb ohne Backend ist zunächst nicht
  möglich. Wie damit umgegangen wird (Fehlermeldung vs. Fallback) und wie der Fortschritt ohne
  Profile adressiert wird, klärt Runde 3.
- Die Plan-Akzeptanz „Türchen 24 löst das Finale aus" gilt erst für Epic 2. Für Epic 1 gilt:
  Türchen 24 zeigt eine größere Belohnung, danach ist der Kalender vollständig gelöst.

## Frontier / Nächste Runde

Direkt aus den Antworten abgeleitet und damit jetzt entscheidbar:

1. **Fortschritts-Identität ohne Profile** (aus Q8=C): Wie wird der eine Spielstand adressiert —
   feste Ressource, Geräte-ID oder globale Liste?
2. **Verhalten bei nicht erreichbarem Backend** (aus Q8=C): harter Fehler, temporärer
   `localStorage`-Fallback oder dauerhafter Fallback?
3. **Inhalts-Lieferung** (aus Q3=B): in welchem Format, zu welchem Zeitpunkt — und womit wird bis
   dahin gebaut/getestet?
4. **Türchen-Interaktion nach dem Aufdecken** (aus Q6=C): bleibt die Kachel offen, wie wird
   geschlossen/weitergegangen?
5. **Animationsumfang** (aus Q5=C): Mikrointeraktionen vs. Dauer-Hintergrund, Umgang mit
   `prefers-reduced-motion`.

## Änderungsprotokoll

| Spec | Inhalt | Status |
|---|---|---|
| `spec1.md` | Projektauswahl, Session-Scope, Spec-Tiefe (Option B) | Antworten eingearbeitet |
| `spec2.md` | Epic 1: Stack, Datenquelle, Inhalte, Grid, Design, Belohnung, Türchen 24, Persistenz | Antworten eingearbeitet |
