# Basiswacht Cyber

Een eerste, statische website en dienstconcept voor een cybersecuritybureau dat kleine ondernemers helpt. De site bevat een zelfcheck die volledig in de browser draait en geen antwoorden verzendt of opslaat.

## Lokaal bekijken

Open `index.html` in een browser. Er zijn geen buildstappen of externe JavaScript-pakketten nodig. Voor een lokale server kan `python3 -m http.server 8000` worden gebruikt.

## Publiceren met GitHub Pages

De repository gebruikt GitHub Pages vanaf de `main`-branch en de map `/(root)`. Controleer na iedere wijziging de door GitHub getoonde URL en test de zelfcheck op mobiel en desktop.

De site heeft geen backend, contactformulier of analytics. Algemene vragen lopen via openbare GitHub-issues; daarbij mogen geen gevoelige gegevens worden gedeeld. Voor een volledig bureau zijn een eigen contactkanaal, definitief aanbod, bedrijfsgegevens en eventuele privacyverklaring nodig.

## Inhoud en grenzen

- `index.html`, `styles.css`, `script.js`: website en zelfcheck.
- `docs/diensten.md`: voorstel voor het dienstenaanbod.
- `docs/intake.md`: intake voor een eerste gesprek.
- `docs/werkwijze.md`: verantwoorde uitvoering en oplevering.

De teksten doen geen uitspraken over certificering, klanten, gegarandeerde bescherming of wettelijke naleving. Bij klantwerk is altijd een specifieke risicoanalyse nodig. De Nederlandse Cyberbeveiligingswet kan per sector en organisatie verschillen; toets de reikwijdte via de NCTV.
