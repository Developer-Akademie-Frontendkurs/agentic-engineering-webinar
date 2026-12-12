# 0001 - Ein json-server für API und statische Auslieferung

## Status

Akzeptiert

## Kontext

Epic 1 braucht sowohl eine REST-API (Aufgaben und Fortschritt) als auch die Auslieferung der
statischen App. Der Workshop-Stack sieht `json-server` bereits als Dev-Dependency vor. Für den
Offline-Fallback soll zusätzlich eine statische Kopie der Aufgaben existieren.

Optionen waren: zwei Server (API + Static), ein Server mit `--static`, oder eine Framework-Toolchain
(Vite & Co). Außerdem kollidiert der in der Workshop-README genannte Port 3000 auf diesem Rechner
mit einem bereits laufenden Dienst.

## Entscheidung

- **Eine** `json-server`-Instanz liefert API und statische Dateien (`-s ./project-adventskalender`).
- Die Projekt-DB liegt unter `data/db.json` und ist die **einzige Editier-Quelle** für Aufgaben.
- `data/questions.fallback.json` wird daraus per `scripts/sync-data.js` erzeugt (nie von Hand
  bearbeitet). Das Skript läuft automatisch vor `npm run dev:adventskalender` und ist separat als
  `npm run sync-data` verfügbar.
- Der Projektstart läuft auf **Port 4173**, weil 3000 auf dem Zielrechner belegt ist.

## Konsequenzen

- Ein Startbefehl (`npm run dev:adventskalender`), kein CORS, keine zusätzliche Toolchain.
- Das Schreiben des Fortschritts verändert `data/db.json`; Aufgaben und Spielstand teilen sich eine
  Datei. Die Fallback-Kopie enthält bewusst nur die Aufgaben.
- Nach dem Austausch der Aufgaben im laufenden Betrieb muss `npm run sync-data` (oder ein Neustart)
  ausgeführt werden, damit die Offline-Kopie aktuell ist.
- Port 4173 weicht von der allgemeinen Workshop-README ab und ist im Projekt-README dokumentiert.
