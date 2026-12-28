/* Los textos: el editor completo está en inglés y el cartel tiene todas sus palabras en todos sus idiomas. */
const { test } = require('node:test'),
  assert = require('node:assert/strict');
const { json, lee, D, Disenos, Idioma, Letras } = require('./motor.js');

const EN = json('textos-en.json');
// se escriben igual en los dos idiomas: tipografías, medidas, ejemplos de formato y algunas palabras
const IGUALES = [...Object.keys(Letras.LETRAS), ...'Talavera Mango Jade Mexica Maya Natural Material JPG PNG'.split(' ')],
  esMedida = t => /^[\d ×]+cm$|^[AB]\d$|^[\d°'" .]+N$|^[XVIM ·]+$/.test(t);

test('todos los textos del editor tienen su versión en inglés', () => {
  const usados = new Set();
  // paneles.js arma los controles en el navegador; aquí se le presta lo mínimo para que diga qué textos usa
  globalThis.self = globalThis;
  globalThis.document = { documentElement: { lang: 'es' } };
  for (const f of ['trazos', 'letras', 'idioma', 'cartel', 'disenos', 'carta', 'pared', 'paneles']) {
    const m = require(`../${f}.js`);
    if (f !== 'paneles') globalThis[f[0].toUpperCase() + f.slice(1)] = m;
  }
  globalThis.Paneles(t => (usados.add(t), t), { constelaciones: D.constelaciones });
  globalThis.Paneles.TABS.forEach(t => usados.add(t[1]));
  for (const { nombre, grupo } of Disenos.DISENOS) usados.add(nombre).add(grupo);
  for (const [, t] of String(lee('editor.js')).matchAll(/\bT\(\s*'((?:[^'\\]|\\.)*)'/g)) usados.add(t.replace(/\\'/g, "'"));
  const faltan = [...usados].filter(t => /[a-z]/i.test(t) && !(t in EN) && !IGUALES.includes(t) && !esMedida(t));
  assert.ok(usados.size > 350);
  assert.deepEqual(faltan, []);
});

test('en inglés no queda ningún nombre de ciudad o de constelación en español', () => {
  const controles = (lang, T) => {
      globalThis.document = { documentElement: { lang } };
      return Object.values(globalThis.Paneles(T, D)).join(' ');
    },
    es = controles('es', t => t),
    en = controles('en', t => EN[t] ?? t),
    trae = (html, nombre) => html.includes(`>${nombre}<`) || html.includes(`>${nombre},`),
    // los que cambian de un idioma a otro, entre los que aparecen en los controles
    pares = [...D.constelaciones.map(c => [c.la, c.es]), ...Object.values(Idioma.CIUDADES).flat()].filter(
      ([ingles, nuestro]) => ingles !== nuestro && trae(es, nuestro)
    );
  assert.ok(pares.length > 40);
  for (const [ingles, nuestro] of pares) {
    assert.ok(trae(en, ingles), ingles);
    assert.ok(!trae(en, nuestro), nuestro);
  }
});

test('las traducciones conservan los huecos {0}, {1} donde van los datos', () => {
  const huecos = t => (t.match(/\{\d\}/g) || []).sort().join('');
  for (const [es, en] of Object.entries(EN)) assert.equal(huecos(en), huecos(es), es);
});

test('el cartel tiene las mismas palabras en todos sus idiomas', () => {
  const cuantas = i =>
      Object.fromEntries(Object.entries(Idioma.voz(i)).map(([k, v]) => [k, [].concat(v).filter(Boolean).length])),
    luz = i => Idioma.luz(i, 'Vega', 25, new Date(Date.UTC(2090, 0)));
  assert.ok(Idioma.IDIOMAS.length >= 6);
  for (const i of Idioma.IDIOMAS) {
    assert.deepEqual(cuantas(i), cuantas('es'), i);
    if (i === 'es') continue; // si falta uno de estos textos, el cartel lo escribe en español
    assert.notEqual(luz(i), luz('es'), `LUZ, ${i}`);
    for (const c of ['iau', 'mexica', 'maya']) assert.notEqual(Idioma.creditos(i, c), Idioma.creditos('es', c), `CRED, ${i}`);
  }
});

test('el editor abre en el idioma del enlace, en el elegido o en el primero del navegador que tenemos', () => {
  const abre = (navegador, enlace = null, elegido = '') => Idioma.delEditor(enlace, elegido, navegador);
  assert.equal(abre(['es-MX', 'es', 'en-US']), 'es');
  assert.equal(abre(['en-US', 'en', 'es-MX']), 'en');
  assert.equal(abre(['de-DE', 'de', 'es']), 'es');
  assert.equal(abre(['fr-FR', 'fr']), 'en');
  assert.equal(abre([]), 'en');
  assert.equal(abre(['es-MX'], null, 'en'), 'en');
  assert.equal(abre(['es-MX'], 'en', 'es'), 'en');
  assert.equal(abre(['es-MX'], 'xx'), 'es');
});

test('el cartel de ejemplo cambia de idioma con el editor y los textos propios no', () => {
  const { nuevo, traducir } = Disenos,
    es = nuevo('es'),
    en = nuevo('en');
  assert.notEqual(en.textos.titulo, es.textos.titulo);
  assert.deepEqual(traducir(es, 'en'), en);
  assert.deepEqual(traducir(en, 'es'), es);
  assert.deepEqual(traducir(en, 'en'), en);
  const suyo = nuevo('es');
  suyo.textos.titulo = 'El cielo de Ana';
  assert.deepEqual(traducir(suyo, 'en'), suyo);
  // si solo escribió los nombres y la fecha, eso se conserva y lo demás cambia
  const aMedias = { ...es, fecha: '1999-12-31', textos: { ...es.textos, nombres: 'Ana' } };
  assert.deepEqual(traducir(aMedias, 'en'), { ...en, fecha: '1999-12-31', textos: { ...en.textos, nombres: 'Ana' } });
});

test('las fechas, las horas y las coordenadas se escriben como en cada idioma', () => {
  assert.equal(Idioma.fecha('2004-04-25', 'larga', 'es'), '25 de abril de 2004');
  assert.equal(Idioma.fecha('2004-04-25', 'larga', 'en'), 'April 25, 2004');
  assert.equal(Idioma.fecha('2004-04-25', 'diagonal', 'en'), '04/25/2004');
  assert.equal(Idioma.fecha('2004-04-25', 'romana', 'es'), 'XXV · IV · MMIV');
  assert.equal(Idioma.hora('21:00', 'auto', 'fr'), '21:00');
  assert.equal(Idioma.hora('00:05', '12', 'en'), '12:05\u00a0AM');
  assert.deepEqual(Idioma.coord(19.4326, -99.1332, 'decimal', 'es'), ['19.4326°\u00a0N', '99.1332°\u00a0O']);
  assert.equal(Idioma.lista(['Venus', 'Júpiter'], 'es'), 'Venus y Júpiter');
});
