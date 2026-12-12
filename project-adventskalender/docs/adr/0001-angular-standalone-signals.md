# 0001 - Angular als Standalone-SPA mit Signals und Zoneless

## Status
Akzeptiert

## Kontext
Die Spec legt Angular als Stack fest, lässt aber die konkrete Ausprägung offen.
Zur Wahl standen eine klassische NgModule-Architektur, optionales Routing für
Türchen-URLs, Angular Material, eine State-Library sowie SSR/SSG. Das Spiel ist
eine einzelne Ansicht mit lokalem Zustand und nativen Dialogen.

## Entscheidung
Angular 22 mit Standalone Components, Signals, Zoneless, strict TypeScript,
SCSS und Vitest. Kein Router, kein SSR, keine State-Library, kein UI-Framework.
Style- und Zustandsbibliotheken hätten für eine Seite mit 24 Türchen und einem
Dialog keinen Nutzen gebracht und nur Angriffsfläche für Fehler geschaffen.

## Konsequenzen
- Positiv: kleiner Bundle, wenige Abhängigkeiten, klare Signal-Datenflüsse.
- Positiv: Tests laufen schnell über Vitest und jsdom.
- Negativ: Türchen sind nicht per URL verlinkbar; das war nicht gefordert.
- Negativ: `HTMLDialogElement.showModal` fehlt in jsdom und wird im Test-Setup
  minimal nachgebildet.
