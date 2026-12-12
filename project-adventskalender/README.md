# 🎄 Adventskalender-Quiz

Epic 1 & 2: 24 gemischte Türchen, Datums-Logik, Multiple-Choice-, Text- und Mini-Game-Türchen,
Belohnung in der Kachel, Banner beim Laden, serverseitiger Fortschritt und Offline-Fallback.

## Starten

Aus dem Repository-Root:

```bash
npm install
npm run dev:adventskalender
```

Die App läuft dann unter **http://localhost:4173**. Port 4173 ist bewusst gewählt, weil 3000 auf dem
Workshop-Rechner häufig belegt ist; ein anderer Port lässt sich im Skript in `package.json` setzen.

## Datums-Logik

Standardmäßig ist `DATE_LOCK_ENABLED` **AN** (lokale Gerätezeit):

- 1.–23. Dezember: Türchen N frühestens an Tag N; verpasste Tage lassen sich der Reihe nach nachholen.
- Ab dem 24. Dezember: alle noch ungelösten Türchen sind gleichzeitig offen.
- Außerhalb des Dezembers: kein Türchen offen.

Zum Testen/Durchspielen:

- `?dateLock=off` — rein sequenziell, unabhängig vom Datum (wie Epic 1)
- `?dateLock=on&today=2026-12-24` — ein beliebiges Datum simulieren

Beispiele: `http://localhost:4173/?dateLock=off` oder
`http://localhost:4173/?dateLock=on&today=2026-12-12`.

## Eigene Inhalte eintragen

Die 24 Aufgaben liegen in `data/db.json` unter `questions`. Alle sind mit
`"placeholder": true` markiert. Unterstützte Typen:

- `mc`: `question`, `options`, `correctIndex`
- `text`: `question`, `answer` (eine akzeptierte Antwort; Vergleich ignoriert Groß/Klein,
  Leerzeichen sowie `ä/ö/ü/ß` gegen `ae/oe/ue/ss`)
- `collect`: `question`, optional `target` (Standard ⭐) — 15 s, 12 Ziele, mindestens 8 Treffer
- `shooter`: `question`, optional `target` (Standard ⭐) — 20 s, mindestens 8 Treffer

Verteilung: Türchen 6 ist `text`, Türchen 12 ist `collect`, Türchen 22 ist `shooter`, der Rest
(inkl. 24) ist `mc`. Tage lassen sich in `db.json` ändern.

1. Texte in `data/db.json` ersetzen (Türchen-Nummern 1–24 bleiben eindeutig).
2. `npm run sync-data` ausführen oder den Server neu starten – dabei wird
   `data/questions.fallback.json` für den Offline-Betrieb neu erzeugt.
3. Der Server übernimmt Änderungen an `db.json` automatisch; neu laden genügt.

## Banner & Türchen 24

- Das Banner erscheint **nur beim Laden** und passt sich an: „Türchen N ist jetzt offen",
  „Ab heute sind alle Türchen offen", „Alle Türchen gelöst 🎄" oder „Heute ist kein Türchen dran."
- Nach dem Lösen gibt es kein Banner; das nächste Türchen bleibt optisch verborgen.
- Türchen 24 trägt von Anfang an einen leuchtenden Stern; ein großes Finale-Overlay gibt es
  bewusst nicht.

## Fortschritt & Reset

- Der Spielstand liegt im Datensatz `progress/1` in `data/db.json`.
- Ist der Server kurz nicht erreichbar, sammelt die App den Fortschritt lokal (`localStorage`) und
  gleicht ihn beim nächsten Start bzw. Speichern ab.
- Das 🔄-Icon im Header setzt den Fortschritt nach einer Bestätigung zurück; die Türchen-Anordnung
  bleibt gleich.
- Nach dem ersten Besuch ist die App dank Service Worker auch ohne Server startbar (Offline-Kopie).

## Noch nicht enthalten (Epic 3, optional)

Profile/Accounts über json-server mit Fortschritt pro Profil. Der `localStorage`-Fallback bleibt
dafür die Grundlage.

## Struktur

```
index.html            App-Shell
css/styles.css        Design
js/app.js             Start, Zustand, Synchronisation
js/api.js             Laden/Speichern über json-server
js/state.js           Freischalt-, Datums- und Layout-Logik
js/dateLock.js        Datums-Phasen und URL-Overrides
js/minigame.js        Sammel-/Shooter-Engine
js/storage.js         lokaler Offline-Fortschritt
js/ui.js              Kalender, Dialoge, Mini-Games, Banner, Animationen
sw.js                 Service Worker (network-first)
data/db.json          Aufgaben + Fortschritt (einzige Editier-Quelle)
data/questions.fallback.json   generierte Offline-Kopie
scripts/sync-data.js  erzeugt die Offline-Kopie
docs/adr/             Architekturentscheidungen
specs/                Grill-Protokolle
```
