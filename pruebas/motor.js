/* First Sky · carga el motor en Node, sin navegador, para probarlo. */
const fs = require('fs'),
  path = require('path');
const raiz = path.join(__dirname, '..'),
  lee = f => fs.readFileSync(path.join(raiz, f)),
  json = f => JSON.parse(lee(f));
const Cielo = require('../cielo.js'),
  Letras = require('../letras.js'),
  Cartel = require('../cartel.js'),
  Salida = require('../salida.js'),
  Disenos = require('../disenos.js'),
  Carta = require('../carta.js'),
  Idioma = require('../idioma.js'),
  Ciudades = require('../ciudades.js');

const D = {
  estrellas: Cielo.leerEstrellas(String(lee('datos/estrellas.csv'))),
  constelaciones: json('datos/constelaciones.json'),
  nombres: new Map(json('datos/nombres.json')),
  fronteras: json('datos/fronteras.json'),
  viaLactea: Cielo.leerViaLactea(json('datos/vialactea.json')),
  messier: Cielo.leerMessier(String(lee('datos/messier.csv'))),
  culturas: { mexica: json('datos/cielo-mexica.json').constelaciones, maya: json('datos/cielo-maya.json').constelaciones }
};
let conTenues = false;
const letras = () => Letras.cargar(async f => lee(f), Object.keys(Letras.LETRAS));

// q lleva fecha, hora y lugar: puede ser el diseño completo o su segundo cielo
function momento(q) {
  const { zona, lat, lon } = q.lugar,
    { utc } = Cielo.aUTC(q.fecha, Cartel.horaUsada(q), zona);
  return { S: Cielo.calcular(D.estrellas, utc, lat, lon), q, utc, dia: Cielo.dia(q.fecha, zona, lat, lon) };
}

function componer(d, imagenes = {}, qr = null) {
  if (d.magnitud > 6.5 && !conTenues) {
    D.estrellas = Cielo.leerEstrellas(String(lee('datos/estrellas.csv')), String(lee('datos/estrellas-tenues.csv')));
    conTenues = true;
  }
  const cielos = d.dos.on ? [momento(d), momento(d.dos)] : [momento(d)];
  return Cartel.componer(d, { ...D, qr }, cielos, imagenes);
}

module.exports = {
  raiz,
  lee,
  json,
  letras,
  momento,
  componer,
  D,
  Cielo,
  Letras,
  Cartel,
  Salida,
  Disenos,
  Carta,
  Idioma,
  Ciudades
};
