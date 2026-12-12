# 0005 - Gemeinsame Mini-Game-Engine mit injizierbarem Scheduler

## Status

Akzeptiert

## Kontext

`collect` und `shooter` sind beide zeitbasierte Klick-Spiele mit Mindestscore. Sie unterscheiden
sich nur in Dauer, Spawn-Intervall, Lebensdauer der Ziele und Zielanzahl. Die Logik muss testbar
sein, ohne echte 15–20 Sekunden abzuwarten, und die Bedienung soll auch per Tastatur funktionieren.

## Entscheidung

- Eine gemeinsame Engine (`js/minigame.js`) für beide Typen. Die Parameter stehen in `GAME_CONFIG`:
  - `collect`: 15 s, Spawn alle 1,25 s, Ziel lebt 1,2 s, 12 Ziele, Mindestscore 8.
  - `shooter`: 20 s, Spawn alle 0,8 s, Ziel lebt 1,5 s, unbegrenzt, Mindestscore 8.
- Der Scheduler (`after`/`every`/`stop`) ist injizierbar; im Test wird eine Fake-Uhr verwendet.
- Erreichen des Mindestscores beendet das Spiel sofort mit Erfolg. Zeitablauf wertet den Score aus.
- Fehlklicks auf den Hintergrund zählen nicht; es gibt keine Strafen.
- Ziele sind `<button>`-Elemente, erhalten beim Erscheinen den Fokus und sind mit Enter auslösbar.
- `prefers-reduced-motion` schaltet Einblend-/Bewegungsanimationen ab; die Zeitlimits bleiben.
- Textantworten werden zentral in `normalizeAnswer`/`isCorrectTextAnswer` verglichen
  (lowercase, trim, Leerraum, `ä→ae`, `ö→oe`, `ü→ue`, `ß→ss`), damit die Regel testbar ist.

## Konsequenzen

- Beide Spiele teilen Code und Verhalten; neue Varianten brauchen nur eine Konfiguration.
- Der automatische Fokus springt bei jedem Spawn. Das hilft Tastaturnutzern, kann für
  Screenreader-Nutzer aber unruhig sein — bewusster Kompromiss zugunsten der Bedienbarkeit.
- Die Zeitlimits bleiben eine Hürde für motorisch eingeschränkte Personen. Die großzügigen
  Mindestwerte (8 Treffer) und großen Ziele sind die gewählte Entschärfung.
- Die Engine ist ohne DOM testbar; die UI-Integration wird separat geprüft.
