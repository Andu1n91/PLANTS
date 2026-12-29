# PLANTS
Norsk planteoversikt med lokal lagring i IndexedDB. Valgfri synkronisering og sikkerhetskopiering til Dropbox. Vanningsvarsler aktiveres per enhet. Chrome styrer bakgrunnssjekker og kan hoppe over dem. Varslingen bruker lokal plantehistorikk og krever ingen ekstern varslingstjeneste.

## Kjør lokalt
Start en statisk server i mappen, for eksempel med `python -m http.server 8080 --bind 127.0.0.1`. Åpne http://localhost:8080 i nettleseren.

## Installer på mobil
Legg filene samlet på en statisk HTTPS-server. Åpne adressen på mobilen og velg Legg til på Hjem-skjermen. Installer før du registrerer planter siden installerte apper kan ha eget datalager. Last siden helt inn med nett før frakoblet bruk.

Endre versjonsnummeret i sw.js ved oppdatering av filene.

## Dropbox
Åpne https://andu1n91.github.io/PLANTS/ og velg Sikkerhetskopi og synkronisering. Koble samme Dropbox til hver enhet. Vent på bekreftelsen før du lukker appen. Bruk en privat enhet. Tilkoblingen lagres lokalt til du kobler fra.

Appen bruker OAuth med PKCE og lagrer én JSON-fil per endring i appmappen Plantsandstuff. Historikken inneholder hele planten, inkludert bilder og notater. Den vokser over tid. Sletting i appen beholder eldre versjoner. Filer som fjernes direkte fra Dropbox kan bli lastet opp igjen fra andre enheter. Frakobling fjerner ikke lokale data.

Synkronisering skjer ved lagring, åpning, tilbakekomst på nett og hvert minutt mens appen er synlig. Siste endring per plante etter enhetens klokke vises. Tidligere versjoner kan gjenopprettes som kopier. Ved feil, behold lokale data og sjekk lagringsplass og tilkobling.