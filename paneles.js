/* First Sky · el contenido de cada pestaña del editor. Solo arma HTML: data-k dice qué dato del diseño cambia cada control
   y data-si, cuándo se muestra. T traduce los textos de la interfaz. */
(function (raiz) {
  'use strict';
  const { mez } = raiz.Trazos,
    esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'),
    idDe = k => 'i-' + k.replace(/\./g, '-');

  function Paneles(T, D) {
    // D: constelaciones para la lista
    const si = q => (q ? ` data-si="${q}"` : '');
    const sw = (k, t, q) =>
      `<label class="s"${si(q)}><span>${T(t)}</span><input type="checkbox" id="${idDe(k)}" data-k="${k}"></label>`;
    const rg = (k, t, a, b, p, q, sal) =>
      `<label class="c"${si(q)}><span>${T(t)}${sal ? ` <output data-de="${k}"></output>` : ''}</span><input type="range" id="${idDe(k)}" data-k="${k}" min="${a}" max="${b}" step="${p}"></label>`;
    const tx = (k, t, m, ph = '', q) =>
      `<label class="c"${si(q)}><span>${T(t)}</span><input id="${idDe(k)}" data-k="${k}" maxlength="${m}" autocomplete="off"${ph ? ` placeholder="${esc(T(ph))}"` : ''}></label>`;
    const op = (k, t, L, cls = '', q) =>
      `<fieldset${si(q)}><legend>${T(t)}</legend><div class="g ${cls}">${L.map(([v, h, st, cond]) => `<label${si(cond)}><input type="radio" name="${idDe(k)}" data-k="${k}" value="${esc(v)}"><span${st ? ` style="${st}"` : ''}>${/^</.test(h) ? h : T(h)}</span></label>`).join('')}</div></fieldset>`;
    const sel = (k, t, L, q) =>
      `<label class="c"${si(q)}><span>${T(t)}</span><select id="${idDe(k)}" data-k="${k}">${L.map(([v, n]) => `<option value="${esc(v)}">${T(n)}</option>`).join('')}</select></label>`;
    const co = (k, t, q) => `<label${si(q)}>${T(t)}<input type="color" id="${idDe(k)}" data-k="${k}"></label>`;
    const mas = (t, h, q, id) =>
        `<details class="mas"${id ? ` id="${id}"` : ''}${si(q)}><summary>${T(t)}</summary><div>${h}</div></details>`,
      h2 = t => `<h2>${T(t)}</h2>`,
      n = (t, id, q) => `<p class="n"${id ? ` id="${id}"` : ''}${si(q)}>${T(t)}</p>`,
      b = (id, t, c = '', q) => `<button type="button" class="b ${c}" id="${id}"${si(q)}>${T(t)}</button>`,
      g = (...x) => `<div class="g">${x.join('')}</div>`,
      l = (...x) => `<div class="l">${x.join('')}</div>`,
      dos = (...x) => `<div class="dos">${x.join('')}</div>`;

    // dibujos chicos de las opciones
    const hoja = '#FBE8DE',
      fig = '#8C5A7E',
      ic = s => `<svg viewBox="0 0 46 52" aria-hidden="true">${s}</svg>`,
      F = {
        circulo: 'M23 7a13 13 0 1 0 0 26 13 13 0 1 0 0-26',
        ventana: 'M11 34V19a12 12 0 0 1 24 0v15Z',
        pliego: 'M4 1h38v33H4Z',
        domo: 'M9 32a14 14 0 0 1 28 0Z',
        corazon: 'M23 35C17 31 9 25 9 17a7 7 0 0 1 14-2 7 7 0 0 1 14 2c0 8-8 14-14 18Z',
        cuadro: 'M10 8h26v26H10Z',
        redondeado: 'M14 8h18q4 0 4 4v18q0 4-4 4H14q-4 0-4-4V12q0-4 4-4Z',
        hexagono: 'M23 6l12 7v14l-12 7-12-7V13Z',
        ovalo: 'M23 5a10 15 0 1 0 0 30 10 15 0 1 0 0-30',
        medallon:
          [...Array(12)]
            .map((_, i) => {
              const a = (i * Math.PI) / 6;
              return `M${(23 + 11 * Math.sin(a)).toFixed(1)} ${(20 - 11 * Math.cos(a)).toFixed(1)}m-3.6 0a3.6 3.6 0 1 0 7.2 0 3.6 3.6 0 1 0-7.2 0`;
            })
            .join('') + 'M23 9a11 11 0 1 0 0 22 11 11 0 1 0 0-22'
      };
    const fondo = `<rect x="4" y="1" width="38" height="50" fill="${hoja}"/>`,
      forma = (k, t) => [k, ic(fondo + `<path d="${F[k]}" fill="${fig}"/>`) + T(t)],
      R = (x, y, w, h, f = fig) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`,
      C = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fig}"/>`,
      ln = (x, y, w, a = 2.4) => R(x, y, w, a, '#B98AA8');
    const ACO = {
        abajo: C(23, 18, 12) + ln(9, 35, 22, 4) + ln(9, 42, 16),
        arriba: ln(12, 5, 22, 4) + C(23, 25, 11) + ln(13, 40, 20) + ln(16, 45, 14),
        cartelera: ln(15, 5, 16) + C(23, 20, 11) + ln(9, 34, 28, 6) + ln(13, 44, 20),
        lateral: R(8, 5, 4.5, 28, '#B98AA8') + C(27, 19, 11.5) + ln(16, 35, 18) + ln(16, 41, 22)
      },
      DOB = {
        escalera: C(17, 13, 8.5) + C(29, 26, 8.5) + ln(9, 40, 22, 4),
        lado: ln(12, 6, 22, 3.6) + C(15, 22, 7.6) + C(31, 22, 7.6) + ln(9, 34, 12) + ln(25, 34, 12),
        orbita: C(20, 17, 12) + `<circle cx="32" cy="27" r="7.6" fill="${hoja}"/>` + C(32, 27, 6) + ln(9, 40, 22, 4),
        union:
          C(17, 18, 9.5) +
          `<circle cx="29" cy="18" r="9.5" fill="#B98AA8" opacity=".85"/>` +
          ln(9, 34, 10) +
          ln(27, 34, 10) +
          ln(12, 41, 22, 4)
      };
    const mini = c =>
      `<svg viewBox="0 0 46 52" aria-hidden="true"><rect x="4" y="1" width="38" height="50" fill="${c.papel}"/><circle cx="23" cy="20" r="14" fill="${c.cielo}" stroke="${c.tinta}" stroke-width=".8"/><path d="m16 22 6-7 8 4" fill="none" stroke="${c.estrella}"/><circle cx="16" cy="22" r="1.5" fill="${c.estrella}"/><circle cx="22" cy="15" r="2" fill="${c.estrella}"/><circle cx="30" cy="19" r="2.6" fill="${c.acento}"/><path d="M10 41h18M10 45h11" stroke="${c.tinta}" stroke-width="2"/></svg>`;
    const { FORMAS, MARCOS, ORLAS, DATOS, TITULARES, TEXTOS, HOJAS } = raiz.Cartel,
      { PALETAS } = raiz.Disenos,
      { FECHAS, voz, IDIOMAS, fecha, ciudad } = raiz.Idioma,
      lengua = raiz.document.documentElement.lang === 'en' ? 'en' : 'es',
      // en inglés, las constelaciones van con su nombre oficial en latín
      suNombre = lengua === 'es' ? 'es' : 'la',
      lasConstelaciones = [...(D.constelaciones || [])].sort((a, b) => a[suNombre].localeCompare(b[suNombre], lengua)),
      propia = raiz.Letras.PROPIA;

    const momento = i => {
      const p = i === 2 ? 'dos.' : '';
      return `<section class="momento" data-n="${i}"${i === 2 ? si('dos') : ''}>
      <h2${i === 1 ? si('dos') : ''}>${T(i === 1 ? 'Primer cielo' : 'Segundo cielo')}</h2>${tx('dos.pie' + i, 'Título de este cielo', 60, '', 'dos')}
      ${dos(`<label class="c"><span>${T('Fecha')}</span><input type="date" id="fecha${i}" data-k="${p}fecha" min="1900-01-01" max="2100-12-31"></label>`, `<label class="c"><span>${T('Hora local')}</span><input type="time" id="hora${i}" data-k="${p}hora"></label>`)}
      ${sw(p + 'sinHora', 'No sé la hora. Usar las 10 de la noche y no imprimirla')}
      <div class="c"><label for="ciudad${i}" class="n">${T('Ciudad o pueblo')}</label><input id="ciudad${i}" class="ciudad" role="combobox" aria-expanded="false" aria-controls="sug${i}" aria-autocomplete="list" autocomplete="off" spellcheck="false" placeholder="${esc(T('Escribe para buscar'))}"><ul class="sug" id="sug${i}" role="listbox" hidden></ul><p class="n" id="zona-t${i}"></p></div>
      ${mas('Usar un lugar exacto', `${n('Sirve para marcar el hospital o la casa. Pega un enlace de Google Maps o unas coordenadas.')}<label class="c"><span>${T('Enlace o coordenadas')}</span><input id="pega${i}" class="pega" autocomplete="off" placeholder="19.4326, -99.1332"></label>${dos(`<label class="c"><span>${T('Latitud')}</span><input id="lat${i}" class="lat" inputmode="text" autocomplete="off"></label>`, `<label class="c"><span>${T('Longitud')}</span><input id="lon${i}" class="lon" inputmode="text" autocomplete="off"></label>`)}<label class="c"><span>${T('Zona horaria')}</span><select id="zona${i}" class="zona"></select></label>`, '', 'exacto' + i)}
      ${g(b('ahora' + i, 'Usar este momento', 'ahora'), b('aqui' + i, 'Usar mi ubicación', 'aqui', 'fuera'))}</section>`;
    };

    const P = {};
    P.momento =
      `<p class="av" id="ejemplo">${T('La fecha y la ciudad son de ejemplo. Pon las suyas.')}</p>` +
      op('dos.on', 'Cuántos cielos', [
        ['false', 'Un cielo'],
        ['true', 'Dos cielos']
      ]) +
      momento(1) +
      `<section class="dia"><h2>${T('Mueve la hora')}</h2><div class="franja"><div id="luz-dia"></div><input type="range" id="reloj" min="0" max="1435" step="5" aria-label="${esc(T('Hora del día'))}"></div><div class="horas"><span>0</span><span>6</span><span>12</span><span>18</span><span>24</span></div><p class="n" id="reloj-t"></p></section>` +
      `<section><h2>${T('Lo que había en el cielo')}</h2><ul id="hubo"></ul>${b('de-noche', 'Usar la noche de ese día')}</section>` +
      momento(2) +
      mas(
        'Noches famosas para probar',
        n('Cambia la fecha, la hora y el lugar. Tus textos se quedan igual.') +
          `<div class="ideas">${raiz.Paneles.NOCHES.map(([t, f, h, l], i) => `<button type="button" data-noche="${i}">${T(t)}<small>${esc(ciudad(l, lengua))}, ${fecha(f, 'larga', lengua)}</small></button>`).join('')}</div>`
      );

    P.disenos =
      n('Todos muestran tu cielo. Al cambiar de diseño, tus textos se quedan igual.') +
      `<div class="g fichas" id="grupos"></div><div id="galeria"></div>` +
      g(b('sorpresa', 'Sorpréndeme'));

    const fam = (L, p = '') => [
      ...L.map(x => [x, x, `font-family:'${x}'${p}`]),
      [propia, propia, `font-family:'${propia}'${p}`, 'tuLetra']
    ];
    P.textos =
      tx('textos.titulo', 'Título', 80) +
      tx('textos.nombres', 'Nombres', 80, 'Opcional') +
      `<label class="c"><span>${T('Frase')}</span><textarea id="i-textos-frase" data-k="textos.frase" rows="3" maxlength="400"></textarea></label><div class="ideas" id="ideas" aria-label="${esc(T('Ideas de frases'))}"></div>` +
      tx('textos.firma', 'Firma o dedicatoria', 90, 'Opcional') +
      `<p class="av" id="faltan" hidden></p><ul id="libres"></ul>` +
      g(b('mas-texto', 'Agregar otro texto')) +
      mas(
        'Lugar, fecha y formatos',
        dos(tx('textos.lugar', 'Línea del lugar', 90), tx('textos.fecha', 'Línea de la fecha', 90)) +
          n('Si dejas vacías estas dos líneas, se escriben solas. Cambiarlas no mueve las estrellas.') +
          sel(
            'idioma',
            'Idioma del cartel',
            IDIOMAS.map(i => [i, voz(i).nombre])
          ) +
          sel('formatoFecha', 'Fecha', FECHAS) +
          dos(
            sel('reloj', 'Hora', [
              ['auto', 'La del idioma'],
              ['12', '9:00 p. m.'],
              ['24', '21:00']
            ]),
            sel('formatoCoord', 'Coordenadas', [
              ['decimal', '19.4326° N'],
              ['gms', '19° 25\' 57" N']
            ])
          ) +
          op('datosComo', 'Los datos van en', DATOS)
      ) +
      mas(
        'Qué se muestra',
        l(
          sw('ver.titulo', 'Título'),
          sw('ver.nombres', 'Nombres'),
          sw('ver.frase', 'Frase'),
          sw('ver.datos', 'Lugar y fecha'),
          sw('ver.hora', 'Hora'),
          sw('ver.coords', 'Coordenadas'),
          sw('ver.planetas', 'Lista de planetas'),
          sw('ver.firma', 'Firma'),
          sw('ver.creditos', 'Créditos de los datos')
        )
      ) +
      op('letraTitulo', 'Letra del título', fam(TITULARES), 'letras') +
      op('letraTexto', 'Letra de los demás textos', fam(TEXTOS, ';font-size:17px'), 'letras') +
      `<p class="av" id="sin-letra" hidden>${T('Este diseño usa una letra tuya que no está en este aparato. Súbela otra vez.')}</p><input type="file" id="archivo-letra" accept=".ttf,.otf,.woff,font/ttf,font/otf,font/woff" hidden>` +
      g(b('subir-letra', 'Usar mi propia letra')) +
      n('Acepta archivos .ttf, .otf y .woff. Se quedan en este aparato.') +
      op('alinea', 'Alineación', [
        ['izquierda', 'Izquierda'],
        ['centro', 'Centro'],
        ['derecha', 'Derecha']
      ]) +
      mas(
        'Ajustes finos de letra',
        rg('tipo.tamTitulo', 'Tamaño del título', 0.5, 1.8, 0.02) +
          rg('tipo.tamTexto', 'Tamaño de los textos', 0.7, 1.7, 0.02) +
          rg('tipo.espTitulo', 'Espacio entre letras del título', 0, 0.4, 0.01) +
          rg('tipo.espTexto', 'Espacio entre letras de los textos', 0, 0.2, 0.01) +
          rg('tipo.intTexto', 'Espacio entre renglones', 0.85, 1.6, 0.05) +
          l(
            sw('tipo.mayTitulo', 'Título en mayúsculas'),
            sw('tipo.mayNombres', 'Nombres en mayúsculas'),
            sw('tipo.mayTexto', 'Datos en mayúsculas')
          ) +
          sel('letraNombres', 'Letra de los nombres', [['', 'La del título'], ...TITULARES.map(x => [x, x]), [propia, propia]])
      );

    P.estilo =
      op(
        'paleta',
        'Colores',
        Object.entries(PALETAS).map(([k, [nom, c]]) => [k, mini(c) + T(nom)]),
        'cuadros'
      ) +
      `<div class="col">${co('colores.papel', 'Papel')}${co('colores.cielo', 'Cielo')}${co('colores.estrella', 'Estrellas')}${co('colores.tinta', 'Textos')}${co('colores.acento', 'Acento')}</div><p class="av" id="contraste" hidden></p>` +
      op('grad.tipo', 'Degradado del cielo', [
        ['no', 'Sin degradado'],
        ['vertical', 'De arriba a abajo'],
        ['radial', 'Del centro a la orilla'],
        ['diagonal', 'En diagonal'],
        ['hora', 'El de esa hora']
      ]) +
      `<div class="col"${si('grad')}>${co('grad.c2', 'Abajo u orilla')}</div>` +
      n('Los colores salen de la altura del Sol en ese momento.', '', 'gradHora') +
      op(
        'forma',
        'Forma del cielo',
        FORMAS.map(([k, t]) => forma(k, t)),
        'cuadros'
      ) +
      sel(
        'mirada',
        'Mirando hacia',
        [
          ['auto', 'Donde se vea más'],
          ['cenit', 'Hacia arriba'],
          ...['Norte', 'Noreste', 'Este', 'Sureste', 'Sur', 'Suroeste', 'Oeste', 'Noroeste'].map((x, i) => [String(i * 45), x])
        ],
        'mira'
      ) +
      rg('tamCielo', 'Tamaño del cielo', 0.6, 1, 0.01) +
      op(
        'acomodo',
        'Acomodo',
        raiz.Cartel.ACOMODOS.map(([k, t]) => [k, ic(fondo + ACO[k]) + T(t)]),
        'cuadros',
        'uno'
      ) +
      op(
        'dos.acomodo',
        'Acomodo de los dos cielos',
        raiz.Cartel.DOBLES.map(([k, t]) => [k, ic(fondo + DOB[k]) + T(t)]),
        'cuadros',
        'dos'
      ) +
      op('orla', 'Borde del cielo', ORLAS) +
      op('marco', 'Marco de la hoja', MARCOS) +
      mas(
        'Adornos',
        n('Son dibujos, no datos. El cielo sigue siendo el real.') +
          op('adornos.silueta', 'Silueta en el horizonte', [
            ['no', 'Sin silueta'],
            ['montes', 'Montañas'],
            ['volcanes', 'Popo e Izta'],
            ['bosque', 'Bosque'],
            ['ciudad', 'Ciudad'],
            ['desierto', 'Nopales']
          ]) +
          sw('adornos.cometa', 'Cometa') +
          `<div class="sub"${si('cometa')}>${tx('adornos.cn', 'Nombre del cometa', 30, 'Opcional')}${dos(rg('adornos.cx', 'A los lados', 0, 1, 0.01), rg('adornos.cy', 'Arriba o abajo', 0, 1, 0.01))}${dos(rg('adornos.ca', 'Giro', -180, 180, 5), rg('adornos.ct', 'Tamaño', 0.4, 2.4, 0.05))}</div>` +
          sw('adornos.fugaz', 'Estrella fugaz') +
          `<div class="sub"${si('fugaz')}>${dos(rg('adornos.fx', 'A los lados', 0, 1, 0.01), rg('adornos.fy', 'Arriba o abajo', 0, 1, 0.01))}${dos(rg('adornos.fa', 'Giro', -180, 180, 5), rg('adornos.ft', 'Tamaño', 0.4, 2.4, 0.05))}</div>`,
        '',
        'adornos'
      );

    P.cielo =
      `<fieldset><legend>${T('Cuántas estrellas se ven desde')}</legend><div class="g">${b('ver-ciudad', 'Ciudad')}${b('ver-campo', 'Campo')}${b('ver-binos', 'Binoculares')}</div></fieldset>` +
      `<label class="c"><span id="mag-t"></span><input type="range" id="i-magnitud" data-k="magnitud" min="3" max="8" step=".1"></label>` +
      l(
        sw('capas.lineas', 'Líneas de constelaciones'),
        sw('capas.constelaciones', 'Nombres de constelaciones'),
        sw('capas.nombres', 'Nombres de estrellas'),
        sw('capas.viaLactea', 'Vía Láctea'),
        sw('capas.luna', 'Luna'),
        sw('capas.planetas', 'Planetas'),
        sw('capas.sol', 'Sol, si era de día'),
        sw('capas.cardinales', 'Puntos cardinales'),
        sw('capas.colorReal', 'Color real de las estrellas'),
        sw('capas.messier', 'Cúmulos, nebulosas y galaxias')
      ) +
      op('estilo', 'Estrellas brillantes', [
        ['punto', 'Puntos'],
        ['destello', 'Destellos'],
        ['rayos', 'Rayos'],
        ['resplandor', 'Resplandor'],
        ['atlas', 'De atlas'],
        ['anillo', 'Anillos']
      ]) +
      `<h2>${T('Estrellas especiales')}</h2>` +
      sw('luz.on', 'La estrella cuya luz de ese día está llegando') +
      `<div class="sub" id="luz-op"${si('luz')}>${sel('luz.hip', 'Estrella', [])}<p class="n" id="luz-t"></p></div>` +
      sw('cenit', 'La estrella que estaba más arriba') +
      sw('propia.on', 'Ponerle un nombre a una estrella') +
      `<div class="sub"${si('propia')}>${tx('propia.texto', 'Nombre', 40)}<label class="c"><span>${T('Estrella')}</span><select id="propia-lista"></select></label><p class="n" id="propia-t"></p></div>` +
      `<h2>${T('Constelaciones')}</h2>` +
      op('cultura', 'De quién es el cielo', [
        ['iau', 'Las 88 oficiales'],
        ['mexica', 'Mexica'],
        ['maya', 'Maya']
      ]) +
      n('', 'cultura-t', 'cultura') +
      sel(
        'nombresC',
        'Nombres',
        [
          ['es', 'Español'],
          ['la', 'Latín'],
          ['en', 'Inglés'],
          ['abr', 'Abreviatura']
        ],
        'iau'
      ) +
      sel(
        'nombresC',
        'Nombres',
        [
          ['la', 'Nombre original y significado'],
          ['es', 'Solo el significado']
        ],
        'cultura'
      ) +
      `<p class="n" id="signo-t"></p>` +
      sw('resaltar', 'Resaltar la de su signo', 'iau') +
      `<label class="c"${si('iau')}><span>${T('Resaltar otra')}</span><select id="otra-con"><option value="">${T('Elige una')}</option>${lasConstelaciones.map(k => `<option value="${k.id}">${esc(k[suNombre])}</option>`).join('')}</select></label><div class="g fichas" id="otras"></div>` +
      op('signo', 'Recuadro con la figura de su signo', [
        ['auto', 'Solo si no se ve'],
        ['siempre', 'Siempre'],
        ['nunca', 'Nunca']
      ]) +
      tx('textos.signo', 'Texto bajo el recuadro', 40) +
      mas(
        'Líneas y cuadrículas',
        op('lineasC.estilo', 'Trazo de las constelaciones', [
          ['continua', 'Continuo'],
          ['guiones', 'Guiones'],
          ['puntos', 'Puntos']
        ]) +
          dos(rg('lineasC.grosor', 'Grosor', 0.5, 3.5, 0.1), rg('lineasC.fuerza', 'Intensidad', 0.3, 2.2, 0.05)) +
          l(
            sw('capas.cuadricula', 'Cuadrícula'),
            sw('capas.ecliptica', 'Camino del Sol'),
            sw('capas.ecuador', 'Ecuador celeste'),
            sw('capas.fronteras', 'Fronteras oficiales')
          ) +
          op(
            'cuad.tipo',
            'Cuadrícula de',
            [
              ['ecuatorial', 'Coordenadas del cielo'],
              ['altazimut', 'Altura y rumbo']
            ],
            '',
            'cuad'
          ) +
          op(
            'cuad.paso',
            'Separación',
            [
              ['amplia', 'Amplia'],
              ['fina', 'Fina'],
              ['surcos', 'Surcos']
            ],
            '',
            'cuad'
          )
      ) +
      mas(
        'Tamaño y brillo',
        rg('tamEstrella', 'Tamaño de las estrellas', 0.5, 1.8, 0.05) +
          rg('contraste', 'Contraste entre brillantes y tenues', 0.5, 1.7, 0.05) +
          rg('tamRotulo', 'Tamaño de los nombres', 0.7, 2, 0.05) +
          rg('nombresHasta', 'Cuántas estrellas llevan nombre', 0, 4, 0.1, 'nombres') +
          rg('astros.tam', 'Tamaño de la Luna y los planetas', 0.5, 2.4, 0.05) +
          op('astros.color', 'Color de los planetas', [
            ['acento', 'El acento'],
            ['natural', 'Natural'],
            ['estrella', 'El de las estrellas']
          ]) +
          rg('via.fuerza', 'Intensidad de la Vía Láctea', 0.3, 2.5, 0.05, 'via') +
          op(
            'via.estilo',
            'Vía Láctea',
            [
              ['manchas', 'Manchas'],
              ['curvas', 'Curvas de nivel'],
              ['trama', 'Puntos de imprenta']
            ],
            '',
            'via'
          ) +
          l(
            sw('astros.real', 'Luna a escala real'),
            sw('astros.lejanos', 'Urano y Neptuno'),
            sw('atenua', 'Atenuar cerca del horizonte, como el aire'),
            sw('mayRotulo', 'Constelaciones en mayúsculas')
          )
      ) +
      mas(
        'Proyección',
        n('Cambia cómo se aplana el cielo en la hoja. Las estrellas son las mismas.') +
          op(
            'proy',
            'Tipo',
            [
              ['estereo', 'Conserva las figuras'],
              ['equidistante', 'Conserva las distancias'],
              ['areas', 'Conserva las áreas'],
              ['orto', 'Esfera']
            ],
            '',
            'cenital'
          ) +
          rg('campo', 'Acercar', 1, 3, 0.05) +
          rg('giro', 'Girar', -180, 180, 5, 'cenital') +
          sw('espejo', 'Verlo como en espejo, desde fuera', 'cenital')
      );

    P.extras = `<h2>${T('Foto')}</h2><input type="file" id="archivo" accept="image/*" hidden>${g(b('elegir', 'Elegir foto', 'p'), `<button type="button" class="b" id="quitar" hidden>${T('Quitar')}</button>`)}${n('La foto se queda en este aparato; no se sube a ningún lado.')}<div id="foto-op" class="pila" hidden>${sw('ver.foto', 'Mostrar la foto en el cartel')}${rg('foto.zoom', 'Acercar', 1, 4, 0.02)}${dos(rg('foto.x', 'Mover a los lados', -1, 1, 0.02), rg('foto.y', 'Mover arriba o abajo', -1, 1, 0.02))}${op(
      'foto.forma',
      'Marco',
      [
        ['recto', 'Recto'],
        ['arco', 'Arco'],
        ['circulo', 'Círculo'],
        ['corazon', 'Corazón']
      ]
    )}${op('foto.tono', 'Color de la foto', [
      ['color', 'Natural'],
      ['bn', 'Blanco y negro'],
      ['tono', 'Tonos del cartel']
    ])}<p class="av" id="ppp" hidden></p></div>
      <h2>${T('Canción')}</h2><label class="c"><span>${T('Enlace de Spotify, YouTube o Apple Music')}</span><input id="i-cancion-url" type="url" data-k="cancion.url" placeholder="https://" autocomplete="off" maxlength="500"></label><p class="av" id="qr-t" hidden></p>${dos(tx('cancion.titulo', 'Título bajo el código', 50), tx('cancion.artista', 'Artista', 50, 'Opcional'))}${sw('ver.qr', 'Mostrar el código QR')}
      <h2>${T('Luna y leyendas')}</h2>${l(sw('ver.luna', 'Fase de la Luna'), sw('leyenda.lunas', 'La Luna esa semana', 'uno'), sw('leyenda.brillo', 'Escala de brillo', 'uno'))}
      <h2>${T('Otra imagen')}</h2><input type="file" id="archivo-imagen" accept="image/*" hidden>${n('Un código de Spotify, una firma escaneada o un logotipo.')}${g(b('elegir-imagen', 'Elegir imagen'), `<button type="button" class="b" id="quitar-imagen" hidden>${T('Quitar')}</button>`)}`;

    const grupos = [...new Set(Object.values(HOJAS).map(h => h[3]))];
    P.imprimir = `<label class="c"><span>${T('Tamaño')}</span><select id="i-hoja" data-k="hoja">${grupos
      .map(
        q =>
          `<optgroup label="${esc(T(q))}">${Object.entries(HOJAS)
            .filter(([, h]) => h[3] === q)
            .map(([k, h]) => `<option value="${k}">${T(h[0])}</option>`)
            .join('')}</optgroup>`
      )
      .join(
        ''
      )}<option value="libre">${T('Otro tamaño')}</option></select></label><div class="dos"${si('libre')}><label class="c"><span>${T('Ancho en cm')}</span><input type="number" id="ancho" min="8" max="150" step=".1" inputmode="decimal"></label><label class="c"><span>${T('Alto en cm')}</span><input type="number" id="alto" min="8" max="200" step=".1" inputmode="decimal"></label></div>${sw('horizontal', 'Hoja horizontal')}<p id="medida"></p><p class="av" id="chico" hidden></p>
      <fieldset${si('papel')}><legend>${T('Dónde lo vas a imprimir')}</legend><div class="g" id="modos">${[
        ['imprenta', 'En una imprenta'],
        ['foto', 'En un laboratorio de fotos'],
        ['casa', 'En mi casa'],
        ['mensaje', 'Solo mandarlo']
      ]
        .map(([k, t]) => `<label><input type="radio" name="modo" value="${k}"><span>${T(t)}</span></label>`)
        .join('')}</div></fieldset>
      <div class="pila" data-modo="imprenta">${sw('sangrado', '3 mm de sangrado por lado, para el corte')}${sw('marcas', 'Marcas de corte')}${g(b('pdf', 'Descargar PDF', 'p'), b('svg', 'Descargar SVG'))}${n('El PDF es para imprimir. El SVG sirve para editarlo en Illustrator o Inkscape.')}</div>
      <div class="pila" data-modo="foto"><label class="c"><span>${T('Resolución')}</span><select id="ppp-png"><option value="150">150 ppp</option><option value="300" selected>300 ppp</option><option value="600">600 ppp</option></select></label>${op(
        'ui.formato',
        'Formato',
        [
          ['jpg', 'JPG'],
          ['png', 'PNG']
        ]
      )}<p class="n" id="pixeles"></p>${g(b('lab', 'Descargar imagen', 'p'))}</div>
      <div class="pila" data-modo="casa"><label class="c"><span>${T('Hojas de tu impresora')}</span><select id="hoja-casa"><option value="carta">${T('Carta')}</option><option value="oficio">${T('Oficio')}</option><option value="a4">A4</option><option value="tabloide">${T('Tabloide')}</option></select></label><label class="s"><span>${T('Ahorrar tinta: fondo blanco')}</span><input type="checkbox" id="ahorro"></label><p class="n" id="hojas-t"></p>${g(b('mosaico', 'Descargar hojas', 'p'))}</div>
      <div class="pila" data-modo="mensaje">${n('Una imagen ligera para mandar por mensaje.')}${g(b('jpg', 'Descargar imagen', 'p'))}</div>
      <div class="pila" data-modo="pantalla"${si('pantalla')}>${n('', 'pantalla-t')}${g(b('fondo', 'Descargar imagen', 'p'))}</div><p class="n" id="desc-t" hidden></p>
      <h2>${T('Verlo en la pared')}</h2>${op(
        'ui.muro',
        'Color de la pared',
        Object.entries(raiz.Pared.MUROS).map(([k, [t, c]]) => [k, `<i style="background:${c}"></i>${T(t)}`]),
        'muros'
      )}${op(
        'ui.marcoP',
        'Marco',
        Object.entries(raiz.Pared.MARCOS).map(([k, [t]]) => [k, t])
      )}${op('ui.mueble', 'Mueble', Object.entries(raiz.Pared.MUEBLES))}${rg('ui.paspartu', 'Borde blanco dentro del marco', 0, 100, 5, '', 1)}${g(b('ver-pared', 'Ver en la pared', 'p'))}
      <h2>${T('Otras piezas con su cielo')}</h2>${mas('Hoja que explica el cielo', n('Una página tamaño carta para acompañar el cartel: qué hacían el Sol, la Luna, los planetas y las estrellas en ese momento.') + g(b('ver-explica', 'Ver'), b('pdf-explica', 'Descargar PDF', 'p')))}
      ${mas('Planisferio', n('Una rueda para recortar y armar. Sirve todo el año para saber qué se ve desde esa ciudad.') + g(b('ver-planis', 'Ver'), b('pdf-planis', 'Descargar PDF', 'p')))}
      ${mas('Carta para salir a observar', n('En blanco y negro, para llevarla afuera.') + `<div class="g"><label><input type="radio" name="cuando" value="hoy" checked><span>${T('Esta noche')}</span></label><label><input type="radio" name="cuando" value="cartel"><span>${T('El momento del cartel')}</span></label></div>` + g(b('ver-carta', 'Ver'), b('pdf-carta', 'Descargar PDF', 'p')))}
      ${mas(
        'Grabado láser',
        n('Un dije, una placa o una tabla con ese cielo. El archivo lleva el contorno de corte y el grabado a tamaño real.') +
          op('ui.pieza', 'Pieza', raiz.Carta.PIEZAS) +
          `<label class="c"><span>${T('Medida')}</span><select id="i-ui-medida" data-k="ui.medida">${[20, 25, 30, 40, 50, 60, 90, 120, 200, 300].map(x => `<option value="${x}">${x} mm</option>`).join('')}</select></label>` +
          op(
            'ui.material',
            'Material',
            Object.entries(raiz.Carta.MATERIALES).map(([k, [t, c]]) => [k, `<i style="background:${c}"></i>${T(t)}`]),
            'muros'
          ) +
          tx('ui.aro', 'Texto alrededor', 60, 'Solo en piezas redondas') +
          l(sw('ui.lineas', 'Líneas de constelaciones'), sw('ui.reverso', 'Datos en el reverso')) +
          `<p class="n" id="grabado-t"></p>` +
          g(b('ver-grabado', 'Ver'), b('zip-grabado', 'Descargar DXF y SVG', 'p'))
      )}`;

    const enl = (u, t) => `<a href="${u}">${t}</a>`,
      repo = 'https://github.com/enso12/first-sky',
      // se abre aparte para no perder el cartel
      va = (u, t) => `<a class="b" href="${repo}${u}" target="_blank" rel="noopener">${T(t)}</a>`;
    P.guardar = `<h2>${T('Mis diseños')}</h2><div class="dos" style="grid-template-columns:minmax(0,1fr) auto"><input id="nombre" aria-label="${esc(T('Nombre del diseño'))}" placeholder="${esc(T('Nombre del diseño'))}" maxlength="60" autocomplete="off"><button type="button" class="b p" id="guardar">${T('Guardar')}</button></div><p class="n" id="donde"></p><ul id="lista"></ul>
      <h2>${T('Llevártelo a otro lado')}</h2><input type="file" id="archivo-diseno" accept=".json,application/json" hidden>${g(b('guarda-archivo', 'Guardar en archivo'), b('abre-archivo', 'Abrir archivo'))}${g(b('copia-codigo', 'Copiar código'), b('copia-enlace', 'Copiar enlace', '', 'fuera'))}<label class="c"><span>${T('Pegar un código')}</span><input id="codigo" autocomplete="off" spellcheck="false"></label>${n('El archivo y el código llevan fecha, lugar y textos. La foto y tu letra no van incluidas.')}
      <h2>${T('Empezar otra vez')}</h2>${g(b('lugares', 'Regresar todo a su lugar'), b('nuevo', 'Empezar de cero'))}
      <h2>${T('Ayuda a mejorarlo')}</h2>${n('Es gratis y de código abierto. Las propuestas se reciben en GitHub, donde necesitas una cuenta gratis.')}${g(va('/issues/new?template=1-idea.yml', 'Proponer una idea'), va('/issues/new?template=2-design.yml', 'Compartir un diseño'))}${g(va('/issues/new/choose', 'Avisar de un error'), va('', 'Ver el código'))}
      ${mas('De dónde salen los datos', `<ul><li>${T('Estrellas y distancias')}: ${enl('https://www.cosmos.esa.int/web/hipparcos/catalogues', 'ESA Hipparcos')} (CC BY-NC 3.0 IGO), ${enl('https://heasarc.gsfc.nasa.gov/w3browse/all/hipparcos.html', 'NASA HEASARC')}.</li><li>${T('Letras griegas y números de las estrellas')}: ${enl('https://github.com/ofrohn/d3-celestial', 'd3-celestial, O. Frohn')} (BSD).</li><li>${T('Cúmulos, nebulosas y galaxias')}: ${enl('https://heasarc.gsfc.nasa.gov/w3browse/all/messier.html', 'Messier, NASA HEASARC')}.</li><li>${T('Constelaciones y fronteras')}: ${enl('https://iauarchive.eso.org/public/themes/constellations/', 'IAU')}.</li><li>${T('Líneas: cartas de la IAU con Sky & Telescope, digitalizadas por Stellarium. La IAU no reconoce líneas oficiales.')} ${enl('https://github.com/Stellarium/stellarium/tree/master/skycultures/modern_iau', 'CC BY-SA 4.0')}.</li><li>${T('Figuras mexicas')}: ${enl('https://github.com/Stellarium/stellarium/tree/master/skycultures/aztec', 'Stellarium')} (GPL 2.0). ${T('Figuras mayas')}: ${enl('https://github.com/Stellarium/stellarium/tree/master/skycultures/maya', 'E. Rodas-Quito, J. Mejuto, UNAH')} (CC BY-NC-SA 4.0). ${T('Son interpretaciones académicas y siguen en discusión.')}</li><li>${T('Nombres de estrellas')}: ${enl('https://www.pas.rochester.edu/~emamajek/WGSN/IAU-CSN.txt', 'IAU')} (CC BY 4.0).</li><li>${T('Sol, Luna y planetas')}: ${enl('https://github.com/cosinekitty/astronomy', 'Astronomy Engine')}.</li><li>${T('Vía Láctea: conteo de 2.5 millones de estrellas del catálogo Tycho-2.')}</li><li>${T('Ciudades')}: ${enl('https://www.geonames.org/', 'GeoNames')} (CC BY 4.0), INEGI.</li></ul><p>${T('Comprobado con 160 momentos al azar entre 1935 y 2045 en ocho ciudades. Contra la efeméride DE421 de NASA JPL, el Sol, la Luna y los planetas difieren 0.0067° como máximo. Las salidas y puestas difieren 3 segundos como máximo, y 20 en Múrmansk, donde el Sol apenas roza el horizonte. Contra los algoritmos de la IAU, 1,980 posiciones de estrellas difieren 0.0034° como máximo. La Luna y los planetas se dibujan más grandes que a escala para que se distingan.')}</p>`)}`;
    return P;
  }
  const L = (nombre, region, pais, lat, lon, zona) => ({ nombre, region, pais, lat, lon, zona });
  Paneles.NOCHES = [
    ['El primer paso en la Luna', '1969-07-20', '21:56', L('Houston', 'Texas', 'US', 29.7604, -95.3698, 'America/Chicago')],
    ['Cae el Muro de Berlín', '1989-11-09', '23:30', L('Berlín', '', 'DE', 52.5547, 13.3984, 'Europe/Berlin')],
    [
      'El eclipse total de 1991',
      '1991-07-11',
      '13:24',
      L('Ciudad de México', '', 'MX', 19.4326, -99.1332, 'America/Mexico_City')
    ],
    ['Empieza el año 2000', '2000-01-01', '00:00', L('Ciudad de México', '', 'MX', 19.4326, -99.1332, 'America/Mexico_City')],
    [
      'Júpiter y Saturno, casi juntos',
      '2020-12-21',
      '18:45',
      L('Oaxaca de Juárez', 'Oaxaca', 'MX', 17.0608, -96.7253, 'America/Mexico_City')
    ],
    ['El eclipse total de 2024', '2024-04-08', '11:10', L('Mazatlán', 'Sinaloa', 'MX', 23.2494, -106.4111, 'America/Mazatlan')]
  ];
  Paneles.TABS = [
    ['momento', 'Momento'],
    ['disenos', 'Diseños'],
    ['textos', 'Textos'],
    ['estilo', 'Estilo'],
    ['cielo', 'Cielo'],
    ['extras', 'Foto y canción'],
    ['imprimir', 'Imprimir'],
    ['guardar', 'Guardar']
  ];
  Paneles.esc = esc;
  raiz.Paneles = Paneles;
  void mez;
})(self);
