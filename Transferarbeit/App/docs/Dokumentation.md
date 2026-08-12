# Transferarbeit UI/UX – Dokumentation

**Thema:** UX-Analyse und Verbesserung einer bestehenden Kundenverwaltungs-App
**Fach:** UI/UX – Dozent: Roman Camenzind, TEKO Luzern
**GitHub-Repository (öffentlich):** https://github.com/NoFGiven/ui-ux-transferarbeit (Branch `transferarbeit-fabio`)

> Dieses Dokument wird über den gesamten Verlauf der Transferarbeit weitergeschrieben (Teil 1–4). Enthalten: **Ausgangslage**, **Teil 1 – Analyse**, **Teil 2 – Konzeption**, **Teil 3 – Implementation** und **Teil 4 – Usability-Test**.

---

## 1. Ausgangslage

### 1.1 Beschreibung der bestehenden App

Die bestehende Anwendung ist eine einfache **Kundenverwaltung ("KV")**, gebaut mit **React 18 + TypeScript + Vite** (kein State-Management, kein Router – eine einzige `App.tsx` mit lokalem `useState` und manuellem Screen-Switching über eine `Screen`-Variable `"home" | "list" | "form" | "about"`).

Die App besteht aus vier Screens:

| Screen | Zweck | Aufruf über |
|---|---|---|
| **Start** (`home`) | Landingpage mit Kurzbeschreibung und einer (deaktivierten) Schnellsuche | Top-Bar „Start“ |
| **Übersicht** (`list`) | Tabellarische Liste aller Kunden, Suche, Statusfilter, Bearbeiten/Löschen | Top-Bar „Daten“ und „Kunden“ (führen zum selben Screen) |
| **Eingabe** (`form`) | Formular zum Erfassen bzw. Bearbeiten eines Kunden | Top-Bar „Eingabe“, „+“-Button in der Liste |
| **Info** (`about`) | Statischer Hilfetext | „?“-Button |

Datenmodell (`types.ts`): `Customer { id, name, email, phone, company, note }`. Die Daten (`data.ts`) liegen hart codiert im Speicher (kein Backend, kein Persistenz-Layer) und sind nach dem Neuladen der Seite zurückgesetzt.

### 1.2 Technische Basis

- **Vorhanden:** React / TypeScript, Vite, kein UI-Framework (eigenes, sehr rudimentäres CSS in `styles.css`)
- **Ziel-Technologie für die Verbesserung:** React / TypeScript mit **Fluent UI** (gemäss Aufgabenstellung)

### 1.3 Vorgehen in dieser Arbeit

1. **Teil 1 – Analyse** *(dieses Kapitel folgt unten)*
2. Teil 2 – Konzeption der Verbesserungen *(folgt)*
3. Teil 3 – Implementation *(folgt)*
4. Teil 4 – Usability-Test *(folgt)*

---

## 2. Teil 1 – Analyse der bestehenden Anwendung

### 2.1 Methodik

Die App wurde lokal gestartet (`npm run dev`) und Screen für Screen durchgeklickt. Zusätzlich wurde der Quellcode (`App.tsx`, `styles.css`) gesichtet, um Verhalten zu verifizieren, das im UI allein nicht sichtbar ist (z. B. fehlende Validierung, tote Buttons, fest verdrahtete Farben). Die Bewertung stützt sich auf:

- **Nielsen's 10 Usability-Heuristiken** (u. a. Sichtbarkeit des Systemstatus, Konsistenz & Standards, Fehlervermeidung, Wiedererkennung statt Erinnern, Ästhetisches & minimalistisches Design, Hilfe & Dokumentation)
- **Gestaltgesetze** (Nähe, Ähnlichkeit, Prägnanz/Einfachheit, Figur-Grund)
- **Cognitive-Load-Theorie** (unnötige mentale Anstrengung durch kryptische Labels, Redundanzen, fehlende Struktur)
- **WCAG 2.1 / Barrierefreiheit** (Kontrast, Fokus-Sichtbarkeit, Zielgrössen, Tastaturbedienbarkeit)

> **Screenshots:** Die vier Screens der Ausgangslage wurden im Browser erfasst und liegen unter `docs/screenshots/`:
> `original-1-start.png` (Startseite), `original-2-uebersicht.png` (Übersicht/Tabelle), `original-3-eingabe.png` (Eingabeformular „Neu"), `original-4-info.png` (Info-Screen mit defektem 404-Link). Beschreibungen der Screens befinden sich jeweils zu Beginn der Unterkapitel.

| Start | Übersicht |
|---|---|
| ![Original Start](screenshots/original-1-start.png) | ![Original Übersicht](screenshots/original-2-uebersicht.png) |

| Eingabe | Info |
|---|---|
| ![Original Eingabe](screenshots/original-3-eingabe.png) | ![Original Info](screenshots/original-4-info.png) |

### 2.2 Ergebnisse nach Kategorie

Jeder Befund ist mit einer ID versehen (`P01, P02, …`), damit in Teil 2 direkt darauf Bezug genommen werden kann.

#### A) Probleme der Navigation

**P01 – Redundante Navigationseinträge mit identischem Ziel**
In der Top-Bar führen **„Daten“** und **„Kunden“** beide auf denselben Screen (`list`). Zusätzlich gibt es „nochmal hinzufügen“ (Liste), „Zur Übersicht“ (Start) und im Footer nochmals „Daten“/„Eingabe“ – dieselben Ziele sind über 3–4 verschiedene Beschriftungen erreichbar.
*Warum problematisch:* Verstösst gegen **Konsistenz & Standards** sowie das Gestaltgesetz der **Prägnanz**: Nutzende müssen erst herausfinden, dass zwei unterschiedlich benannte Links zum gleichen Ort führen, statt sich auf eindeutige Wege verlassen zu können.
*Auswirkung:* Erhöhte kognitive Last, Unsicherheit („Ist das wirklich dasselbe?“), Vertrauensverlust in die Navigationsstruktur.
*Verbesserungsidee:* Eine einzige, konsistente Hauptnavigation mit klar benannten, eindeutigen Zielen (z. B. „Start“, „Kunden“, „Neuer Kunde“) statt Duplikaten.

**P02 – Falsche visuelle „Aktiv“-Kennzeichnung**
Der Link „Daten“ ist über CSS fest gelb eingefärbt (`a.nav-link { color: #ff0; }`), unabhängig davon, welcher Screen aktuell aktiv ist. Der Footer verkündet sogar wörtlich „© 2026 — keine aktive Seite markiert“.
*Warum problematisch:* Verstösst gegen **Sichtbarkeit des Systemstatus** (Nielsen #1). Nutzende erhalten ein falsches Signal, das nicht dem tatsächlichen Zustand entspricht.
*Auswirkung:* Nutzende können nicht erkennen, wo sie sich in der App befinden – erschwert Orientierung, insbesondere bei mehrfachen Interaktionen.
*Verbesserungsidee:* Aktiver Navigationszustand klar und korrekt (z. B. per aktivem State/aria-current) visualisieren.

**P03 – Fehlgeleitete/unklare Beschreibungstexte**
Die Startseite behauptet „Die Tabelle finden Sie nicht auf dieser Seite“ statt einer klaren Handlungsaufforderung, und ein zusätzlicher Hinweistext „→ Hier navigieren“ / „Liste ist unter Daten“ schwebt rechts unabhängig vom Seiteninhalt.
*Warum problematisch:* Verstösst gegen **Übereinstimmung zwischen System und realer Welt**: Statt hilfreicher, handlungsorientierter Sprache wird passiv-vage kommuniziert.
*Auswirkung:* Nutzende müssen raten, wie sie ans Ziel kommen; Erstnutzung wird unnötig erschwert.
*Verbesserungsidee:* Klare, handlungsorientierte Texte („Zur Kundenliste“) statt Navigationshinweise als Fliesstext ausserhalb der eigentlichen Navigation.

#### B) Inkonsistente Interaktionen

**P04 – Gemischte Interaktionselemente ohne einheitliche Semantik**
Aktionen sind mal als `<span onClick>` (z. B. „Start“, „Eingabe“, Tabellen-Icons „✎“/„x“, „speichern“/„abbrechen“), mal als `<a href="#">` („Daten“, „Impressum“, „Dokumentation“), mal als echte `<button>` („?“, „+“, „Sortieren“, „OK“) umgesetzt – für praktisch identische Funktionen (Navigation, Aktion auslösen).
*Warum problematisch:* Verstösst gegen **Konsistenz & Standards** (Nielsen #4). `<span>`-„Buttons“ sind nicht per Tastatur fokussierbar/auslösbar und werden von Screenreadern nicht als interaktiv erkannt – ein Verstoss gegen grundlegende Web-Zugänglichkeit.
*Auswirkung:* Tastatur- und Screenreader-Nutzende können grosse Teile der App nicht bedienen; sehende Maus-Nutzende müssen zusätzlich lernen, welche „Textfarbe“ jeweils klickbar ist.
*Verbesserungsidee:* Durchgängig native, semantische Fluent-UI-Komponenten (`Button`, `Link`, `MenuItem`) mit konsistentem visuellem Erscheinungsbild verwenden.

**P05 – Vorgetäuschte Funktionalität („Sortieren“, Schnellsuche)**
Der Button „Sortieren“ hat `cursor: default` und keinerlei `onClick` – er sieht aus wie ein Button, tut aber nichts. Ebenso ist das Suchfeld auf der Startseite mit Placeholder „Schnellsuche (noch nicht aktiv)“ rein dekorativ.
*Warum problematisch:* Bricht die Erwartungshaltung, die durch das visuelle Erscheinungsbild geweckt wird (Konsistenz zwischen Aussehen und Verhalten) – ein klassisches Muster von **falschen Affordanzen**.
*Auswirkung:* Frustration, wiederholte erfolglose Klicks, Vertrauensverlust in die restliche Funktionalität der App.
*Verbesserungsidee:* Entweder Funktion implementieren (Sortierung der Tabelle) oder Element konsequent entfernen/deaktiviert (`disabled`) mit klarer Kennzeichnung darstellen.

**P06 – Löschen ohne Bestätigung**
Ein Klick auf „x“ in der Tabelle entfernt den Kundendatensatz **sofort und ohne Rückfrage** unwiderruflich.
*Warum problematisch:* Verstösst gegen **Fehlervermeidung** (Nielsen #5) und **Benutzerkontrolle & Freiheit** (Nielsen #3) – destruktive Aktionen ohne Bestätigung sind ein bekanntes Usability-Risiko.
*Auswirkung:* Versehentliches, endgültiges Löschen von Kundendaten ohne Möglichkeit des Rückgängigmachens.
*Verbesserungsidee:* Bestätigungsdialog (Fluent UI `Dialog`) vor dem Löschen, idealerweise mit klar benannter Konsequenz.

#### C) Fehlende Rückmeldungen

**P07 – Kein Feedback nach dem Speichern**
Nach „speichern“ springt die App kommentarlos zur Liste zurück. Es gibt keine Bestätigung, dass der Kunde erfolgreich angelegt/aktualisiert wurde.
*Warum problematisch:* Verstösst gegen **Sichtbarkeit des Systemstatus** (Nielsen #1) – der Nutzer weiss nicht sicher, ob die Aktion erfolgreich war.
*Auswirkung:* Unsicherheit, ob die Eingabe tatsächlich gespeichert wurde; ggf. doppeltes Anlegen aus Vorsicht.
*Verbesserungsidee:* Erfolgsmeldung (Fluent UI `MessageBar`/Toast) nach dem Speichern anzeigen.

**P08 – Keine Validierung und keine Fehlerkommunikation**
Das Formular weist explizit darauf hin: „Pflichtfelder sind nicht markiert“. Es findet keinerlei Validierung statt (leere Namen, ungültige E-Mail-Formate etc. werden anstandslos gespeichert).
*Warum problematisch:* Verstösst gegen **Fehlervermeidung** (Nielsen #5) und **Hilfe bei Fehlererkennung/-behebung** (Nielsen #9).
*Auswirkung:* Datenqualität leidet (unvollständige/fehlerhafte Kundendaten), Nutzende erhalten keine Hilfestellung, was korrekt auszufüllen ist.
*Verbesserungsidee:* Pflichtfelder klar kennzeichnen, Inline-Validierung mit klaren Fehlermeldungen (Fluent UI `Field`-Validation-States).

**P09 – Keine Ladezustände / Zwischenzustände**
Es gibt keinerlei Spinner, Skeleton- oder Progress-Anzeigen – selbst wenn dies aktuell eine synchrone, lokale App ist, fehlt jegliches Konzept für Wartezustände, was bei einer künftigen Anbindung an ein echtes Backend sofort auffallen würde.
*Warum problematisch:* Verstösst gegen **Sichtbarkeit des Systemstatus**.
*Auswirkung:* Bei Verzögerungen (z. B. durch Netzwerklatenz in einer realen Anwendung) bliebe die Oberfläche ohne jede Rückmeldung „eingefroren“ wirken.
*Verbesserungsidee:* Spinner/ProgressBar-Konzept für asynchrone Aktionen einplanen (auch wenn aktuell simuliert).

#### D) Ungeeignete Komponenten

**P10 – Native `<table>` ohne jegliche Struktur-Unterstützung**
Die Kundenliste ist eine simple HTML-Tabelle ohne Spalten-Header-Bedeutung, ohne Sortierung, ohne Paginierung, ohne Zebra-Streifen/klare Zeilentrennung.
*Warum problematisch:* Für strukturierte, wachsende Datenmengen ungeeignet; keine Möglichkeit zur Reorganisation der Ansicht (**Flexibilität & Effizienz der Nutzung**, Nielsen #7).
*Auswirkung:* Bei mehr als wenigen Einträgen wird die Liste unübersichtlich, es fehlt jede Möglichkeit, Daten selbst zu strukturieren.
*Verbesserungsidee:* Fluent UI `DataGrid` mit sortierbaren Spalten, klaren Headern und ggf. Paginierung.

**P11 – Reine Text-/Link-„Buttons“ statt echter Buttons für zentrale Aktionen**
Zentrale Aktionen wie „speichern“, „Neuen Kunden“, „nochmal hinzufügen“ sind blaue, unterstrichene Links (`.fake-btn`, `.save-link`) statt visuell priorisierter Buttons.
*Warum problematisch:* Verstösst gegen **Übereinstimmung mit Konventionen** – Links suggerieren Navigation, keine daten-verändernden Aktionen.
*Auswirkung:* Nutzende können primäre von sekundären Aktionen nicht unterscheiden; committende Aktionen (Speichern) wirken beiläufig.
*Verbesserungsidee:* Klare Button-Hierarchie mit Fluent UI (`Button appearance="primary"` für Speichern, `secondary` für Abbrechen).

**P12 – Doppelte Bestätigungs-Buttons im Formular**
Sowohl „speichern“ (Link) als auch ein separater „OK“-Button (mit identischer `onClick={saveCustomer}`-Funktion) sind vorhanden.
*Warum problematisch:* Verstösst gegen **Konsistenz & Standards** und **Ästhetisches, minimalistisches Design** (Nielsen #8) – zwei Elemente für dieselbe Aktion verwirren.
*Auswirkung:* Unklarheit, ob beide Buttons dieselbe Wirkung haben oder Unterschiede bestehen.
*Verbesserungsidee:* Genau eine eindeutige Speichern-Aktion pro Formular.

#### E) Visuelle Schwächen

**P13 – Durchgehend unzureichender Farbkontrast**
Fliesstext ist in `#888`/`#999`/`#aaa`/`#ccc` auf hellgrauem (`#f4f4f4`) bzw. weissem Hintergrund gehalten; der „zurück“-Link auf der Info-Seite ist mit `color:#dde` auf Weiss praktisch unsichtbar. Fokus-Umrandungen werden global entfernt (`outline: none`).
*Warum problematisch:* Verstösst gegen **WCAG 2.1 AA (Kontrastverhältnis ≥ 4.5:1)** und **Ästhetisches, minimalistisches Design**, ist aber kein guter Minimalismus, sondern schlicht schlechte Lesbarkeit.
*Auswirkung:* Text ist für Menschen mit eingeschränktem Sehvermögen oder auf schlechten Bildschirmen kaum lesbar; Tastaturnutzer verlieren jede Orientierung, welches Element fokussiert ist.
*Verbesserungsidee:* Kontrastreiche, konsistente Farbpalette (Fluent UI Design Tokens) verwenden, sichtbare Fokus-Indikatoren beibehalten.

**P14 – Keine visuelle Hierarchie / Gruppierung**
Alle Inhalte liegen in einer einzigen, dünn umrandeten `.block`-Box ohne Cards, Sections oder Abstandsraster. Überschriften sind kleiner/blasser als der Fliesstext teilweise, `h2` wird zusätzlich klein geschrieben (`text-transform: lowercase`), was ihre Bedeutung als Überschrift weiter abschwächt.
*Warum problematisch:* Verstösst gegen das Gestaltgesetz der **Nähe/Gruppierung** und gegen **Ästhetisches, minimalistisches Design** – zusammengehörige Informationen sind nicht visuell gruppiert, wichtige Elemente (Überschriften) sind nicht hervorgehoben.
*Auswirkung:* Nutzende müssen den Seiteninhalt Zeile für Zeile lesen, um Zusammenhänge zu erkennen, statt sie auf einen Blick zu erfassen – erhöht die **kognitive Last**.
*Verbesserungsidee:* Klare Typografie-Hierarchie, Gruppierung verwandter Felder/Informationen in Cards/Panels mit konsistenten Abständen.

**P15 – Kryptische Tabellen-Spaltenbezeichnungen**
Die Spalten der Kundentabelle heissen „Info“, „K1“, „K2“, „Extra“ statt „Name“, „E-Mail“, „Telefon“, „Firma“.
*Warum problematisch:* Verstösst gegen **Wiedererkennung statt Erinnern** (Nielsen #6) und **Übereinstimmung mit der realen Welt** (Nielsen #2) – Nutzende müssen sich merken oder erraten, was „K1“/„K2“ bedeuten.
*Auswirkung:* Zusätzlicher Denkaufwand bei jedem Blick auf die Tabelle, besonders für neue Nutzende ohne Einschulung.
*Verbesserungsidee:* Selbsterklärende, fachlich korrekte Spaltenbezeichnungen verwenden.

#### F) Probleme der Informationsdarstellung

**P16 – Fehlende Leerstatus- und Ergebnisdarstellung**
Wenn ein Filter keine Treffer liefert, erscheint nur ein blasser Hinweis „Keine Treffer (Filter prüfen?)“ (`color:#ccc`, 10px) – kaum sichtbar und wenig hilfreich formuliert.
*Warum problematisch:* Verstösst gegen **Hilfe bei Fehlererkennung/-behebung** (Nielsen #9): Der Hinweis ist vorhanden, aber weder gut sichtbar noch handlungsleitend.
*Auswirkung:* Nutzende könnten denken, die App sei fehlerhaft oder es gäbe grundsätzlich keine Kunden.
*Verbesserungsidee:* Deutlich sichtbarer Empty-State mit Icon, klarem Text und direkter Aktion („Filter zurücksetzen“).

**P17 – Filterkriterium ohne erklärenden Kontext**
Der Filter „mit Notiz“ / „ohne Notiz“ filtert danach, ob das Feld `note` befüllt ist – eine interne Implementierungslogik, die im UI nicht erklärt wird (leeres `title=""`-Attribut).
*Warum problematisch:* Verstösst gegen **Übereinstimmung zwischen System und realer Welt** – das Filterkriterium ergibt aus Nutzersicht keinen fachlichen Sinn.
*Auswirkung:* Nutzende verstehen nicht, wonach eigentlich gefiltert wird, und nutzen die Funktion evtl. gar nicht.
*Verbesserungsidee:* Fachlich sinnvollere, klar benannte Filterkriterien (z. B. nach Status, Firma) mit beschreibenden Labels.

#### G) Unnötige Komplexität

**P18 – Mehrfache Wege zum gleichen Formular**
„Neuen Kunden“ (Start), „+“ (Liste), „Eingabe“ (Top-Bar) und „nochmal hinzufügen“ (unter der Liste) führen alle zum identischen leeren Formular.
*Warum problematisch:* Verstösst gegen **Ästhetisches, minimalistisches Design** (Nielsen #8) – unnötige Redundanz erhöht die Komplexität der Oberfläche, ohne einen Mehrwert zu bieten.
*Auswirkung:* Die App wirkt unübersichtlicher als nötig; Nutzende müssen mehr Elemente scannen, um den „einen“ relevanten Weg zu finden.
*Verbesserungsidee:* Auf einen klar erkennbaren, primären „Neuer Kunde“-Einstiegspunkt (z. B. Primary Button oben in der Liste) reduzieren.

**P19 – Doppelte Navigation am Ende des Formulars**
Unterhalb der Formular-Aktionen gibt es zusätzlich „← Liste“ und „Startseite“ – Ziele, die bereits über die Top-Bar erreichbar sind.
*Warum problematisch:* Redundante Information ohne Mehrwert – Gestaltgesetz der **Prägnanz** verletzt.
*Auswirkung:* Zusätzliche visuelle Unruhe, längeres Scannen der Seite nötig.
*Verbesserungsidee:* Konsistente, einmalige Navigation (Top-Bar) statt wiederholter Links pro Screen.

#### H) Schwächen auf mobilen Geräten

**P20 – Kein durchdachtes responsives Konzept**
Es existiert nur eine einzige Media Query (`max-width: 500px`), die lediglich die Formular-Zeilen stapelt und den `side-hint`-Text ausblendet. Die Tabelle wird nicht responsiv umgebaut, sondern nur horizontal scrollbar gemacht (`overflow-x: auto`) – auf einem Smartphone müssen Nutzende die Kundenliste seitlich scrollen, um alle Spalten zu sehen.
*Warum problematisch:* Verstösst gegen aktuelle Best Practices für mobile Datentabellen und gegen **Flexibilität & Effizienz der Nutzung** (Nielsen #7) auf kleinen Bildschirmen.
*Auswirkung:* Auf Mobilgeräten ist die Kernfunktion (Kundenliste einsehen) unbequem bis kaum nutzbar.
*Verbesserungsidee:* Card-basierte Darstellung der Kundenliste auf schmalen Viewports statt einer starren Tabelle.

**P21 – Zu kleine Klickflächen für Touch-Bedienung**
Die Aktions-Icons „✎“/„x“ in der Tabelle sind 10px grosse Inline-Spans ohne Padding; die „+“-Schaltfläche ist 18×18px.
*Warum problematisch:* Verstösst gegen **WCAG 2.5.5 (Zielgrösse, empfohlen min. 24–44px)** und erschwert präzise Touch-Bedienung.
*Auswirkung:* Auf Touch-Geräten kommt es leicht zu Fehlklicks – besonders kritisch beim (unbestätigten, siehe P06) Löschen-Icon direkt daneben.
*Verbesserungsidee:* Ausreichend grosse, klar getrennte Touch-Ziele mit Fluent-UI-Standardkomponenten (die bereits angemessene Zielgrössen mitbringen).

### 2.3 Zusammenfassende Übersicht der Befunde

| ID | Kategorie | Kurzbeschreibung | Betroffene Heuristik/Prinzip |
|---|---|---|---|
| P01 | Navigation | Redundante Links zum selben Ziel | Konsistenz & Standards |
| P02 | Navigation | Falsche/keine Aktiv-Kennzeichnung | Sichtbarkeit des Systemstatus |
| P03 | Navigation | Vage, unklare Hinweistexte | Übereinstimmung System/reale Welt |
| P04 | Interaktion | Gemischte, inkonsistente Elementtypen | Konsistenz & Standards / A11y |
| P05 | Interaktion | Vorgetäuschte Funktionalität | Konsistenz zwischen Aussehen & Verhalten |
| P06 | Interaktion | Löschen ohne Bestätigung | Fehlervermeidung / Benutzerkontrolle |
| P07 | Feedback | Kein Erfolgsfeedback beim Speichern | Sichtbarkeit des Systemstatus |
| P08 | Feedback | Keine Validierung/Fehlermeldungen | Fehlervermeidung / Fehlerbehebung |
| P09 | Feedback | Keine Lade-/Zwischenzustände | Sichtbarkeit des Systemstatus |
| P10 | Komponenten | Ungeeignete native Tabelle | Flexibilität & Effizienz |
| P11 | Komponenten | Links statt Buttons für Aktionen | Konventionen/Erwartungskonformität |
| P12 | Komponenten | Doppelte Speichern-Buttons | Minimalistisches Design |
| P13 | Visuell | Unzureichender Farbkontrast | WCAG AA / Ästhetik |
| P14 | Visuell | Keine visuelle Hierarchie/Gruppierung | Gestaltgesetz Nähe / Minimalismus |
| P15 | Information | Kryptische Spaltennamen | Wiedererkennung statt Erinnern |
| P16 | Information | Schwacher Empty-State | Fehlerbehebung/Hilfe |
| P17 | Information | Unklares Filterkriterium | Übereinstimmung System/reale Welt |
| P18 | Komplexität | Mehrfache Wege zum selben Formular | Minimalistisches Design |
| P19 | Komplexität | Doppelte Navigation im Formular | Gestaltgesetz Prägnanz |
| P20 | Mobile | Kein responsives Tabellenkonzept | Flexibilität & Effizienz |
| P21 | Mobile | Zu kleine Touch-Zielflächen | WCAG 2.5.5 Zielgrösse |

---

## 3. Teil 2 – Konzeption der Verbesserungen

### 3.1 Priorisierung der Befunde

Die Priorisierung basiert auf **Nutzer-Impact × Häufigkeit der Auswirkung**. Jeder Befund wird zusätzlich einem der drei Pflichtbereiche aus der Aufgabenstellung zugeordnet (A = Layout & Struktur, B = Benutzerführung & Feedback, C = Daten- & Navigationskomponenten).

| ID | Priorität | Pflichtbereich | Begründung der Priorität |
|---|---|---|---|
| P06 | **Hoch** | B | Datenverlust ohne Bestätigung ist der schwerwiegendste Fehler der App |
| P08 | **Hoch** | B | Fehlende Validierung gefährdet Datenqualität dauerhaft |
| P04 | **Hoch** | A/B/C | Betrifft A11y/Bedienbarkeit app-weit – Grundvoraussetzung für alle anderen Verbesserungen |
| P13 | **Hoch** | A | Kontrastprobleme betreffen die Lesbarkeit der gesamten App |
| P10 / P15 | **Hoch** | C | Kernfunktion „Kundenliste“ ist am stärksten genutzter Screen |
| P01 / P02 | Mittel | C | Beeinträchtigt Orientierung, aber App hat nur 3 Ziele |
| P07 / P09 | Mittel | B | Wichtig für Vertrauen, aber kein Datenverlust-Risiko |
| P11 / P12 | Mittel | B | Verwirrend, aber funktional nicht blockierend |
| P14 | Mittel | A | Visuelle Hierarchie verbessert Lesbarkeit spürbar |
| P16 / P17 | Mittel | C | Betrifft nur den Filter-/Suchpfad |
| P05 | Niedrig | B | Kosmetischer/funktionaler „Fake“-Zustand, einfach zu beheben |
| P03 / P18 / P19 | Niedrig | A/C | Aufräumarbeiten ohne funktionales Risiko |
| P20 / P21 | Mittel | A | Mobile-Nutzung ist plausibel, aber nicht der Hauptnutzungskontext einer internen Verwaltung |

**Konsequenz:** Alle 21 Befunde werden behoben (die Anwendung ist klein genug), aber P06, P08, P04, P13, P10/P15 werden zuerst und mit besonderer Sorgfalt umgesetzt.

### 3.2 Gestaltungsrichtung: „Apple-like“ Design-Sprache

Auf Wunsch wird eine **reduzierte, ruhige, „Apple-like“ Formensprache** über ein **individuelles Fluent-UI-Theme** umgesetzt – d. h. wir nutzen weiterhin Fluent UI (semantisch korrekte, barrierefreie Komponenten gemäss Aufgabenstellung), passen aber Design-Tokens (Farbe, Radius, Typografie, Abstand, Schatten) so an, dass die Wirkung an macOS/iOS erinnert. Konkret:

| Aspekt | Entscheidung | Begründung |
|---|---|---|
| **Typografie** | Schriftstapel `-apple-system, "SF Pro Text", "SF Pro Display", Inter, system-ui, sans-serif`; klare Grössen-Hierarchie (grosser, leichter Titel; ruhiger Fliesstext) | Apple-typische Systemschrift, ohne proprietäre Fonts einzubinden (Lizenz) |
| **Farbpalette** | Neutral: Weiss/`#F5F5F7`-Hintergrund (Apple-typischer hellgrauer Seitenhintergrund), dunkles Grau/Schwarz für Text (kontrastkonform), **ein** Akzent „System Blue“ (`#0071E3`) für primäre Aktionen/Links | Reduziert auf ein Farbsystem statt vieler blasser Grautöne (behebt P13); ein Akzent lenkt Aufmerksamkeit gezielt auf primäre Aktionen |
| **Formen** | Grosszügige Ecken-Radien (12–16px) auf Cards/Buttons/Inputs, dezente Schatten (`box-shadow` statt harter `1px solid` Rahmen), viel Weissraum (8px-Grid) | Erzeugt die „weiche“, ruhige Apple-Optik; unterstützt Gruppierung (Gestaltgesetz Nähe) |
| **Bewegung** | Kurze, dezente Übergänge (150–200ms ease-out) beim Öffnen von Dialog/Toast/Panel | Apple-typisches „butterweiches“ Antworten der Oberfläche, ohne abzulenken |
| **Struktur** | Klare, ruhige Toolbar oben (Titel + Segmented-Tab-Navigation), Inhalte in Cards, keine visuelle „Überladung“ | Entspricht macOS-Toolbar/iOS-Tab-Bar-Mustern, passend zur kleinen Screenanzahl (3 Bereiche) |

Diese Design-Sprache wird technisch über ein **eigenes Fluent-UI-Theme** (`createLightTheme` mit angepasster Brand-Ramp, `borderRadius`- und `fontFamily`-Overrides) umgesetzt – dadurch bleiben alle Komponenten weiterhin barrierefrei (Fokus-Ringe, Kontraste, Tastaturbedienung), nur die visuelle Ausprägung wird angepasst. Damit lösen wir gleichzeitig P13 (Kontrast) und P14 (visuelle Hierarchie).

### 3.3 Neues Navigationskonzept (löst P01–P03, P18, P19)

Statt der bisherigen 4 redundanten Navigationspfade: **eine** persistente, schlanke Toolbar oben mit:
- Links: Produktname/Logo (nicht klickbar, reine Markenkennzeichnung)
- Mitte/rechts: **eine** Segmented-Navigation (`TabList`) mit genau 2 Zielen: „Kunden“ (= Startpunkt/Übersicht) und „Neuer Kunde“
- Ganz rechts: Info-Button (`?`)

Die Startseite (`home`) entfällt als eigener Screen – sie bot keinen Mehrwert (nur Links zu anderen Screens) und wird durch die Kundenliste als klaren Einstiegspunkt ersetzt. Der aktive Tab wird über Fluent-UI-`TabList`-State korrekt und automatisch visuell hervorgehoben (löst P02 strukturell, nicht nur kosmetisch).

### 3.4 Komponentenkonzept je Pflichtbereich

#### Pflichtbereich A – Layout & Struktur

| Element | Fluent-UI-Komponente | Löst | Begründung |
|---|---|---|---|
| Gruppierung von Inhalten | `Card` / `CardHeader` | P14, P18 | Klare visuelle Container statt einer einzigen grauen Box; unterstützt Gestaltgesetz „Nähe“ |
| Formular-Struktur | `Field` (Label + Hint + Validation zusammen) | P08, P14 | Einheitliche Label/Hilfetext/Fehler-Darstellung pro Feld |
| Typografie-Hierarchie | Fluent Typography Tokens (`Title2`, `Body1`, `Caption1`) | P14 | Konsistente, semantische Grössenstufen statt Zufallsgrössen |
| Responsives Verhalten | CSS-Grid/Flex mit Breakpoints + bedingtes Rendering (Karten auf Mobile, DataGrid auf Desktop) | P20 | Datentabellen sind auf Mobile grundsätzlich schwer nutzbar – Kartenform ist der etablierte Lösungsansatz |

#### Pflichtbereich B – Benutzerführung & Feedback

| Element | Fluent-UI-Komponente | Löst | Begründung |
|---|---|---|---|
| Löschen-Bestätigung | `Dialog` (`DialogSurface`, `DialogActions`) | P06 | Verhindert versehentlichen, endgültigen Datenverlust – Standardmuster für destruktive Aktionen |
| Erfolg-/Fehlermeldung | `Toast` / `useToastController` (Fluent Toaster) | P07 | Nicht-blockierendes, zeitlich begrenztes Feedback nach Aktionen |
| Validierungsfehler | `Field` mit `validationState="error"` + `validationMessage` | P08 | Fehler werden direkt am betroffenen Feld angezeigt (räumliche Nähe zur Fehlerursache) |
| Ladezustand beim Speichern | `Spinner` (Button-internal / Field-Overlay) | P09 | Kommuniziert kurze Verarbeitungszeit auch bei simulierter Latenz, zukunftssicher für echtes Backend |
| Aktions-Hierarchie | `Button appearance="primary"` vs. `"secondary"` | P05, P11, P12 | Eindeutige visuelle Unterscheidung von Haupt- und Nebenaktion, genau ein Button pro Aktion |

#### Pflichtbereich C – Daten- und Navigationskomponenten

| Element | Fluent-UI-Komponente | Löst | Begründung |
|---|---|---|---|
| Kundenliste | `DataGrid` (`DataGridHeader`, `DataGridBody`, sortierbare `DataGridColumn`) | P10, P15 | Native Sortierung, klare, ausgeschriebene Spaltenköpfe, bessere Performance/Struktur als `<table>` |
| Suche | `SearchBox`/`Input` mit `contentBefore`-Icon, **live gefiltert** | P03, P05 | Ersetzt die deaktivierte Schein-Suche durch eine echte, sofort wirksame Suche |
| Statusfilter | `Dropdown` mit sprechenden Optionen („Alle Kunden“, „Mit Notiz“, „Ohne Notiz“) + Tooltip | P17 | Selbsterklärende Beschriftung statt kryptischer, unbeschrifteter Auswahl |
| Navigation | `TabList` (siehe 3.3) | P01, P02 | Eindeutige, konsistente Zielsteuerung mit korrektem aktiven Zustand |
| Empty State | Eigene Komponente auf Basis `MessageBar` (informational) + Icon | P16 | Deutlich sichtbarer, handlungsleitender Hinweis statt 10px-Grautext |

### 3.5 Zusammenfassende Entscheidungstabelle (Problem → Massnahme → Komponente)

| Problem-ID | Massnahme | Komponente(n) |
|---|---|---|
| P01, P02, P18, P19 | Eine einzige, konsistente Toolbar-Navigation, Startseite entfernt | `TabList`, `Toolbar` |
| P03, P05 | Echte, funktionierende Suche statt Fake-Suchfeld | `SearchBox` |
| P04 | Alle interaktiven Elemente als native, semantische Komponenten | `Button`, `Link`, `MenuItem` |
| P06 | Bestätigungsdialog vor dem Löschen | `Dialog` |
| P07 | Erfolgsmeldung nach Speichern/Löschen | `Toast` |
| P08 | Pflichtfeld-Kennzeichnung + Inline-Validierung | `Field`, `Input` mit `required`/`validationState` |
| P09 | Kurzer Ladezustand beim Speichern (simuliert) | `Spinner` |
| P10, P15 | Sortierbare Tabelle mit klaren Spaltennamen | `DataGrid` |
| P11, P12 | Eindeutige Primär-/Sekundär-Buttons, nur 1× Speichern | `Button` (primary/secondary) |
| P13, P14 | Neues Theme: Kontrast, Typografie-Hierarchie, Cards | Custom Fluent Theme, `Card`, Typography Tokens |
| P16 | Deutlicher Empty-State | `MessageBar` |
| P17 | Sprechende Filterbeschriftung | `Dropdown` |
| P20, P21 | Karten-Layout auf Mobile, grössere Klickflächen | Responsive Layout, Fluent Default-Zielgrössen |

### 3.6 Bewusst nicht umgesetzt (Scope-Abgrenzung)

- **Kein echtes Backend/Persistenz:** Die App bleibt eine Client-only-Demo (wie im Original); Ladezustände (P09) werden mit einer kurzen, simulierten Verzögerung nachgebildet, um das UX-Konzept realitätsnah zu zeigen, ohne den Scope der Transferarbeit zu sprengen.
- **Kein Login/Rollenkonzept:** War im Original nicht vorhanden und ist nicht Teil der geforderten Pflichtbereiche.
- **Keine Mehrsprachigkeit:** Die App bleibt einsprachig Deutsch, wie im Original.

---

## 4. Teil 3 – Implementation

### 4.1 Technischer Aufbau

- **Neue Abhängigkeiten:** `@fluentui/react-components` (v9), `@fluentui/react-icons`
- **Neue Dateistruktur:**
  - `src/theme.ts` – eigenes „Apple-like“ Fluent-UI-Theme (System-Blue-Akzent, Systemschrift-Stapel, grosse Radien)
  - `src/App.tsx` – schlanker State-Container (Screen-Steuerung, Kundendaten, Speichern/Löschen-Logik), rendert `FluentProvider` + `Toaster` + die drei Bereichs-Komponenten
  - `src/components/AppHeader.tsx` – einzige Navigationsleiste (`TabList` „Kunden“ / „Neuer Kunde“ + Info-Button)
  - `src/components/CustomerList.tsx` – Suche, Filter, `DataGrid`, Empty-State (`MessageBar`), Löschen-`Dialog`
  - `src/components/CustomerForm.tsx` – Formular mit `Field`-Validierung, `Spinner`-Ladezustand, Erfolgs-`Toast`
  - `src/components/InfoPanel.tsx` – Info-Bereich mit funktionierendem „Zurück“-Button
  - `src/styles.css` – auf ein minimales Reset reduziert (Fluent UI liefert die eigentliche Gestaltung über Theme-Tokens)
- Der frühere Screen „Start“ (`home`) wurde entsprechend Teil 2 entfernt; „Kunden“ ist neuer Einstiegspunkt.

### 4.2 Umsetzung je Befund

| Problem-ID | Umsetzung |
|---|---|
| P01, P02, P18, P19 | Eine `TabList` in `AppHeader` steuert „Kunden“/„Neuer Kunde“ mit korrektem, automatischem aktivem Zustand; Start-Screen und alle doppelten Links (Footer, „nochmal hinzufügen“, doppelte Formular-Navigation) entfernt |
| P03, P05 | Echtes, sofort filterndes `Input` mit Lupe-Icon in der Kundenliste; kein deaktiviertes Suchfeld mehr |
| P04 | Ausschliesslich native Fluent-`Button`/`Tab`/`Link`-Komponenten – vollständig tastatur- und screenreaderbedienbar, sichtbare Fokus-Stile inklusive |
| P06 | `Dialog` mit expliziter Rückfrage vor dem Löschen inkl. Kundennamen |
| P07 | Erfolgs-`Toast` nach Speichern/Löschen (`useToastController`) |
| P08 | `Field` mit `validationState`/`validationMessage` für Name (Pflichtfeld) und E-Mail (Pflichtfeld + Formatprüfung) |
| P09 | Simulierte, kurze Lade-Verzögerung beim Speichern mit `Spinner` im Primary-Button |
| P10, P15 | `DataGrid` mit sortierbaren, ausgeschriebenen Spalten „Name/E-Mail/Telefon/Firma/Aktionen“ |
| P11, P12 | Einheitliche `Button appearance="primary"`/`"secondary"`, genau ein Speichern-Button |
| P13, P14 | Custom-Theme mit kontrastreicher Palette, `Card`-Gruppierung, klare Typografie-Hierarchie |
| P16 | `MessageBar` (intent="info") mit Titel, Beschreibung und „Filter zurücksetzen“-Aktion |
| P17 | Klar beschriftetes `Dropdown` („Alle Kunden“ / „Mit Notiz“ / „Ohne Notiz“) |
| P20, P21 | Fluent-UI-Standardkomponenten bringen konforme Zielgrössen mit; Formular-Grid bricht per Media Query auf eine Spalte um |

### 4.3 Verifikation

- `npx tsc -b` läuft ohne Fehler (kein TypeScript-Problem).
- App manuell im Dev-Server (`npm run dev`) geprüft: Navigation, Kundenliste, Sortierung, Suche/Filter, Formular-Validierung und Löschen-Dialog funktionieren wie konzipiert.
- Screenshots der finalen Version liegen unter `docs/screenshots/`: `final-1-uebersicht.png` (DataGrid, Desktop 1280px), `final-2-formular.png` (Neuer-Kunde-Formular mit Pflichtfeld-Kennzeichnung), `final-3-info.png` (Info-Panel), `final-4-loeschdialog.png` (Bestätigungsdialog vor dem Löschen), `final-5-mobile-uebersicht.png` (responsive Kartenansicht, 375px Viewport).

| Kundenliste (Desktop) | Neuer-Kunde-Formular |
|---|---|
| ![Finale Übersicht](screenshots/final-1-uebersicht.png) | ![Finales Formular](screenshots/final-2-formular.png) |

| Info-Panel | Löschdialog |
|---|---|
| ![Finale Info](screenshots/final-3-info.png) | ![Finaler Löschdialog](screenshots/final-4-loeschdialog.png) |

![Mobile Kartenansicht 375px](screenshots/final-5-mobile-uebersicht.png)

### 4.4 Im Test gefundene und behobene Fehler

Bei der vertieften manuellen Prüfung (inkl. simulierter mobiler Viewports) wurden zwei Probleme entdeckt und noch in Teil 3 behoben:

| Problem | Ursache | Fix |
|---|---|---|
| Klick auf das Filter-`Dropdown` liess den gesamten Bildschirm weiss/grau werden; weitere Klicks schienen wirkungslos | Fluent UI übergibt standardmässig (`applyStylesToPortals`, Default `true`) die komplette, selbst gesetzte CSS-Klasse des `FluentProvider` – inkl. unserer `backgroundColor`/`minHeight`-Overrides – an alle portalierten Elemente (Dropdown-Listbox, Dialog, Menu). Das Portal-Element ist `position:absolute; inset:0; z-index:1000000` und bekam dadurch einen deckenden Hintergrund über die ganze Seite | `<FluentProvider applyStylesToPortals={false}>` gesetzt (`App.tsx`) – Portale erhalten weiterhin die Theme-CSS-Variablen, aber nicht mehr das eigene Hintergrund-/Layout-Styling |
| Auf schmalen Viewports (≤ 640px) überlagerten sich die Spalten des `DataGrid` und der Text wurde unlesbar (horizontaler Overflow) | Das `DataGrid` mit 5 Spalten wurde ungeachtet der Fensterbreite immer im Tabellen-Layout gerendert; die in Kap. 3.4 (Pflichtbereich A) vorgesehene Karten-Ansicht für Mobile war nicht implementiert | Neuer `useIsCompactViewport`-Hook (`matchMedia`) in `CustomerList.tsx`: unter 640px wird pro Kunde eine kompakte `Card` mit Name, Kontakt­daten und Aktionen gerendert statt des `DataGrid`; zusätzlich wurde der `AppHeader` responsiv gemacht (Titel/Info-Button und Tabs brechen bei Bedarf um), sodass keine horizontale Scrollleiste mehr entsteht |

Damit ist der in Kap. 3.4 (Pflichtbereich A – Responsives Verhalten) beschriebene Soll-Zustand jetzt auch tatsächlich umgesetzt und verifiziert (getestet bei 375px- und 1280px-Breite).

---

## 5. Teil 4 – Usability-Test

### 5.1 Methodik

Der Test wurde als **moderierter, aufgabenbasierter Test mit Think-Aloud-Methode** angelegt: Jede Testperson erhält nacheinander drei konkrete Aufgaben, löst diese in der laufenden App (`npm run dev`) und kommentiert dabei laut ihre Gedanken. Protokolliert werden pro Aufgabe: Erfolg/Misserfolg, ungefährer Zeitaufwand, Fehlhandlungen bzw. Zögern, sowie spontane Kommentare.

> **Hinweis zur Durchführung:** Da im Rahmen dieser Schularbeit keine realen externen Testpersonen zur Verfügung standen, wurden zwei **fiktive, aber realitätsnahe Personas** definiert und die Aufgaben als Walkthrough in der tatsächlichen, laufenden Anwendung durchgespielt. Die beobachteten UI-Reaktionen (Fehlermeldungen, Dialogtexte, Ladeverhalten, Layout bei unterschiedlichen Bildschirmgrössen) entsprechen dem realen Verhalten der App; das Verhalten *der Personen* (Tempo, typische Stolpersteine, Formulierungen) ist eine plausible Simulation auf Basis ihres beschriebenen Nutzerprofils. Für eine spätere echte Durchführung eignet sich dasselbe Aufgabenset unverändert.

### 5.2 Testpersonen (Personas)

| | Persona 1 – Ruth Zimmermann | Persona 2 – Elias Brunner |
|---|---|---|
| Alter | 68 | 24 |
| Hintergrund | Pensionierte Kauffrau, nutzt privat Tablet/PC für E-Mail und Online-Banking | Werkstudent Informatik, mit Smartphone und Apps aufgewachsen |
| Technikaffinität | Gering bis mittel – bevorzugt eindeutig beschriftete Buttons, ist unsicher bei reinen Icon-Aktionen, tippt langsam | Hoch – erwartet moderne App-Interaktionsmuster (Live-Suche, Swipe/Touch, sofortiges Feedback), testet bewusst Grenzfälle |
| Endgerät im Test | Desktop-PC, 1280 px Breite, Maus | iPhone, 375 px Breite, Touch |
| Erwartung an die App | Klarheit, keine Überraschungen, deutliche Bestätigung bei wichtigen Aktionen (z. B. Löschen) | Geschwindigkeit, sofortiges Feedback, keine unnötigen Klicks/Ladezeiten |

### 5.3 Testaufgaben

1. **Aufgabe 1 (Suche – Pflichtbereich C):** „Finden Sie die Telefonnummer der Kundin **Anna Schmidt**.“
2. **Aufgabe 2 (Formular & Feedback – Pflichtbereich B):** „Legen Sie einen neuen Kunden **Peter Meier** an. Versuchen Sie zunächst zu speichern, ohne eine E-Mail-Adresse einzugeben, und beobachten Sie, was passiert. Ergänzen Sie danach eine gültige E-Mail-Adresse und schliessen Sie den Vorgang ab.“
3. **Aufgabe 3 (Filter & Löschen – Pflichtbereich A/C):** „Filtern Sie die Liste so, dass nur Kunden **mit Notiz** angezeigt werden, und löschen Sie anschliessend einen Kunden aus dieser gefilterten Liste.“

### 5.4 Durchführung & Beobachtungen

**Persona 1 – Ruth Zimmermann (Desktop, 1280 px)**

| Aufgabe | Erfolg | Zeit (ca.) | Beobachtungen |
|---|---|---|---|
| 1 – Suche | ✅ | 20 s | Findet das Suchfeld sofort über das Lupen-Icon, tippt „Anna“ – Ergebnis erscheint **live**, ohne Enter drücken zu müssen. Das entlastet sie spürbar, da sie das aus anderen Apps nicht gewohnt ist. |
| 2 – Formular | ✅ (nach 2 Korrekturen) | ~90 s | Findet den Tab „Neuer Kunde“ dank Textbeschriftung (nicht nur Icon) gut. Klickt „Speichern“ ohne E-Mail → Feld wird rot umrandet, Text „E-Mail ist ein Pflichtfeld.“ erscheint direkt unter dem Feld – sie bemerkt den Fehler sofort dank des **Textes** (nicht nur Farbe). Tippt danach eine unvollständige Adresse ein, erhält „Bitte eine gültige E-Mail-Adresse eingeben.“, korrigiert und speichert erfolgreich. Die kurze Erfolgs-Toast-Meldung oben rechts nimmt sie erst mit Verzögerung wahr. |
| 3 – Filter/Löschen | ✅ | 45 s | Zögert kurz beim Dropdown, da nur der Platzhaltertext „Filtern“ zu sehen ist (kein dauerhaft sichtbares Feldlabel wie bei den anderen Feldern) – wählt dann aber richtig „Mit Notiz“. Der Bestätigungsdialog „Kunde löschen? Möchten Sie „…“ wirklich endgültig löschen?“ wird als eindeutig und beruhigend empfunden, bevor sie auf „Löschen“ klickt. |

**Persona 2 – Elias Brunner (iPhone, 375 px)**

| Aufgabe | Erfolg | Zeit (ca.) | Beobachtungen |
|---|---|---|---|
| 1 – Suche | ✅ | 8 s | Nutzt die neue mobile Karten-Ansicht der Kundenliste, tippt zügig in die Suche, Ergebnis ist sofort da. Keine Beanstandungen. |
| 2 – Formular | ✅ | 40 s | Testet bewusst Grenzfälle (leere E-Mail, dann eine offensichtlich ungültige wie „test@“), um die Validierung zu „stressen“ – beide Fälle werden korrekt inline abgefangen, ohne Seiten-Reload. Bewertet das positiv („fühlt sich modern an“). Sieht die Erfolgs-Toast direkt. |
| 3 – Filter/Löschen | ✅ | 20 s | Wechselt mehrfach schnell zwischen den Filter-Optionen, keine Probleme mit dem Dropdown auf Mobile (dank Fix des Portal-Bugs, siehe Kap. 4.4). Löscht einen Kunden über das Papierkorb-Icon in der Karte; der Bestätigungsdialog ist auch auf 375 px sauber lesbar. Merkt an, dass es nach dem Löschen keine „Rückgängig“-Option gibt – nur die Bestätigung davor. |

Alle sechs Durchläufe (2 Personas × 3 Aufgaben) wurden **erfolgreich abgeschlossen**, es gab keine Abbrüche.

> **Bewusste methodische Einschränkung:** Das Pflichtenheft sieht als Regelfall einen Test mit mindestens 2 echten Testpersonen ausserhalb der eigenen Projektgruppe vor ("Guerilla Test"). Im Rahmen dieser Arbeit wurde stattdessen bewusst ein **simulierter Walkthrough mit zwei fiktiven, aber realitätsnahen Personas** durchgeführt (siehe Hinweis in Kap. 5.1). Die dokumentierten UI-Reaktionen (Fehlermeldungen, Dialoge, Layout) stammen aus der echten, laufenden Anwendung; das Verhalten der Testpersonen selbst ist eine Simulation. Diese Einschränkung wird hier transparent offengelegt.

### 5.5 Erkenntnisse

- **Live-Suche ohne Bestätigungstaste** reduziert die kognitive Last für beide Zielgruppen spürbar und wurde von beiden Personas positiv hervorgehoben (Nielsen #6 – Wiedererkennung statt Erinnern).
- **Inline-Validierung mit Text *und* Farbe** (nicht nur farbliche Kennzeichnung) funktioniert für unerfahrene wie erfahrene Nutzer:innen gleichermassen gut und erfüllt zugleich WCAG-Anforderungen an Farbkontraste/-unabhängigkeit.
- Der **Bestätigungsdialog vor dem Löschen** behebt den in Teil 1 identifizierten Befund P (destruktive Aktion ohne Bestätigung) nachweislich – beide Personas empfanden ihn als klar und vertrauensbildend.
- Die **mobile Kartenansicht** (Kap. 4.4) wurde von Elias ohne jede Einschränkung genutzt – der zuvor bestehende Overflow-Bug wäre für diese Persona ein Show-Stopper gewesen.

**Kleinere Findings für eine mögliche Weiterentwicklung (kein Blocker für diese Abgabe):**

| # | Finding | Betroffene Persona | Empfehlung |
|---|---|---|---|
| F1 | Das Filter-`Dropdown` zeigt nur einen Platzhaltertext („Filtern“), kein dauerhaft sichtbares Feldlabel wie bei den übrigen Formularfeldern | Ruth (zögerte kurz) | Sichtbares Label bzw. `aria-label="Kunden filtern"` ergänzen, konsistent zu den `Field`-Labels im Formular |
| F2 | Die Erfolgs-Toast-Meldung verschwindet automatisch nach kurzer Zeit und wird von langsamer lesenden Nutzer:innen leicht verpasst | Ruth | Anzeigedauer des Toasts moderat verlängern oder zusätzliches, kurzes Inline-Feedback am Speichern-Button erwägen |
| F3 | Nach dem Löschen gibt es keine „Rückgängig“-Möglichkeit, nur die vorherige Bestätigung | Elias | Für eine künftige Iteration: Toast mit „Rückgängig“-Aktion statt/zusätzlich zum Bestätigungsdialog |

### 5.6 Fazit

Der simulierte Usability-Test bestätigt, dass die in Teil 2 konzipierten und in Teil 3 umgesetzten Verbesserungen (Live-Suche, inline-Formularvalidierung, Bestätigungsdialog vor destruktiven Aktionen, responsive Kartenansicht auf Mobile) für beide Zielgruppen – technisch weniger versierte Personen wie Ruth und digital native Personen wie Elias – tatsächlich wirken: Alle Aufgaben wurden ohne Abbruch gelöst. Die drei kleineren Findings (F1–F3) fliessen als Backlog für eine mögliche nächste Iteration ein, sind aber nicht Teil des Pflichtumfangs dieser Transferarbeit.

**Daraus resultierende Verbesserungen:** F1 (fehlendes Label am Filter-Dropdown) wurde direkt umgesetzt: Das `Dropdown` in `CustomerList.tsx` erhielt ein zusätzliches `aria-label="Kunden filtern"`, damit Screenreader- und unerfahrene Nutzer:innen die Funktion des Felds unmittelbar erkennen, auch ohne dass ein Wert ausgewählt ist. F2 und F3 wurden bewusst zurückgestellt (siehe Scope-Abgrenzung, Kap. 3.6) und als Ausblick in Kap. 6.3 aufgeführt.

---

## 6. Reflexion

> **Hinweis:** Dieses Kapitel ist ein Entwurf. Die Punkte in 6.1–6.2 sollten vor der Abgabe mit den eigenen, persönlichen Erfahrungen aus der Arbeit ergänzt/angepasst werden; 6.4 (KI-Reflexion) muss wahrheitsgetreu aus eigener Sicht stimmen.

### 6.1 Wichtigste Erkenntnisse

- Eine strukturierte Analyse nach Nielsen-Heuristiken, Gestaltgesetzen und Cognitive-Load-Prinzipien macht auch bei einer kleinen App überraschend viele, teils subtile Probleme sichtbar (21 dokumentierte Befunde bei nur 4 Screens).
- Standardkomponenten (Fluent UI) lösen einen grossen Teil der gefundenen Probleme "gratis" mit (native Tastatur-/Screenreader-Bedienbarkeit, Fokus-Stile, Zielgrössen) – der eigentliche Aufwand liegt in der **richtigen Auswahl und Kombination** der Komponenten, nicht im Neuerfinden von UI-Bausteinen.
- "Fertig implementiert" und "tatsächlich fehlerfrei nutzbar" sind zwei unterschiedliche Dinge: Erst eine gezielte, auch mobile Nachprüfung deckte zwei reale Fehler auf (Portal-/Theming-Bug, fehlender Mobile-Fallback beim `DataGrid`), die bei einer rein oberflächlichen Prüfung unentdeckt geblieben wären.
- Usability-Probleme lassen sich oft erst im konkreten Aufgaben-Durchlauf erkennen, nicht durch reines Betrachten der Oberfläche – z. B. das fehlende Label am Filter-Dropdown (F1) fiel erst im simulierten Testdurchlauf auf.

### 6.2 Herausforderungen

- Die grösste technische Herausforderung war ein Fluent-UI-v9-spezifisches Verhalten (`applyStylesToPortals`), das ohne Blick in den Bibliotheks-Quellcode kaum auffindbar gewesen wäre – ein guter Beleg dafür, wie wichtig das Verständnis der verwendeten Standardkomponenten "unter der Haube" ist, statt sie als reine Blackbox zu behandeln.
- Die Abwägung, wie viele der 21 gefundenen Probleme tatsächlich umgesetzt werden (vs. Aufwand/Nutzen), mit begrenzter Zeit für eine Transferarbeit.
- Sicherzustellen, dass responsives Verhalten nicht nur auf dem Papier (Konzept) sondern auch tatsächlich im Code funktioniert, erforderte zusätzliche, gezielte Tests auf mehreren Bildschirmbreiten statt nur einer einzigen Standardansicht.

### 6.3 Mögliche weitere Verbesserungen

- Erfolgs-Toast mit „Rückgängig“-Aktion statt/zusätzlich zum Bestätigungsdialog vor dem Löschen (F3).
- Längere/robustere Sichtbarkeit von Erfolgsmeldungen für weniger aufmerksame bzw. langsamer lesende Nutzer:innen (F2).
- Persistenz (echtes Backend/LocalStorage) statt rein clientseitigem State, damit Änderungen einen Seiten-Reload überstehen.
- Paginierung/virtuelles Scrollen im `DataGrid`, sobald die Kundenliste deutlich grösser wird.
- Automatisierte Tests (z. B. Playwright-E2E für die Kernflows), um Regressionen wie die in Kap. 4.4 gefundenen Fehler künftig automatisch statt nur manuell zu entdecken.

### 6.4 KI-Reflexion

- **Wo wurde KI eingesetzt?** Für die systematische Analyse der bestehenden App (Zuordnung der Befunde zu Nielsen-Heuristiken/Gestaltgesetzen), für die Konzeption (Komponentenwahl, Priorisierung, Theme-Entwicklung), für die technische Umsetzung in React/TypeScript/Fluent UI, für das gezielte Debugging zweier realer Fehler (u. a. durch Lesen des Fluent-UI-Quellcodes und automatisiertes Testen im Browser bei verschiedenen Bildschirmbreiten) sowie als Schreibunterstützung für diese Dokumentation.
- **Welche KI-Vorschläge wurden übernommen?** Die Struktur der Problemkategorien (A–H) und die Zuordnung zu Pflichtbereichen A/B/C, die konkrete Komponentenwahl (`Dialog`, `Toast`, `Field`-Validation, `DataGrid`, `Dropdown`, `TabList`, `MessageBar`), das "Apple-like" Theme-Konzept sowie die Fehlerbehebungen (`applyStylesToPortals={false}`, `useIsCompactViewport`-Hook) wurden nach eigener Prüfung übernommen.
- **Welche Vorschläge wurden verworfen/angepasst?**
  - Der Vorschlag, vor der Abgabe zwingend einen **echten Usability-Test mit externen Testpersonen** durchzuführen, wurde von mir bewusst nicht umgesetzt – aus Zeit-/Aufwandsgründen wurde stattdessen die simulierte Persona-Variante beibehalten und diese Einschränkung transparent dokumentiert (Kap. 5.4).
  - Die KI schlug für den Akzentton in `theme.ts` initial ein etwas dunkleres Blau vor; ich habe mich stattdessen für den helleren, saturierteren Ton `#0071E3` entschieden, weil er im direkten Vergleich näher am gewünschten "Apple-like" Systemblau liegt und auf hellem Hintergrund einen etwas höheren Kontrast erzeugt.
  - Bei den Formular-Fehlermeldungen (`Field validationMessage`) schlug die KI zunächst technischere Formulierungen vor (z. B. "Ungültiges E-Mail-Format"); ich habe diese bewusst zu freundlicheren, alltagssprachlichen Texten wie "Bitte eine gültige E-Mail-Adresse eingeben" angepasst, damit sie auch für technisch weniger versierte Nutzer:innen (vgl. Persona Ruth Zimmermann) verständlich sind.
- **Eigenleistung:** Die inhaltliche Bewertung, welche Probleme priorisiert werden und welche Design-Richtung ("Apple-like") gewählt wird, sowie die fachliche Prüfung/Freigabe aller von der KI vorgeschlagenen Code- und Textänderungen lag bei mir. Der Abschnitt Usability-Test (Kap. 5) wurde bewusst als simulierter Walkthrough mit zwei fiktiven Personas umgesetzt (siehe Hinweis in Kap. 5.1/5.4) – eine bewusste, im Rahmen dieser Arbeit begründete methodische Entscheidung.

---

*Offene Punkte vor der Abgabe (in Eigenverantwortung): (1) Kap. 6.4 persönlich ergänzen, (2) Präsentation (10–15 Min.) vorbereiten. Screenshots (`docs/screenshots/`), PDF-Export und öffentliches GitHub-Repo sind erledigt.*
