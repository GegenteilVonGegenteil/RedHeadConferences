# RedHeadConference
Konferenz-Plattform für NextGen-Frontends. Umfasst eine Landingpage, Session-Übersicht, Session-Details, Speaker-Details und einem perönlichen Programm.

## Setup
Zuerst sichergehen, dass man im richtigen Folder ist (redheadconferences).
Sonst via `cd redheadconferences` dorthin navigieren.


Dependencies installieren je nach Package-Manager:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server
Development Server auf  `http://localhost:3000` starten:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Production-Server builden via:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Local Production Preview via:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```
## AI Reflexion

**Isabel Knotek**

1. Was hat euch beim AI-Einsatz in diesem Schritt am meisten überrascht —
positiv oder negativ — und warum?

Ich bin zwigespalten. Auf der einen Seite bin ich fasziniert, wie genau und präzise ChatGPT arbeiten kann, wenn genug Informationen zur Verfügung stehen. Vor allem die Tests zum Anhakeln, die erstellt wurden, um jegliche Testergebnisse dokumentieren zu können, waren sehr hilfreich und übersichtlich. Andererseits hatte ich auch meine Probleme mit dem Tool, wie man im AI-LOG nachverfolgen kann, weil die Codeanpassung für die Barrierefreiheit in `mein-programm.vue` unnötig kompliziert und umfangreich war.

2. Eine konkrete Stelle, an der ihr einen AI-Vorschlag bewusst abgelehnt oder stark
verändert habt — was war der Auslöser?

Ja, als ChatGPT in `mein-programm.vue` CSS Attribute einbauen wollte, obwohl wir das in unserem Projekt feinsäuberlich getrennt haben. Ich habe den kompletten Lösungsvorschlag verworfen, weil es meiner Meinung nach mehr Chaos als Lösung bringen würde.

3. Wo würdet ihr AI künftig bewusst nicht einsetzen — und warum nicht?

Ich bin bei der Umsetzung der Barrierefreiheit vor allem mit `mein-programm.vue` an meine Grenzen geraten. ChatGPT ist in der Regel super, wenn es um Schritt-für-Schritt-Anleitungen geht, hat aber immer wieder aussetzer, lässt sich gerne verwirren und driftet ab. Ich würde AI zukünftig nicht blind vertrauen und z.B. Codeanpassungen automatisch durchführen lassen, weil ich gerne den Überblick behalten möchte und nicht verantworten kann, dass KI, wie im Fall mit `mein-programm.vue`, erst nach zahlreichen Versuchen zur gewünschten Lösung kommt.


**Kaja Kitzmüller**

1. Was hat euch beim AI-Einsatz in diesem Schritt am meisten überrascht —
positiv oder negativ — und warum?

Als ich über die Änderungen in GIT nach Schritt A durchgeschaut habe, war ein großer Teil der Änderungen Formatierungsänderungen, wo bei mehereren Paramentern new lines kreeirt wurden. Dies hat nichts mit Accessibility zu tun, aber es ist anzunehemn dass es von der KI trotzdem geändert wurde. Ich war überrascht das dies "nebenbei" geändert wurde, und fand es auch etwas ärgerlich, da es so noch schwerer ist nachzuvollziehen was funktional geändert wurde. Bei meiner nutzung für das Linting  (aber auch zuvor) war aufällig, das teils deprecated features/modules vorgeschlagen wurden, was aber mit veralteten Trainingsdaten Sinn ergibt.

2. Eine konkrete Stelle, an der ihr einen AI-Vorschlag bewusst abgelehnt oder stark
verändert habt — was war der Auslöser?
Ich habe die Vorgeschlagene ESLint Konfiguration verworfen und selber gemacht, da ich es wichtig finde vor allem bei der Validierung ich auszusuchen und zu verstehen worauf getestet wird. So habe ich noch weitere Regeln hinzugefügt, errors auf warn gestellt und umgekehrt, recharchiert was noch bekannte "AI Code Eigenschaften" sind und wie man dannach linten kann, etc.

3. Wo würdet ihr AI künftig bewusst nicht einsetzen — und warum nicht?
Ich bin im allgmeinen kein großer Fan vom Einsatz von KI und nutze es dementsprechend außerhalb dieses Kurses eigentlich nicht zum generieren von Code. Studien zeigen das dieser stark den Lernefekt hindert und dazu führt das Personen es Personen bei Nutzung immer schwerer fällt sich selber mit einem komplexen Problem auseinander zu setzen, was sich langfristig negativ auf das Gehirn auswirkt. Zudem ist KI generierter Code erfahrungsgemäß deutlich unübersichtlicher, unklarer, weniger Optimiert etc. was es deutlich schwerer macht manuell daran zu arbeiten wenn es nötig ist, vor allem wenn in kurzer Zeit viel daran geändert wird. Zumindest bezüglich Accessibility Ergänzungen mit KI weiss ich, das es Studien gibt die zeigen das es diese nicht umfassend umsetzen kann, da es in trainingsdaten einen starken Bias gegenüber Sehschwierigkeiten gibt, bzw. das es, vor allem bei einigen AAA Richtlinien, auch Sachen gibt die manuell getestet und implementiert werden müssen.  Ich würde es wenn dann eher für Refaktoring welches nicht durch IDE tools gemacht werden kann nutzen oder als erster Anhaltspunkt zur Recherche. 