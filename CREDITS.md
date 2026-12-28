# Credits and licenses

[Versión en español](#español)

The First Sky code is under the [MIT license](LICENSE). The data, the typefaces and the libraries belong to other people, and each keeps its own license. This document is a summary, not legal advice.

## What you can do

- **Make a poster for yourself or as a gift:** yes.
- **Use, change and share the code, even commercially:** yes, under the MIT license.
- **Sell posters or charge for the editor with this data:** not without permission. ESA's star catalog and the Maya figures are for non-commercial use only. You can ask their authors for permission or replace those files with others that allow it.
- **Publish an image of a poster:** keep the credits printed at the bottom. If you turn them off, put them next to the image. ESA asks for the words "Credit: ESA".

## Data

| File | What it holds | Where it comes from | License |
| --- | --- | --- | --- |
| `datos/estrellas.csv`, `datos/estrellas-tenues.csv` | Position, motion, brightness, color and distance of 41,411 stars | Credit: ESA. [The Hipparcos and Tycho Catalogues, 1997, ESA SP-1200](https://www.cosmos.esa.int/web/hipparcos/catalogues), from the copy at [NASA HEASARC](https://heasarc.gsfc.nasa.gov/w3browse/all/hipparcos.html) | [CC BY-NC 3.0 IGO](https://creativecommons.org/licenses/by-nc/3.0/igo/deed.en) |
| `desig` column in `datos/estrellas.csv` | Greek letters and numbers of the stars | [d3-celestial](https://github.com/ofrohn/d3-celestial), Olaf Frohn | [BSD 3-Clause](licenses/BSD-3-d3-celestial.txt) |
| `datos/nombres.json` | Proper names of 318 stars | [IAU Catalog of Star Names](https://www.pas.rochester.edu/~emamajek/WGSN/IAU-CSN.txt), IAU WGSN | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.en) |
| `datos/constelaciones.json` | Lines of the 88 constellations | IAU charts made with Sky & Telescope, digitized by the [Stellarium](https://github.com/Stellarium/stellarium/tree/master/skycultures/modern_iau) team. The Spanish names are ours | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.en) |
| `datos/fronteras.json` | Official constellation boundaries | IAU, digitized by [P. Barbier](https://pbarbier.com/constellations/edges_18.txt) and included in [Stellarium](https://github.com/Stellarium/stellarium/tree/master/skycultures/modern_iau). We converted them from 1875 coordinates to current ones | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.en) |
| `datos/cielo-mexica.json` | Mexica (Aztec) figures | Enrique Gómez Candelario and the [Stellarium](https://github.com/Stellarium/stellarium/tree/master/skycultures/aztec) team, after Sahagún. We took the lines and added the translation | [GPL 2.0](licenses/GPL-2.0.txt) |
| `datos/cielo-maya.json` | Maya figures | Eduardo Rodas-Quito and Javier Mejuto, Universidad Nacional Autónoma de Honduras, in [Stellarium](https://github.com/Stellarium/stellarium/tree/master/skycultures/maya). We took the lines and added the translation | [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en) |
| `datos/ciudades.csv`, `datos/zonas.json` | Cities, coordinates and time zones | [GeoNames](https://www.geonames.org/). Six Mexican cities use the coordinates in INEGI's official catalog. The English and Spanish names in `idioma.js` are checked against GeoNames and [Unicode CLDR](https://cldr.unicode.org/) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.en) |
| `datos/vialactea.json` | Brightness of the Milky Way by area | Our own count of the stars in the [Tycho-2](https://heasarc.gsfc.nasa.gov/w3browse/all/tycho2.html) catalog (Høg et al., 2000). The catalog itself is not included | The catalog page states none |
| `datos/messier.csv` | 109 clusters, nebulae and galaxies | [NASA HEASARC](https://heasarc.gsfc.nasa.gov/w3browse/all/messier.html), messier table. The Spanish names are ours | The table page states none |

The Sun, the Moon and the planets don't come from a file: Astronomy Engine computes them.

## Typefaces

The 14 families in `fuentes/` are under the SIL Open Font License 1.1 and are unchanged. The text of each license, with its authors, is in [`fuentes/licenses/`](fuentes/licenses).

## Libraries

Astronomy Engine, opentype.js and qrcode-generator are under the MIT license. Their notices are in [`lib/LICENSES.txt`](lib/LICENSES.txt).

---

## Español

El código de Primer Cielo tiene licencia [MIT](LICENSE). Los datos, las tipografías y las librerías son de otras personas y cada uno conserva su licencia. Este documento las resume; no es asesoría legal.

### Qué puedes hacer

- **Un cartel para ti o para regalar:** sí.
- **Usar, cambiar y compartir el código, incluso para vender:** sí, con la licencia MIT.
- **Vender carteles o cobrar por el editor con estos datos:** no sin permiso. El catálogo de estrellas de la ESA y las figuras mayas son solo para uso no comercial. Puedes pedir permiso a sus autores o cambiar esos archivos por otros que sí lo permitan.
- **Publicar una imagen del cartel:** deja los créditos que van al pie. Si los apagas, ponlos junto a la imagen. La ESA pide la frase "Credit: ESA".

### Datos

| Archivo | Qué contiene | De dónde sale | Licencia |
| --- | --- | --- | --- |
| `datos/estrellas.csv`, `datos/estrellas-tenues.csv` | Posición, movimiento, brillo, color y distancia de 41,411 estrellas | Credit: ESA. [The Hipparcos and Tycho Catalogues, 1997, ESA SP-1200](https://www.cosmos.esa.int/web/hipparcos/catalogues), en la copia de [NASA HEASARC](https://heasarc.gsfc.nasa.gov/w3browse/all/hipparcos.html) | [CC BY-NC 3.0 IGO](https://creativecommons.org/licenses/by-nc/3.0/igo/deed.es) |
| Columna `desig` de `datos/estrellas.csv` | Letras griegas y números de las estrellas | [d3-celestial](https://github.com/ofrohn/d3-celestial), Olaf Frohn | [BSD de 3 cláusulas](licenses/BSD-3-d3-celestial.txt) |
| `datos/nombres.json` | Nombres propios de 318 estrellas | [IAU Catalog of Star Names](https://www.pas.rochester.edu/~emamajek/WGSN/IAU-CSN.txt), grupo WGSN de la IAU | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es) |
| `datos/constelaciones.json` | Líneas de las 88 constelaciones | Cartas de la IAU con Sky & Telescope, digitalizadas por el equipo de [Stellarium](https://github.com/Stellarium/stellarium/tree/master/skycultures/modern_iau). Los nombres en español son nuestros | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es) |
| `datos/fronteras.json` | Fronteras oficiales de las constelaciones | IAU, digitalizadas por [P. Barbier](https://pbarbier.com/constellations/edges_18.txt) e incluidas en [Stellarium](https://github.com/Stellarium/stellarium/tree/master/skycultures/modern_iau). Las convertimos de coordenadas de 1875 a las actuales | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es) |
| `datos/cielo-mexica.json` | Figuras mexicas | Enrique Gómez Candelario y el equipo de [Stellarium](https://github.com/Stellarium/stellarium/tree/master/skycultures/aztec), a partir de Sahagún. Tomamos los trazos y agregamos la traducción | [GPL 2.0](licenses/GPL-2.0.txt) |
| `datos/cielo-maya.json` | Figuras mayas | Eduardo Rodas-Quito y Javier Mejuto, Universidad Nacional Autónoma de Honduras, en [Stellarium](https://github.com/Stellarium/stellarium/tree/master/skycultures/maya). Tomamos los trazos y agregamos la traducción | [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es) |
| `datos/ciudades.csv`, `datos/zonas.json` | Ciudades, coordenadas y zonas horarias | [GeoNames](https://www.geonames.org/). Seis ciudades mexicanas llevan las coordenadas del Catálogo Único del INEGI. Los nombres en inglés y en español de `idioma.js` están cotejados con GeoNames y [Unicode CLDR](https://cldr.unicode.org/) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es) |
| `datos/vialactea.json` | Brillo de la Vía Láctea por zonas | Conteo propio de las estrellas del catálogo [Tycho-2](https://heasarc.gsfc.nasa.gov/w3browse/all/tycho2.html) (Høg y otros, 2000). No incluye el catálogo | La página del catálogo no indica una |
| `datos/messier.csv` | 109 cúmulos, nebulosas y galaxias | [NASA HEASARC](https://heasarc.gsfc.nasa.gov/w3browse/all/messier.html), tabla messier. Los nombres en español son nuestros | La página de la tabla no indica una |

El Sol, la Luna y los planetas no salen de un archivo: los calcula Astronomy Engine.

### Tipografías

Las 14 familias de `fuentes/` tienen licencia SIL Open Font License 1.1 y van sin cambios. El texto de cada una, con sus autores, está en [`fuentes/licenses/`](fuentes/licenses).

### Librerías

Astronomy Engine, opentype.js y qrcode-generator tienen licencia MIT. Sus avisos están en [`lib/LICENSES.txt`](lib/LICENSES.txt).
