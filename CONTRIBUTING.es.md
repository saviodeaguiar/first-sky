# Cómo colaborar en Primer Cielo

Las ideas, las correcciones, los diseños, las traducciones y el código son bienvenidos, en español o en inglés. [Read this in English](CONTRIBUTING.md).

## Sin escribir código

Solo necesitas una cuenta de GitHub. Los formularios están en inglés, pero puedes contestar en español.

- **[Propón una idea](https://github.com/enso12/first-sky/issues/new?template=1-idea.yml).** Cuenta qué querías hacer y qué te lo impidió.
- **[Comparte un diseño](https://github.com/enso12/first-sky/issues/new?template=2-design.yml).** Hazlo en el [editor](https://enso12.github.io/first-sky/), entra a **Guardar** y toca **Copiar código**. El código también lleva la fecha, el lugar y los textos, así que usa datos inventados.
- **[Avisa si el cielo está mal](https://github.com/enso12/first-sky/issues/new?template=3-sky.yml).** Manda la fecha, la hora, el lugar y con qué lo comparaste.
- **[Avisa de un error](https://github.com/enso12/first-sky/issues/new?template=4-problem.yml).** Algo que no funciona, se lee mal o se imprime mal.

## Prepáralo en tu computadora

Necesitas [Git](https://git-scm.com) y [Node](https://nodejs.org) 18 o más nuevo. No hay nada que instalar ni que compilar.

```sh
git clone https://github.com/enso12/first-sky.git
cd first-sky
npm start
```

Abre <http://localhost:8000> y recarga la página después de cada cambio. `npm test` tarda menos de un minuto.

## Por dónde empezar

Los issues con la etiqueta [good first issue](https://github.com/enso12/first-sky/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22good%20first%20issue%22) son chicos y dicen qué archivo cambiar. Los de [help wanted](https://github.com/enso12/first-sky/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22help%20wanted%22) son más grandes. Deja un comentario antes de empezar para que dos personas no hagan lo mismo. Si quieres hacer un cambio grande que todavía no tiene issue, abre uno antes para platicarlo.

## Cambios comunes

### Agregar un diseño

1. Hazlo en el editor, entra a **Guardar** y toca **Copiar código**.
2. Corre `npm run design -- PC2.xxxx` con tu código. Te da la entrada que necesitas.
3. Pégala en `DISENOS`, en `disenos.js`, junto a los diseños de su grupo. Cámbiale el id y el nombre.
4. Agrega el nombre en inglés a `textos-en.json`.
5. Corre `npm test`. Acomoda el diseño en seis hojas, con textos cortos y largos, y te avisa si algo se encima.

Un diseño solo cambia cómo se ve el cartel. Nunca toca la fecha, el lugar, los textos ni las estrellas.

### Agregar una paleta

Agrega un renglón a `PALETAS`, en `disenos.js`, con cinco colores: papel, cielo, estrellas, tinta y acento. El nombre va ahí en español y en `textos-en.json` en inglés.

### Agregar un idioma al cartel

En `idioma.js`, agrega tu idioma a `V`, `LUZ` y `CRED`, a partir del bloque en español de cada uno. El nombre del idioma también va en `textos-en.json`. `npm test` te avisa si falta alguna palabra.

Por ahora, las tipografías solo tienen las letras de Europa occidental. El catalán, el neerlandés o el sueco funcionan; el polaco, el checo o el turco necesitan primero [más letras](https://github.com/enso12/first-sky/issues/4).

### Corregir una traducción

Los textos del editor están en `textos-en.json`: a la izquierda en español y a la derecha en inglés. Las palabras del cartel están en `idioma.js`, igual que las ciudades que cambian de nombre entre el inglés y el español, en `CIUDADES`.

## El cielo no se inventa

- Las posiciones salen de catálogos y modelos publicados. Cualquier cambio a `cielo.js` tiene que pasar la comparación con NASA JPL y Astropy de `pruebas/cielo.test.js`.
- Los datos nuevos necesitan una fuente que cualquiera pueda revisar y una licencia que permita compartirlos. Agrega las dos a [CREDITS.md](CREDITS.md#español).
- Los cometas, las siluetas y los demás adornos son dibujos, y el editor lo dice.

## Cómo está escrito el código

Es JavaScript sin dependencias. El formato es el de [Prettier](https://prettier.io): corre `npx prettier --write` en los archivos que cambies. Los nombres de archivos, funciones y variables están en español; déjalos así para que el código sea parejo.

El [README](README.es.md#cómo-está-hecho) dice qué hace cada archivo.

## Manda tu cambio

1. Haz un fork del repositorio y crea una rama.
2. Deja cada pull request en una sola cosa. Los chicos se revisan más fácil.
3. Corre `npm test`.
4. Abre el pull request. Si algo se ve distinto, agrega una imagen.

GitHub corre las pruebas en cada pull request. Primer Cielo es un proyecto de una sola persona, así que la respuesta puede tardar unos días.

Tú respondes por lo que mandas, sin importar con qué herramientas lo hiciste: léelo, pruébalo y ten claro cómo funciona.

Al mandar un cambio aceptas compartirlo con la [licencia MIT](LICENSE) y seguir el [código de conducta](CODE_OF_CONDUCT.md), que también está [en español](https://www.contributor-covenant.org/es/version/2/1/code_of_conduct/).
