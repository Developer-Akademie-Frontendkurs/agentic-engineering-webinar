# 0006 - Banner nur beim Laden, Stern als Finale-Markierung

## Status

Akzeptiert

## Kontext

Das nächste Türchen ist seit Epic 1 optisch verborgen; das Banner war die einzige Führung. Mit
Datums-Logik und All-open-Modus stimmt „Türchen N ist jetzt offen" nicht mehr immer. Die Spec
entscheidet: Banner nur beim Laden, kein Banner nach dem Lösen. Türchen 24 erhält statt eines
Finale-Overlays einen dauerhaft sichtbaren Stern.

## Entscheidung

- **Banner nur beim Laden**, mit vier Zuständen:
  - alle gelöst → „Alle Türchen gelöst 🎄"
  - All-open-Modus → „Ab heute sind alle Türchen offen."
  - genau ein offenes Türchen → „Türchen N ist jetzt offen – hier geht's weiter!" (klickbar,
    springt zum Türchen)
  - keines offen → „Heute ist kein Türchen dran."
- Nach dem Lösen wird das Banner ausgeblendet; der Fokus liegt auf der gelösten Kachel.
- Türchen 24 zeigt von Anfang an einen leuchtenden Stern; nach dem Lösen kommen der lange
  Belohnungstext und der bestehende Ring-/Konfetti-Effekt hinzu. Kein Overlay.
- Die Abschlussbotschaft erscheint beim nächsten Laden.

## Konsequenzen

- Nach dem Lösen gibt es keine Führung zum nächsten (verborgenen) Türchen. Wer direkt weiterspielen
  will, orientiert sich an den Nummern oder lädt neu.
- Der Stern durchbricht bewusst das „nichts verraten"-Prinzip für das Finale.
- Der Abschlussmoment ist dezenter als ein Overlay, dafür bleibt die Kachel der Ort der Belohnung.
- Die Banner-Texte hängen an `computeOpenDays` und der Saisonphase; sie sind damit konsistent mit
  der Freischaltung.
