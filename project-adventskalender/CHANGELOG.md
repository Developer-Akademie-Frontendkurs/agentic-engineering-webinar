# Changelog – Adventskalender-Quiz

## [12.12.2026]

- Epic 2 umgesetzt: Advents-Logik mit Datumssperre (Standard AN); testbar über `?dateLock=off` und `?today=…`
- 1.–23. Dezember sequenziell mit Nachholen, ab dem 24. Dezember alle Türchen gleichzeitig offen
- Neue Aufgabentypen: Texteingabe (Türchen 6), Sammel-Spiel (Türchen 12), Shooter (Türchen 22)
- Banner erscheint nur noch beim Laden und passt sich an die Datums-/Spielsituation an
- Türchen 24 trägt einen dauerhaft leuchtenden Stern statt eines Finale-Overlays

## [12.12.2026]

- Mehr Bewegung im Kalender: Türchen fliegen gestaffelt ein, ein Ring und ein Belohnungs-Pop markieren das Lösen, Dialoge und Antwortoptionen erscheinen animiert, das Banner pulsiert kurz
- Zweite, langsamere Schneeschicht und lebendigeres Konfetti
- Reduzierte Bewegung (`prefers-reduced-motion`) schaltet alle Effekte weiterhin automatisch ab

## [12.12.2026]

- Das nächste Türchen wird nicht mehr optisch hervorgehoben: Es sieht aus wie die verriegelten Türchen, die Weiterführung erfolgt über das Banner

## [12.12.2026]

- Epic 1 umgesetzt: 24er-Kalender mit gemischter Anordnung, sequenzieller Freischaltung und Multiple-Choice-Quiz
- Türchen öffnen sich mit Belohnung, Weiterführungs-Banner und verspielt-kindlichem Design inklusive Animationen
- Fortschritt wird über json-server gespeichert; bei Verbindungsabbrüchen sammelt die App ihn lokal und gleicht ihn später ab
- Reset über das Header-Icon mit Bestätigung; die Anordnung der Türchen bleibt dabei erhalten
- 24 Platzhalterfragen angelegt – eigene Inhalte lassen sich in `data/db.json` ersetzen
