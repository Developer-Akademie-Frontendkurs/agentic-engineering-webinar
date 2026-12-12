# Spec 3 – Sylvester-Feuerwerk-Batterie: Abschluss & gemeinsames Verständnis

## Meta

- **Nummer:** 3
- **Erstellt:** 2026-12-12
- **Status:** Abgeschlossen – Antworten eingearbeitet; Frontier leer; gemeinsames Verständnis am 2026-12-12 bestätigt
- **Quelle:** `project-silvester/specs/spec2.md`

## Ausgangslage

Nach Runde 2 waren nur noch vier Konsequenzen aus den bisherigen Beschlüssen offen: ein jederzeit erreichbarer Reset, die genaue Saison-Grenze über Mitternacht, ein Testdatum für den Countdown-Modus und die Delegation der verbleibenden Implementierungsdetails. Runde 3 hat diese Punkte geklärt. Alle Empfehlungen des Agents wurden übernommen.

## Design-Tree dieser Runde

### Q1 – Reset jederzeit

**Frage:** Soll es zusätzlich zum Reset im Finale-Overlay einen dezenten „Neu starten“-Button im Header geben, der jederzeit nach Bestätigung zurücksetzt? Alternativen: Reset nur am Ende, Reset in einem Einstellungsmenü.

**Empfohlene Antwort:** Ja – Header-Button, damit das Spiel jederzeit mit Geschwistern neu gestartet werden kann.

**Antwort des Nutzers:** Ja – Empfehlung übernommen.

### Q2 – Saison-Grenze

**Frage:** Soll der Fortschritt über Mitternacht erhalten bleiben, d. h. der Saison-Key folgt dem Jahr des 31.12. (31.12.2026 + 1.1.2027 = Saison 2026)? Alternativen: Key nach Kalenderjahr (Fortschritt ginge um Mitternacht verloren), gar kein Saison-Key.

**Empfohlene Antwort:** Ja – Saison-Jahr = Jahr des 31.12.

**Antwort des Nutzers:** Ja – Empfehlung übernommen.

### Q3 – Testdatum

**Frage:** Soll zusätzlich zum `?countdown=1`-Override ein Dev-Override `?date=2026-12-31T14:30` eingebaut werden, damit der aktive Modus und das Finale ohne Warten testbar sind? Alternativen: nur `?countdown=1` (testet nur den verriegelten Zustand), Systemuhr umstellen, UI-Toggle.

**Empfohlene Antwort:** Ja – `?date=...` als Dev-Override, im README dokumentiert.

**Antwort des Nutzers:** Ja – Empfehlung übernommen.

### Q4 – Restliche Implementierungsdetails

**Frage:** Einverstanden, dass der Agent die restlichen Details während `/implement-spec` entscheidet (und bei größeren Entscheidungen ein ADR schreibt)? Konkret: Text-Normalisierung, Datenvalidierung/Fehlerzustände, Fokusmanagement/`aria-live`, exakte Farbpalette/Typografie, keine MC-Options-Shuffle, Content-Feinschliff nach dem Review. Alternativen: diese Punkte jetzt einzeln festlegen.

**Empfohlene Antwort:** Ja – Delegation an die Umsetzung nach der Faustregel „sicher, skalierbar, wartbar“.

**Antwort des Nutzers:** Ja – Empfehlung übernommen.

## Beschlüsse

1. **Reset jederzeit:** Ein dezenter „Neu starten“-Button im Header ist jederzeit erreichbar und nutzt denselben Bestätigungsdialog wie das Finale-Overlay. Zusätzlich bleibt „Neues Spiel (Reset)“ im Finale-Overlay.
2. **Saison-Grenze:** Der Saison-Key folgt dem Jahr des 31.12. Für Daten im Januar gilt das Vorjahr als Saisonjahr. Saison 2026 umfasst damit den 31.12.2026 und den 1.1.2027; der Fortschritt bleibt über Mitternacht erhalten. Der localStorage-Key lautet `silvester-battery:<Saisonjahr>` (z. B. `silvester-battery:2026`).
3. **Dev-Overrides:** `?countdown=1` erzwingt die Countdown-Logik. `?date=YYYY-MM-DDTHH:mm` überschreibt das aktuelle Datum für die Countdown-Prüfung, wird aber nur bei aktiver Countdown-Logik ausgewertet. Beide Overrides sind ausschließlich für Entwicklung/Demo gedacht und werden im Projekt-README dokumentiert.
4. **Delegation der Implementierungsdetails:** Die folgenden Punkte entscheidet der Agent während `/implement-spec`; bei größeren, schwer rückgängig zu machenden Entscheidungen wird ein ADR geschrieben:
   - **Text-Normalisierung:** `trim`, Kleinschreibung, Leerzeichen normalisieren, Umlaute vereinheitlichen (`ä`/`ae`, `ö`/`oe`, `ü`/`ue`, `ß`/`ss`), Satzzeichen ignorieren. Pro Stufe gibt es zusätzlich `acceptedAnswers` für Synonyme; der erste Treffer zählt.
   - **Datenvalidierung und Fehlerzustände:** `stages.json` wird beim Laden validiert (eindeutige Stufennummern 1–12, typabhängige Pflichtfelder, `correctIndex` im gültigen Bereich). Bei Ladefehlern erscheint ein freundlicher Fehlerzustand mit erneutem Laden; kein stiller Absturz.
   - **Fokusmanagement und `aria-live`:** Der Quiz-Dialog fängt den Fokus ein und gibt ihn beim Schließen zurück; Rückmeldungen (richtig/falsch, Hinweise) werden über `aria-live` angekündigt; sichtbarer Fokus und vollständige Tastaturbedienbarkeit.
   - **Visuelle Details:** Dunkler Nachthimmel, Gold-/Bernstein-Töne für die Batterie, Rot-/Rauch-Akzente für Blindgänger; System-Font-Stack, keine externen Assets. Die Detailpolitur erfolgt im `design`-Durchgang.
   - **Keine MC-Options-Shuffle:** Die Reihenfolge der Antwortoptionen bleibt wie in den Daten definiert.
   - **Content-Review:** Der Agent schreibt die 12 deutschsprachigen Aufgaben inkl. Belohnungen und Lunten-Labels; der Nutzer reviewt sie nach Epic 1.
   - **Kein Sound:** Kein Sound-Code, kein Mute-Button.
   - **Verifikation:** Manuelle Checkliste im Projekt-README, Browser-Test auf Desktop und Handy; keine automatisierten Tests.
   - **localStorage-Schema:** Der gespeicherte Zustand enthält eine Schema-Version und die gelösten Stufennummern. Defekte oder inkompatible Daten werden erkannt und führen zu einem sauberen Neustart statt zu einem Fehler.
5. **Endgültiger Umfang:** Epic 1 und Epic 2. Kein Backend, keine Profile, kein Epic 3.

## Gesamtbild

Das fertige Spiel ist eine browserbasierte, vertikale Feuerwerks-Batterie mit 12 Stufen auf dunklem Nachthimmel. Nur die nächste Stufe ist zündbar; verriegelte, bereite und gezündete Stufen sind visuell und per Icon/Label unterscheidbar. Jede Stufe stellt eine von drei Aufgabenarten (`mc`, `text`, `speedclick`; Verteilung ca. 6/3/3). Falsche Antworten führen zu einem Blindgänger mit freundlicher Rückmeldung, unbegrenzten Versuchen und gestuften Hinweisen; richtige Antworten zeigen eine Belohnung und einen expliziten Weiter-Button. Das Lösen der 12. Stufe startet sofort das dreiphasige, stumme Mitternachts-Finale mit „Frohes Neues Jahr!“ und einem Overlay zum erneuten Ansehen oder Neustart. Der Fortschritt liegt lokal und saisonal; ein Header-Button erlaubt jederzeit den bestätigten Reset. Die Countdown-Logik ist standardmäßig aus, per Konstante und URL-Override aktivierbar und sperrt außerhalb des 31.12./1.1. die Batterie. Der Stack bleibt Vanilla HTML/CSS/JS ohne Build; die Stufen liegen in `stages.json`, die Auslieferung erfolgt über einen kleinen lokalen Node-Server mit `npm run dev`. Die Umsetzung erfüllt die Accessibility-Vorgaben des Plans (Tastatur, `aria-live`, `prefers-reduced-motion`, Zustände nicht nur über Farbe).

## Frontier / Nächste Runde

**Frontier leer.** Alle Zweige des Design-Baums wurden besucht; es bleiben keine offenen Entscheidungen. Der Nutzer hat das gemeinsame Verständnis am 2026-12-12 bestätigt. Die Spezifikation ist bereit für `/implement-spec`.

## Änderungsprotokoll

| Spec | Inhalt | Status |
| --- | --- | --- |
| `spec1.md` | Runde 1 – Fundament-Entscheidungen | Abgeschlossen, Antworten eingearbeitet |
| `spec2.md` | Runde 2 – Detail-Entscheidungen (Mechanik, Hinweise, Persistenz, Daten, Reset, Verifikation) | Abgeschlossen, Antworten eingearbeitet |
| `spec3.md` | Runde 3 – Abschluss (Reset jederzeit, Saison-Grenze, Testdatum, Delegation) | Abgeschlossen, Frontier leer, gemeinsames Verständnis bestätigt |
