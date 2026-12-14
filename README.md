# Slides

Slide decks from my talks, one [Slidev](https://sli.dev) deck per directory, named
`<YYYY-MM-DD>-<event>-presentation` after the day of the talk.
Each directory is the deck as it was shown at that event and is not updated afterwards.

| Date | Event | Talk | Deck |
|---|---|---|---|
| 2027-01-13 | .NET Meetup Linz | Fun with Flags, with C# examples | [slides](https://schrottner.at/slides/2027-01-13-dotnet-linz-presentation/) · [source](2027-01-13-dotnet-linz-presentation/) |
| 2026-11-17 | Amsterdam Java User Group | Fun with Flags | [slides](https://schrottner.at/slides/2026-11-17-amsterdam-jug-presentation/) · [source](2026-11-17-amsterdam-jug-presentation/) |
| 2026-11-09 | LearnKube Day, Salt Lake City | 42 ≠ 42.0 ≠ "42" | [slides](https://schrottner.at/slides/2026-11-09-learnkube-day-salt-lake-city-presentation/) · [source](2026-11-09-learnkube-day-salt-lake-city-presentation/) |
| 2026-10-29 | Dutch Cloud Native Day, Utrecht | Stop Mutating, Start Adapting | [slides](https://schrottner.at/slides/2026-10-29-dutch-cloud-native-day-presentation/) · [source](2026-10-29-dutch-cloud-native-day-presentation/) |
| 2026-10-06 | Devoxx Belgium, Antwerp | Fun with Flags: How OpenFeature Solves Your Feature Flag Headaches | [slides](https://schrottner.at/slides/2026-10-06-devoxx-belgium-presentation/) · [source](2026-10-06-devoxx-belgium-presentation/) |
| 2026-09-29 | KCD Sofia | Your Open Source Standard Is Just Another Lock-In | [slides](https://schrottner.at/slides/2026-09-29-kcd-sofia-presentation/) · [source](2026-09-29-kcd-sofia-presentation/) |
| 2026-09-16 | Vienna DevOps & Security | Your Open Source Standard Is Just Another Lock-In | [slides](https://schrottner.at/slides/2026-09-16-vienna-devops-security-presentation/) · [source](2026-09-16-vienna-devops-security-presentation/) |
| 2026-09-08 | Java User Group Nuremberg | Fun with Flags | [slides](https://schrottner.at/slides/2026-09-08-jug-nuremberg-presentation/) · [source](2026-09-08-jug-nuremberg-presentation/) |
| 2026-09-03 | ContainerDays, Hamburg | Fun with Flags: How OpenFeature Solves Your Feature Flag Headaches | [slides](https://schrottner.at/slides/2026-09-03-containerdays-presentation/) · [source](2026-09-03-containerdays-presentation/) |
| 2026-06-25 | offon Meetup, Vienna | Flip the Switch: Feature Flags and the Power of Open Standards | [slides](https://schrottner.at/slides/2026-06-25-offon-vienna-presentation/) · [source](2026-06-25-offon-vienna-presentation/) |
| 2026-05-26 | JNation, Coimbra | Fun with Flags | [slides](https://schrottner.at/slides/2026-05-26-jnation-presentation/) · [source](2026-05-26-jnation-presentation/) |
| 2026-05-06 | DevoxxUK, London | Fun with Flags: How OpenFeature Solves Your Feature Flag Headaches | [slides](https://schrottner.at/slides/2026-05-06-devoxx-uk-presentation/) · [source](2026-05-06-devoxx-uk-presentation/) |
| 2026-04-29 | Java User Group Graz | Fun with Flags | [slides](https://schrottner.at/slides/2026-04-29-jug-graz-presentation/) · [source](2026-04-29-jug-graz-presentation/) |

Decks about The Orange Case live in [orange-case/slides](https://github.com/orange-case/slides).

## A new talk

Copy the directory of the most recent delivery of that talk, rename it to the new date and event, and edit it there:

```sh
cp -r 2026-11-17-amsterdam-jug-presentation 2027-01-20-some-event-presentation
cd 2027-01-20-some-event-presentation
npm ci
npm run dev
```

Add a row to the table above, and a display name for the event slug in `site/build-index.mjs` if the title-cased slug reads badly.

## Publishing

`.github/workflows/deploy-slides.yml` builds every dated directory that has a `package.json` and publishes it to
GitHub Pages at `https://schrottner.at/slides/<directory>/`, with an index at <https://schrottner.at/slides/>.
A new deck needs no workflow change: add the directory and push.

## Archive

`archive/` holds older AsciiDoc and reveal.js decks.
They are kept for reference and are not published.
