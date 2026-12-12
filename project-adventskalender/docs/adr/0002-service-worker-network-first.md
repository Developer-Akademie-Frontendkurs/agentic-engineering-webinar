# 0002 - Service Worker mit Network-First-Strategie

## Status

Akzeptiert

## Kontext

Die Spec verlangt einen Kaltstart ohne erreichbaren Server (nach dem ersten Besuch), liefert die
Aufgaben aber zusätzlich aus einer generierten statischen Kopie. Gleichzeitig sollen inhaltliche
Änderungen an den Aufgaben sofort sichtbar sein, sobald der Server wieder läuft. Ein reiner
Cache-First-Ansatz würde nach dem Austausch der Inhalte veraltete Fragen zeigen.

## Entscheidung

- Ein Service Worker (`/sw.js`) cached App-Shell, CSS, JS-Module und
  `data/questions.fallback.json`.
- **Alle** Same-Origin-GETs laufen **network-first**: Bei Erfolg wird die Antwort ausgeliefert und
  (außer für API-Pfade) in den Cache geschrieben. Nur bei Netzwerkfehler wird aus dem Cache geantwortet.
- API-Pfade (`/questions`, `/progress*`) werden **nicht** gecacht. Für `/questions` liefert der
  Service Worker bei Netzwerkfehler die gecachte Fallback-Datei aus; für den Fortschritt wird ein
  Netzwerkfehler an die App durchgereicht, die dann lokal weiterarbeitet.
- Der Cache-Name trägt eine Version (`advent-calendar-v1`); alte Caches werden beim Aktivieren
  gelöscht.

## Konsequenzen

- Nach dem ersten Besuch startet die App auch ohne Backend; der Fortschritt wird lokal gesammelt.
- Online sehen Nutzer immer die aktuellen Dateien und Aufgaben; offline greifen die letzten Kopien.
- Bei strukturellen Änderungen an der App-Shell muss die Cache-Version erhöht werden, damit die
  Precache-Liste erneuert wird.
- Der allererste Besuch benötigt zwingend den Server, da der Service Worker noch nicht installiert ist.
