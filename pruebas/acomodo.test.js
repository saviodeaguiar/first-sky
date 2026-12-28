/* Los 30 diseños en hojas grandes, chicas, largas y anchas, con mucho y con poco contenido:
   ningún bloque se encima con otro, tapa el cielo ni se sale de la hoja. */
const { test, before } = require('node:test'),
  assert = require('node:assert/strict');
const { letras, componer, Disenos } = require('./motor.js');

const foto = { ancho: 1200, alto: 1500, pw: 1200, ph: 1500, url: 'data:,' },
  qr = { n: 33, m: Array.from({ length: 33 * 33 }, (_, i) => ((i * 7919) % 13 < 6 ? 1 : 0)) };
const CONTENIDO = {
  normal: {},
  lleno: {
    textos: {
      titulo: 'La noche en que María Fernanda llegó al mundo',
      nombres: 'María Fernanda Villaseñor Domínguez',
      frase:
        'Miles de estrellas estaban encendidas allá afuera y la única que faltaba, la que iba a cambiarlo todo, acababa de llegar a esta casa con los ojos bien abiertos.',
      firma: 'Con todo mi amor, para siempre, Alejandro'
    },
    imagenes: { foto, imagen: { ...foto, ancho: 640, alto: 160 } },
    qr
  },
  corto: { textos: { titulo: 'Ana', nombres: '', frase: '', firma: '' }, imagenes: { foto } }
};
const HOJAS = [
  { hoja: '50x70' },
  { hoja: '10x15' },
  { hoja: 'carta' },
  { hoja: '60x90', horizontal: true },
  { hoja: 'celular' },
  { hoja: 'cuadro' },
  { hoja: 'libre', medida: [300, 900] }
];

const encima = (a, b) => [0, 1].map(k => Math.min(a[k] + a[k + 2], b[k] + b[k + 2]) - Math.max(a[k], b[k]));
function problemas(d, c) {
  const P = [],
    bloques = c.grupos.filter(g => g.bloque),
    margen = (0.6 * Math.min(c.W, c.H)) / 100;
  bloques.forEach((b, i) => {
    const [x, y, w, h] = b.caja;
    if (x < -margen || y < -margen || x + w > c.W + margen || y + h > c.H + margen) P.push(b.id + ' se sale de la hoja');
    for (const otro of bloques.slice(i + 1)) {
      const firma = d.acomodo === 'lateral' && [b.id, otro.id].includes('firma');
      if (encima(b.caja, otro.caja).every(q => q > (firma ? 0 : margen))) P.push(`${b.id} encima de ${otro.id}`);
    }
    if (d.forma === 'pliego' || d.acomodo === 'cartelera') return; // ahí el texto va sobre el cielo a propósito
    for (const { geo } of c.mapas) {
      let dentro = 0;
      for (let q = 1; q < 6; q++) for (let r = 1; r < 4; r++) if (geo.dentro([x + (w * q) / 6, y + (h * r) / 4])) dentro++;
      if (dentro > 1) P.push(b.id + ' tapa el cielo');
    }
  });
  if (c.faltan.length) P.push('la letra no tiene ' + c.faltan.join(''));
  return P;
}

before(letras);
for (const [id, nombre] of Disenos.DISENOS.map(q => [q.id, q.nombre]))
  test(`${nombre}: todo cabe y nada se encima`, () => {
    for (const hoja of HOJAS)
      for (const [cuanto, { textos, imagenes, qr }] of Object.entries(CONTENIDO)) {
        const d = Object.assign(Disenos.aplicar(Disenos.nuevo(), id), hoja);
        Object.assign(d.textos, textos);
        if (qr) d.cancion = { url: 'https://example.com', titulo: 'Nuestra canción', artista: 'La de siempre' };
        assert.deepEqual(problemas(d, componer(d, imagenes, qr)), [], `${hoja.hoja}, contenido ${cuanto}`);
      }
  });
