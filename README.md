<p align="center"><img src="icono.svg" width="84" alt=""></p>
<h1 align="center">First Sky</h1>
<p align="center">A free star map poster editor with the real night sky of any date, time and place.</p>
<p align="center"><a href="https://enso12.github.io/first-sky/?lang=en"><b>Open the editor</b></a> · <a href="CONTRIBUTING.md">Contribute</a> · <a href="README.es.md">Leer en español</a></p>

![Ten posters made with the editor](docs/en/portada.jpg)

You enter when and where, and the program works out which stars and planets were above the horizon and what the Moon looked like. Then you change the design, colors and texts, and download a PDF that is ready for the print shop.

It runs entirely in your browser. There is no account and no server, and your dates and photos never leave your device.

## How to use it

Open **[enso12.github.io/first-sky](https://enso12.github.io/first-sky/?lang=en)** on a phone or a computer. There is nothing to install.

### Run it on your computer

You need [Node](https://nodejs.org) 18 or newer, or Python 3. Nothing else gets installed.

```sh
git clone https://github.com/enso12/first-sky.git
cd first-sky
npm start
```

Open <http://localhost:8000>. With Python, the last command is `python3 -m http.server 8000`.

If you don't use Git, download the project with **Code > Download ZIP**. Double-clicking `index.html` doesn't work, because browsers don't let a page opened that way read the star catalogs.

![The editor with the design gallery open](docs/en/editor.png)

## What you can do

- **Set the moment.** Any date from 1900 to 2100, local time and place. There are 37,303 cities and towns, 16,757 of them in Mexico, and you can write their name in English or Spanish. You can also use coordinates or a Google Maps link. The program applies the daylight saving rules that were in force that day.
- **Choose what shows.** 8,875 naked-eye stars or 41,411 with binoculars, the Moon with its phase and tilt, the planets, the Milky Way, 109 clusters, nebulae and galaxies, and the 88 constellations. There are also Mexica (Aztec) and Maya sky figures.
- **Design.** 30 ready-made designs, 24 color schemes, 10 shapes, 14 typefaces or your own, frames and skylines. You drag texts and figures into place. One poster can hold two skies.
- **Make it personal.** A photo, a QR code for a song, a dedication, or the star whose light from that day is arriving now.
- **Print.** PDF with text converted to outlines, 3 mm bleed and crop marks; SVG; JPG or PNG up to 600 dpi; or letter-size pages to assemble at home. There are 33 sizes, and you can set your own.
- **Get other pieces from the same sky.** A star wheel to cut out, a chart for observing, a page that explains the sky and a file for laser engraving.

The editor is in English and Spanish, where its name is Primer Cielo. It starts in your browser's language, and a button at the top changes it. To share it in one language, add `?lang=en` or `?lang=es` to the link. The poster can be in English, Spanish, French, Portuguese, Italian or German.

**[See all 30 designs](docs/en/disenos.jpg)**

![Star wheel, its sleeve, observing chart and the page that explains the sky](docs/en/piezas.jpg)

## How accurate it is

The positions were compared with results from other programs. `npm test` repeats the comparison.

| What | Compared with | Samples | Largest difference |
| --- | --- | --- | --- |
| Sun, Moon and planets | NASA JPL DE421 ephemeris, through Skyfield | 160 moments from 1935 to 2045, in 8 cities | 0.0067° |
| Stars | IAU models, through Astropy | 1,980 positions | 0.0034° |
| Rise, set and twilight times | DE421, through Skyfield | 912 events | 3 s, and 20 s in Murmansk, where the Sun barely grazes the horizon |
| Moon phases | DE421, through Skyfield | 640 phases | 49 s |
| Local time to UTC | IANA time zones, through Python | 160 moments | none |

On a 50 × 70 cm poster, 0.0067° is about two hundredths of a millimeter.

Good to know:

- The Moon and the planets are drawn larger than to scale so you can tell them apart. There is an option to show the Moon at true scale.
- The map leaves out refraction. Next to the horizon, air makes objects look about half a degree higher.
- The IAU defines the constellations and their boundaries, but it recognizes no official lines. These are the ones in its charts, made with Sky & Telescope.
- The Mexica and Maya figures are scholarly interpretations and are still debated.
- Before 1970, clock changes in some places are poorly documented.

## Where the data comes from

The stars come from ESA's Hipparcos catalog. The constellations and their boundaries are the IAU's, digitized by the Stellarium team. The Sun, the Moon and the planets are computed with [Astronomy Engine](https://github.com/cosinekitty/astronomy). The cities come from GeoNames. [CREDITS.md](CREDITS.md) has the full list.

The `datos/` folder comes ready to use. To rebuild it from the original sources:

```sh
pip install -r herramientas/requisitos.txt
python3 herramientas/preparar_datos.py
```

## How it is built

It is plain JavaScript with nothing to install and no build step. The code, comments and file names are in Spanish. A poster is a list of shapes in millimeters, and the preview, PDF, SVG, image and DXF are all written from that list.

| File | What it does |
| --- | --- |
| `cielo.js` | Local time to UTC, positions above the horizon, rise and set times, phases and projections |
| `mapa.js` | Draws the sky inside a shape |
| `cartel.js`, `piezas.js` | Lay out the map, texts, photo and QR code on the sheet |
| `disenos.js` | Colors, ready-made designs and the starting state |
| `carta.js` | Star wheel, observing chart, explanation page and engraving |
| `salida.js` | Writes SVG, PDF, PNG, JPG and DXF |
| `letras.js`, `trazos.js`, `adornos.js`, `pared.js` | Text to outlines, shapes, skylines and the wall preview |
| `idioma.js`, `textos-en.json` | Poster words in six languages, city names and the English interface |
| `ciudades.js` | Finds a city by its English or Spanish name |
| `editor.js`, `paneles.js`, `estilo.css`, `index.html` | The interface |
| `herramientas/` | Local server, design converter, data preparation and reference values |

`npm test` runs 55 tests in about a minute: the sky against the reference values, the layout of all 30 designs on six sheets, the output files, the city search and the translations. GitHub runs them on every change.

## Contributing

Anyone can help, with or without code, in English or Spanish.

- [Suggest an idea](https://github.com/enso12/first-sky/issues/new?template=1-idea.yml), or [share a design](https://github.com/enso12/first-sky/issues/new?template=2-design.yml) you made in the editor.
- [Report a wrong sky or any other problem](https://github.com/enso12/first-sky/issues/new/choose).
- Pick one of the [tasks to start with](https://github.com/enso12/first-sky/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22good%20first%20issue%22) or one that [needs more help](https://github.com/enso12/first-sky/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22help%20wanted%22).

[CONTRIBUTING.md](CONTRIBUTING.md) explains how to add a design, a color scheme or a language, and how to send your change.

## License

The code is under the [MIT license](LICENSE). The data is not: ESA's star catalog and the Maya figures are for non-commercial use only, and the Mexica figures use the GPL 2.0. You can make posters for yourself or as gifts. If you want to sell them, read [CREDITS.md](CREDITS.md) first. We are [looking for star data](https://github.com/enso12/first-sky/issues/5) that would allow it.
