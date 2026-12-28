<p align="center"><img src="icono.svg" width="84" alt=""></p>
<h1 align="center">Primer Cielo</h1>
<p align="center">Editor gratuito de carteles con el cielo real de una fecha, una hora y un lugar.</p>
<p align="center"><a href="https://enso12.github.io/first-sky/?lang=es"><b>Abrir el editor</b></a> · <a href="CONTRIBUTING.es.md">Colaborar</a> · <a href="README.md">Read this in English</a></p>

![Diez carteles hechos con el editor](docs/es/portada.jpg)

Escribes cuándo y dónde, y el programa calcula qué estrellas y planetas había sobre el horizonte y cómo estaba la Luna. Luego cambias el diseño, los colores y los textos, y descargas un PDF listo para la imprenta.

Corre completo en tu navegador. No pide cuenta, no usa servidor, y tus fechas y fotos no salen de tu aparato.

## Cómo usarlo

Abre **[enso12.github.io/first-sky](https://enso12.github.io/first-sky/?lang=es)** en tu celular o en tu computadora. No hay que instalar nada.

### Correrlo en tu computadora

Necesitas [Node](https://nodejs.org) 18 o más nuevo, o Python 3. No se instala nada más.

```sh
git clone https://github.com/enso12/first-sky.git
cd first-sky
npm start
```

Abre <http://localhost:8000>. Con Python, el último comando es `python3 -m http.server 8000`.

Si no usas Git, descarga el proyecto con el botón **Code > Download ZIP**. Abrir `index.html` con doble clic no funciona, porque el navegador no deja que una página suelta lea los catálogos de estrellas.

![El editor con la galería de diseños abierta](docs/es/editor.png)

## Qué puedes hacer

- **Poner el momento.** Fecha entre 1900 y 2100, hora local y lugar. Hay 37,303 ciudades y pueblos, 16,757 de ellos en México, y su nombre se puede escribir en español o en inglés. También acepta coordenadas o un enlace de Google Maps. El programa usa el horario de verano que regía ese día.
- **Elegir qué se ve.** 8,875 estrellas a simple vista o 41,411 con binoculares, la Luna con su fase y su inclinación, los planetas, la Vía Láctea, 109 cúmulos, nebulosas y galaxias, y las 88 constelaciones. También hay figuras mexicas y mayas.
- **Diseñar.** 30 diseños listos, 24 combinaciones de color, 10 formas, 14 tipografías o la tuya, marcos y siluetas. Los textos y las figuras se arrastran. Caben dos cielos en un mismo cartel.
- **Agregar lo suyo.** Una foto, el código QR de una canción, una dedicatoria o la estrella cuya luz de ese día está llegando ahora.
- **Imprimir.** PDF con los textos convertidos a trazos, 3 mm de sangrado y marcas de corte; SVG; JPG o PNG de hasta 600 ppp; u hojas carta para armarlo en casa. Hay 33 tamaños y puedes poner otro.
- **Sacar otras piezas del mismo cielo.** Un planisferio para recortar, una carta para salir a observar, una hoja que explica el cielo y un archivo para grabado láser.

El editor está en español y en inglés, donde se llama First Sky. Arranca en el idioma de tu navegador y se cambia con un botón de arriba. Para compartirlo en un idioma, agrega `?lang=es` o `?lang=en` al enlace. El cartel puede ir en español, inglés, francés, portugués, italiano o alemán.

**[Ver los 30 diseños](docs/es/disenos.jpg)**

![Planisferio, su funda, carta para observar y hoja que explica el cielo](docs/es/piezas.jpg)

## Qué tan exacto es

Las posiciones se compararon con cálculos hechos por otros programas. `npm test` repite la comparación.

| Qué | Contra qué | Muestras | Diferencia máxima |
| --- | --- | --- | --- |
| Sol, Luna y planetas | Efeméride DE421 de NASA JPL, con Skyfield | 160 momentos entre 1935 y 2045, en 8 ciudades | 0.0067° |
| Estrellas | Modelos de la IAU, con Astropy | 1,980 posiciones | 0.0034° |
| Salidas, puestas y crepúsculo | DE421, con Skyfield | 912 eventos | 3 s, y 20 s en Múrmansk, donde el Sol apenas roza el horizonte |
| Fases de la Luna | DE421, con Skyfield | 640 fases | 49 s |
| Hora local a UTC | Zonas horarias de IANA, con Python | 160 momentos | ninguna |

En un cartel de 50 × 70 cm, 0.0067° son unas dos centésimas de milímetro.

Conviene saber:

- La Luna y los planetas se dibujan más grandes que a escala para que se distingan. Hay una opción para ver la Luna a escala real.
- El mapa no cuenta la refracción. Junto al horizonte, el aire hace que los astros se vean cerca de medio grado más arriba.
- La IAU define las constelaciones y sus fronteras, pero no reconoce líneas oficiales. Aquí van las de sus cartas, hechas con Sky & Telescope.
- Las figuras mexicas y mayas son interpretaciones académicas y siguen en discusión.
- Antes de 1970, los cambios de horario de algunos lugares están mal documentados.

## De dónde salen los datos

Las estrellas son del catálogo Hipparcos de la ESA. Las constelaciones y sus fronteras son las de la IAU, digitalizadas por el equipo de Stellarium. El Sol, la Luna y los planetas se calculan con [Astronomy Engine](https://github.com/cosinekitty/astronomy). Las ciudades vienen de GeoNames. [CREDITS.md](CREDITS.md#español) tiene la lista completa.

La carpeta `datos/` ya viene lista. Para rehacerla desde los originales:

```sh
pip install -r herramientas/requisitos.txt
python3 herramientas/preparar_datos.py
```

## Cómo está hecho

Es JavaScript sin dependencias por instalar y sin compilación. Un cartel es una lista de trazos en milímetros, y de esa lista salen la vista previa, el PDF, el SVG, la imagen y el DXF.

| Archivo | Qué hace |
| --- | --- |
| `cielo.js` | Hora local a UTC, posiciones sobre el horizonte, salidas, fases y proyecciones |
| `mapa.js` | Dibuja el cielo dentro de una forma |
| `cartel.js`, `piezas.js` | Acomodan mapa, textos, foto y código QR en la hoja |
| `disenos.js` | Colores, diseños listos y estado inicial |
| `carta.js` | Planisferio, carta para observar, hoja que explica el cielo y grabado |
| `salida.js` | Escribe SVG, PDF, PNG, JPG y DXF |
| `letras.js`, `trazos.js`, `adornos.js`, `pared.js` | Textos a trazos, figuras, siluetas y vista en la pared |
| `idioma.js`, `textos-en.json` | Palabras del cartel en seis idiomas, nombres de ciudades e interfaz en inglés |
| `ciudades.js` | Encuentra una ciudad por su nombre en español o en inglés |
| `editor.js`, `paneles.js`, `estilo.css`, `index.html` | La interfaz |
| `herramientas/` | Servidor local, convertidor de diseños, preparación de datos y valores de referencia |

`npm test` corre 55 pruebas en cerca de un minuto: el cielo contra las referencias, el acomodo de los 30 diseños en seis hojas, los archivos de salida, el buscador de ciudades y las traducciones. GitHub las corre con cada cambio.

## Colaborar

Cualquiera puede ayudar, con o sin código, en español o en inglés.

- [Propón una idea](https://github.com/enso12/first-sky/issues/new?template=1-idea.yml) o [comparte un diseño](https://github.com/enso12/first-sky/issues/new?template=2-design.yml) que hiciste en el editor.
- [Avisa si el cielo está mal o si algo falla](https://github.com/enso12/first-sky/issues/new/choose).
- Elige una de las [tareas para empezar](https://github.com/enso12/first-sky/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22good%20first%20issue%22) o una de las que [necesitan más ayuda](https://github.com/enso12/first-sky/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22help%20wanted%22).

[CONTRIBUTING.es.md](CONTRIBUTING.es.md) explica cómo agregar un diseño, una paleta o un idioma, y cómo mandar tu cambio.

## Licencia

El código tiene licencia [MIT](LICENSE). Los datos no: el catálogo de estrellas de la ESA y las figuras mayas son solo para uso no comercial, y las figuras mexicas usan la GPL 2.0. Puedes hacer carteles para ti o para regalar. Si quieres venderlos, lee antes [CREDITS.md](CREDITS.md#español). Estamos [buscando datos de estrellas](https://github.com/enso12/first-sky/issues/5) que lo permitan.
