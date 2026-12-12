# 0003 - Jahresbezogener Fortschritt mit Bereinigung auf zusammenhängendes Präfix

## Status
Akzeptiert

## Kontext
Der Fortschritt soll einen Reload überleben, aber nicht ewig gelten: Ein
Adventskalender gehört zu einem Jahr. Außerdem kann `localStorage` manipulierte,
veraltete oder lückenhafte Daten enthalten. Eine gespeicherte Lösung für Türchen
4, während Türchen 3 fehlt, würde den sequenziellen Ablauf unmöglich machen.

## Entscheidung
Speicherung unter `adventskalender:v1:<jahr>` mit
`{ version: 1, solvedDays: number[] }`. Das Jahr kommt aus dem ClockService.
Beim Laden werden nur ganzzahlige Tage 1–24 akzeptiert, dedupliziert und auf
das lückenlose Präfix ab Tag 1 gekürzt. Alles nach der ersten Lücke wird
verworfen. Fehlende oder defekte Daten gelten als leerer Fortschritt.

## Konsequenzen
- Positiv: Jedes Jahr startet automatisch frisch, alte Jahre bleiben erhalten.
- Positiv: Manipulierte Daten können den Kalender nicht in einen unlösbaren
  Zustand bringen.
- Positiv: Die Persistenzlogik ist ohne Browserablauf testbar.
- Negativ: Bewusst verlorene Einträge nach einer Lücke werden nicht repariert,
  sondern verworfen; das ist der sichere Zustand.
