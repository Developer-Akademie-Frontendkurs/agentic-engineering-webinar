# 0004 - Datums-Logik mit Saisonphasen

## Status

Akzeptiert

## Kontext

Epic 2 führt `DATE_LOCK_ENABLED` ein. Die Spec legt fest: Standard AN, lokale Gerätezeit,
Test-Overrides per URL, sequenzielle Freischaltung vom 1. bis 23. Dezember und ab dem 24. Dezember
alle Türchen gleichzeitig offen. Für Zeiträume außerhalb des Dezembers traf die Spec keine Aussage.

## Entscheidung

- **Standard AN**, Datum = lokale Gerätezeit (Tagesgrenze 00:00). Overrides:
  `?dateLock=on|off` und `?today=YYYY-MM-DD`.
- Drei Phasen (nur Dezember gilt als Adventszeit):
  - **1.–23. Dezember:** sequenziell, Türchen N frühestens an Tag N; verpasste Tage werden der
    Reihe nach nachgeholt.
  - **ab 24. Dezember:** alle noch ungelösten Türchen sind gleichzeitig offen, beliebige Reihenfolge.
  - **übrige Monate:** Off-Season, kein Türchen offen.
- `dateLock=off` bleibt das rein sequenzielle Epic-1-Verhalten.
- Das Datum wird beim Laden ausgewertet, nicht per Timer um Mitternacht aktualisiert.

## Konsequenzen

- Die Workshop-Demo am 12.12. braucht `?dateLock=off`, um alle Türchen zu sehen.
- Ein offener Tab wechselt nicht automatisch um Mitternacht in die nächste Phase; ein Reload ist
  nötig. Das ist bewusst einfach gehalten.
- Der Januar gilt als Off-Season (kein Nachholen). Das ist eine bewusste, einfache Auslegung der
  saisonalen Idee; eine Nachholphase ließe sich später ergänzen.
- Die Berechnung der offenen Türchen liegt zentral in `computeOpenDays(...)` und ist damit
  unabhängig von der UI testbar.
