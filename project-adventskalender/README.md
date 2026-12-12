# 🎄 Adventskalender-Quiz

Epic 1: Kalender & Quiz-Kern. 24 gemischte Türchen, sequenzielle Freischaltung,
Multiple-Choice-Fragen, Belohnung in der Kachel, Banner-Weiterführung, serverseitiger Fortschritt
und Offline-Fallback.

## Starten

Aus dem Repository-Root:

```bash
npm install
npm run dev:adventskalender
```

Die App läuft dann unter **http://localhost:4173**. Port 4173 ist bewusst gewählt, weil 3000 auf dem
Workshop-Rechner häufig belegt ist; ein anderer Port lässt sich im Skript in `package.json` setzen.

## Eigene Inhalte eintragen

Die 24 Aufgaben liegen in `data/db.json` unter `questions` (Typ `mc`, `reward`, `correctIndex`).
Alle Fragen sind mit `"placeholder": true` markiert.

1. Texte in `data/db.json` ersetzen (Türchen-Nummern 1–24 bleiben eindeutig).
2. `npm run sync-data` ausführen oder den Server neu starten – dabei wird
   `data/questions.fallback.json` für den Offline-Betrieb neu erzeugt.
3. Der Server übernimmt Änderungen an `db.json` automatisch; neu laden genügt.

## Fortschritt & Reset

- Der Spielstand liegt im Datensatz `progress/1` in `data/db.json`.
- Ist der Server kurz nicht erreichbar, sammelt die App den Fortschritt lokal (`localStorage`) und
  gleicht ihn beim nächsten Start bzw. Speichern ab.
- Das 🔄-Icon im Header setzt den Fortschritt nach einer Bestätigung zurück; die Türchen-Anordnung
  bleibt gleich.
- Nach dem ersten Besuch ist die App dank Service Worker auch ohne Server startbar (Offline-Kopie).

## Noch nicht enthalten (Epic 2)

Datums-Logik (`DATE_LOCK_ENABLED`), `text`/`speedclick`/`shooter`-Aufgaben und das große
Finale an Türchen 24. Türchen 24 zeigt in Epic 1 eine größere Belohnung.

## Struktur

```
index.html            App-Shell
css/styles.css        Design
js/app.js             Start, Zustand, Synchronisation
js/api.js             Laden/Speichern über json-server
js/state.js           Freischalt- und Layout-Logik
js/storage.js         lokaler Offline-Fortschritt
js/ui.js              Kalender, Dialoge, Banner, Animationen
sw.js                 Service Worker (network-first)
data/db.json          Aufgaben + Fortschritt (einzige Editier-Quelle)
data/questions.fallback.json   generierte Offline-Kopie
scripts/sync-data.js  erzeugt die Offline-Kopie
docs/adr/             Architekturentscheidungen
specs/                Grill-Protokolle
```
