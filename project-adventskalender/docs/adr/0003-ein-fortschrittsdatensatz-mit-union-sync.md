# 0003 - Ein Fortschrittsdatensatz mit Union-Synchronisation

## Status

Akzeptiert

## Kontext

Der Fortschritt liegt serverseitig in `json-server`, zusätzlich gibt es einen lokalen
`localStorage`-Fallback für Verbindungsabbrüche. Es musste festgelegt werden, wie der eine
Spielstand ohne Profile adressiert wird, wie abweichende Stände zusammengeführt werden und wie sich
Reset dazu verhält.

Beim Testen zeigte sich: `json-server` v1 vergibt beim `POST` eine eigene ID und ignoriert eine
mitgesendete ID; `PUT /progress/:id` setzt einen bereits existierenden Datensatz voraus.

## Entscheidung

- Es gibt genau einen Datensatz `progress/1`, **vorangelegt** in `data/db.json`. Die App liest per
  `GET /progress/1` und schreibt per `PUT /progress/1`; es gibt bewusst keinen POST-Fallback.
- Beim Start werden lokaler und serverseitiger Fortschritt **vereinigt** (`solvedDays` ist monoton:
  Lösen kommt nur hinzu). Das Layout gewinnt serverseitig, sofern gültig; sonst wird das lokale
  Layout übernommen.
- Schreibvorgänge werden in einer Promise-Kette **serialisiert**, damit schnelle Aktionen keine
  älteren Stände über einen neueren Stand schreiben können.
- Reset setzt `solvedDays` lokal und – bei erreichbarem Server – sofort serverseitig zurück. Das
  Layout bleibt erhalten. Ein Reset im Offline-Modus kann beim nächsten Abgleich durch die Union
  teilweise rückgängig gemacht werden; das ist eine bewusst akzeptierte Einschränkung der Spec.

## Konsequenzen

- `progress/1` muss in `data/db.json` existieren. Fehlt der Datensatz, meldet die App einen
  Speicherfehler statt still einen zweiten Datensatz anzulegen.
- Epic 3 (Profile) kann das Modell erweitern; die Union-Logik bleibt für jeden Profil-Fortschritt
  anwendbar.
- Die Lösung ist einfach und verlustfrei für den Normalfall, hat aber die dokumentierte
  Offline-Reset-Schwäche.
