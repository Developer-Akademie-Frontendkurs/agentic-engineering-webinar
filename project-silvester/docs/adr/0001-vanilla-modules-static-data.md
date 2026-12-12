# 0001 - Vanilla ES Modules mit statischer stages.json

## Status

Akzeptiert

## Kontext

Der Stack ist bewusst ohne Build-Schritt festgelegt. Die Stufen sollen getrennt
von der UI-Logik vorliegen, damit Inhalte unabhängig gepflegt werden können.
Gleichzeitig soll das Spiel lokal ohne zusätzliche npm-Abhängigkeiten startbar
sein.

## Entscheidung

Die Frontend-Logik besteht aus nativen ES-Modulen. Die Stufendaten liegen in
`data/stages.json` und werden per `fetch` geladen. Ein kleiner `server.js` (nur
Node-Standardbibliothek) liefert die statischen Dateien; `npm run dev` startet
ihn. Es gibt keine Frontend-Abhängigkeiten und keinen Bundler.

## Konsequenzen

- Positiv: Kein Build, keine Installation, transparente Struktur.
- Positiv: Inhalte sind ohne Codeänderung pflegbar.
- Positiv: Das Projekt kann als statische Seite ausgeliefert werden.
- Negativ: Zum Entwickeln ist ein lokaler Server nötig; ein direkter
  `file://`-Aufruf scheitert an `fetch`/CORS.
- Negativ: Bei deutlich größerem Funktionsumfang müsste ggf. ein Bundler
  ergänzt werden.
