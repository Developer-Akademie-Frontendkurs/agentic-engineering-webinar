# 0003 - Saisonale localStorage-Persistenz mit Version und Bereinigung

## Status

Akzeptiert

## Kontext

Der Fortschritt soll Reloads überleben, aber nicht jahresübergreifend alt
werden. Sylvester umfasst den 31.12. und den 1.1.; ein Key nach Kalenderjahr
würde den Fortschritt um Mitternacht verlieren. Defekte Daten dürfen das Spiel
nicht blockieren.

## Entscheidung

Der Key lautet `silvester-battery:<Saisonjahr>`. Das Saisonjahr ist das Jahr des
31.12.; im Januar gilt das Vorjahr. Gespeichert wird ein versioniertes Objekt
mit den gelösten Stufennummern. Beim Laden werden ungültige oder lückenhafte
Daten auf den zusammenhängenden Präfix reduziert; defektes JSON wird verworfen.
Bei nicht verfügbarem `localStorage` greift ein In-Memory-Fallback.

## Konsequenzen

- Positiv: Fortschritt bleibt über Mitternacht erhalten und startet im nächsten
  Jahr frisch.
- Positiv: Korrupte Daten führen zu einem sauberen Neustart statt zu einem
  Absturz.
- Positiv: Kein Backend, keine geräteübergreifende Synchronisierung nötig.
- Negativ: Der Fortschritt ist an Browser und Gerät gebunden.
- Negativ: Ein Wechsel des Saisonjahres setzt den Fortschritt bewusst zurück.
