/* Las ciudades se encuentran por su nombre en español y en inglés, y el cartel las escribe en su idioma. */
const { test } = require('node:test'),
  assert = require('node:assert/strict');
const { json, lee, Ciudades, Idioma } = require('./motor.js');

const lista = Ciudades.leer(String(lee('datos/ciudades.csv')), json('datos/zonas.json')),
  // la primera sugerencia, como la lee la persona
  primera = (texto, idioma) => {
    const [c] = Ciudades.buscar(lista, texto, idioma);
    return c && [Idioma.ciudad(c, idioma), Idioma.region(c), c.pais].filter(Boolean).join(', ');
  };

test('las grandes ciudades salen primero en los dos idiomas', () => {
  const casos = {
    en: {
      London: 'London, GB',
      'new york': 'New York, NY, US',
      Tokyo: 'Tokyo, JP',
      Rome: 'Rome, IT',
      Beijing: 'Beijing, CN',
      Sydney: 'Sydney, AU',
      Cologne: 'Cologne, DE',
      Venice: 'Venice, IT',
      Berlin: 'Berlin, DE',
      'Los Angeles': 'Los Angeles, CA, US',
      'San Francisco': 'San Francisco, CA, US',
      'Mexico City': 'Mexico City, MX',
      Guadalajara: 'Guadalajara, Jalisco, MX'
    },
    es: {
      Londres: 'Londres, GB',
      'nueva york': 'Nueva York, NY, US',
      Pekín: 'Pekín, CN',
      'La Haya': 'La Haya, NL',
      'Ciudad de Panamá': 'Ciudad de Panamá, PA',
      CDMX: 'Ciudad de México, MX',
      merida: 'Mérida, Yucatán, MX',
      León: 'León, Guanajuato, MX',
      Toluca: 'Toluca, Estado de México, MX'
    }
  };
  for (const [idioma, c] of Object.entries(casos))
    for (const [texto, espera] of Object.entries(c)) assert.equal(primera(texto, idioma), espera);
});

test('se puede escribir el estado o el país, y no importan los acentos ni los signos', () => {
  for (const [texto, espera] of [
    ['Austin, Texas', 'Austin, TX, US'],
    ['paris tx', 'Paris, TX, US'],
    ['Paris, France', 'Paris, FR'],
    ['London, UK', 'London, GB'],
    ['Perth, Western Australia', 'Perth, AU'],
    ['Toluca, Mexico', 'Toluca, Estado de México, MX'],
    ['st johns', "St. John's, CA"],
    ['winston salem', 'Winston-Salem, NC, US'],
    ['Wroclaw', 'Wrocław, PL'],
    ['München', 'Munich, DE']
  ])
    assert.equal(primera(texto, 'en'), espera);
  assert.equal(primera('Guadalajara, España', 'es'), 'Guadalajara, ES');
  assert.deepEqual(Ciudades.buscar(lista, 'zzyzx', 'en'), []);
  assert.deepEqual(Ciudades.buscar(lista, ' , ', 'en'), []);
});

test('cada nombre de CIUDADES corresponde a una ciudad de los datos', () => {
  for (const [pais, ciudades] of Object.entries(Idioma.CIUDADES))
    for (const nombres of ciudades) {
      assert.ok(nombres.length > 1 && nombres.every(Boolean), `${pais}, ${nombres}`);
      assert.ok(
        lista.some(c => c.pais === pais && nombres.includes(c.nombre)),
        `${pais}, ${nombres}`
      );
    }
});

test('el lugar se escribe en el idioma del cartel', () => {
  const londres = { nombre: 'Londres', region: '', pais: 'GB' },
    mexico = { nombre: 'Ciudad de México', region: 'Ciudad de México', pais: 'MX' };
  assert.equal(Idioma.lugar(londres, 'en'), 'London, United Kingdom');
  assert.equal(Idioma.lugar(londres, 'es'), 'Londres, Reino Unido');
  assert.equal(Idioma.lugar(mexico, 'en'), 'Mexico City, Mexico');
  assert.equal(Idioma.lugar(mexico, 'es'), 'Ciudad de México');
  assert.equal(Idioma.lugar({ nombre: 'Paris', region: 'TX', pais: 'US' }, 'es'), 'Paris, TX, Estados Unidos');
});
