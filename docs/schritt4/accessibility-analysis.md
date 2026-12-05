# Accessibility – Implementierung und Verifikation

## Allgemeines

Im Zuge der Projektarbeit Schritt 4 wurde gemeinsam entschieden, die Barrierefreiheit unserer Website Redhead Conferences zu verbessern.

Die Analyse und die darauffolgenden Tests wurden auf einem MacBook mithilfe von Google Chrome, VoiceOver und der Tastatur ausgeführt. Die Erarbeitung der Lösungsansätze erfolgte mit Unterstützung von ChatGPT. Die Codeänderungen wurden von mir selbst in Visual Studio Code vorgenommen und nach der jeweiligen Implementierung getestet.

## Ausgangssituation

### Lighthouse

Vor der Implementierung wurde die Startseite mithilfe von Lighthouse analysiert. Hierbei wurde im Bereich Accessibility ein Wert von 95 von 100 Punkten erreicht. Als Verbesserungsvorschlag wurde ein nicht ausreichender Kontrast zwischen Hintergrund- und Vordergrundfarben angegeben.

![Lighthouse Analyse vor der Implementierung](assets/01-vorher-accessibility.webp)

### Tastatur-Navigation

Bereits vor der Implementierung konnten sämtliche Navigationslinks und Filter mithilfe der Tastatur bedient werden. Auch das Öffnen, Abspeichern und Entfernen von Sessions war möglich. Beim Navigieren konnten keine Tastaturfallen festgestellt werden.

### VoiceOver

Bei der eigenständig durchgeführten VoiceOver Analyse konnten vor allem folgende Probleme festgestellt werden:

- Beim Wechsel zwischen den einzelnen Seiten wurden keine ausreichenden Informationen bezüglich der neu angezeigten Webinhalte ausgesprochen.
- Im VoiceOver Menü wurde bei jedem Sessionlink ausschließlich "Zur Session" ausgesprochen.
- Beim Anwählen von `Mein Programm` wurde nicht bekannt gegeben, ob bzw. wie viele Sessions abgespeichert sind.

Die ausführliche Analyse der Ausgangssituation befindet sich unter [VoiceOver Analyse](voiceover-analysis.md).

## Implementierung

### Aussagekräftige Sessionlinks

In der Komponente `SessionCard.vue` wurde dem bereits vorhandenen `NuxtLink` ein dynamisches `aria-label` hinzugefügt.

```vue
:aria-label="`Zur Session: ${session.title}`"
```

Somit bleibt der sichtbare Text auf der Website unverändert, während für die Sprachausgabe zusätzlich der jeweilige Sessiontitel zur Verfügung steht.

Beim erneuten Test mithilfe des VoiceOver Menüs wurden die einzelnen Sessiontitel erfolgreich ausgesprochen. Dadurch kann bereits im Auswahlmenü zwischen den unterschiedlichen Sessions unterschieden werden, ohne jedem einzelnen Link folgen zu müssen.

![VoiceOver Menü mit Sessiontiteln](assets/02-nachher-session-links.webp)

### Filterauswahl und dynamische Ergebnisanzahl

Bei der Überprüfung von `SessionFilters.vue` konnte festgestellt werden, dass bereits native Select-Elemente mit den dazugehörigen Beschriftungen vorhanden waren. Diese mussten daher nicht verändert werden.

In `app/pages/sessions/index.vue` wurde die dynamische Ergebnisanzahl mithilfe von `aria-live="polite"` für die Sprachausgabe zugänglich gemacht.

Beim Test wurden unterschiedliche Kombinationen aus Track, Konferenztag und Level ausgewählt. Auch eine Kombination, bei der keine Sessions zur Verfügung standen, wurde getestet.

VoiceOver gab hierbei "0 von 20 Sessions. Keine Sessions mit dieser Auswahl gefunden." bekannt.

![Sprachausgabe der Filterergebnisse](assets/03-nachher-auswahl-sessions.webp)

### Sichtbarkeit des Tastaturfokus

In `main.css` waren bereits `:focus-visible` Eigenschaften für Links, Buttons und Select-Elemente vorhanden. Der Tastaturfokus wird durch eine Umrandung mit einer Breite von 3 Pixeln und einem Abstand von 4 Pixeln dargestellt.

Auch die CSS-Klasse `sr-only` war bereits vorhanden und konnte für die weiteren Accessibility-Verbesserungen verwendet werden. Änderungen an diesen CSS-Eigenschaften waren daher nicht notwendig.

### Überschriftenstruktur

Die Überschriftenstruktur der Sessionübersicht wurde dahingehend verbessert, dass zwischen folgenden Ebenen unterschieden wird:

- `h1`: Programm der FrontendNow
- `h2`: Session-Übersicht
- `h3`: Titel der jeweiligen Session

Die zusätzliche Überschrift "Session-Übersicht" wird mithilfe der CSS-Klasse `sr-only` ausschließlich für Screenreader zur Verfügung gestellt.

Beim Test mithilfe des VoiceOver Menüs wurden die einzelnen Überschriften inklusive ihrer jeweiligen Ebene erkannt.

![Überschriftenstruktur im VoiceOver Menü](assets/04-nachher-überschriftenstruktur.webp)

Zwischenzeitlich stand im VoiceOver Menü ausschließlich die Option `Fenster-Spots` zur Verfügung. Da dieses Verhalten auch auf einer anderen Website in Safari festgestellt werden konnte, war nicht eindeutig nachvollziehbar, ob die Ursache mit unserer Website zusammenhängt.

### Dynamische Statusmeldungen unter Mein Programm

In `mein-programm.vue` wurde die berechnete Eigenschaft `programStatus` implementiert. Abhängig von der Anzahl der abgespeicherten Sessions wird zwischen folgenden Meldungen unterschieden:

- "Du hast noch keine Sessions gespeichert."
- "Du hast eine Session gespeichert."
- "Du hast X Sessions gespeichert."

Hierbei wird auch der Hydration-Status berücksichtigt, damit die Meldung erst nach dem Laden der lokal abgespeicherten Daten ausgegeben wird.

Zuallererst wurde versucht, die Statusmeldungen mithilfe einer lokalen ARIA-Live-Region bekannt zu geben. Beim Test wurden diese allerdings nicht zuverlässig ausgesprochen.

Aus diesem Grund wurde das Composable `useAnnouncer.ts` erstellt. Mithilfe von `useState` wird ein gemeinsamer State zur Verfügung gestellt, welcher über `announce()` aktualisiert und über `clearAnnouncement()` zurückgesetzt werden kann.

In `app.vue` wurde zusätzlich eine zentrale Live-Region mit folgenden Eigenschaften implementiert:

- `class="sr-only"`
- `role="status"`
- `aria-live="polite"`
- `aria-atomic="true"`

Da sich die Live-Region in `app.vue` befindet, bleibt diese auch beim Wechsel zwischen den einzelnen Seiten bestehen.

In `mein-programm.vue` wird mithilfe eines Watchers überprüft, ob sich der Hydration-Status bzw. die Statusmeldung geändert hat.

Beim erneuten Test wurde die Anzahl der abgespeicherten Sessions beim Anwählen von `Mein Programm` erfolgreich ausgesprochen.

![Sprachausgabe der Anzahl abgespeicherter Sessions](assets/05-nachher-auswahl-mein-programm.webp)

Beim Entfernen einzelner Sessions wurde die aktualisierte Anzahl allerdings weiterhin nicht zuverlässig ausgesprochen.

Um die Ursache hierfür herauszufinden, wurde die zentrale Live-Region zwischenzeitlich optisch auf der Website angezeigt. Hierbei konnte festgestellt werden, dass sich der Text korrekt aktualisiert hat, obwohl keine Sprachausgabe erfolgte.

Bei einem weiteren Test mit einem Button, welcher nach der Betätigung weiterhin vorhanden war, funktionierte die Sprachausgabe. Daraus ergab sich die Vermutung, dass das Problem mit dem Verlust des Tastaturfokus zusammenhängt.

### Fokusmanagement beim Entfernen von Sessions

Beim Entfernen einer Session unter `Mein Programm` wird die gesamte Sessionkarte aus der Übersicht entfernt. Dadurch ist auch der aktuell fokussierte Button nicht mehr vorhanden.

Um die einzelnen Buttons eindeutig identifizieren zu können, wurde in `ProgramToggleButton.vue` folgendes Data-Attribut hinzugefügt:

```vue
:data-program-toggle="props.sessionId"
```

In `mein-programm.vue` wurde ein weiterer Watcher implementiert, welcher die IDs der abgespeicherten Sessions vor und nach einer Änderung miteinander vergleicht.

Wenn der aktuell fokussierte Button entfernt wird, wird mithilfe von `nextTick()` auf die Aktualisierung des DOMs gewartet. Anschließend wird der Fokus wie folgt gesetzt:

- Auf den nächsten verfügbaren Button.
- Auf den vorherigen Button, wenn die letzte Session innerhalb der Liste entfernt wird.
- Auf die Statusmeldung, wenn keine Sessions mehr vorhanden sind.

Damit die Statusmeldung programmatisch fokussiert werden kann, wurde dieser `tabindex="-1"` hinzugefügt.

Beim erneuten Test funktionierte sowohl das Fokusmanagement als auch die Sprachausgabe der aktualisierten Sessionanzahl.

### Doppelte Sprachausgaben

Bei weiteren Tests konnte festgestellt werden, dass der Leerzustand nach dem Entfernen der letzten Session teilweise doppelt ausgesprochen wurde.

Aus diesem Grund wurde eine zusätzliche Überprüfung implementiert. Wenn sich der Tastaturfokus bereits auf der Statusmeldung befindet, wird diese nicht zusätzlich über die zentrale Live-Region bekannt gegeben.

Beim Anwählen von `Mein Programm` ohne abgespeicherte Sessions kam es allerdings weiterhin teilweise zu doppelten Sprachausgaben.

Mithilfe unterschiedlicher Textzusätze wurde überprüft, von welchen Stellen des Codes die jeweiligen Sprachausgaben stammen. Hierbei konnte festgestellt werden, dass sowohl der sichtbare Text als auch die zentrale Live-Region ausgesprochen werden können.

Ein weiterer Lösungsansatz war, die erstmalige Statusmeldung beim Anwählen der Seite ohne abgespeicherte Sessions zu unterdrücken. Dadurch wurde allerdings teilweise überhaupt keine Information bezüglich des Leerzustands ausgesprochen.

Diese Änderung wurde daher wieder rückgängig gemacht.

### Zentrales Fokusmanagement bei Seitenwechseln

Da beim Wechsel zwischen den einzelnen Seiten ursprünglich keine ausreichenden Informationen bezüglich der neu angezeigten Webinhalte ausgesprochen wurden, wurde in `app.vue` ein zentrales Fokusmanagement implementiert.

Nach einem Seitenwechsel wird die Hauptüberschrift innerhalb des Seiteninhalts ermittelt, mithilfe von `tabindex="-1"` programmatisch fokussierbar gemacht und anschließend der Tastaturfokus auf diese gesetzt.

Beim ersten Test wurden die Hauptüberschriften aller Seiten erfolgreich ausgesprochen. Allerdings funktionierten die dynamischen Statusmeldungen nicht wie erwartet.

Aus diesem Grund wurde ein weiterer Regressionstest durchgeführt, um zu überprüfen, ob die bereits zuvor implementierten Funktionen durch das zentrale Fokusmanagement beeinträchtigt wurden.

## Regressionstest

Für den Regressionstest wurde `Mein Programm` mit mehreren abgespeicherten Sessions angewählt. Anschließend wurden die einzelnen Sessions nacheinander entfernt.

| Prüfkriterium | Ergebnis |
|---|---|
| Hauptüberschrift wird beim Seitenwechsel ausgesprochen | Ja |
| Anzahl der abgespeicherten Sessions wird zusätzlich ausgesprochen | Ja |
| Aktualisierte Anzahl wird beim Entfernen ausgesprochen | Ja |
| Fokus wechselt zur nächsten Session | Ja |
| Leerzustand wird nach dem Entfernen der letzten Session ausgesprochen | Ja |
| Fokus bleibt nach dem Entfernen der letzten Session erhalten | Ja |
| Doppelte Sprachausgaben treten nur beim Seitenwechsel auf | Ja |

Beim Regressionstest konnte festgestellt werden, dass die zuvor implementierten Funktionen weiterhin funktionieren. Weitere Änderungen am Fokusmanagement wurden daher nicht vorgenommen.

## Abschließende Tests

### Tastaturtest

Die Website wurde erneut ausschließlich mithilfe der Tastatur bedient.

| Prüfkriterium | Ergebnis |
|---|---|
| Alle Navigationslinks sind mit Tab erreichbar | Ja |
| Tastaturfokus ist deutlich sichtbar | Ja |
| Tab-Reihenfolge ist logisch | Ja |
| Navigation mit Shift + Tab funktioniert | Ja |
| Track-, Tages- und Level-Filter sind bedienbar | Ja |
| Filter können zurückgesetzt werden | Ja |
| Sessiondetails können geöffnet werden | Ja |
| Sessions können abgespeichert werden | Ja |
| Abgespeicherte Sessions können entfernt werden | Ja |
| Fokus bleibt nach dem Entfernen erhalten | Ja |
| Theme-Auswahl ist per Tastatur bedienbar | Ja |
| Es gibt keine Tastaturfallen | Ja |

**Ergebnis: 12 von 12 Prüfkriterien erfüllt.**

### VoiceOver Test

| Prüfkriterium | Ergebnis |
|---|---|
| Navigationslinks werden verständlich ausgesprochen | Ja |
| Hauptüberschriften werden beim Seitenwechsel ausgesprochen | Ja |
| Überschriften sind für VoiceOver zugänglich | Ja |
| Track-, Tages- und Level-Filter besitzen verständliche Bezeichnungen | Ja |
| Ausgewählte Filterwerte werden ausgesprochen | Ja |
| Anzahl der gefilterten Sessions wird bei Änderungen bekannt gegeben | Ja |
| Sessionlinks werden inklusive Sessiontitel ausgesprochen | Ja |
| Sessiondetails sind verständlich zugänglich | Ja |
| Speichern-Button und abgespeicherter Zustand werden verständlich ausgesprochen | Ja |
| Anzahl abgespeicherter Sessions wird beim Anwählen bekannt gegeben | Ja |
| Aktualisierte Anzahl wird beim Entfernen bekannt gegeben | Ja |
| Fokus bleibt nach dem Entfernen erhalten | Ja |
| Leerzustand wird nach dem Entfernen der letzten Session ausgesprochen | Ja |
| Leerzustand wird beim Seitenwechsel bekannt gegeben | Ja |
| Keine störenden doppelten Sprachausgaben | Teilweise |

**Ergebnis: 14 von 15 Prüfkriterien vollständig erfüllt, ein Prüfkriterium teilweise erfüllt.**

## Übersicht der Codeänderungen

| Datei | Änderung |
|---|---|
| `SessionCard.vue` | Dynamisches ARIA-Label inklusive Sessiontitel |
| `app/pages/sessions/index.vue` | Dynamische Ergebnisanzahl und Überschriftenstruktur |
| `ProgramToggleButton.vue` | Data-Attribut zur Identifizierung der Buttons |
| `useAnnouncer.ts` | Neues Composable für zentrale Statusmeldungen |
| `mein-programm.vue` | Dynamische Statusmeldungen und Fokusmanagement beim Entfernen von Sessions |
| `app.vue` | Zentrale Live-Region und Fokusmanagement bei Seitenwechseln |

Die bereits vorhandenen Bestandteile in `main.css`, `SessionFilters.vue`, `MyProgramList.vue` und `useMyProgram.ts` wurden überprüft und für die Implementierung weiterverwendet.

## Bekannte Einschränkungen

Beim Anwählen von `Mein Programm` kann es weiterhin teilweise zu doppelten Sprachausgaben kommen. Da bei einem weiteren Lösungsansatz teilweise überhaupt keine Informationen mehr ausgesprochen wurden, wurde entschieden, die derzeitige Implementierung beizubehalten.

Der bei der Lighthouse Analyse festgestellte unzureichende Farbkontrast sowie die Aussprache von englischen Begriffen mit einem starken deutschen Akzent wurden nicht weiter bearbeitet.

Ein erneuter Lighthouse Wert liegt nicht vor. Die ausführlichen manuellen Tests beschränken sich auf Google Chrome und VoiceOver unter macOS.

## Fazit

Durch die implementierten Änderungen konnte die Navigation durch unsere Website mithilfe der Tastatur und VoiceOver verbessert werden. Vor allem die aussagekräftigen Sessionlinks, dynamischen Statusmeldungen und das Fokusmanagement erleichtern die Bedienung.

Bei der Implementierung konnte festgestellt werden, dass nicht alle von ChatGPT vorgeschlagenen Lösungsansätze direkt wie gewünscht funktioniert haben. Insbesondere bei den dynamischen Statusmeldungen waren zahlreiche weitere Tests und Korrekturen notwendig.

Bei den abschließenden manuellen Tests konnten insgesamt 26 von 27 Prüfkriterien vollständig und ein Prüfkriterium teilweise erfüllt werden. Dies stellt allerdings keine vollständige Überprüfung aller WCAG-Kriterien dar.

Die verwendeten AI-Prompts sowie die übernommenen und abgelehnten Lösungsansätze werden im [AI-LOG](AI-LOG-Knotek.md) dokumentiert.