/* First Sky · lee la lista de ciudades y busca en ella por su nombre en español o en inglés. */
(function (raiz) {
  'use strict';
  const nodo = typeof module === 'object' && module.exports,
    Idioma = nodo ? require('./idioma.js') : raiz.Idioma;

  // los datos traen la clave de cada estado de Estados Unidos, pero la gente escribe «Austin, Texas»
  const ESTADOS = Object.fromEntries(
    (
      'AL Alabama|AK Alaska|AZ Arizona|AR Arkansas|CA California|CO Colorado|CT Connecticut|DE Delaware|DC Washington DC|' +
      'FL Florida|GA Georgia|HI Hawaii|ID Idaho|IL Illinois|IN Indiana|IA Iowa|KS Kansas|KY Kentucky|LA Louisiana|ME Maine|' +
      'MD Maryland|MA Massachusetts|MI Michigan|MN Minnesota|MS Mississippi|MO Missouri|MT Montana|NE Nebraska|NV Nevada|' +
      'NH New Hampshire|NJ New Jersey|NM New Mexico|NY New York|NC North Carolina|ND North Dakota|OH Ohio|OK Oklahoma|' +
      'OR Oregon|PA Pennsylvania|RI Rhode Island|SC South Carolina|SD South Dakota|TN Tennessee|TX Texas|UT Utah|VT Vermont|' +
      'VA Virginia|WA Washington|WV West Virginia|WI Wisconsin|WY Wyoming'
    )
      .split('|')
      .map(x => [x.slice(0, 2), x.slice(3)])
  );
  const OTROS_PAISES = { GB: 'UK England Scotland Wales Inglaterra Escocia Gales', US: 'USA EUA EEUU' },
    SUELTAS = { ł: 'l', ø: 'o', đ: 'd', ð: 'd', þ: 'th', ß: 'ss', æ: 'ae', œ: 'oe', ı: 'i' };
  // sin mayúsculas, acentos ni signos, para que «St. John's» y «st johns» sean lo mismo
  const llano = s =>
    /^[a-z ]+$/i.test(s)
      ? s.toLowerCase().trim()
      : s
          .normalize('NFD')
          .replace(/[\u0300-\u036f'’.]/g, '')
          .toLowerCase()
          .replace(/[łøđðþßæœı]/g, c => SUELTAS[c])
          .replace(/[^\p{L}\p{N}]+/gu, ' ')
          .trim();

  // cada ciudad: nombre, región, país, latitud, longitud, zona y habitantes, más lo que hace falta para buscarla
  function leer(csv, zonas) {
    const donde = {};
    return csv
      .trim()
      .split('\n')
      .slice(1)
      .map(l => {
        const [nombre, region, pais, lat, lon, zona, hab, otros] = l.includes('"')
            ? l.match(/("([^"]*)"|[^,]*)(,|$)/g).map(x => x.replace(/,$/, '').replace(/^"|"$/g, ''))
            : l.split(','),
          c = { nombre, region, pais, lat: +lat, lon: +lon, zona: zonas[+zona], hab: +hab };
        c.nombres = Idioma.nombres(c).map(llano);
        c.otros = otros ? otros.split('|').map(llano) : [];
        c.donde = donde[pais + region] ??=
          ' ' +
          llano(
            [region, pais === 'US' && ESTADOS[region], Idioma.pais(pais, 'es'), Idioma.pais(pais, 'en'), OTROS_PAISES[pais]]
              .filter(Boolean)
              .join(' ')
          );
        return c;
      });
  }

  /* Hasta ocho ciudades que se llamen así. Van primero las más pobladas, con ventaja para las que se llaman exactamente
     así, luego para las que así empiezan y, con el editor en español, para las de México. */
  function buscar(lista, texto, idioma) {
    const p = llano(texto).split(' ').filter(Boolean),
      // 100 si es el nombre completo, 10 si así empieza y 1 si así empieza otra de sus palabras
      calza = (x, q) => (x === q ? 100 : x.startsWith(q) ? 10 : x.includes(' ' + q) ? 1 : 0),
      halla = (q, resto, minimo) => {
        const r = [];
        for (const c of lista) {
          if (!resto.every(w => c.donde.includes(' ' + w))) continue;
          let k = 0;
          for (const x of c.nombres) k = Math.max(k, calza(x, q));
          for (const x of c.otros) k = Math.max(k, calza(x, q) / 10);
          if (k > minimo) r.push([k * c.hab * (idioma === 'es' && c.pais === 'MX' ? 20 : 1), c]);
        }
        return r
          .sort((a, b) => b[0] - a[0])
          .slice(0, 8)
          .map(x => x[1]);
      };
    // «Austin, Texas»: las últimas palabras pueden ser su estado o su país. Si no los conocemos, basta con el nombre exacto
    for (const exacto of [false, true])
      for (let i = p.length; i > 0; i--) {
        const r = halla(p.slice(0, i).join(' '), exacto ? [] : p.slice(i), exacto ? 99 : 0);
        if (r.length) return r;
      }
    return [];
  }

  const Ciudades = { leer, buscar };
  raiz.Ciudades = Ciudades;
  if (nodo) module.exports = Ciudades;
})(typeof self !== 'undefined' ? self : globalThis);
