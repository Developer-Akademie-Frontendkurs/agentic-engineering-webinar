# 0002 - Native dialog-Elemente für Quiz und Bestätigungen

## Status

Akzeptiert

## Kontext

Quiz, Reset-Bestätigung und Abschluss-Overlay brauchen modale Dialoge mit
Fokusfalle, Esc-Unterstützung und guter Screenreader-Semantik. Ein eigenes
Overlay mit manueller Fokusfalle wäre fehleranfällig und aufwändig.

## Entscheidung

Native `<dialog>`-Elemente mit `showModal()` werden verwendet. Fokusfang,
Backdrop und Esc-Verhalten kommen von der Plattform. Eigene Logik ergänzt nur
die Fokus-Rückgabe, das `aria-live`-Feedback und das Schließen-Verhalten.

## Konsequenzen

- Positiv: Weniger eigener Fokus-/Accessibility-Code, robustes Verhalten.
- Positiv: Styling über `::backdrop` und CSS möglich.
- Negativ: Moderne Browser werden vorausgesetzt (`dialog`-Unterstützung).
- Negativ: Das Schließen per Esc muss im `close`-Event sauber behandelt werden.
