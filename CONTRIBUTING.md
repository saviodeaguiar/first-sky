# Contributing to First Sky

Ideas, corrections, designs, translations and code are all welcome, in English or Spanish. [Leer en español](CONTRIBUTING.es.md).

## Without writing code

All you need is a GitHub account.

- **[Suggest an idea](https://github.com/enso12/first-sky/issues/new?template=1-idea.yml).** Say what you wanted to make and what got in the way.
- **[Share a design](https://github.com/enso12/first-sky/issues/new?template=2-design.yml).** Make it in the [editor](https://enso12.github.io/first-sky/), go to **Save** and press **Copy code**. The code also carries the date, the place and the texts, so use made-up ones.
- **[Report a wrong sky](https://github.com/enso12/first-sky/issues/new?template=3-sky.yml).** Send the date, the time, the place and what you compared it with.
- **[Report a problem](https://github.com/enso12/first-sky/issues/new?template=4-problem.yml).** Something that doesn't work, reads badly or prints badly.

## Set it up

You need [Git](https://git-scm.com) and [Node](https://nodejs.org) 18 or newer. There is nothing to install and no build step.

```sh
git clone https://github.com/enso12/first-sky.git
cd first-sky
npm start
```

Open <http://localhost:8000> and reload the page after each change. `npm test` takes less than a minute.

## Where to start

Issues marked [good first issue](https://github.com/enso12/first-sky/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22good%20first%20issue%22) are small and say which file to change. The ones marked [help wanted](https://github.com/enso12/first-sky/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22help%20wanted%22) are bigger. Leave a comment before you start, so two people don't do the same work. If you want to make a big change that has no issue yet, open one first to talk it over.

## Common changes

### Add a design

1. Make it in the editor, go to **Save** and press **Copy code**.
2. Run `npm run design -- PC2.xxxx` with your code. It prints the entry you need.
3. Paste it into `DISENOS`, in `disenos.js`, next to the designs of its group. Change its id, and write its name in Spanish.
4. Add the name in English to `textos-en.json`.
5. Run `npm test`. It lays the design out on six sheets, with short and long texts, and tells you if anything overlaps.

A design only changes how the poster looks. It never touches the date, the place, the texts or the stars.

### Add a color scheme

Add a line to `PALETAS`, in `disenos.js`, with five colors: paper, sky, stars, ink and accent. Its name goes there in Spanish and in `textos-en.json` in English.

### Add a poster language

In `idioma.js`, add your language to `V`, `LUZ` and `CRED`, copying the English block of each one. The name of the language also goes in `textos-en.json`. `npm test` tells you if a word is missing.

The typefaces cover Western European letters for now. Catalan, Dutch or Swedish work, but Polish, Czech or Turkish need [more letters](https://github.com/enso12/first-sky/issues/4) first.

### Fix a translation

The editor's texts are in `textos-en.json`, with the Spanish text on the left and the English one on the right. The words on the poster are in `idioma.js`, and so are the cities that change names between English and Spanish, in `CIUDADES`.

## The sky is never made up

- Positions come from published catalogs and models. Any change to `cielo.js` has to pass the comparison with NASA JPL and Astropy in `pruebas/cielo.test.js`.
- New data needs a source that anyone can check and a license that allows sharing it. Add both to [CREDITS.md](CREDITS.md).
- Comets, skylines and other decorations are drawings, and the editor says so.

## How the code is written

It is plain JavaScript with no dependencies. The code is formatted with [Prettier](https://prettier.io): run `npx prettier --write` on the files you change.

File, function and variable names are in Spanish. Please keep them that way so the code stays consistent. Your comments can be in English. These are the words you will see most:

| In the code | In English | In the code | In English |
| --- | --- | --- | --- |
| `cielo` | sky | `orla` | ring around the map |
| `cartel` | poster | `marco` | frame |
| `diseno` | design | `acomodo` | layout |
| `hoja` | sheet | `capas` | layers |
| `fecha`, `hora` | date, time | `adornos` | decorations |
| `lugar`, `zona` | place, time zone | `letra` | typeface |
| `estrellas` | stars | `trazos` | paths |
| `luna`, `sol` | Moon, Sun | `salida` | output |
| `papel`, `tinta` | paper, ink | `pruebas` | tests |

The [README](README.md#how-it-is-built) says what each file does.

## Send your change

1. Fork the repository and make a branch.
2. Keep each pull request to one thing. Small ones are easier to review.
3. Run `npm test`.
4. Open the pull request. If something looks different, add a picture.

GitHub runs the tests on every pull request. First Sky is a one-person project, so an answer can take a few days.

You answer for what you send, whatever tools you used to make it: read it, try it and be ready to explain it.

By sending a change you agree to share it under the [MIT license](LICENSE), and to follow the [code of conduct](CODE_OF_CONDUCT.md).
