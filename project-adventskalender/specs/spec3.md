# Spec 3 — Fortschritt, Offline-Verhalten, Inhalte, Türchen-Interaktion, Animationen

## Meta

- **Nummer:** 3
- **Erstellt:** 12.12.2026
- **Status:** Antworten eingearbeitet
- **Quelle:** [`spec2.md`](spec2.md)

## Ausgangslage

Runde 2 hat die Grundarchitektur von Epic 1 festgelegt (Vanilla JS, json-server für API + statische
Auslieferung, serverseitige Persistenz, kindlicher Stil, Belohnung in der Kachel). Runde 3 klärt die
daraus folgenden Detailentscheidungen.

## Design-Tree dieser Runde

### ❓ Q1 — Fortschritts-Identität ohne Profile

- **Empfehlung:** A) Feste Single-Player-Ressource `progress/1`.
- **Antwort:** **A** — feste Ressource, Epic 3 erweitert sie um Profile.

### ❓ Q2 — Backend nicht erreichbar

- **Empfehlung:** A) Klare Fehlermeldung, kein Spielbetrieb.
- **Antwort:** **B** — **Temporärer `localStorage`-Fallback**, der beim nächsten Serverkontakt
  synchronisiert.

### ❓ Q3 — Inhalts-Lieferung

- **Empfehlung:** A) Schema + 24 markierte Platzhalter, echte Inhalte später vom Nutzer.
- **Antwort:** **A** — Platzhalter-Datensätze, Nutzer ersetzt die Inhalte per Datei-Update.

### ❓ Q4 — Türchen-Interaktion nach dem Aufdecken

- **Empfehlung:** A) Kachel mit „Weiter"-Button.
- **Antwort:** **C** — **Kachel bleibt dauerhaft offen** und zeigt die Belohnung als Teil des
  gelösten Zustands; kein Schließen.

### ❓ Q5 — Animationsumfang

- **Empfehlung:** A) Mikrointeraktionen + dezenter Dauer-Hintergrund, `prefers-reduced-motion`.
- **Antwort:** **A** — verspielte Effekte mit reduzierter Variante.

## Beschlüsse

1. **Identität:** Es gibt genau eine Fortschritts-Ressource `progress/1` (Single-Player). Epic 3
   erweitert das Modell um Profile.
2. **Offline-Fallback:** Ist der Server nicht erreichbar, wird der Fortschritt temporär in
   `localStorage` geschrieben; bei der nächsten erfolgreichen Serververbindung wird synchronisiert.
   (Details zur Synchronisation: Frontier Runde 4.)
3. **Inhalte:** Der Agent legt das JSON-Schema an und befüllt 24 **klar als Platzhalter markierte**
   Aufgaben. Der Nutzer ersetzt sie später durch eigene Inhalte, ohne Codeänderung.
4. **Türchen-Zustand:** Nach dem Lösen bleibt das Türchen **dauerhaft geöffnet** und zeigt die
   Belohnung; es gibt keinen Schließen-Schritt und keinen „Weiter"-Button.
5. **Animationen:** Verspielte Mikrointeraktionen (Hüpfen/Wackeln beim Öffnen, Konfetti beim Lösen)
   und ein dezenter Dauer-Hintergrund. `prefers-reduced-motion: reduce` schaltet Dauer- und
   Hüpf-Animationen ab, die Bedienbarkeit bleibt vollständig erhalten.

### Konsequenzen, die in Runde 4 geklärt werden müssen

- **Fallback ohne Fragen:** Aufgaben kommen aktuell ausschließlich vom Server. Wenn der Server beim
  Start nicht erreichbar ist, hilft der Fortschritts-Fallback nicht — es sei denn, die Aufgaben
  werden ebenfalls clientseitig vorgehalten. (Frage 1, Runde 4.)
- **Synchronisation:** Wie werden abweichende lokale und serverseitige Fortschritte zusammengeführt?
  (Frage 2, Runde 4.)
- **Layout & Reset:** Wo liegt die stabile Grid-Mischung, und wird beim Reset neu gemischt?
  (Frage 3, Runde 4.)
- **Weiterführung:** Ohne „Weiter"-Button und ohne Overlay muss das nächste Türchen trotzdem
  auffindbar bleiben. (Frage 4, Runde 4.)

## Frontier / Nächste Runde

1. Offline-Umfang: Sind die Aufgaben offline verfügbar (Cache) oder nur der Fortschritt?
2. Konfliktregel bei der Synchronisation (Union, Server gewinnt, Client gewinnt).
3. Ablage der Grid-Mischung und Verhalten beim Reset (neu mischen vs. behalten).
4. Führung zum nächsten Türchen ohne Schließen-Schritt.

## Änderungsprotokoll

| Spec | Inhalt | Status |
|---|---|---|
| `spec1.md` | Projektauswahl, Session-Scope, Spec-Tiefe (Option B) | Antworten eingearbeitet |
| `spec2.md` | Epic 1: Stack, Datenquelle, Inhalte, Grid, Design, Belohnung, Türchen 24, Persistenz | Antworten eingearbeitet |
| `spec3.md` | Fortschritt, Offline-Fallback, Inhalte, Türchen-Interaktion, Animationen | Antworten eingearbeitet |
