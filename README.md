# Skåredalen FAU – nettside

Nettsiden ligger på https://skaredalenfau.no og oppdateres automatisk noen minutter etter at en endring er lagret her.

## Slik endrer du innhold

Alt innhold ligger i mappen [`innhold`](innhold). Du trenger ikke installere noe.

1. Åpne filen du vil endre (se tabellen under).
2. Trykk på blyanten øverst til høyre.
3. Gjør endringen.
4. Trykk **Commit changes** og bekreft.

| Vil du endre | Åpne filen |
|---|---|
| En arbeidsgruppe | `innhold/arbeidsgrupper/<gruppenavn>.md` |
| Neste møte (også avlysning), møteinfo, oppmøteknappen og andre møter | `innhold/moter.md` |
| Årshjulet | `innhold/aarshjul.md` |
| 17. mai | `innhold/17-mai.md` |
| Smarttelefonfri skole (veilederen) | `innhold/smarttelefonfri-skole.md` |
| Styret | `innhold/styret.md` |
| Vedtekter (og høringen) | `innhold/vedtekter.md` |
| E-post, telefon og Facebook-lenke | `innhold/kontakt.md` |
| Teksten på forsiden | `innhold/forside.md` |
| Saker under «Nytt fra FAU» | `innhold/forsidesaker/` (én fil per sak. Nyeste vises øverst på forsiden, de fem neste i karusellen nederst, og alle ligger i arkivet på /nytt/. `vis: false` tar en sak bort fra forsiden) |
| Boksen «Vi ønsker innspill» på forsiden | `innhold/innspill.md` (skjules med `vis: false`) |

**Under oppføring:** Sider som ikke er ferdige har linjen `under_arbeid: true` øverst i filen. Den viser en gul melding om at mer informasjon kommer. Fjern linjen når siden er ferdig.

## Arbeidsgrupper

Hver gruppe har sin egen fil. Øverst i filen, mellom de to linjene med `---`, står feltene som styrer kortet på oversiktssiden:

```
---
navn: Trygg skolevei
kort: Én setning om hva gruppen jobber med.
status: Aktiv
kontaktperson:
rekkefolge: 1
---
```

- **status** er `Aktiv`, `Under oppstart`, `Ferdig` eller `Avsluttet`. Ferdige og avsluttede saker flyttes til en egen liste nederst på siden.
- **kontaktperson** fylles bare inn når personen har sagt ja til å stå med navn. Står feltet tomt, viser siden «Interessert i å bidra? Ta kontakt med FAU.»
- **lenke** brukes bare hvis gruppen har en egen side et annet sted på nettsiden. Da går kortet rett dit.
- **knapp_tekst** og **knapp_lenke** gir en knapp øverst på gruppesiden, f.eks. til et påmeldingsskjema. **knapp_merknad** er en valgfri kort tekst under knappen.
- **logoer** og **bilder** er valgfrie lister med bilder som vises nederst på gruppesiden. Se `mobler-til-idrettsanlegget.md` for eksempel. Bildene legges i `public/bilder`, gjerne nedskalert og uten posisjonsdata.
- Under den nederste `---` skriver du fritt. `## Overskrift` gir en overskrift, og linjer som starter med `- ` blir punktlister.

**Ny gruppe:** Gå til mappen `innhold/arbeidsgrupper`, trykk **Add file → Create new file**, gi den et navn som slutter på `.md` (små bokstaver, bindestrek i stedet for mellomrom, ikke æ/ø/å) og kopier oppsettet fra en av de andre.

## Personvern

Repoet og historikken er åpne for alle. Ikke legg inn navn på barn, telefonnumre, enkeltsaker eller referater. Referater deles i Facebook-gruppen.

## Hvis siden ikke oppdaterer seg

Se under fanen **Actions**. Et rødt kryss betyr som regel en skrivefeil i feltene øverst i en fil, for eksempel et manglende kolon. Den gamle versjonen av siden blir liggende til feilen er rettet.

## Teknisk

Siden er bygget med [Astro](https://astro.build) og publiseres med GitHub Pages. Lokalt: `npm install` og `npm run dev`.
