# Spec 10 — Epic 2: Banner nur beim Laden

## Meta

- **Nummer:** 10
- **Erstellt:** 12.12.2026
- **Status:** Antworten eingearbeitet — **Frontier leer, Epic 2 vollständig gehärtet**
- **Quelle:** [`spec9.md`](spec9.md)

## Ausgangslage

Runde 3 hat All-open-Banner, Stern, Tage und Umlaute geklärt. Offen war, was das Banner nach einem
gelösten Türchen zeigt — insbesondere an Datumsgrenzen und im All-open-Modus.

## Design-Tree dieser Runde

### ❓ Q — Banner nach dem Lösen

- **Optionen:**
  - A) Kontextabhängige Texte nach jedem Lösen.
  - B) Immer „Türchen N gelöst 🎉".
  - C) **Gar kein Banner nach dem Lösen — nur beim Laden.**
- **Antwort:** **C**.

## Beschlüsse

1. **Kein Banner nach dem Lösen** — auch nicht bei Türchen 24. Der Zustandswechsel (Kachel wird
   gelöst, ggf. neuer Stern) ist die Rückmeldung.
2. **Banner nur beim Laden**, mit zustandsabhängigem Text:
   - alle 24 Türchen gelöst → „Alle Türchen gelöst 🎄"
   - All-open-Modus aktiv (Datums-Logik AN und ab dem 24. Dezember) → „Ab heute sind alle Türchen offen."
   - genau ein Türchen spielbar → „Türchen N ist jetzt offen – hier geht's weiter!"
   - kein Türchen spielbar (Datumsgrenze) → „Heute ist kein Türchen dran."
3. **Fokus nach dem Lösen** liegt auf der gelösten Kachel (mit sichtbarer Belohnung), nicht auf dem
   verborgenen nächsten Türchen.
4. **Reset** blendet das Banner aus; es erscheint erst wieder beim nächsten Laden.

### Konsequenz aus „kein Banner nach dem Lösen"

- Der Abschlussmoment an Türchen 24 wird allein durch die Kachel getragen: längerer Belohnungstext,
  einmaliger Ring/Konfetti und der dauerhaft sichtbare Stern. Beim nächsten Laden erscheint
  „Alle Türchen gelöst 🎄".
- Nach dem Lösen ist das nächste Türchen weiterhin optisch verborgen und wird nicht benannt. Wer
  direkt weiterspielen will, orientiert sich an den Türchen-Nummern; nach einem Reload führt das
  Banner wieder.

## Gesamtbild Epic 2 (alle Runden)

**Datums-Logik**
- `DATE_LOCK_ENABLED` standardmäßig **AN**; lokale Gerätezeit, Tagesgrenze 00:00.
- Test-Overrides per URL: `?dateLock=on|off`, `?today=YYYY-MM-DD`.
- Vor dem 1. Dezember: kein Türchen. 1.–23. Dezember: sequenziell mit Datumsbedingung
  (Türchen N erst ab Tag N, Nachholen nur der Reihe nach). **Ab dem 24. Dezember: alle 24 Türchen
  gleichzeitig offen** (beliebige Reihenfolge).
- Logik AUS: rein sequenziell (Epic-1-Verhalten).
- Kein Türchen offen → neutraler Hinweis „Heute ist kein Türchen dran."

**Aufgabentypen**
- 21 × `mc`, 1 × `text` (Türchen 6), 1 × `collect` (Türchen 12), 1 × `shooter` (Türchen 22);
  Türchen 24 bleibt `mc`.
- `text`: genau eine akzeptierte Antwort; Vergleich normalisiert (lowercase, trim, Leerzeichen,
  `ä→ae`, `ö→oe`, `ü→ue`, `ß→ss`); Satzzeichen streng.
- `collect`: 15 s, 12 Ziele nacheinander (~1,2 s), Mindestscore 8, Fehlklick ohne Strafe.
- `shooter`: 20 s, Kugeln ~1,5 s sichtbar, Mindestscore 8, Fehlschüsse ohne Strafe.
- Beide Mini-Games: große Ziele, Tastaturfokus + Enter, `prefers-reduced-motion` ohne Bewegung,
  bei Nichtbestehen bleibt das Türchen offen und kann erneut versucht werden.

**Türchen 24**
- Längerer festlicher Belohnungstext, einmaliger Ring-/Konfetti-Effekt, Banner „Alle Türchen gelöst"
  nur beim Laden; **kein Finale-Overlay**. Der leuchtende Stern ist von Anfang an sichtbar.

**Persistenz**
- Unverändert: Server-Fortschritt mit lokalem Fallback, Abgleich bei Start und beim Lösen.

**Inhalte**
- Weiterhin Platzhalter; die neuen Typen werden für die festgelegten Tage als Platzhalter angelegt
  und können später in `data/db.json` ersetzt werden.

**Bewusste Abweichungen vom Plan**
- Kein großes Finale-Overlay (nur Kachel-Belohnung + Stern).
- `shooter` wird verbindlich umgesetzt (im Plan Stretch).
- Standard-Datumslogik AN statt AUS (Demo braucht `?dateLock=off`).

## Frontier / Nächste Runde

**Leer.** Alle Zweige für Epic 2 sind entschieden. Die Umsetzung kann mit `/implement-spec` starten.

## Änderungsprotokoll

| Spec | Inhalt | Status |
|---|---|---|
| `spec1.md` | Projektauswahl, Session-Scope, Spec-Tiefe (Option B) | Antworten eingearbeitet |
| `spec2.md` | Epic 1: Stack, Datenquelle, Inhalte, Grid, Design, Belohnung, Türchen 24, Persistenz | Antworten eingearbeitet |
| `spec3.md` | Fortschritt, Offline-Fallback, Inhalte, Türchen-Interaktion, Animationen | Antworten eingearbeitet |
| `spec4.md` | Offline-Daten, Synchronisation, Layout, Weiterführung | Antworten eingearbeitet |
| `spec5.md` | Editier-Quelle, Service Worker, Layout-Konflikt | Antworten eingearbeitet |
| `spec6.md` | Reset-Regel, Reset-Bedienung, Abschlusshinweis, Gesamtbild Epic 1 | Frontier leer |
| `spec7.md` | Epic 2: Datums-Logik, Mini-Games, Finale, Persistenz | Antworten eingearbeitet |
| `spec8.md` | Epic 2: Grenzen, Spielparameter, Türchen 24, Verteilung, Textvergleich | Antworten eingearbeitet |
| `spec9.md` | Epic 2: All-open-Banner, Stern, Tage, Umlaute | Antworten eingearbeitet |
| `spec10.md` | Epic 2: Banner nur beim Laden, Gesamtbild Epic 2 | Frontier leer |
