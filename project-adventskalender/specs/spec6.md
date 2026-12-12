# Spec 6 — Reset-Regel, Reset-Bedienung, Abschlusshinweis

## Meta

- **Nummer:** 6
- **Erstellt:** 12.12.2026
- **Status:** Antworten eingearbeitet — **Frontier leer, Epic 1 vollständig gehärtet**
- **Quelle:** [`spec5.md`](spec5.md)

## Ausgangslage

Runde 5 hat Editier-Quelle, Service Worker und Layout-Vorrang geklärt. Runde 6 schließt die letzten
Konflikte: Reset gegenüber der Union, Reset-Bedienung und den Abschlusshinweis bei Türchen 24.

## Design-Tree dieser Runde

### ❓ Q1 — Reset vs. Union

- **Empfehlung:** A) Ausstehender Reset gewinnt über die Union.
- **Antwort:** **C** — **Reset löscht lokal; beim nächsten Abgleich gewinnt die Union.** Ein
  Offline-Reset kann dadurch teilweise rückgängig gemacht werden.

### ❓ Q2 — Reset-Bedienung

- **Empfehlung:** A) Reset-Icon im Header mit Bestätigungsdialog.
- **Antwort:** **A** — Icon im Header, Dialog „Wirklich alle Türchen zurücksetzen?" (Ja/Abbrechen),
  Fokus im Dialog.

### ❓ Q3 — Hinweis nach Türchen 24

- **Empfehlung:** A) Banner „Alle Türchen gelöst 🎄".
- **Antwort:** **A** — Banner statt „nächstes Türchen", kein zusätzlicher Screen.

## Beschlüsse

1. **Reset-Regel:** Reset löscht den Fortschritt lokal. Ist der Server erreichbar, wird der
   serverseitige Fortschritt sofort mitgelöscht. Ist der Server nicht erreichbar, gewinnt beim
   nächsten Abgleich die Union — bereits serverseitig gelöste Türchen erscheinen wieder.
2. **Reset-Bedienung:** Kleines Reset-Icon im Header, Bestätigungsdialog mit Ja/Abbrechen, Fokus
   liegt im Dialog. Ein Reset setzt ausschließlich `solvedDays` zurück, **nicht** das Layout (spec4).
3. **Abschluss:** Beim Lösen von Türchen 24 zeigt das Banner „Alle Türchen gelöst 🎄". Kein
   zusätzlicher Abschluss-Screen (spec2), Finale bleibt Epic 2.

### Bekannte Einschränkung (bewusst akzeptiert)

Ein **Offline-Reset** ist nicht dauerhaft: Sobald der Server wieder erreichbar ist, stellt die
Union den serverseitigen Fortschritt wieder her. Das ist die Konsequenz der Entscheidung aus
Q1=C und beim Epic-Review **nicht** als Fehler zu werten.

## Gesamtbild Epic 1 (alle Runden)

**Ziel:** Adventskalender mit 24 gemischten Türchen, sequenzieller Freischaltung, Multiple-Choice-
Fragen, Belohnung in der Kachel, Banner-Weiterführung und Reset.

**Technik:**
- Vanilla HTML/CSS/JS (ES Modules), kein Build-Schritt.
- `json-server` v1 als einziger Server: REST-API und statische Auslieferung (`-s`).
- Service Worker: App-Shell, Assets und Fallback-Fragen gecacht; Fragen network-first.
- Daten: `data/db.json` als einzige Editier-Quelle; `questions.fallback.json` generiert
  (`npm run sync-data`).
- Fortschritt: `progress/1` auf dem Server; `localStorage` als temporärer Fallback; Union-Sync;
  Server-Layout hat Vorrang.
- Inhalte: 24 klar markierte Platzhalter; der Nutzer ersetzt sie später per Datei-Update.

**UX:**
- Verspielt-kindlich: kräftige Farben, große Emojis, Mikrointeraktionen, dezenter Hintergrund;
  `prefers-reduced-motion` wird respektiert.
- Türchen klappt auf und bleibt mit Belohnung offen; Banner führt zum nächsten Türchen.
- Türchen 24: größere Belohnung, Banner „Alle Türchen gelöst 🎄".
- Barrierefreiheit nach Plan (WCAG 2.1 AA, Tastatur, Kontrast, `aria-live`).

**Nicht Teil von Epic 1:** Datums-Logik (`DATE_LOCK_ENABLED`), `text`/`speedclick`/`shooter`,
Finale-Animation, Profile/Accounts.

**Architektur-Vorgabe für Epic 2:** Freischalt-Logik als eine austauschbare Funktion kapseln, damit
die Datums-Bedingung später ohne Umbau ergänzt werden kann.

## Frontier / Nächste Runde

**Leer.** Alle Zweige des Design-Baums für Epic 1 sind besucht; offene Fragen wurden beantwortet
oder als bewusste Einschränkung dokumentiert.

## Änderungsprotokoll

| Spec | Inhalt | Status |
|---|---|---|
| `spec1.md` | Projektauswahl, Session-Scope, Spec-Tiefe (Option B) | Antworten eingearbeitet |
| `spec2.md` | Epic 1: Stack, Datenquelle, Inhalte, Grid, Design, Belohnung, Türchen 24, Persistenz | Antworten eingearbeitet |
| `spec3.md` | Fortschritt, Offline-Fallback, Inhalte, Türchen-Interaktion, Animationen | Antworten eingearbeitet |
| `spec4.md` | Offline-Daten, Synchronisation, Layout, Weiterführung | Antworten eingearbeitet |
| `spec5.md` | Editier-Quelle, Service Worker, Layout-Konflikt | Antworten eingearbeitet |
| `spec6.md` | Reset-Regel, Reset-Bedienung, Abschlusshinweis, Gesamtbild Epic 1 | Antworten eingearbeitet, Frontier leer |
