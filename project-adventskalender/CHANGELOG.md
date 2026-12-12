# Changelog – Adventskalender-Quiz

## [12.12.2026]

- Hervorhebungen an den Türchen entfernt: einheitliche Kachelgrößen (auch Türchen 24), ruhigere Zustandsfarben, keine Feier-Animationen und kein Schneefall-Hintergrund

## [12.12.2026]

- Epic 1 umgesetzt: 24er-Kalender mit gemischter Anordnung, sequenzieller Freischaltung und Multiple-Choice-Quiz
- Türchen öffnen sich mit Belohnung, Weiterführungs-Banner und verspielt-kindlichem Design inklusive Animationen
- Fortschritt wird über json-server gespeichert; bei Verbindungsabbrüchen sammelt die App ihn lokal und gleicht ihn später ab
- Reset über das Header-Icon mit Bestätigung; die Anordnung der Türchen bleibt dabei erhalten
- 24 Platzhalterfragen angelegt – eigene Inhalte lassen sich in `data/db.json` ersetzen
