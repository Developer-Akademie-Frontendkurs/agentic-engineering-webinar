# 0002 - Festes 5x7-Türchenlayout statt automatischer Grid-Platzierung

## Status
Akzeptiert

## Kontext
Die Türchen müssen geordnet 1–24 lesbar sein, gleichzeitig aber unterschiedlich
groß wirken, mit Türchen 24 als größtem Element. Automatische CSS-Grid-
Platzierung (`auto-flow`, ggf. `dense`) erzeugt bei gemischten Spans leicht
Lücken oder verschiebt Nummern aus der Lesereihenfolge. Besonders auf schmalen
Viewports kippt die visuelle Ordnung.

## Entscheidung
Ein explizites 5-Spalten-×-7-Zeilen-Layout: 15 Einzelkacheln, sechs breite,
drei hohe und ein großes Türchen (2×2). Die Position wird pro Türchen als
CSS-Custom-Property gesetzt. Unter 900 px fließt das Grid in drei Spalten,
unter 580 px in zwei saubere Spalten; dort bleiben alle Türchen einfach groß,
nur Türchen 24 behält das große Format. Die DOM-Reihenfolge bleibt immer 1–24.

## Konsequenzen
- Positiv: Nummerierung, Lesereihenfolge und Formvielfalt sind deterministisch.
- Positiv: Keine Lücken oder Sprünge durch automatische Platzierung.
- Negativ: Layoutänderungen erfordern die Pflege der expliziten Koordinaten.
- Negativ: Unter 900 px wird auf gleich große Kacheln reduziert (nur Türchen 24
  bleibt groß), damit keine Lücken entstehen. Der Verlust an Formvielfalt ist
  zugunsten der Lesbarkeit bewusst akzeptiert.

## Nachtrag
Beim Code-Review zeigte sich, dass gemischte Spans im dreispaltigen Tablet-
Layout Lücken hinterließen. Deshalb gilt die einheitliche Kachelgröße bereits
ab 900 px, nicht erst auf dem Smartphone.
