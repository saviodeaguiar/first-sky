/* First Sky · editor. Une los controles con el diseño (d), pinta la vista previa, guarda y descarga. */
{
  const $ = i => document.getElementById(i),
    todos = (s, r = document) => [...r.querySelectorAll(s)],
    { esc, TABS } = Paneles,
    { HOJAS } = Cartel,
    { PALETAS, DISENOS, ESTILO, INICIO } = Disenos,
    web = !!window.claude?.use; // verdadero cuando la página corre como artefacto dentro de Claude: ahí guarda en la cuenta y descarga de otra forma
  const copia = o => JSON.parse(JSON.stringify(o)),
    lento = (f, ms) => {
      let t;
      return () => {
        clearTimeout(t);
        t = setTimeout(f, ms);
      };
    },
    guardaLocal = (k, v) => {
      try {
        localStorage.setItem('primerCielo.' + k, typeof v === 'string' ? v : JSON.stringify(v));
        return true;
      } catch (e) {
        return false;
      }
    },
    leeLocal = (k, x) => {
      try {
        return JSON.parse(localStorage.getItem('primerCielo.' + k)) ?? x;
      } catch (e) {
        return x;
      }
    };
  let lengua = Idioma.delEditor(
      new URLSearchParams(location.search).get('lang'), // ?lang=en o ?lang=es
      leeLocal('idioma', ''),
      web ? ['es'] : navigator.languages || [navigator.language]
    ),
    EN = {};
  const T = (s, ...v) => {
      if (lengua === 'en' && !(s in EN)) window.sinTraducir?.add(s);
      return v.reduce((t, x, i) => t.replaceAll('{' + i + '}', x), lengua === 'en' ? (EN[s] ?? s) : s);
    },
    local = () => (lengua === 'en' ? 'en-US' : 'es-MX'),
    num = n => n.toLocaleString(local()),
    ciudadYRegion = l => [Idioma.ciudad(l, lengua), Idioma.region(l)].filter(Boolean).join(', ');
  let d = Disenos.nuevo(lengua),
    D = {},
    comp = null,
    cielos = [],
    tab = 'momento',
    sel = null,
    listo = false,
    otra = null,
    grupo = '';
  const U = {
    muro: 'hueso',
    marcoP: 'roble',
    mueble: 'sillon',
    paspartu: 30,
    pieza: 'redonda',
    medida: '30',
    material: 'plata',
    aro: '',
    lineas: true,
    reverso: true,
    modo: 'imprenta',
    formato: 'jpg',
    ...leeLocal('ui', {})
  };
  const raizDe = k => (k.startsWith('ui.') ? [U, k.slice(3)] : [d, k]),
    lee = k => {
      const [o, r] = raizDe(k);
      return r.split('.').reduce((a, x) => (a == null ? a : a[x]), o);
    },
    pon = (k, v) => {
      const [o, r] = raizDe(k),
        p = r.split('.'),
        u = p.pop();
      p.reduce((a, x) => a[x], o)[u] = v;
    };
  const FRASES = {
    es: [
      'Así brillaba todo allá arriba la noche en que llegaste.',
      'El mundo te recibió con todas las luces encendidas.',
      'Este era el techo del mundo cuando abriste los ojos.',
      'Miles de estrellas afuera, y la que faltaba acababa de llegar.'
    ],
    en: [
      'This is how it all shone up there the night you arrived.',
      'The world met you with every light on.',
      'This was the roof of the world when you opened your eyes.',
      'Thousands of stars outside, and the missing one had just arrived.'
    ]
  };
  const NOMBRES = {
    titulo: 'Título',
    nombres: 'Nombres',
    frase: 'Frase',
    datos: 'Datos',
    firma: 'Firma',
    luna: 'Luna',
    luna2: 'Luna',
    signo: 'Signo',
    signo2: 'Signo',
    qr: 'Canción',
    foto: 'Foto',
    imagen: 'Imagen',
    creditos: 'Créditos',
    pie1: 'Primer cielo',
    pie2: 'Segundo cielo',
    brillo: 'Escala de brillo',
    lunas: 'La Luna esa semana'
  };
  const esPantalla = () => !!HOJAS[d.hoja]?.[4],
    mira = () => Cartel.MIRADAS.has(d.forma) && !d.dos.on,
    SI = {
      dos: () => d.dos.on,
      uno: () => !d.dos.on,
      fuera: () => !web,
      grad: () => !['no', 'hora'].includes(d.grad.tipo),
      gradHora: () => d.grad.tipo === 'hora',
      mira,
      cometa: () => d.adornos.cometa,
      fugaz: () => d.adornos.fugaz,
      luz: () => d.luz.on,
      propia: () => d.propia.on,
      iau: () => d.cultura === 'iau',
      cultura: () => d.cultura !== 'iau',
      cuad: () => d.capas.cuadricula,
      nombres: () => d.capas.nombres,
      via: () => d.capas.viaLactea,
      cenital: () => !mira() || d.mirada === 'cenit',
      tuLetra: () => Letras.lista(Letras.PROPIA),
      libre: () => d.hoja === 'libre',
      papel: () => !esPantalla(),
      pantalla: esPantalla
    };

  /* ---------- avisos, pestañas e historial ---------- */
  let relojAviso;
  const avisa = (t, ms = 3600) => {
    $('aviso').textContent = t;
    $('aviso').hidden = false;
    clearTimeout(relojAviso);
    relojAviso = setTimeout(() => ($('aviso').hidden = true), ms);
  };
  function abre(t) {
    tab = t;
    for (const [i] of TABS) {
      $('t-' + i).setAttribute('aria-selected', i === t);
      $('t-' + i).tabIndex = i === t ? 0 : -1;
      $('p-' + i).hidden = i !== t;
    }
    $('panel').scrollTop = 0;
    $('t-' + t).scrollIntoView({ block: 'nearest', inline: 'nearest' });
    if (t === 'disenos') galeria();
    if (t === 'guardar') miniaturas();
    if (otra && t !== 'imprimir') cierraOtra();
  }
  $('tabs').addEventListener('click', e => {
    const b = e.target.closest('[role=tab]');
    if (b) abre(b.id.slice(2));
  });
  $('tabs').addEventListener('keydown', e => {
    const n = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!n) return;
    const i = (TABS.findIndex(t => t[0] === tab) + n + TABS.length) % TABS.length;
    abre(TABS[i][0]);
    $('t-' + TABS[i][0]).focus();
  });
  $('ir-imprimir').addEventListener('click', () => abre('imprimir'));
  let hist = [],
    hp = -1;
  const botones = () => {
    $('deshacer').disabled = hp <= 0;
    $('rehacer').disabled = hp >= hist.length - 1;
  };
  const anota = () => {
      const j = JSON.stringify(d);
      if (hist[hp] === j) return;
      hist = hist.slice(Math.max(0, hp - 60), hp + 1);
      hist.push(j);
      hp = hist.length - 1;
      botones();
      guardaLocal('borrador', j);
    },
    anotaLento = lento(anota, 450);
  const todoNuevo = async (n, dice) => {
    d = n;
    elige(null);
    $('dato').hidden = true;
    sincroniza();
    await asegura();
    cambia();
    if (dice) avisa(dice);
  };
  const brinca = n => {
    anota();
    if (hp + n < 0 || hp + n >= hist.length) return;
    hp += n;
    d = JSON.parse(hist[hp]);
    botones();
    elige(null);
    sincroniza();
    asegura().then(pide);
    guardaLocal('borrador', hist[hp]);
  };
  $('deshacer').addEventListener('click', () => brinca(-1));
  $('rehacer').addEventListener('click', () => brinca(1));
  addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !/^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName)) {
      e.preventDefault();
      brinca(e.shiftKey ? 1 : -1);
    }
  });
  const cambia = () => {
    anotaLento();
    pide();
  };

  /* ---------- datos y letras que se cargan solo si hacen falta ---------- */
  const trae = u =>
      fetch(u).then(r => {
        if (!r.ok) throw new Error(u);
        return r;
      }),
    J = u => trae(u).then(r => r.json()),
    unaVez = {},
    soloUna = (k, f) =>
      unaVez[k] ||
      (unaVez[k] = f().catch(e => {
        delete unaVez[k];
        throw e;
      })),
    leeLetra = u => trae(u).then(r => r.arrayBuffer());
  const usaPropia = (q = d) => [q.letraTitulo, q.letraNombres, q.letraTexto].includes(Letras.PROPIA),
    letras = (q = d) =>
      Letras.cargar(
        leeLetra,
        [q.letraTitulo, q.letraNombres || q.letraTitulo, 't:' + q.letraTexto, 'n:' + q.letraTexto].map(n =>
          Letras.lista(n) || (Letras.LETRAS[n] && Letras.LETRAS[n][0] !== 'propia')
            ? n
            : n[1] === ':'
              ? n[0] + ':Familjen Grotesk'
              : 'Rufina'
        )
      ),
    todasLetras = () => soloUna('letras', () => Letras.cargar(leeLetra, Object.keys(Letras.LETRAS)));
  const tenues = () =>
    soloUna('tenues', async () => {
      avisa(T('Cargando 32,523 estrellas más tenues'));
      D.estrellas = Cielo.leerEstrellas(D.csv, await (await trae('datos/estrellas-tenues.csv')).text());
      D.csv = null;
      memS.clear();
    });
  const culturas = () =>
    soloUna('culturas', async () => {
      const [a, b] = await Promise.all([J('datos/cielo-mexica.json'), J('datos/cielo-maya.json')]);
      D.culturas = { mexica: a.constelaciones, maya: b.constelaciones };
    });
  const fronteras = () =>
      soloUna('fronteras', async () => {
        D.fronteras = await J('datos/fronteras.json');
      }),
    messier = () =>
      soloUna('messier', async () => {
        D.messier = Cielo.leerMessier(await (await trae('datos/messier.csv')).text());
      });
  async function asegura(q = d) {
    try {
      await Promise.all([
        letras(q),
        q.magnitud > 6.5 && tenues(),
        q.capas.fronteras && fronteras(),
        q.capas.messier && messier(),
        q.cultura !== 'iau' && culturas()
      ]);
    } catch (e) {
      console.error(e);
      avisa(T('No se pudo cargar una parte de los datos. Revisa tu conexión.'));
    }
  }

  /* ---------- controles ---------- */
  function construye() {
    document.documentElement.lang = lengua;
    document.title = $('marca').textContent = T('Primer Cielo');
    if (!listo) $('carga-t').textContent = T('Cargando 8,875 estrellas');
    $('tabs').innerHTML = TABS.map(([i, n]) => `<button role="tab" id="t-${i}" aria-controls="p-${i}">${T(n)}</button>`).join('');
    const P = Paneles(T, D);
    $('panel').innerHTML = TABS.map(
      ([i]) => `<section role="tabpanel" id="p-${i}" aria-labelledby="t-${i}" hidden>${P[i]}</section>`
    ).join('');
    $('vista').setAttribute('aria-label', T('Vista previa del cartel'));
    $('hoja').setAttribute(
      'aria-label',
      T('Cartel. Toca un texto o una figura para moverlo, o una estrella para ver sus datos.')
    );
    $('tabs').setAttribute('aria-label', T('Qué quieres cambiar'));
    $('ir-imprimir').textContent = T('Imprimir');
    // el botón de idioma habla en el otro, para quien no entiende este
    const [clave, corto, largo, dice] =
      lengua === 'es' ? ['en', 'EN', 'English', 'View in English'] : ['es', 'ES', 'Español', 'Ver en español'];
    $('lengua').innerHTML = `<span>${corto}</span><span>${largo}</span>`;
    $('lengua').lang = clave;
    $('lengua').title = dice;
    $('lengua').setAttribute('aria-label', dice);
    for (const [i, t] of [
      ['deshacer', 'Deshacer'],
      ['rehacer', 'Rehacer'],
      ['grande', 'Ver grande'],
      ['a-pared', 'Ver en la pared'],
      ['acerca', 'Acercar'],
      ['aleja', 'Alejar']
    ]) {
      $(i).setAttribute('aria-label', T(t));
      $(i).title = T(t);
    }
    for (const b of todos('#barra [data-a]'))
      b.setAttribute(
        'aria-label',
        T(
          {
            menos: 'Más chico',
            mas: 'Más grande',
            centrar: 'Centrar a lo ancho',
            volver: 'Volver a su lugar',
            ocultar: 'Ocultar'
          }[b.dataset.a]
        )
      );
    $('ideas').innerHTML = FRASES[lengua].map(f => `<button type="button">${esc(f)}</button>`).join('');
    const gs = ['', ...new Set(DISENOS.map(q => q.grupo))];
    $('grupos').innerHTML = gs
      .map(q => `<button type="button" class="b" data-grupo="${q}" aria-pressed="${q === grupo}">${T(q || 'Todos')}</button>`)
      .join('');
    $('galeria').innerHTML = DISENOS.map(
      q =>
        `<button type="button" data-dis="${q.id}" data-g="${q.grupo}"><canvas width="10" height="14"></canvas>${T(q.nombre)}</button>`
    ).join('');
    hechos.clear();
    for (const r of todos('[name=modo]')) r.checked = r.value === U.modo;
    if (ciudades) ponZonas();
    conecta();
    sincroniza();
    modo();
    filtra();
    muestra();
    avisaDescargas();
  }
  function sincroniza() {
    for (const c of todos('[data-k]')) {
      const v = lee(c.dataset.k);
      if (c.type === 'checkbox') c.checked = !!v;
      else if (c.type === 'radio') c.checked = c.value === String(v);
      else if (document.activeElement !== c || c.value !== String(v ?? '')) c.value = v ?? '';
    }
    for (const e of todos('[data-si]')) e.hidden = !SI[e.dataset.si]?.();
    for (const s of todos('.momento')) {
      const n = s.dataset.n,
        l = (n === '2' ? d.dos : d).lugar,
        z = $('zona' + n);
      if (document.activeElement !== $('ciudad' + n)) $('ciudad' + n).value = ciudadYRegion(l);
      $('lat' + n).value = l.lat;
      $('lon' + n).value = l.lon;
      if (z.options.length) z.value = l.zona;
    }
    for (const o of todos('output[data-de]')) o.textContent = '';
    const m = Cartel.medidas(d);
    if (document.activeElement !== $('ancho')) $('ancho').value = d.medida[0] / 10;
    if (document.activeElement !== $('alto')) $('alto').value = d.medida[1] / 10;
    void m;
    pintaLibres();
    pintaOtras();
    for (const b of todos('[data-dis]')) b.setAttribute('aria-pressed', b.dataset.dis === d.diseno);
  }
  document.addEventListener('input', e => {
    const c = e.target,
      k = c.dataset?.k;
    if (!k) return;
    let v = c.type === 'checkbox' ? c.checked : c.type === 'range' ? +c.value : c.value;
    const antes = lee(k);
    if (typeof antes === 'boolean' && typeof v === 'string') v = v === 'true';
    if (
      (/(^|\.)fecha$/.test(k) && !k.startsWith('textos') && !/^(19|20|21)\d\d-\d\d-\d\d$/.test(v)) ||
      (/(^|\.)hora$/.test(k) && !k.startsWith('ver') && !/^\d\d:\d\d/.test(v))
    )
      return;
    if (/(^|\.)hora$/.test(k) && typeof v === 'string') v = v.slice(0, 5);
    if (k === 'luz.hip') v = +v;
    pon(k, v);
    if (k.startsWith('ui.')) {
      guardaLocal('ui', U);
      if (otra) otra.pinta();
      return;
    }
    if (/^(fecha|hora)$/.test(k)) d.ejemplo = false;
    if (k === 'fecha' && d.luz.on) eligeLuz();
    const raiz = k.split('.')[0];
    if (ESTILO.includes(raiz) || raiz === 'colores') d.diseno = '';
    if (k === 'paleta') d.colores = { ...PALETAS[v][1] };
    if (raiz === 'colores') d.paleta = '';
    if (k === 'hoja') d.horizontal = v === 'compu';
    if (k === 'idioma') d.nombresC = v === 'es' ? 'es' : 'la';
    if (k === 'dos.on') d.dos.auto = false;
    if (k === 'cultura') d.nombresC = v === 'iau' ? (d.idioma === 'es' ? 'es' : 'la') : 'la';
    if (k === 'forma' || k === 'acomodo' || k === 'dos.acomodo' || k === 'dos.on' || k === 'hoja' || k === 'horizontal')
      d.pos = {};
    if (k === 'luz.on' && v) eligeLuz();
    if (k === 'luz.hip')
      if (k === 'propia.on' && v && !d.propia.hip) avisa(T('Toca una estrella en el cartel para elegirla.'), 5e3);
    if ((c.type !== 'range' && !/^(text|url|)$/.test(c.type) && c.tagName !== 'TEXTAREA') || k === 'paleta') sincroniza();
    const pide2 =
      raiz.startsWith('letra') ||
      k === 'cultura' ||
      k === 'capas.fronteras' ||
      k === 'capas.messier' ||
      (k === 'magnitud' && v > 6.5);
    if (pide2) asegura().then(pide);
    cambia();
  });

  /* ---------- pintar ---------- */
  let pedido = 0;
  const pide = () => {
    if (!listo || pedido) return;
    pedido = requestAnimationFrame(() => {
      pedido = 0;
      try {
        pinta();
      } catch (e) {
        console.error(e);
        avisa(T('Algo falló al dibujar. Deshaz el último cambio.'));
      }
    });
  };
  const enlace = u => {
    try {
      const x = new URL(u.trim());
      if (x.protocol !== 'https:' && x.protocol !== 'http:') return null;
      for (const k of ['si', 'utm_source', 'utm_medium', 'utm_campaign', 'feature', 'context']) x.searchParams.delete(k);
      return x.href;
    } catch (e) {
      return null;
    }
  };
  let kQ = '',
    mQ = null;
  function qr(u) {
    if (u === kQ) return mQ;
    kQ = u;
    mQ = null;
    if (u)
      try {
        const q = qrcode(0, 'M');
        q.addData(unescape(encodeURIComponent(u)));
        q.make();
        const n = q.getModuleCount(),
          m = [];
        for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) m.push(q.isDark(r, c) ? 1 : 0);
        mQ = { n, m };
      } catch (e) {}
    return mQ;
  }
  const memS = new Map();
  function cieloDe(q) {
    // cálculo de un momento, recordado mientras no cambie
    const h = Cartel.horaUsada(q),
      k = [q.fecha, h, q.lugar.lat, q.lugar.lon, q.lugar.zona].join('|');
    let r = memS.get(k);
    if (!r) {
      const t = Cielo.aUTC(q.fecha, h, q.lugar.zona);
      r = {
        utc: t.utc,
        tiempo: t,
        S: Cielo.calcular(D.estrellas, t.utc, q.lugar.lat, q.lugar.lon),
        dia: Cielo.dia(q.fecha, q.lugar.zona, q.lugar.lat, q.lugar.lon)
      };
      if (memS.size > 8) memS.delete(memS.keys().next().value);
      memS.set(k, r);
    }
    return { ...r, q };
  }
  const cielosDe = q => (q.dos.on ? [cieloDe(q), cieloDe(q.dos)] : [cieloDe(q)]),
    previos = new Map(),
    mem = new Map();
  let svg = null,
    imagenBase = null,
    fotoBase = null;
  function fotosDe(q, alta) {
    return {
      foto: fotoBase && q.ver.foto ? {} : null,
      imagen:
        imagenBase && q.ver.imagen !== false
          ? {
              ancho: imagenBase.width,
              alto: imagenBase.height,
              lienzo: imagenBase,
              url: alta ? '' : imagenURL(),
              pw: imagenBase.width,
              ph: imagenBase.height
            }
          : null
    };
  }
  function pinta() {
    cielos = cielosDe(d);
    const u = d.cancion.url.trim() ? enlace(d.cancion.url) : '';
    D.qr = d.ver.qr && u ? qr(u) : null;
    const f = fotosDe(d);
    comp = Cartel.componer(d, D, cielos, f, mem);
    if (f.foto && comp.cajaFoto) Object.assign(f.foto, recorte(comp.cajaFoto, 760, true));
    const m = comp.W + 'x' + comp.H;
    if (!svg || svg.dataset.m !== m) {
      $('hoja').innerHTML =
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${comp.W} ${comp.H}" role="img" aria-label="${T('Cartel')}"></svg>`;
      svg = $('hoja').firstChild;
      svg.dataset.m = m;
      previos.clear();
      mide();
    }
    const vivos = new Set(),
      caja = document.createElement('div');
    let ant = null;
    for (const g of comp.grupos) {
      vivos.add(g.id);
      let p = previos.get(g.id);
      if (!p || p.g !== g) {
        const h = g.id === 'cielo' || g.id === 'cielo2' ? null : Salida.grupoSVG(g);
        if (!p || h === null || p.h !== h) {
          caja.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg">' + (h ?? Salida.grupoSVG(g)) + '</svg>';
          const n = caja.firstChild.firstChild;
          if (p) p.n.replaceWith(n);
          p = { n, h };
        }
        p.g = g;
        previos.set(g.id, p);
      }
      if ((ant ? ant.nextSibling : svg.firstChild) !== p.n) svg.insertBefore(p.n, ant ? ant.nextSibling : svg.firstChild);
      ant = p.n;
    }
    for (const [k, p] of previos)
      if (!vivos.has(k)) {
        p.n.remove();
        previos.delete(k);
        if (sel === k) elige(null);
      }
    marca();
    informa(u);
    if (otra?.viva) otra.pinta();
    if (tab === 'disenos') galeriaLenta();
  }
  const unPunto = s => s.replace(/\.\./g, '.'),
    RUMBO = ['norte', 'noreste', 'este', 'sureste', 'sur', 'suroeste', 'oeste', 'noroeste'],
    rumbo = a => T(RUMBO[Math.round(a / 45) % 8]),
    hora = (t, z) => (t ? new Intl.DateTimeFormat(local(), { timeZone: z, hour: 'numeric', minute: '2-digit' }).format(t) : ''),
    dia = (t, z) => new Intl.DateTimeFormat(local(), { timeZone: z, day: 'numeric', month: 'long' }).format(t),
    astro = b => Idioma.voz(lengua).astros[b.id],
    une = a => Idioma.lista(a, lengua);
  function informa(u) {
    const c = cielos[0],
      S = c.S,
      l = S.luna,
      v = comp.signoVisible,
      H = [],
      z = d.lugar.zona,
      V = Idioma.voz(lengua);
    if (S.luz === 'dia')
      H.push(T('A esa hora era de día. El mapa muestra las estrellas que estaban arriba aunque la luz las tapara.'));
    const s = c.dia.sol;
    if (s.sale && s.pone) H.push(T('Ese día amaneció a las {0} y anocheció a las {1}.', hora(s.sale, z), hora(s.pone, z)));
    H.push(
      `${V.fases[l.fase]}, ${T('{0} % iluminada', Math.round(l.ilum * 100))}. ` +
        (l.alt > 0
          ? T('Estaba a {0}° de altura, hacia el {1}.', Math.round(l.alt), rumbo(l.az))
          : T('Estaba bajo el horizonte, así que no sale en el mapa.'))
    );
    const lu = c.dia.luna,
      q = [];
    if (lu.sale) q.push([lu.sale, 'salió a las {0}']);
    if (lu.pone) q.push([lu.pone, 'se metió a las {0}']);
    q.sort((a, b) => a[0] - b[0]);
    q.forEach((x, i) => {
      q[i] = T(x[1], hora(x[0], z));
    });
    if (q.length) H.push(T('Ese día la Luna {0}.', une(q)));
    const fa = Cielo.fases(c.utc, 4).find(f => f.cuarto === 2 || f.cuarto === 0);
    if (fa) H.push(T('La siguiente {0} fue el {1}.', V.fases[fa.nombre].toLowerCase(), dia(fa.utc, z)));
    const p = S.planetas.filter(b => b.alt > 0).map(astro);
    H.push(
      p.length
        ? T('Planetas sobre el horizonte: {0}.', une(p))
        : T('Ningún planeta de los que se ven a simple vista estaba arriba.')
    );
    const g =
      T('Su signo es {0}.', V.signos[S.signo.id]) +
      ' ' +
      (v >= 0.6
        ? T('Su constelación sale en el mapa.')
        : v > 0.05
          ? T('Solo una parte de su constelación sale en el mapa.')
          : comp.az !== null || d.forma !== 'circulo'
            ? T('Su constelación no sale en esta vista.')
            : T('Su constelación estaba bajo el horizonte a esa hora.'));
    H.push(g);
    H.push(T('{0} estrellas dibujadas.', num(comp.visibles)));
    $('hubo').innerHTML = H.map(t => `<li>${esc(unPunto(t))}</li>`).join('');
    $('signo-t').textContent =
      g + (v < 0.6 && d.signo !== 'nunca' && !d.dos.on ? ' ' + T('La figura completa va en un recuadro aparte.') : '');
    $('signo-t').hidden = d.cultura !== 'iau';
    $('cultura-t').textContent =
      d.cultura === 'mexica'
        ? T(
            'Cinco figuras de los Primeros Memoriales y el Códice Florentino. Es una interpretación académica y sigue en discusión.'
          )
        : d.cultura === 'maya'
          ? T(
              'Catorce figuras del Códice de París y los murales de Bonampak. Es una interpretación académica y sigue en discusión.'
            )
          : '';
    $('de-noche').hidden = S.luz !== 'dia';
    $('ejemplo').hidden = !d.ejemplo;
    cielos.forEach((c, i) => {
      const n = i + 1,
        q = c.q,
        t = c.tiempo,
        o = t.desfase,
        zz =
          'UTC' +
          (o < 0 ? '−' : '+') +
          Math.floor(Math.abs(o) / 60) +
          (o % 60 ? ':' + String(Math.abs(o) % 60).padStart(2, '0') : '');
      $('hora' + n).disabled = q.sinHora;
      $('zona-t' + n).textContent =
        `${Idioma.coord(q.lugar.lat, q.lugar.lon, d.formatoCoord, lengua).join(', ')}. ${zz}${t.verano ? ', ' + T('horario de verano') : ''}.` +
        ({
          repetida: ' ' + T('Ese día se atrasó el reloj y esta hora ocurrió dos veces; uso la primera.'),
          inexistente: ' ' + T('Ese día se adelantó el reloj y esta hora no existió; uso la siguiente.')
        }[t.nota] || '');
    });
    const a = Cartel.lineas(d);
    $('i-textos-lugar').placeholder = a.lugar;
    $('i-textos-fecha').placeholder = a.fecha;
    franja(c);
    $('mag-t').textContent =
      d.magnitud <= 6.5
        ? d.magnitud === 6.5
          ? T('Todas las que alcanza a ver el ojo')
          : T('Hasta magnitud {0}', d.magnitud.toFixed(1))
        : T('Hasta magnitud {0}, más de lo que ve el ojo', d.magnitud.toFixed(1));
    $('faltan').hidden = !comp.faltan.length;
    $('faltan').textContent = T(
      'Esta letra no tiene estos signos: {0}. Prueba con otra letra o quítalos.',
      comp.faltan.join(' ')
    );
    const k1 = Trazos.contraste(d.colores.papel, d.colores.tinta),
      k2 = Trazos.contraste(Mapa.medioTono(comp.mapas[0].geo.fondo), d.colores.estrella);
    $('contraste').hidden = k1 >= 3 && k2 >= 2.6;
    $('contraste').textContent =
      k1 < 3
        ? T('Los textos casi no se distinguen del papel. Elige un color más oscuro o más claro.')
        : T('Las estrellas casi no se distinguen del cielo.');
    $('qr-t').hidden = !(d.cancion.url.trim() && !u);
    $('qr-t').textContent = T('Pega el enlace completo, empezando con https://');
    const mm = x => num(Math.round(x) / 10),
      [w, h] = [comp.W, comp.H];
    $('medida').textContent = comp.px
      ? T('{0} × {1} píxeles', num(comp.px[0]), num(comp.px[1]))
      : `${mm(w)} × ${mm(h)} cm` +
        (d.sangrado && U.modo === 'imprenta'
          ? '. ' +
            T('El archivo mide {0} × {1} cm con el sangrado.', mm(w + 6 + (d.marcas ? 22 : 0)), mm(h + 6 + (d.marcas ? 22 : 0)))
          : '.');
    $('chico').hidden = !!comp.px || comp.letraMinima >= 2.05;
    $('chico').textContent = T('En este tamaño los datos quedan con letra muy chica. Quita renglones o usa una hoja más grande.');
    $('pantalla-t').textContent = d.hoja === 'celular' ? T('Deja libre arriba para el reloj.') : '';
    pixeles();
    hojasCasa();
    const r = comp.cajaFoto && fotoBase ? ppp(comp.cajaFoto) : 999;
    $('ppp').hidden = r >= 180 || !!comp.px;
    $('ppp').textContent = T(
      'A este tamaño la foto se imprime a {0} puntos por pulgada y puede verse borrosa. Usa una foto más grande o acércala menos.',
      Math.round(r)
    );
    infoEspeciales(c);
    grabadoTexto();
    $('sin-letra').hidden = !usaPropia() || Letras.lista(Letras.PROPIA);
  }
  const mide = () => {
    if (!comp) return;
    const v = $('vista'),
      g = v.classList.contains('lupa'),
      cs = getComputedStyle(v),
      w = v.clientWidth - parseFloat(cs.paddingLeft) * 2,
      h = v.clientHeight - parseFloat(cs.paddingTop) * 2,
      a = comp.W / comp.H,
      x = g ? Math.max(120, Math.min(w, h * a) * zoom) : Math.min(w, h * a);
    $('hoja').style.width = x + 'px';
    $('hoja').style.height = x / a + 'px';
  };
  new ResizeObserver(mide).observe($('vista'));

  /* ---------- ver grande, con dos dedos o con botones ---------- */
  let zoom = 2.2;
  const ampliar = (z, cx, cy) => {
    const v = $('vista'),
      r = $('hoja').getBoundingClientRect(),
      x = cx ?? v.clientWidth / 2,
      y = cy ?? v.clientHeight / 2,
      fx = (x - r.left) / r.width,
      fy = (y - r.top) / r.height;
    zoom = Math.max(1, Math.min(9, z));
    mide();
    const n = $('hoja').getBoundingClientRect();
    v.scrollBy(n.left + fx * n.width - x, n.top + fy * n.height - y);
  };
  $('grande').addEventListener('click', () => {
    const v = $('vista'),
      g = v.classList.toggle('lupa');
    elige(null);
    $('dato').hidden = true;
    $('acerca').hidden = $('aleja').hidden = !g;
    $('grande').setAttribute('aria-label', T(g ? 'Cerrar' : 'Ver grande'));
    $('grande').innerHTML = g
      ? '<svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19"/></svg>'
      : '<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m21 21-5.6-5.6M10.5 8v5M8 10.5h5"/></svg>';
    zoom = 2.2;
    mide();
    if (g) v.scrollTo((v.scrollWidth - v.clientWidth) / 2, 0);
  });
  $('acerca').addEventListener('click', () => ampliar(zoom * 1.5));
  $('aleja').addEventListener('click', () => ampliar(zoom / 1.5));
  let pizca = null;
  const dist = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  $('vista').addEventListener(
    'touchstart',
    e => {
      if (e.touches.length === 2 && $('vista').classList.contains('lupa')) {
        e.preventDefault();
        pizca = { d: dist(e.touches), z: zoom };
      }
    },
    { passive: false }
  );
  $('vista').addEventListener(
    'touchmove',
    e => {
      if (pizca && e.touches.length === 2) {
        e.preventDefault();
        ampliar(
          (pizca.z * dist(e.touches)) / pizca.d,
          (e.touches[0].clientX + e.touches[1].clientX) / 2,
          (e.touches[0].clientY + e.touches[1].clientY) / 2
        );
      }
    },
    { passive: false }
  );
  $('vista').addEventListener('touchend', () => {
    pizca = null;
  });
  $('vista').addEventListener(
    'wheel',
    e => {
      if (!$('vista').classList.contains('lupa') || !(e.ctrlKey || e.metaKey)) return;
      e.preventDefault();
      ampliar(zoom * Math.exp(-e.deltaY * 0.004), e.clientX, e.clientY);
    },
    { passive: false }
  );

  /* ---------- mover bloques y tocar estrellas ---------- */
  const deGrupo = id => comp?.grupos.find(g => g.id === id),
    marca = () => {
      for (const [k, p] of previos) p.n.classList.toggle('sel', k === sel);
    },
    nombreDe = id => T(NOMBRES[id] || 'Texto');
  function elige(id) {
    sel = id;
    $('barra').hidden = !id;
    if (id) {
      $('cual').textContent = nombreDe(id);
      $('dato').hidden = true;
    }
    marca();
  }
  const donde = e => {
      const r = svg.getBoundingClientRect();
      return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height];
    },
    matriz = (g, p) => {
      const cx = g.ancla,
        cy = g.caja[1] + g.caja[3] / 2;
      return `translate(${cx - cx * p[2] + p[0] * comp.W} ${cy - cy * p[2] + p[1] * comp.H}) scale(${p[2]})`;
    },
    medio = (g, s) => (g.ancla + (g.caja[0] + g.caja[2] / 2 - g.ancla) * s) / comp.W;
  let jala = null,
    toque = null;
  const H = $('hoja');
  H.addEventListener('pointerdown', e => {
    if (!comp) return;
    toque = [e.clientX, e.clientY];
    if ($('vista').classList.contains('lupa')) return;
    const g = e.target.closest('[data-b]');
    if (!g) return elige(null);
    const id = g.dataset.b;
    elige(id);
    jala = { id, g: deGrupo(id), a: donde(e), o: [...(d.pos[id] || [0, 0, 1])], p: null };
    H.setPointerCapture(e.pointerId);
  });
  H.addEventListener('pointermove', e => {
    if (!jala) return;
    const q = donde(e),
      { o, a, g } = jala;
    let x = o[0] + q[0] - a[0],
      y = o[1] + q[1] - a[1];
    if (!jala.p && Math.hypot(q[0] - a[0], q[1] - a[1]) < 0.008) return;
    const cx = medio(g, o[2]) + x;
    if (Math.abs(cx - 0.5) < 0.011) x += 0.5 - cx;
    if (Math.abs(x) < 0.008) x = 0;
    if (Math.abs(y) < 0.006) y = 0;
    jala.p = [x, y, o[2]];
    previos.get(jala.id).n.setAttribute('transform', matriz(g, jala.p));
  });
  const suelta = e => {
    if (jala?.p) {
      d.pos[jala.id] = jala.p.map(v => +v.toFixed(4));
      previos.get(jala.id).h = '';
      cambia();
    } else if (!jala && toque && e.type === 'pointerup' && Math.hypot(e.clientX - toque[0], e.clientY - toque[1]) < 8) toca(e);
    jala = toque = null;
  };
  H.addEventListener('pointerup', suelta);
  H.addEventListener('pointercancel', suelta);
  H.addEventListener('keydown', e => {
    const m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (e.key === 'Escape') {
      elige(null);
      $('dato').hidden = true;
    }
    if (!sel || !m) return;
    e.preventDefault();
    const p = d.pos[sel] || [0, 0, 1],
      k = e.shiftKey ? 0.02 : 0.004;
    d.pos[sel] = [p[0] + m[0] * k, p[1] + m[1] * k, p[2]];
    cambia();
  });
  const oculta = id => {
    if (id.startsWith('signo')) d.signo = 'nunca';
    else if (id.startsWith('luna') && id !== 'lunas') d.ver.luna = false;
    else if (id === 'brillo' || id === 'lunas') d.leyenda[id] = false;
    else if (id.startsWith('pie')) d.dos[id] = '';
    else if (id.startsWith('libre')) d.libres = d.libres.filter(t => 'libre' + t.id !== id);
    else d.ver[id] = false;
  };
  $('barra').addEventListener('click', e => {
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (!a || !sel) return;
    const p = [...(d.pos[sel] || [0, 0, 1])],
      g = deGrupo(sel),
      id = sel;
    if (a === 'mas' || a === 'menos') p[2] = +Math.max(0.3, Math.min(4, p[2] * (a === 'mas' ? 1.08 : 1 / 1.08))).toFixed(3);
    if (a === 'centrar') p[0] = 0.5 - medio(g, p[2]);
    if (a === 'volver') delete d.pos[id];
    else if (a === 'ocultar') {
      oculta(id);
      avisa(T('{0}: oculto. Puedes deshacer.', nombreDe(id)));
      elige(null);
      sincroniza();
    } else d.pos[id] = p;
    cambia();
  });
  function toca(e) {
    // qué hay en el punto que tocaron
    const q = donde(e),
      x = q[0] * comp.W,
      y = q[1] * comp.H,
      cerca = (17 * comp.W) / svg.getBoundingClientRect().width,
      E = D.estrellas;
    for (const m of [...comp.mapas].reverse()) {
      if (!m.geo.dentro([x, y])) continue;
      const S = m.S,
        uu = m.geo.u / 5,
        mide = h => {
          const p = h[2] > 0 && m.geo.pr.a(h);
          return p && m.geo.dentro(p) ? Math.hypot(p[0] - x, p[1] - y) : 1e9;
        },
        c = cielos.find(z => z.S === S),
        alt = (h, b) =>
          T(
            '{0}° de altura, hacia el {1}.',
            Math.round(Math.asin(h[2]) * 57.29578),
            rumbo(b ?? (Math.atan2(-h[1], h[0]) * 57.29578 + 360) % 360)
          );
      for (const b of [S.luna, S.sol, ...S.planetas, ...(d.astros.lejanos ? S.lejanos : [])])
        if (
          b.alt > 0 &&
          (b === S.luna ? d.capas.luna : b === S.sol ? d.capas.sol : d.capas.planetas) &&
          mide(b.h) < Math.max(cerca * 0.8, 5.5 * uu)
        )
          return ficha(astro(b), [
            b === S.luna
              ? `${Idioma.voz(lengua).fases[S.luna.fase]}, ${T('{0} % iluminada', Math.round(b.ilum * 100))}.`
              : T('Magnitud {0}.', b.mag.toFixed(1)),
            alt(b.h, b.az)
          ]);
      if (d.capas.messier && D.messier)
        for (const o of D.messier) {
          const h = S.girar(o.p);
          if (mide(h) < cerca * 0.6)
            return ficha(o.nombre && lengua === 'es' ? `${o.nombre} (M${o.m})` : 'M' + o.m, [
              T(
                {
                  galaxia: 'Galaxia.',
                  globular: 'Cúmulo globular.',
                  abierto: 'Cúmulo abierto.',
                  nebulosa: 'Nebulosa.',
                  planetaria: 'Nebulosa planetaria.',
                  otro: 'Otro objeto.'
                }[o.tipo]
              ) + (o.v < 90 ? ' ' + T('Magnitud {0}.', o.v.toFixed(1)) : ''),
              alt(h)
            ]);
        }
      let k = null;
      for (let i = 0; i < E.n && E.v[i] <= d.magnitud; i++) {
        const h = [S.H[i * 3], S.H[i * 3 + 1], S.H[i * 3 + 2]],
          r = mide(h);
        if (r > cerca) continue;
        const p = r + cerca * 0.13 * E.v[i];
        if (!k || p < k.p) k = { i, p, h };
      }
      if (!k) break;
      const i = k.i,
        con = Cielo.enConstelacion([E.p[i * 3], E.p[i * 3 + 1], E.p[i * 3 + 2]]),
        n = D.constelaciones.find(z => z.id === con),
        al = Cielo.distancia(E, i),
        ano = +c.q.fecha.slice(0, 4),
        nom = Cielo.nombreEstrella(E, i, D.nombres, lengua),
        des = Cielo.designacion(E.desig[i], lengua),
        sale = al && Math.round(ano - al.al),
        t = [
          [des && des !== nom ? des : '', n ? (lengua === 'es' ? n.es : n.la) : ''].filter(Boolean).join(', ') +
            '. ' +
            T('Magnitud {0}.', E.v[i].toFixed(1))
        ];
      t.push(
        al
          ? T('Está a {0} años luz.', num(al.al < 100 ? +al.al.toFixed(1) : Math.round(al.al))) +
              ' ' +
              (sale > 0
                ? T('La luz que llegó ese día salió hacia el año {0}.', sale)
                : T('La luz que llegó ese día salió hace más de dos mil años.'))
          : T('No hay una medida confiable de su distancia.'),
        alt(k.h)
      );
      return ficha(nom, t, E.hip[i]);
    }
    $('dato').hidden = true;
  }
  function ficha(t, L, hip) {
    $('dato').innerHTML =
      `<b>${esc(t)}</b>${L.map(x => `<p>${esc(x)}</p>`).join('')}${hip ? `<div class="g"><button class="b" data-nombra="${hip}">${T('Ponerle un nombre')}</button></div>` : ''}<button class="b i" aria-label="${T('Cerrar')}" data-cierra><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>`;
    $('dato').hidden = false;
    $('barra').hidden = true;
  }
  $('dato').addEventListener('click', e => {
    if (e.target.closest('[data-cierra]')) $('dato').hidden = true;
    const b = e.target.closest('[data-nombra]');
    if (!b) return;
    if ($('vista').classList.contains('lupa')) $('grande').click();
    d.propia = { on: true, hip: +b.dataset.nombra, texto: d.propia.texto || '' };
    $('dato').hidden = true;
    sincroniza();
    cambia();
    abre('cielo');
    $('i-propia-texto').focus();
    $('i-propia-texto').scrollIntoView({ block: 'center' });
  });

  /* ---------- línea del tiempo ---------- */
  const minutos = h => +h.slice(0, 2) * 60 + +h.slice(3, 5),
    aHora = m => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
  let kFr = '';
  function franja(c) {
    const k = [d.fecha, d.lugar.lat, d.lugar.lon].join();
    if (k !== kFr) {
      kFr = k;
      const n = 48,
        L = [...Array(n + 1)].map(
          (_, i) =>
            Mapa.colorHora(
              Cielo.altura('Sun', new Date(+c.dia.ini + ((c.dia.fin - c.dia.ini) * i) / n), d.lugar.lat, d.lugar.lon)
            )[1] +
            ' ' +
            ((i / n) * 100).toFixed(1) +
            '%'
        );
      $('luz-dia').style.background = `linear-gradient(90deg,${L.join()})`;
    }
    const h = Cartel.horaUsada(d);
    if (document.activeElement !== $('reloj')) $('reloj').value = minutos(h);
    $('reloj-t').textContent =
      unPunto(T('Son las {0}.', hora(c.utc, d.lugar.zona))) +
      ' ' +
      (c.S.luz === 'dia' ? T('Es de día.') : c.S.luz === 'crepusculo' ? T('Hay luz de crepúsculo.') : T('Es de noche cerrada.'));
  }

  /* ---------- estrellas especiales y constelaciones ---------- */
  const ANO = 31557600000,
    candidatasDe = () => {
      const c = cieloDe(d);
      return Cielo.estrellaLuz(D.estrellas, Math.max(4.3, (Date.now() - c.utc) / ANO), c.S);
    };
  let candidatas = [],
    kLuz = '';
  function eligeLuz() {
    candidatas = candidatasDe();
    if (!candidatas.some(q => D.estrellas.hip[q.i] === d.luz.hip)) d.luz.hip = D.estrellas.hip[candidatas[0].i];
  }
  function infoEspeciales(c) {
    const E = D.estrellas;
    if (d.luz.on) {
      const k = [+c.utc, d.lugar.lat, d.lugar.lon, d.luz.hip].join();
      if (k !== kLuz) {
        kLuz = k;
        candidatas = candidatasDe();
        const n = E.indice.get(d.luz.hip),
          q = n !== undefined && !candidatas.some(x => x.i === n) && Cielo.distancia(E, n);
        if (q) candidatas.push({ i: n, ...q, arriba: c.S.H[n * 3 + 2] > 0.06 });
      }
      const s = $('i-luz-hip'),
        op = candidatas
          .map(
            q =>
              `<option value="${E.hip[q.i]}">${esc(Cielo.nombreEstrella(E, q.i, D.nombres, lengua))}, ${num(+q.al.toFixed(1))} ${T('años luz')}${q.arriba ? '' : ' (' + T('no estaba arriba') + ')'}</option>`
          )
          .join('');
      if (s.dataset.o !== op) {
        s.innerHTML = op;
        s.dataset.o = op;
      }
      s.value = d.luz.hip;
      const i = E.indice.get(d.luz.hip),
        q = i !== undefined && Cielo.distancia(E, i);
      const llega = q && new Date(+c.utc + q.al * ANO),
        cuando =
          q &&
          new Intl.DateTimeFormat(local(), {
            timeZone: 'UTC',
            year: 'numeric',
            ...(q.error < 0.15 ? { month: 'long' } : {})
          }).format(llega);
      $('luz-t').textContent = q
        ? T('Está a {0} ± {1} años luz.', num(+q.al.toFixed(1)), num(+q.error.toFixed(2))) +
          ' ' +
          T(
            llega < Date.now()
              ? 'La luz que salió de ella cuando nació llegó hacia {0}.'
              : 'La luz que salió de ella cuando nació llega hacia {0}.',
            cuando
          ) +
          ' ' +
          (comp.mapas[0].especiales.luz
            ? T('Va marcada en el mapa.')
            : T('Esa noche no estaba en esta parte del cielo, así que solo sale en los datos.'))
        : '';
    }
    if (d.propia.on) {
      const L = [];
      for (let j = 0; j < E.n && E.v[j] < 5.5; j++)
        if (c.S.H[j * 3 + 2] > 0.03 && D.nombres.has(E.hip[j])) L.push([E.hip[j], D.nombres.get(E.hip[j])]);
      L.sort((a, b) => a[1].localeCompare(b[1]));
      const i0 = E.indice.get(d.propia.hip);
      if (i0 !== undefined && !L.some(x => x[0] === d.propia.hip))
        L.unshift([d.propia.hip, Cielo.nombreEstrella(E, i0, D.nombres, lengua)]);
      const s = $('propia-lista'),
        o = `<option value="">${T('Elige una')}</option>` + L.map(([h, n]) => `<option value="${h}">${esc(n)}</option>`).join('');
      if (s.dataset.o !== o) {
        s.innerHTML = o;
        s.dataset.o = o;
      }
      s.value = i0 === undefined ? '' : d.propia.hip;
    }
    if (d.propia.on) {
      const i = E.indice.get(d.propia.hip);
      $('propia-t').textContent =
        i === undefined
          ? T('Toca una estrella en el cartel para elegirla.')
          : T('Elegiste {0}. Toca otra en el cartel para cambiarla.', Cielo.nombreEstrella(E, i, D.nombres, lengua)) +
            ' ' +
            T('Es una dedicatoria: los nombres oficiales solo los pone la Unión Astronómica Internacional.');
    }
    void c;
  }
  const pintaOtras = () => {
    if (!D.constelaciones) return;
    $('otras').innerHTML = d.resaltarMas
      .map(i => {
        const k = D.constelaciones.find(x => x.id === i);
        return k
          ? `<button type="button" class="b" data-quita="${i}" aria-label="${T('Quitar')} ${esc(k.es)}">${esc(lengua === 'es' ? k.es : k.la)} ×</button>`
          : '';
      })
      .join('');
  };

  /* ---------- textos libres ---------- */
  function pintaLibres() {
    const k = JSON.stringify([d.libres.map(t => [t.id, t.letra]), lengua]),
      ul = $('libres');
    if (ul.dataset.v !== k) {
      ul.dataset.v = k;
      ul.innerHTML = d.libres
        .map(
          (t, i) =>
            `<li><textarea rows="2" maxlength="300" data-k="libres.${i}.t" id="libre-t-${t.id}" aria-label="${T('Texto')}"></textarea><div><select data-k="libres.${i}.letra" id="libre-l-${t.id}" aria-label="${T('Letra')}"><option value="titulo">${T('Letra del título')}</option><option value="texto">${T('Letra de los textos')}</option></select><button type="button" class="b" data-borra-libre="${t.id}">${T('Quitar')}</button></div></li>`
        )
        .join('');
    }
    for (const c of todos('[data-k]', ul)) {
      const v = lee(c.dataset.k);
      if (document.activeElement !== c) c.value = v || (c.tagName === 'SELECT' ? 'titulo' : '');
    }
  }

  /* ---------- galería de diseños ---------- */
  const hechos = new Map();
  let turno = 0;
  const respira = () => new Promise(r => (window.requestIdleCallback || setTimeout)(r, { timeout: 60 })),
    filtra = () => {
      for (const b of todos('[data-dis]')) b.hidden = !!grupo && b.dataset.g !== grupo;
    };
  function miniatura(q, ancho) {
    // versión rápida: pocas estrellas y sin rótulos
    const m = {
        ...q,
        magnitud: Math.min(q.magnitud, 4.9),
        tamEstrella: q.tamEstrella * 1.25,
        capas: {
          ...q.capas,
          constelaciones: q.cultura !== 'iau' && q.capas.constelaciones,
          nombres: false,
          messier: false,
          fronteras: false
        },
        ver: { ...q.ver, foto: false, creditos: false, imagen: false },
        luz: { on: false },
        propia: { on: false },
        cenit: false
      },
      qa = D.qr;
    if (!q.ver.qr || !q.cancion.url) D.qr = null;
    try {
      return Salida.aLienzo(Cartel.componer(m, D, cielosDe(m), {}, new Map()), ancho);
    } finally {
      D.qr = qa;
    }
  }
  async function galeria() {
    if (!listo) return;
    const yo = ++turno,
      k = JSON.stringify([
        d.fecha,
        d.hora,
        d.sinHora,
        d.lugar,
        d.textos,
        d.hoja,
        d.medida,
        d.horizontal,
        d.idioma,
        d.ver,
        d.dos,
        d.cancion.url,
        d.resaltarMas,
        d.signo
      ]);
    try {
      await Promise.all([todasLetras(), culturas()]);
    } catch (e) {}
    for (const b of todos('[data-dis]')) {
      if (b.hidden || hechos.get(b.dataset.dis) === k) continue;
      await respira();
      if (yo !== turno || tab !== 'disenos') return;
      try {
        const c = miniatura(Disenos.aplicar(d, b.dataset.dis), 232),
          v = b.querySelector('canvas');
        v.width = c.width;
        v.height = c.height;
        v.style.aspectRatio = c.width + '/' + c.height;
        v.getContext('2d').drawImage(c, 0, 0);
        hechos.set(b.dataset.dis, k);
      } catch (e) {
        console.error(b.dataset.dis, e);
        hechos.set(b.dataset.dis, k);
      }
    }
  }
  const galeriaLenta = lento(galeria, 500);

  /* ---------- foto, otra imagen y letra propia: se quedan en este aparato ---------- */
  const bolsa = () =>
      new Promise((s, n) => {
        try {
          const q = indexedDB.open('primerCielo', 1);
          q.onupgradeneeded = () => q.result.createObjectStore('foto');
          q.onsuccess = () => s(q.result);
          q.onerror = () => n(q.error);
        } catch (e) {
          n(e);
        }
      }),
    enBolsa = async (m, ...a) => {
      const b = await bolsa();
      return new Promise((s, n) => {
        const q = b
          .transaction('foto', m === 'get' ? 'readonly' : 'readwrite')
          .objectStore('foto')
          [m](...a);
        q.onsuccess = () => s(q.result);
        q.onerror = () => n(q.error);
      });
    };
  async function abreImagen(b, lado) {
    let i;
    try {
      i = await createImageBitmap(b, { imageOrientation: 'from-image' });
    } catch (e) {
      avisa(T('No pude abrir esa imagen. Prueba con una JPG o PNG.'));
      return null;
    }
    const k = Math.min(1, lado / Math.max(i.width, i.height)),
      c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(i.width * k));
    c.height = Math.max(1, Math.round(i.height * k));
    c.getContext('2d').drawImage(i, 0, 0, c.width, c.height);
    i.close?.();
    return c;
  }
  const botonesFoto = () => {
    $('foto-op').hidden = $('quitar').hidden = !fotoBase;
    $('elegir').textContent = T(fotoBase ? 'Cambiar foto' : 'Elegir foto');
    $('quitar-imagen').hidden = !imagenBase;
    $('elegir-imagen').textContent = T(imagenBase ? 'Cambiar imagen' : 'Elegir imagen');
  };
  async function ponFoto(b, nueva) {
    const c = await abreImagen(b, 4000);
    if (!c) return;
    fotoBase = c;
    kF = '';
    botonesFoto();
    if (nueva) {
      d.ver.foto = true;
      Object.assign(d.foto, { zoom: 1, x: 0, y: 0 });
      sincroniza();
      enBolsa('put', b, 'actual').catch(() => {});
      anotaLento();
    }
    pide();
  }
  let kI = '';
  async function ponImagen(b, nueva) {
    const c = await abreImagen(b, 1600);
    if (!c) return;
    imagenBase = c;
    kI = '';
    botonesFoto();
    if (nueva) {
      d.ver.imagen = true;
      enBolsa('put', b, 'imagen').catch(() => {});
      anotaLento();
    }
    pide();
  }
  const imagenURL = () => kI || (kI = imagenBase.toDataURL('image/png'));
  async function ponLetra(b, nueva) {
    try {
      const x = await b.arrayBuffer(),
        n = await Letras.cargarPropia(x.slice(0));
      const f = new FontFace(Letras.PROPIA, x);
      await f.load();
      document.fonts.add(f);
      sincroniza();
      if (nueva) {
        d.letraTitulo = Letras.PROPIA;
        d.diseno = '';
        enBolsa('put', b, 'letra').catch(() => {});
        sincroniza();
        cambia();
        avisa(T('Listo: {0}. También puedes usarla en los demás textos.', n), 5e3);
      } else pide();
    } catch (e) {
      console.error(e);
      if (nueva) avisa(T('No pude leer esa letra. Usa un archivo .ttf, .otf o .woff.'));
    }
  }
  const marco = ([, , w, h]) => {
      const a = w / h,
        cw = Math.min(fotoBase.width, fotoBase.height * a) / d.foto.zoom;
      return [(fotoBase.width - cw) * (0.5 + d.foto.x / 2), (fotoBase.height - cw / a) * (0.5 + d.foto.y / 2), cw, cw / a];
    },
    ppp = c => marco(c)[2] / ((c[2] * (d.pos.foto?.[2] || 1)) / 25.4);
  let kF = '',
    mF = null;
  function recorte(caja, ancho, vista) {
    const k = JSON.stringify([caja[2] / caja[3], ancho, d.foto, d.foto.tono === 'tono' ? d.colores : 0]);
    if (vista && k === kF) return mF;
    const m = marco(caja),
      w = Math.max(2, Math.round(Math.min(ancho, m[2]))),
      h = Math.max(2, Math.round((w * caja[3]) / caja[2])),
      c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const x = c.getContext('2d', { willReadFrequently: true });
    x.imageSmoothingQuality = 'high';
    x.drawImage(fotoBase, ...m, 0, 0, w, h);
    if (d.foto.tono !== 'color') {
      const i = x.getImageData(0, 0, w, h),
        p = i.data,
        q = Object.values(d.colores)
          .slice(0, 4)
          .sort((a, b) => Trazos.lum(a) - Trazos.lum(b)),
        bn = d.foto.tono === 'bn',
        o = bn ? [0, 0, 0] : Trazos.rgb(q[0]),
        l = bn ? [255, 255, 255] : Trazos.rgb(q[3]);
      for (let j = 0; j < p.length; j += 4) {
        const v = (p[j] * 0.2126 + p[j + 1] * 0.7152 + p[j + 2] * 0.0722) / 255;
        for (let z = 0; z < 3; z++) p[j + z] = o[z] + (l[z] - o[z]) * v;
      }
      x.putImageData(i, 0, 0);
    }
    const r = { lienzo: c, pw: w, ph: h };
    if (vista) {
      r.url = c.toDataURL('image/jpeg', 0.88);
      kF = k;
      mF = r;
    }
    return r;
  }

  /* ---------- ciudades y coordenadas ---------- */
  let ciudades = null,
    zonas = [],
    op = [],
    act = -1;
  const blanco = n => (n === '2' ? d.dos : d);
  const ponZonas = () => {
    for (const z of todos('.zona')) {
      if (!z.options.length) z.innerHTML = zonas.map(x => `<option>${esc(x)}</option>`).join('');
      z.value = blanco(z.id.slice(4)).lugar.zona;
    }
  };
  const traeCiudades = () =>
    soloUna('ciudades', async () => {
      const [t, z] = await Promise.all([trae('datos/ciudades.csv').then(r => r.text()), J('datos/zonas.json')]);
      zonas = z;
      ciudades = Ciudades.leer(t, z);
      ponZonas();
    }).catch(() => avisa(T('No pude cargar la lista de ciudades. Escribe las coordenadas.')));
  const cierra = n => {
    $('sug' + n).hidden = true;
    $('ciudad' + n).setAttribute('aria-expanded', 'false');
  };
  async function busca(n) {
    const i0 = $('ciudad' + n),
      q = i0.value;
    await traeCiudades();
    if (!ciudades || q !== i0.value) return;
    if (q.trim().length < 2) return cierra(n);
    op = Ciudades.buscar(ciudades, q, lengua);
    act = op.length ? 0 : -1;
    $('sug' + n).innerHTML = op.length
      ? op
          .map(
            (c, i) =>
              `<li role="option" id="s${n}-${i}" aria-selected="${i === act}"><span>${esc(ciudadYRegion(c))}</span><small>${c.pais === 'MX' && lengua === 'es' ? T('{0} hab.', num(c.hab)) : esc(Idioma.pais(c.pais, lengua))}</small></li>`
          )
          .join('')
      : `<li>${T('No la encuentro. Prueba con una ciudad cercana o usa coordenadas.')}</li>`;
    $('sug' + n).hidden = false;
    i0.setAttribute('aria-expanded', 'true');
  }
  const ponLugar = (n, c) => {
    const { nombre, region, pais, lat, lon, zona } = c;
    blanco(n).lugar = { nombre, region, pais, lat, lon, zona };
    if (n === '1') d.ejemplo = false;
    cierra(n);
    sincroniza();
    cambia();
  };
  async function ponCoord(n, la, lo) {
    // conserva el nombre de la ciudad si el punto queda cerca
    const l = blanco(n).lugar,
      km = (a, b) => {
        const k = Math.cos((a.lat * Math.PI) / 180);
        return Math.hypot(a.lat - b.lat, (a.lon - b.lon) * k) * 111.2;
      },
      p = { lat: +la.toFixed(6), lon: +lo.toFixed(6) },
      lejos = km(l, p) > 40;
    await traeCiudades();
    if (ciudades) {
      let m = [1e9];
      const k = Math.cos((la * Math.PI) / 180);
      for (const c of ciudades) {
        const q = (c.lat - la) ** 2 + ((c.lon - lo) * k) ** 2;
        if (q < m[0]) m = [q, c];
      }
      const { nombre, region, pais, zona } = m[1];
      l.zona = zona;
      if (lejos) Object.assign(l, { nombre, region, pais });
    }
    Object.assign(l, p);
    if (n === '1') d.ejemplo = false;
    sincroniza();
    cambia();
  }
  function leeCoord(s) {
    // enlace de Google Maps, decimales o grados, minutos y segundos
    let m =
        /!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/.exec(s) ||
        /@(-?\d+\.\d+),(-?\d+\.\d+)/.exec(s) ||
        /[?&](?:q|query|ll|center|destination)=(-?\d+\.\d+)(?:,|%2C)\s*(-?\d+\.\d+)/i.exec(s),
      r = m && [+m[1], +m[2]];
    if (!r && !/^https?:/i.test(s.trim())) {
      const t = s
          .toUpperCase()
          .replace(/[º˚]/g, '°')
          .replace(/[′’´`]/g, "'")
          .replace(/[″”“]|''/g, '"')
          .replace(/(\d),(\d{3,})(?=\D|$)/g, '$1.$2'),
        L = [...t.matchAll(/(-?\d+(?:\.\d+)?)\s*°?\s*(?:(\d+(?:\.\d+)?)\s*')?\s*(?:(\d+(?:\.\d+)?)\s*")?\s*([NSEWO])?/g)]
          .filter(x => x[1])
          .slice(0, 2)
          .map(x => {
            const v = Math.abs(+x[1]) + (+x[2] || 0) / 60 + (+x[3] || 0) / 3600;
            return x[1].startsWith('-') || /[SWO]/.test(x[4] || '') ? -v : v;
          });
      if (L.length === 2) r = L;
    }
    return r && Math.abs(r[0]) <= 90 && Math.abs(r[1]) <= 180 ? r : null;
  }
  $('panel').addEventListener('focusin', e => {
    if (e.target.classList.contains('ciudad')) {
      traeCiudades();
      e.target.select();
    }
  });
  $('panel').addEventListener('focusout', e => {
    if (e.target.classList.contains('ciudad')) {
      const n = e.target.id.slice(6);
      setTimeout(() => {
        if ($('sug' + n)) {
          cierra(n);
          sincroniza();
        }
      }, 180);
    }
  });
  $('panel').addEventListener('keydown', e => {
    if (!e.target.classList.contains('ciudad')) return;
    const n = e.target.id.slice(6),
      s = $('sug' + n);
    if (e.key === 'Escape') cierra(n);
    if (s.hidden || !op.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      act = (act + (e.key === 'ArrowDown' ? 1 : -1) + op.length) % op.length;
      [...s.children].forEach((l, i) => l.setAttribute('aria-selected', i === act));
      e.target.setAttribute('aria-activedescendant', `s${n}-${act}`);
    }
    if (e.key === 'Enter' && act >= 0) {
      e.preventDefault();
      ponLugar(n, op[act]);
    }
  });
  $('panel').addEventListener('pointerdown', e => {
    const l = e.target.closest('.sug li[id]');
    if (l) {
      e.preventDefault();
      const [n, i] = l.id.slice(1).split('-');
      ponLugar(n, op[+i]);
      $('ciudad' + n).blur();
    }
  });
  $('panel').addEventListener(
    'toggle',
    e => {
      if (e.target.id?.startsWith('exacto') && e.target.open) traeCiudades();
    },
    true
  );

  /* ---------- vistas aparte: pared, planisferio, carta y grabado ---------- */
  function abreOtra(o) {
    otra = { i: 0, ...o };
    elige(null);
    $('dato').hidden = true;
    $('otra').hidden = false;
    $('otra').classList.toggle('llena', !!o.llena);
    otra.pinta = () => {
      const h = otra.hojas(),
        n = h.length;
      otra.i = Math.min(otra.i, n - 1);
      const x = h[otra.i];
      $('otra').innerHTML =
        `<div>${typeof x === 'string' ? x : `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${x.W} ${x.H}" role="img">${x.grupos.map(g => Salida.grupoSVG(g, 'o', false)).join('')}</svg>`}</div><nav><b>${o.llena ? '' : esc(o.titulo) + (n > 1 ? ` (${otra.i + 1}/${n})` : '')}</b>${n > 1 ? `<button class="b i" data-mueve="-1" aria-label="${T('Anterior')}"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg></button><button class="b i" data-mueve="1" aria-label="${T('Siguiente')}"><svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg></button>` : ''}<button class="b" data-mueve="0">${T('Volver al cartel')}</button></nav>`;
      if (o.llena) $('otra').querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMid slice');
    };
    try {
      otra.pinta();
    } catch (e) {
      console.error(e);
      cierraOtra();
      avisa(T('Algo falló al dibujar. Deshaz el último cambio.'));
    }
  }
  const cierraOtra = () => {
    otra = null;
    $('otra').hidden = true;
    $('otra').innerHTML = '';
  };
  $('otra').addEventListener('click', e => {
    const b = e.target.closest('[data-mueve]');
    if (!b) return;
    const n = +b.dataset.mueve;
    if (!n) return cierraOtra();
    const k = otra.hojas().length;
    otra.i = (otra.i + n + k) % k;
    otra.pinta();
  });
  const paredVista = () => ({
      titulo: '',
      llena: true,
      viva: true,
      hojas: () => [Pared.pared(comp, { muro: U.muro, marco: U.marcoP, mueble: U.mueble, paspartu: U.paspartu })]
    }),
    planis = () => Carta.planisferio(d, D, d.lugar, {});
  let guardada = null;
  const unaHoja = (k, f) => () => (guardada?.k === k() ? guardada.v : (guardada = { k: k(), v: f() }).v);
  const explicadas = () => cielosDe(d).map(c => Carta.explica(d, D, c)),
    cielosCarta = () => {
      const v = document.querySelector('[name=cuando]:checked')?.value;
      if (v === 'cartel') return cieloDe(d);
      const f = new Intl.DateTimeFormat('en-CA', { timeZone: d.lugar.zona }).format(new Date());
      return cieloDe({ fecha: f, hora: '21:00', sinHora: false, lugar: d.lugar });
    },
    grabado = () =>
      Carta.grabado(d, D, cieloDe(d), {
        pieza: U.pieza,
        medida: +U.medida,
        material: U.material,
        aro: U.aro,
        lineas: U.lineas,
        reverso: U.reverso
      });
  const grabadoTexto = () => {
    try {
      const g = grabado();
      $('grabado-t').textContent = T(
        'El punto más chico mide {0} mm. Confirma con el taller qué tan fino graba su máquina.',
        num(+g.minimo.toFixed(2))
      );
    } catch (e) {}
  };

  /* ---------- descargar ---------- */
  let descargas,
    sinDescargas = false;
  const avisaDescargas = () => {
    const p = $('desc-t');
    if (p) {
      p.hidden = !sinDescargas;
      p.textContent = sinDescargas
        ? T('Aquí no se pueden guardar archivos. Abre la página en un navegador o pídele el PDF a Claude en el chat.')
        : '';
    }
  };
  const traeDescargas = web
    ? claude.use('downloads').then(x => {
        descargas = x;
        sinDescargas = !x;
        avisaDescargas();
      })
    : Promise.resolve();
  async function baja(nombre, b) {
    await traeDescargas;
    if (!web) {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(b);
      a.download = nombre;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 9e3);
      return true;
    }
    if (!descargas) {
      avisa(T('Aquí no se pueden guardar archivos. Abre la página en un navegador o pídele el PDF a Claude en el chat.'), 6e3);
      return false;
    }
    try {
      await descargas.save({ filename: nombre, data: b });
      return true;
    } catch (e) {
      avisa(
        {
          declined: T('Descarga cancelada.'),
          rate_limited: T('Ya hay una descarga abierta. Espera un momento.'),
          too_large: T('El archivo es demasiado grande para esta app. Elige menos resolución.'),
          host_unavailable: T('Esta app no puede guardar archivos. Abre la página en un navegador o en la computadora.')
        }[e.code] || T('No se pudo guardar. Pídele el PDF a Claude en el chat.'),
        6e3
      );
      return false;
    }
  }
  async function jpgDe(l, q = 0.93) {
    return new Uint8Array(await (await new Promise(s => l.toBlob(s, 'image/jpeg', q))).arrayBuffer());
  }
  async function paraImprimir(mm, q = d, enSVG) {
    // el mismo cartel con la foto a toda su resolución
    if (pedido) {
      cancelAnimationFrame(pedido);
      pedido = 0;
    }
    pinta();
    const f = fotosDe(q, true),
      c = Cartel.componer(q, D, cielos, f, new Map());
    if (f.foto && c.cajaFoto) {
      const w = c.cajaFoto[2] * (q.pos.foto?.[2] || 1);
      Object.assign(f.foto, recorte(c.cajaFoto, mm ? w * mm : 4000, false));
      f.foto.jpg = await jpgDe(f.foto.lienzo);
      if (enSVG) f.foto.url = f.foto.lienzo.toDataURL('image/jpeg', 0.92);
    }
    if (f.imagen) {
      const l = document.createElement('canvas');
      l.width = imagenBase.width;
      l.height = imagenBase.height;
      const x = l.getContext('2d');
      x.fillStyle = q.colores.papel;
      x.fillRect(0, 0, l.width, l.height);
      x.drawImage(imagenBase, 0, 0);
      f.imagen.jpg = await jpgDe(l, 0.95);
      f.imagen.url = imagenURL();
    }
    return c;
  }
  const ocupa = async (b, t, f) => {
    const a = b.textContent;
    b.disabled = true;
    b.textContent = t;
    await new Promise(r => setTimeout(r, 30));
    try {
      await f(v => {
        b.textContent = t + ' ' + Math.round(v * 100) + '%';
      });
    } catch (e) {
      console.error(e);
      avisa(T('No se pudo crear el archivo. Inténtalo otra vez.'));
    }
    b.disabled = false;
    b.textContent = a;
  };
  const tamano = () =>
      (d.hoja === 'libre'
        ? d.medida.map(x => x / 10).join('x')
        : T(HOJAS[d.hoja][0])
            .replace(/ × /g, 'x')
            .replace(/ (cm|pulgadas|in)$/, (_, u) => (u === 'cm' ? '' : ' in'))) +
      (d.horizontal && !esPantalla() ? ' ' + T('horizontal') : ''),
    titulo = () => d.textos.titulo || T('Primer Cielo'),
    letrero = t => tam => Letras.letra('t:' + d.letraTexto, t, tam);
  const pixeles = () => {
      const p = +$('ppp-png').value,
        w = Math.round((comp.W / 25.4) * p),
        h = Math.round((comp.H / 25.4) * p);
      $('pixeles').textContent =
        T('{0} × {1} píxeles.', num(w), num(h)) +
        (w * h > 9e7
          ? ' ' + T('Es muy grande: en un celular puede tardar varios minutos.')
          : p === 300
            ? ' ' + T('Es lo que suelen pedir los laboratorios.')
            : '');
    },
    hojaCasa = () => {
      const h = HOJAS[$('hoja-casa').value];
      return { hoja: [h[1], h[2]], titulo: titulo(), rotulo: (s, t) => Letras.letra('n:Familjen Grotesk', s, t) };
    },
    hojasCasa = () => {
      const p = Salida.mosaico(comp, hojaCasa());
      $('hojas-t').textContent =
        p.hojas === 1
          ? T('Cabe en una sola hoja. Imprime a tamaño real, sin ajustar a la página.')
          : T(
              'Son {0} hojas para recortar y pegar, con 8 mm de traslape. Imprime a tamaño real, sin ajustar a la página.',
              p.hojas
            );
    };
  const modo = () => {
    for (const p of todos('[data-modo]'))
      p.hidden = p.dataset.modo === 'pantalla' ? !esPantalla() : esPantalla() || p.dataset.modo !== U.modo;
  };
  const claro = () => ({
    ...copia(d),
    colores: { papel: '#FFFFFF', cielo: '#FFFFFF', estrella: '#1A1A1A', tinta: '#1A1A1A', acento: d.colores.acento },
    grad: { tipo: 'no', c2: '', c3: '' }
  });
  function zip(archivos) {
    // zip sin compresión, para juntar el DXF y el SVG
    const t = new Uint32Array(256).map((_, n) => {
        for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1;
        return n >>> 0;
      }),
      crc = b => {
        let c = ~0;
        for (const x of b) c = t[(c ^ x) & 255] ^ (c >>> 8);
        return ~c >>> 0;
      },
      P = [],
      C = [],
      u8 = new TextEncoder(),
      le = (...v) => new Uint8Array(v.flatMap(([n, b]) => [...Array(b)].map((_, i) => (n / 2 ** (8 * i)) & 255)));
    let pos = 0,
      tam = 0;
    for (const [n, s] of archivos) {
      const nb = u8.encode(n),
        b = u8.encode(s),
        k = crc(b),
        c = le(
          [0x04034b50, 4],
          [20, 2],
          [0x800, 2],
          [0, 2],
          [0, 2],
          [33, 2],
          [k, 4],
          [b.length, 4],
          [b.length, 4],
          [nb.length, 2],
          [0, 2]
        );
      P.push(c, nb, b);
      const q = le(
        [0x02014b50, 4],
        [20, 2],
        [20, 2],
        [0x800, 2],
        [0, 2],
        [0, 2],
        [33, 2],
        [k, 4],
        [b.length, 4],
        [b.length, 4],
        [nb.length, 2],
        [0, 2],
        [0, 2],
        [0, 2],
        [0, 2],
        [0, 4],
        [pos, 4]
      );
      C.push(q, nb);
      pos += c.length + nb.length + b.length;
      tam += q.length + nb.length;
    }
    return new Blob(
      [...P, ...C, le([0x06054b50, 4], [0, 2], [0, 2], [archivos.length, 2], [archivos.length, 2], [tam, 4], [pos, 4], [0, 2])],
      { type: 'application/zip' }
    );
  }

  /* ---------- guardar, llevar y traer diseños ---------- */
  let col = null,
    disenos = leeLocal('disenos', []),
    borra = null;
  const abreDiseno = async (j, n) => {
    await todoNuevo(repara(j));
    if (n) $('nombre').value = n;
    abre('momento');
    avisa(n ? T('Abriste {0}.', n) : T('Diseño abierto.'));
  };
  function muestra() {
    if (!$('lista')) return;
    $('donde').textContent = col
      ? T(
          'Se guardan en tu cuenta: puedes abrirlos desde el celular o la computadora. La foto se vuelve a elegir en cada aparato.'
        )
      : T('Por ahora se guardan en este aparato.');
    $('lista').innerHTML = disenos
      .map(
        (x, i) =>
          `<li><canvas width="10" height="14" data-mini="${i}"></canvas><div>${esc(x.nombre)}<small>${esc(new Date(x.guardado).toLocaleDateString(local(), { day: 'numeric', month: 'long', year: 'numeric' }))}</small></div><button type="button" class="b" data-abre="${i}">${T('Abrir')}</button><button type="button" class="b" data-borra="${i}">${T(borra === x.id ? '¿Seguro?' : 'Borrar')}</button></li>`
      )
      .join('');
    if (tab === 'guardar') miniaturas();
  }
  async function miniaturas() {
    if (!listo) return;
    for (const v of todos('[data-mini]')) {
      await respira();
      if (!v.isConnected || tab !== 'guardar') return;
      try {
        const q = repara(disenos[+v.dataset.mini].d);
        await asegura({ ...q, magnitud: 4 });
        const c = miniatura(q, 88);
        v.width = c.width;
        v.height = c.height;
        v.getContext('2d').drawImage(c, 0, 0);
      } catch (e) {
        console.error(e);
      }
    }
  }
  function repara(o) {
    // un diseño que viene de fuera: se completa y se revisa
    const x = Disenos.completar(o),
      color = /^#[0-9a-f]{6}$/i,
      f = (q, b) => {
        if (!/^(19|20|21)\d\d-\d\d-\d\d$/.test(q.fecha)) q.fecha = b.fecha;
        if (!/^\d\d:\d\d$/.test(q.hora)) q.hora = b.hora;
        const l = q.lugar;
        if (!(Math.abs(l.lat) <= 90 && Math.abs(l.lon) <= 180)) q.lugar = copia(b.lugar);
        try {
          new Intl.DateTimeFormat('en', { timeZone: l.zona });
        } catch (e) {
          q.lugar = copia(b.lugar);
        }
      };
    for (const k in x.colores) if (!color.test(x.colores[k])) x.colores[k] = INICIO.colores[k];
    if (!color.test(x.grad.c2)) x.grad.c2 = '#7A3B5D';
    if (!color.test(x.grad.c3)) x.grad.c3 = '';
    if (x.hoja !== 'libre' && !HOJAS[x.hoja]) x.hoja = '50x70';
    x.medida = [0, 1].map(i => Math.max(80, Math.min(2000, +x.medida[i] || INICIO.medida[i])));
    f(x, INICIO);
    f(x.dos, INICIO.dos);
    x.mirada = String(x.mirada);
    const val = (k, L, y) => {
      if (!L.includes(x[k])) x[k] = y;
    };
    val(
      'forma',
      Cartel.FORMAS.map(q => q[0]),
      'circulo'
    );
    val(
      'orla',
      Cartel.ORLAS.map(q => q[0]),
      'marcas'
    );
    val(
      'marco',
      Cartel.MARCOS.map(q => q[0]),
      'no'
    );
    val('cultura', ['iau', 'mexica', 'maya'], 'iau');
    val('idioma', Idioma.IDIOMAS, 'es');
    for (const k in x.pos)
      if (!/^[a-z]+[\w-]*$/i.test(k) || !Array.isArray(x.pos[k]) || x.pos[k].length !== 3 || !x.pos[k].every(Number.isFinite))
        delete x.pos[k];
    x.libres = (Array.isArray(x.libres) ? x.libres : [])
      .slice(0, 12)
      .filter(t => t && typeof t.t === 'string')
      .map((t, i) => ({
        id: /^\w+$/.test(t.id) ? t.id : 'l' + i,
        t: t.t.slice(0, 300),
        tam: +t.tam || 1,
        letra: t.letra === 'texto' ? 'texto' : 'titulo'
      }));
    x.resaltarMas = (Array.isArray(x.resaltarMas) ? x.resaltarMas : []).filter(k => /^[A-Za-z]{3}$/.test(k)).slice(0, 6);
    return x;
  }
  const resta = (a, b) => {
      const r = {};
      for (const k in a) {
        const x = a[k],
          y = b?.[k];
        if (JSON.stringify(x) === JSON.stringify(y)) continue;
        r[k] = x && y && typeof x === 'object' && typeof y === 'object' && !Array.isArray(x) && k !== 'pos' ? resta(x, y) : x;
      }
      return r;
    },
    flujo = async (b, F) => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(F)).arrayBuffer());
  async function codigo() {
    const b = await flujo(
      new TextEncoder().encode(JSON.stringify({ v: 2, ...resta(d, INICIO) })),
      new CompressionStream('deflate-raw')
    );
    return (
      'PC2.' +
      btoa(String.fromCharCode(...b))
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=+$/, '')
    );
  }
  async function descifra(s) {
    const m = /PC2\.([\w-]+)/.exec(s);
    if (!m) throw new Error('codigo');
    const b = Uint8Array.from(atob(m[1].replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(await flujo(b, new DecompressionStream('deflate-raw'))));
  }
  const copiaTexto = async (s, ok) => {
    try {
      await navigator.clipboard.writeText(s);
      avisa(ok);
    } catch (e) {
      $('codigo').value = s;
      $('codigo').select();
      avisa(T('Cópialo de la casilla de abajo.'));
    }
  };
  async function cuenta() {
    if (!web) return;
    const [db, us] = await Promise.all([claude.use('db'), claude.use('user')]),
      id = db && us ? await us.id() : null;
    if (!id) return;
    const c = db.collection('data/users/' + id);
    c.orderBy('guardado', 'desc')
      .limit(100)
      .onSnapshot(
        s => {
          col = c;
          disenos = s.docs.map(x => ({ id: x.id, ...x.data() })).filter(x => x.nombre && x.d);
          muestra();
        },
        () => {
          col = null;
          disenos = leeLocal('disenos', []);
          muestra();
        }
      );
  }

  /* ---------- botones ---------- */
  const A = {
    'de-noche': () => {
      d.sinHora = true;
      sincroniza();
      cambia();
    },
    sorpresa: () => {
      const q = DISENOS[Math.floor(Math.random() * DISENOS.length)],
        ps = Object.keys(PALETAS),
        n = Disenos.aplicar(d, q.id);
      if (!q.v.grad) {
        n.paleta = ps[Math.floor(Math.random() * ps.length)];
        n.colores = { ...PALETAS[n.paleta][1] };
        n.diseno = '';
      }
      todoNuevo(n);
    },
    'mas-texto': () => {
      if (d.libres.length >= 12) return;
      const id = Date.now().toString(36);
      d.libres.push({ id, t: T('Tu texto'), tam: 1, letra: 'texto' });
      sincroniza();
      cambia();
      $('libre-t-' + id).focus();
      $('libre-t-' + id).select();
      avisa(T('Arrástralo en el cartel para acomodarlo.'));
    },
    'subir-letra': () => $('archivo-letra').click(),
    elegir: () => $('archivo').click(),
    quitar: () => {
      fotoBase = null;
      botonesFoto();
      enBolsa('delete', 'actual').catch(() => {});
      pide();
    },
    'elegir-imagen': () => $('archivo-imagen').click(),
    'quitar-imagen': () => {
      imagenBase = null;
      botonesFoto();
      enBolsa('delete', 'imagen').catch(() => {});
      pide();
    },
    'ver-ciudad': () => mag(3.8),
    'ver-campo': () => mag(6.5),
    'ver-binos': () => mag(8),
    'a-pared': () => abreOtra(paredVista()),
    'ver-pared': () => abreOtra(paredVista()),
    'ver-explica': () =>
      abreOtra({
        titulo: T('Qué había en el cielo'),
        hojas: unaHoja(
          () =>
            'e' +
            JSON.stringify([
              d.fecha,
              d.hora,
              d.sinHora,
              d.lugar,
              d.dos,
              d.idioma,
              d.colores,
              d.grad,
              d.letraTitulo,
              d.letraTexto,
              d.nombresC,
              d.reloj,
              d.luz,
              d.formatoFecha,
              d.formatoCoord
            ]),
          explicadas
        )
      }),
    'ver-planis': () =>
      abreOtra({
        titulo: T('Planisferio'),
        hojas: unaHoja(() => 'p' + JSON.stringify([d.lugar, d.idioma, d.nombresC, d.reloj]), planis)
      }),
    'ver-carta': () =>
      conMessier(() => abreOtra({ titulo: T('Carta para observar'), hojas: () => [Carta.cartaObservar(d, D, cielosCarta())] })),
    'ver-grabado': () => abreOtra({ titulo: T('Grabado láser'), hojas: () => [grabado()] }),
    pdf: b =>
      ocupa(b, T('Creando PDF'), async () => {
        const c = await paraImprimir(300 / 25.4),
          f = await Salida.aPDF(c, {
            sangrado: d.sangrado,
            marcas: d.marcas,
            titulo: titulo(),
            letrero: letrero(
              `${T('Primer Cielo')} · ${num(comp.W / 10)} × ${num(comp.H / 10)} cm${d.sangrado ? ' · ' + T('sangrado de 3 mm') : ''}`
            )
          });
        if (await baja(`${T('Primer Cielo')} ${tamano()}${d.sangrado ? ' ' + T('con sangrado') : ''}.pdf`, f))
          avisa(T('PDF listo.'));
      }),
    svg: b =>
      ocupa(b, T('Creando SVG'), async () => {
        const c = await paraImprimir(300 / 25.4, d, true);
        if (
          await baja(
            `${T('Primer Cielo')} ${tamano()}.svg`,
            new Blob([Salida.aSVG(c, { sangrado: d.sangrado, titulo: titulo() })], { type: 'image/svg+xml' })
          )
        )
          avisa(T('SVG listo.'));
      }),
    lab: b =>
      ocupa(b, T('Creando imagen'), async av => {
        const p = +$('ppp-png').value,
          jpg = U.formato !== 'png',
          c = await paraImprimir(p / 25.4),
          f = await (jpg ? Salida.aJPG(c, { ppp: p, calidad: 0.95, avance: av }) : Salida.aPNG(c, { ppp: p, avance: av }));
        if (await baja(`${T('Primer Cielo')} ${tamano()} ${p}ppp.${jpg ? 'jpg' : 'png'}`, f)) avisa(T('Imagen lista.'));
      }),
    jpg: b =>
      ocupa(b, T('Creando imagen'), async () => {
        const c = await paraImprimir(6),
          f = await Salida.aJPG(c, { ancho: c.W > c.H ? 2200 : 1600, calidad: 0.9 });
        if (await baja(`${T('Primer Cielo')} ${tamano()}.jpg`, f)) avisa(T('Imagen lista.'));
      }),
    fondo: b =>
      ocupa(b, T('Creando imagen'), async av => {
        const c = await paraImprimir(10),
          f = await Salida.aPNG(c, { ancho: c.px[0], ppp: 96, avance: av });
        if (await baja(`${T('Primer Cielo')} ${tamano()}.png`, f)) avisa(T('Imagen lista.'));
      }),
    mosaico: b =>
      ocupa(b, T('Creando PDF'), async () => {
        const c = await paraImprimir(200 / 25.4, $('ahorro').checked ? claro() : d),
          f = await Salida.aMosaico(c, hojaCasa());
        if (
          await baja(
            `${T('Primer Cielo')} ${tamano()} ${T('en hojas {0}', T({ carta: 'Carta', oficio: 'Oficio', a4: 'A4', tabloide: 'Tabloide' }[$('hoja-casa').value]).toLowerCase())}.pdf`,
            f
          )
        )
          avisa(T('PDF listo.'));
      }),
    'pdf-explica': b =>
      ocupa(b, T('Creando PDF'), async () => {
        if (
          await baja(
            `${T('Hoja que explica el cielo')} ${d.fecha}.pdf`,
            await Salida.aPDF(explicadas(), { titulo: T('Qué había en el cielo') })
          )
        )
          avisa(T('PDF listo.'));
      }),
    'pdf-planis': b =>
      ocupa(b, T('Creando PDF'), async () => {
        if (
          await baja(
            T('Planisferio') + ' ' + Idioma.ciudad(d.lugar, lengua).replace(/[^\p{L}\p{N} ]/gu, '') + '.pdf',
            await Salida.aPDF(planis(), { titulo: T('Planisferio') })
          )
        )
          avisa(T('PDF listo.'));
      }),
    'pdf-carta': b =>
      conMessier(() =>
        ocupa(b, T('Creando PDF'), async () => {
          const c = cielosCarta();
          if (
            await baja(
              `${T('Carta del cielo')} ${c.q.fecha}.pdf`,
              await Salida.aPDF(Carta.cartaObservar(d, D, c), { titulo: T('Carta del cielo') })
            )
          )
            avisa(T('PDF listo.'));
        })
      ),
    'zip-grabado': b =>
      ocupa(b, T('Creando archivos'), async () => {
        const g = grabado();
        if (
          await baja(
            `${T('Grabado')} ${T({ redonda: 'Redonda', corazon: 'Corazón', placa: 'Placa' }[U.pieza]).toLowerCase()} ${U.medida} mm.zip`,
            zip([
              ['grabado.dxf', Salida.aDXF(g.capas, g.H)],
              ['grabado.svg', Salida.aSVG(g.archivo)],
              [
                T('leeme.txt'),
                T(
                  'Medidas en milímetros, a tamaño real. Capa CORTE: contorno de la pieza. Capa GRABADO: estrellas y textos. Capa LINEAS: constelaciones. Prueba primero en un sobrante del mismo material.'
                ) + '\r\n'
              ]
            ])
          )
        )
          avisa(T('Archivos listos.'));
      }),
    guardar: async () => {
      const nombre = $('nombre').value.trim() || d.textos.titulo.trim() || T('Sin nombre'),
        v = disenos.find(x => x.nombre === nombre),
        id = v?.id || 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        x = { nombre, d: copia(d), guardado: new Date().toISOString() };
      if (col) {
        try {
          await col.doc(id).set(x);
        } catch (e) {
          return avisa(T('No se pudo guardar. Inténtalo otra vez.'));
        }
      } else {
        disenos = [{ id, ...x }, ...disenos.filter(y => y.id !== id)];
        if (!guardaLocal('disenos', disenos)) return avisa(T('Este navegador no deja guardar aquí.'));
        muestra();
      }
      avisa(T(v ? 'Diseño actualizado.' : 'Diseño guardado.'));
    },
    'guarda-archivo': async () => {
      const n = $('nombre').value.trim() || titulo();
      if (
        await baja(
          `${T('Primer Cielo')} ${n.replace(/[^\p{L}\p{N} _-]/gu, '').slice(0, 60)}.json`,
          new Blob([JSON.stringify({ app: 'First Sky', nombre: n, d }, null, 1)], { type: 'application/json' })
        )
      )
        avisa(T('Archivo guardado.'));
    },
    'abre-archivo': () => $('archivo-diseno').click(),
    'copia-codigo': async () => copiaTexto(await codigo(), T('Código copiado.')),
    'copia-enlace': async () =>
      copiaTexto(
        location.origin + location.pathname + '#' + (await codigo()), // sin ?lang: abre en el idioma de quien lo reciba
        T('Enlace copiado. Lleva la fecha, el lugar y los textos.')
      ),
    lugares: () => {
      d.pos = {};
      elige(null);
      cambia();
    },
    nuevo: () => {
      todoNuevo(Disenos.nuevo(lengua), T('Empezaste de cero. Puedes deshacer.'));
    }
  };
  const mag = v => {
      d.magnitud = v;
      d.diseno = '';
      sincroniza();
      asegura().then(pide);
      cambia();
    },
    conMessier = f =>
      messier()
        .catch(() => {})
        .then(f);
  document.addEventListener('click', async e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (A[b.id]) {
      try {
        await A[b.id](b);
      } catch (x) {
        console.error(x);
        avisa(T('Algo falló. Inténtalo otra vez.'));
      }
      return;
    }
    const s = b.dataset;
    if (s.dis) {
      await todoNuevo(Disenos.aplicar(d, s.dis));
    }
    if (s.grupo !== undefined) {
      grupo = s.grupo;
      for (const x of todos('[data-grupo]')) x.setAttribute('aria-pressed', x.dataset.grupo === grupo);
      filtra();
      galeria();
    }
    if (b.closest('#ideas')) {
      d.textos.frase = b.textContent;
      d.ver.frase = true;
      sincroniza();
      cambia();
    }
    if (s.noche) {
      const [t, f, h, l] = Paneles.NOCHES[+s.noche];
      Object.assign(d, { fecha: f, hora: h, sinHora: false, ejemplo: false, lugar: copia(l) });
      if (d.luz.on) eligeLuz();
      sincroniza();
      cambia();
      avisa(T('{0}. Puedes deshacer.', T(t)), 4500);
    }
    if (s.quita) {
      d.resaltarMas = d.resaltarMas.filter(k => k !== s.quita);
      sincroniza();
      cambia();
    }
    if (s.borraLibre) {
      d.libres = d.libres.filter(t => t.id !== s.borraLibre);
      delete d.pos['libre' + s.borraLibre];
      sincroniza();
      cambia();
    }
    if (b.classList.contains('ahora')) {
      const q = blanco(b.id.slice(5)),
        p = Object.fromEntries(
          new Intl.DateTimeFormat('en-CA', {
            timeZone: q.lugar.zona,
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            hourCycle: 'h23'
          })
            .formatToParts(new Date())
            .map(x => [x.type, x.value])
        );
      q.fecha = `${p.year}-${p.month}-${p.day}`;
      q.hora = `${p.hour}:${p.minute}`;
      q.sinHora = false;
      if (d.luz.on) eligeLuz();
      sincroniza();
      cambia();
    }
    if (b.classList.contains('aqui')) {
      const n = b.id.slice(4);
      if (!navigator.geolocation) return avisa(T('Este navegador no da la ubicación.'));
      navigator.geolocation.getCurrentPosition(
        p => ponCoord(n, p.coords.latitude, p.coords.longitude),
        () => avisa(T('No me dieron permiso de ver la ubicación.'))
      );
    }
    if (s.abre) {
      const x = disenos[+s.abre];
      await abreDiseno(x.d, x.nombre);
    }
    if (s.borra) {
      const x = disenos[+s.borra];
      if (borra !== x.id) {
        borra = x.id;
        return muestra();
      }
      borra = null;
      if (col) {
        try {
          await col.doc(x.id).delete();
        } catch (z) {
          avisa(T('No se pudo borrar.'));
        }
      } else {
        disenos = disenos.filter(y => y.id !== x.id);
        guardaLocal('disenos', disenos);
      }
      muestra();
    }
  });
  function conecta() {
    // controles que no van ligados a un solo dato del diseño
    const al = (i, ev, f) => $(i).addEventListener(ev, f),
      archivo = (i, f) =>
        al(i, 'change', e => {
          const x = e.target.files[0];
          if (x) f(x);
          e.target.value = '';
        });
    archivo('archivo', f => ponFoto(f, true));
    archivo('archivo-imagen', f => ponImagen(f, true));
    archivo('archivo-letra', f => ponLetra(f, true));
    archivo('archivo-diseno', async f => {
      try {
        const j = JSON.parse(await f.text());
        if (!j?.d?.colores) throw 0;
        await abreDiseno(j.d, j.nombre);
      } catch (e) {
        avisa(T('Ese archivo no es un diseño de Primer Cielo.'));
      }
    });
    al('reloj', 'input', e => {
      d.hora = aHora(+e.target.value);
      d.sinHora = false;
      $('hora1').value = d.hora;
      todos('[data-k=sinHora]')[0].checked = false;
      cambia();
    });
    for (const n of ['1', '2']) {
      al('ciudad' + n, 'input', () => busca(n));
      for (const i of ['lat', 'lon'])
        al(i + n, 'change', () => {
          const la = parseFloat($('lat' + n).value.replace(',', '.')),
            lo = parseFloat($('lon' + n).value.replace(',', '.'));
          if (!(Math.abs(la) <= 90 && Math.abs(lo) <= 180)) {
            avisa(T('La latitud va de −90 a 90 y la longitud de −180 a 180. En México la longitud es negativa.'));
            return sincroniza();
          }
          ponCoord(n, la, lo);
        });
      al('zona' + n, 'change', e => {
        blanco(n).lugar.zona = e.target.value;
        cambia();
      });
      al('pega' + n, 'input', e => {
        const s = e.target.value;
        if (s.length < 5) return;
        const r = leeCoord(s);
        if (r) {
          ponCoord(n, ...r);
          avisa(T('Lugar marcado.'));
        } else if (/goo\.gl|maps\.app/.test(s))
          avisa(T('Ese enlace corto no trae las coordenadas. Ábrelo y copia el enlace largo.'), 5e3);
      });
    }
    al('propia-lista', 'change', e => {
      d.propia.hip = +e.target.value || 0;
      cambia();
    });
    al('otra-con', 'change', e => {
      const k = e.target.value;
      if (k && !d.resaltarMas.includes(k) && d.resaltarMas.length < 6) d.resaltarMas.push(k);
      e.target.value = '';
      sincroniza();
      cambia();
    });
    for (const i of ['ancho', 'alto'])
      al(i, 'input', () => {
        const v = [+$('ancho').value * 10, +$('alto').value * 10];
        if (v.every(x => x >= 80 && x <= 2000)) {
          d.medida = v;
          d.pos = {};
          cambia();
        }
      });
    al('ppp-png', 'change', () => comp && pixeles());
    al('hoja-casa', 'change', () => comp && hojasCasa());
    al('codigo', 'input', async e => {
      if (!/PC2\.[\w-]{8,}/.test(e.target.value)) return;
      try {
        const j = await descifra(e.target.value);
        await abreDiseno(j);
      } catch (x) {
        avisa(T('Ese código no está completo.'));
      }
    });
    for (const r of todos('[name=modo]'))
      r.addEventListener('change', () => {
        U.modo = r.value;
        guardaLocal('ui', U);
        modo();
        if (comp) informa(d.cancion.url.trim() ? enlace(d.cancion.url) : '');
      });
    for (const r of todos('[name=cuando]')) r.addEventListener('change', () => otra?.pinta());
  }
  const traduccion = async () => {
    if (lengua === 'en' && !Object.keys(EN).length)
      try {
        EN = await J('textos-en.json');
      } catch (e) {
        lengua = 'es';
      }
  };
  $('lengua').addEventListener('click', async () => {
    if (listo) anota();
    lengua = lengua === 'es' ? 'en' : 'es';
    guardaLocal('idioma', JSON.stringify(lengua));
    const u = new URL(location.href);
    if (u.searchParams.has('lang')) {
      u.searchParams.set('lang', lengua);
      history.replaceState(null, '', u);
    }
    await traduccion();
    // también lo que se puede deshacer, para que el ejemplo no regrese en el otro idioma
    hist = hist.map(j => JSON.stringify(Disenos.traducir(JSON.parse(j), lengua)));
    if (hist.length) guardaLocal('borrador', hist[hp]);
    d = Disenos.traducir(d, lengua);
    elige(null);
    $('dato').hidden = true;
    // la persona se queda en el mismo punto del mismo panel
    const abiertos = todos('#panel details').map(e => e.open),
      y = $('panel').scrollTop;
    construye();
    botonesFoto();
    abre(tab);
    todos('#panel details').forEach((e, i) => (e.open = abiertos[i]));
    $('panel').scrollTop = y;
    pide();
  });

  /* ---------- arranque ---------- */
  async function conAvance(u, total) {
    const r = await trae(u);
    if (!r.body?.getReader) return r.text();
    const l = r.body.getReader(),
      p = [];
    let n = 0;
    for (;;) {
      const { done, value } = await l.read();
      if (done) break;
      p.push(value);
      n += value.length;
      $('carga-p').value = Math.min(1, n / total);
    }
    return new TextDecoder().decode(await new Blob(p).arrayBuffer());
  }
  const traidas = {},
    guardada0 = (k, f) =>
      traidas[k] ||
      (traidas[k] = enBolsa('get', k)
        .then(x => x && f(x, false))
        .catch(() => {})); // lo que se guardó en este aparato, una sola vez
  async function arranca(h) {
    await traduccion();
    let b = h?.d,
      de = '';
    if (!web && /PC2\./.test(location.hash))
      try {
        b = await descifra(location.hash);
        de = T('Diseño abierto.');
        history.replaceState(null, '', location.pathname + location.search);
      } catch (e) {}
    if (!b) b = leeLocal('borrador', null);
    if (b) d = repara(b);
    if (d.ejemplo && !de) d = Disenos.traducir(d, lengua);
    if (h?.tab && TABS.some(t => t[0] === h.tab)) tab = h.tab;
    construye();
    abre(tab);
    try {
      const [e, c, n, v] = await Promise.all([
        conAvance('datos/estrellas.csv', 532600),
        J('datos/constelaciones.json'),
        J('datos/nombres.json'),
        J('datos/vialactea.json'),
        letras(),
        usaPropia() && Promise.race([guardada0('letra', ponLetra), new Promise(r => setTimeout(r, 2500))])
      ]);
      D.csv = e;
      D.estrellas = Cielo.leerEstrellas(e);
      D.constelaciones = c.sort((a, b) => a.es.localeCompare(b.es, 'es'));
      D.nombres = new Map(n);
      D.viaLactea = Cielo.leerViaLactea(v);
      await asegura();
    } catch (e) {
      console.error(e);
      // con file: tampoco se puede leer textos-en.json, así que el aviso va en los dos idiomas
      $('carga-t').textContent =
        location.protocol === 'file:'
          ? 'Este editor no funciona al abrir el archivo directamente. Ejecuta "npm start" en su carpeta y entra a http://localhost:8000. ' +
            'This editor can\u2019t run from a file opened directly. Run "npm start" in its folder and go to http://localhost:8000.'
          : T('No se pudieron cargar los datos del cielo. Revisa tu conexión y vuelve a abrir la página.');
      $('carga-p').hidden = true;
      return;
    }
    listo = true;
    construye();
    abre(tab);
    pinta();
    $('carga').hidden = true;
    anota();
    if (de) avisa(de);
    cuenta().catch(() => {});
    guardada0('actual', ponFoto);
    guardada0('imagen', ponImagen);
    guardada0('letra', ponLetra);
    setTimeout(() => todasLetras().catch(() => {}), 1500);
  }
  const hot = window.claude?.hot;
  hot?.snapshot?.(() => ({ d, tab }));
  if (hot?.ready) hot.ready(arranca);
  else arranca(hot?.data ?? {});
}
