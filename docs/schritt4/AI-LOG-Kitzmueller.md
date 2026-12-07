# AI-LOG – Schritt 4

## Projekt: RedHeadConferences

- Autor: Kaja Kitzmüller
- Rolle: Person 2
- Aufgabe: Linting
- AI-Tool: Claude/Copilot

## AI-Einsatz

| Datum | Tool | Prompt | Zweck | Übernommen | Korrigiert/Abgelehnt | Prüfmethode |
|---|---|---|---|---|---|---|
| 07.12.2026 | Claude | "This assignment relates to a nuxt + TS application. My partner has already implemented point a, wherein accessibility was enhanced, mainly through adding screen reader announcements. I am now responsible for part B. What linters should I consider and how would I set them up for this purpose?" | Ich kannte bis her nur ESLint (in Verbingung mit Next) und wollte schauen ob mir etwas anders empfohlen wird | Mir wurde ESLint empfohlen (ursprünglicher Plan), zusetzliche Accessibility Erweiterung (eslint-plugin-vuejs-accessibility) und hunky für das linting on commit | Abgelehnt: Es wurde zwar eine preconfiguration gegeben, jedoch wurde eine manuell erschaffen um sicher zu gehen, das es richtig ist | online recherche zu husky/anderen GIT hooks für das Linting |
| 07.12.2026 | Copilot | "Is there something in my eslint husky setup/config that i am missing or that could still be beneficial" | Sicherstellen das die manuelle Konfiguration grundliegend richtig ist| Fehlendes Plugin installiert und type check Command | Abgelehnt: Angabe zu root Ordner, weitere scripts in config | online Recherche |
| 07.12.2026 | Copilot | "why does the linter say Form label must have an associated control for this Form label must have an associated control [Code Snippet]" | Unklarheit, da das label beretis ein for hatte| Regel Angepasst | Abgelehnt: Explizite labels die die selects incapsulaten | bekanntes wissen angewendet |

# Bewusst nicht AI
Die base Konfiguration, da ich damit begrenzt Erfahrung hatte und es als kluger empfand dies durch manuelle Recherche zu machen, die ich verstehe, als einen Code zu nehmen, der mir nichts sagt. Absichtliche Fehler auch manuell eigebaut, um mehr Kontrolle zu haben.

# Linting Prüfung
![Image showing a failed commit because of a missing form lable](assets/06-failed-commit.png)