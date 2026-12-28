/* First Sky · colores, diseños listos y el estado inicial.
   Un diseño solo cambia cómo se ve el cartel. Nunca toca la fecha, el lugar, los textos ni las estrellas. */
(function (raiz) {
  'use strict';
  const p = (papel, cielo, estrella, tinta, acento) => ({ papel, cielo, estrella, tinta, acento });
  const PALETAS = {
    ciruela: ['Ciruela', p('#F1D3C7', '#35142F', '#FFF3E4', '#35142F', '#FF7A55')],
    petroleo: ['Petróleo', p('#0F4852', '#062B33', '#F6ECD6', '#F6ECD6', '#FF9A84')],
    barro: ['Barro', p('#BC5031', '#430F10', '#FFEAD3', '#FFF0DE', '#FFC552')],
    papel: ['Tinta azul', p('#FFFFFF', '#FFFFFF', '#1B2B9B', '#1B2B9B', '#E0382A')],
    nieve: ['Nieve', p('#FAFAF8', '#15171C', '#FFFFFF', '#15171C', '#E4572E')],
    noche: ['Noche', p('#0F1014', '#0F1014', '#F3F1EC', '#F3F1EC', '#8FB8FF')],
    medianoche: ['Medianoche', p('#0D1D42', '#0D1D42', '#F4EBD4', '#F4EBD4', '#F0B95B')],
    oro: ['Oro', p('#17130E', '#17130E', '#E4C482', '#E4C482', '#FFE9B8')],
    plata: ['Plata', p('#DDE1E4', '#2B3138', '#F7FAFC', '#2B3138', '#6E8BA6')],
    rosado: ['Oro rosa', p('#F8E9E3', '#4A262B', '#F6CDBB', '#7E4038', '#DE8C72')],
    pergamino: ['Pergamino', p('#EFE3C8', '#EFE3C8', '#2B2116', '#2B2116', '#A93226')],
    lavanda: ['Lavanda', p('#E4DCF2', '#37295E', '#FFF8E8', '#37295E', '#F2A04E')],
    bosque: ['Bosque', p('#E6EBDC', '#15382C', '#F8F4DE', '#15382C', '#E89F33')],
    celeste: ['Celeste', p('#CFE6F3', '#1B5E97', '#FFFFFF', '#174A78', '#FFCF5C')],
    talavera: ['Talavera', p('#F7F5EC', '#1A3E96', '#FDFBF2', '#1A3E96', '#F0A80E')],
    mango: ['Mango', p('#FFBA32', '#7C1D3F', '#FFF1CF', '#7C1D3F', '#FF6A4D')],
    bugambilia: ['Bugambilia', p('#C91C68', '#4E0C38', '#FFEAF1', '#FFF2F6', '#FFC93F')],
    cempasuchil: ['Cempasúchil', p('#F58F16', '#3C1A52', '#FFF0D0', '#331546', '#FFE04A')],
    jade: ['Jade', p('#0C6A5B', '#06332C', '#EAF7DF', '#EDF8E4', '#FFB84A')],
    plano: ['Plano', p('#1D4F91', '#1D4F91', '#EDF4FC', '#EDF4FC', '#FFD54A')],
    rubor: ['Rubor', p('#FBDDE0', '#8E2F4E', '#FFF4EC', '#7A2342', '#FFB03A')],
    vino: ['Vino', p('#4A0F22', '#2B0613', '#FBE6D9', '#FBE6D9', '#F28B70')],
    grafito: ['Grafito', p('#E9E8E4', '#33363B', '#FFFFFF', '#26282C', '#D9442F')],
    salvia: ['Salvia', p('#C9D5C3', '#2E4038', '#FFFBEA', '#26352E', '#F4C44E')]
  };

  // todo lo que decide el aspecto; un diseño parte de aquí
  const BASE = {
    forma: 'circulo',
    mirada: 'auto',
    tamCielo: 1,
    grad: { tipo: 'no', c2: '#7A3B5D', c3: '' },
    capas: {
      lineas: true,
      constelaciones: true,
      nombres: true,
      viaLactea: true,
      luna: true,
      planetas: true,
      sol: true,
      cardinales: true,
      cuadricula: false,
      ecliptica: false,
      ecuador: false,
      fronteras: false,
      messier: false,
      colorReal: false
    },
    nombresC: 'es',
    nombresHasta: 2.15,
    magnitud: 6.5,
    tamEstrella: 1,
    contraste: 1,
    estilo: 'punto',
    resaltar: true,
    alinea: 'izquierda',
    letraTitulo: 'Rufina',
    letraNombres: '',
    letraTexto: 'Familjen Grotesk',
    tipo: {
      tamTitulo: 1,
      tamTexto: 1,
      espTitulo: 0,
      espTexto: 0,
      intTexto: 1,
      mayTitulo: false,
      mayTexto: false,
      mayNombres: false
    },
    lineasC: { estilo: 'continua', grosor: 1, fuerza: 1 },
    via: { fuerza: 1, estilo: 'manchas' },
    astros: { tam: 1, color: 'acento', real: false, lejanos: false },
    cuad: { tipo: 'ecuatorial', paso: 'amplia' },
    atenua: false,
    cultura: 'iau',
    tamRotulo: 1,
    mayRotulo: false,
    proy: 'estereo',
    giro: 0,
    espejo: false,
    campo: 1,
    orla: 'marcas',
    marco: 'no',
    acomodo: 'abajo',
    datosComo: 'lineas',
    leyenda: { brillo: false, lunas: false },
    adornos: {
      silueta: 'no',
      cometa: false,
      cn: '',
      cx: 0.3,
      cy: 0.3,
      ca: 25,
      ct: 0.7,
      fugaz: false,
      fx: 0.66,
      fy: 0.26,
      fa: -38,
      ft: 1
    }
  };
  const MEXICO = { nombre: 'Ciudad de México', region: '', pais: 'MX', lat: 19.4326, lon: -99.1332, zona: 'America/Mexico_City' };
  const INICIO = {
    v: 2,
    ejemplo: true,
    fecha: '2004-04-25',
    hora: '21:00',
    sinHora: false,
    lugar: MEXICO,
    hoja: '50x70',
    medida: [500, 700],
    horizontal: false,
    diseno: 'primero',
    paleta: 'ciruela',
    colores: PALETAS.ciruela[1],
    ...BASE,
    resaltarMas: [],
    signo: 'auto',
    idioma: 'es',
    formatoFecha: 'larga',
    reloj: 'auto',
    formatoCoord: 'decimal',
    textos: {
      titulo: 'Tu primer cielo',
      nombres: '',
      frase: 'Así brillaba todo allá arriba la noche en que llegaste.',
      lugar: '',
      fecha: '',
      firma: '',
      signo: 'su signo',
      signo2: ''
    },
    libres: [],
    ver: {
      titulo: true,
      nombres: true,
      frase: true,
      datos: true,
      hora: true,
      coords: true,
      planetas: true,
      firma: true,
      luna: true,
      qr: true,
      foto: true,
      imagen: true,
      creditos: true
    },
    luz: { on: false, hip: 0 },
    propia: { on: false, hip: 0, texto: '' },
    cenit: false,
    cancion: { url: '', titulo: 'Nuestra canción', artista: '' },
    foto: { zoom: 1, x: 0, y: 0, forma: 'recto', tono: 'color' },
    sangrado: true,
    marcas: false,
    dos: {
      on: false,
      auto: false,
      acomodo: 'escalera',
      fecha: '2003-09-14',
      hora: '21:00',
      sinHora: false,
      lugar: MEXICO,
      pie1: 'La noche en que llegaste',
      pie2: 'La noche en que llegué'
    },
    pos: {}
  };

  const C = o => ({ capas: { ...BASE.capas, ...o } }),
    t = o => ({ tipo: { ...BASE.tipo, ...o } }),
    ln = (estilo, grosor = 1, fuerza = 1) => ({ lineasC: { estilo, grosor, fuerza } }),
    gr = (tipo, c2, c3 = '') => ({ grad: { tipo, c2, c3 } }),
    si = (silueta, o = {}) => ({ adornos: { ...BASE.adornos, silueta, ...o } });
  // [id, nombre, grupo, paleta, cambios]
  const DISENOS = [
    ['primero', 'Primer cielo', 'Clásicos', 'ciruela', {}],
    [
      'galeria',
      'Galería',
      'Clásicos',
      'nieve',
      {
        alinea: 'centro',
        letraTitulo: 'Jost',
        letraTexto: 'Jost',
        ...t({ mayTitulo: true, espTitulo: 0.16, tamTitulo: 0.74 }),
        orla: 'linea',
        ...C({ constelaciones: false, nombres: false }),
        acomodo: 'abajo'
      }
    ],
    [
      'medianoche',
      'Medianoche',
      'Clásicos',
      'medianoche',
      {
        alinea: 'centro',
        letraTitulo: 'Marcellus',
        letraTexto: 'Marcellus',
        ...t({ mayTitulo: true, espTitulo: 0.1, tamTitulo: 0.86 }),
        orla: 'grados',
        marco: 'doble',
        estilo: 'destello',
        ...C({ nombres: false })
      }
    ],
    [
      'oro',
      'Hoja de oro',
      'Clásicos',
      'oro',
      {
        alinea: 'centro',
        letraTitulo: 'Poiret One',
        letraTexto: 'Jost',
        ...t({ mayTitulo: true, espTitulo: 0.08, tamTitulo: 0.92 }),
        orla: 'doble',
        marco: 'esquinas',
        estilo: 'destello',
        ...C({ constelaciones: false }),
        ...ln('continua', 0.8)
      }
    ],
    [
      'atlas',
      'Atlas antiguo',
      'Clásicos',
      'pergamino',
      {
        alinea: 'centro',
        letraTitulo: 'Rufina',
        letraTexto: 'Rufina',
        orla: 'rumbos',
        marco: 'doble',
        estilo: 'atlas',
        nombresC: 'la',
        mayRotulo: true,
        ...C({ cuadricula: true, ecliptica: true, ecuador: true }),
        ...ln('puntos', 1.1),
        leyenda: { brillo: true, lunas: true },
        via: { fuerza: 1, estilo: 'curvas' }
      }
    ],
    [
      'plata',
      'Luna de plata',
      'Clásicos',
      'plata',
      {
        letraTitulo: 'Italiana',
        letraTexto: 'Jost',
        orla: 'cuentas',
        estilo: 'resplandor',
        ...C({ constelaciones: false }),
        astros: { ...BASE.astros, tam: 1.7, color: 'estrella' },
        acomodo: 'arriba',
        alinea: 'centro'
      }
    ],
    [
      'llegada',
      'Recién llegada',
      'Nacimiento',
      'rubor',
      {
        forma: 'medallon',
        alinea: 'centro',
        letraTitulo: 'Young Serif',
        letraTexto: 'Familjen Grotesk',
        marco: 'costura',
        orla: 'no',
        estilo: 'destello',
        ...ln('puntos', 1.2),
        ...C({ nombres: false, cardinales: false })
      }
    ],
    [
      'cuna',
      'Cuna',
      'Nacimiento',
      'celeste',
      {
        forma: 'domo',
        acomodo: 'arriba',
        alinea: 'centro',
        letraTitulo: 'Young Serif',
        letraTexto: 'Familjen Grotesk',
        ...gr('vertical', '#6FB3DA', '#F9DDB4'),
        ...si('montes'),
        estilo: 'destello',
        ...C({ nombres: false }),
        orla: 'linea'
      }
    ],
    [
      'alba',
      'Reloj del día',
      'Nacimiento',
      'salvia',
      { orla: 'horas', letraTitulo: 'Spectral', letraTexto: 'Spectral', ...C({ nombres: false }), datosComo: 'lineas' }
    ],
    [
      'ventana',
      'Ventana abierta',
      'Nacimiento',
      'petroleo',
      {
        forma: 'ventana',
        ...si('ciudad'),
        letraTitulo: 'Gloock',
        letraTexto: 'Familjen Grotesk',
        estilo: 'resplandor',
        ...C({ constelaciones: false })
      }
    ],
    [
      'corazon',
      'Corazón',
      'Románticos',
      'vino',
      {
        forma: 'corazon',
        alinea: 'centro',
        letraTitulo: 'Sacramento',
        letraTexto: 'Jost',
        ...C({ constelaciones: false, nombres: false, cardinales: false }),
        estilo: 'destello',
        orla: 'linea',
        acomodo: 'abajo'
      }
    ],
    [
      'carta',
      'Carta de amor',
      'Románticos',
      'rosado',
      {
        forma: 'ovalo',
        alinea: 'centro',
        letraTitulo: 'Pinyon Script',
        letraTexto: 'Spectral',
        marco: 'esquinas',
        orla: 'doble',
        ...C({ constelaciones: false, nombres: false, cardinales: false }),
        ...ln('continua', 0.8, 0.8)
      }
    ],
    [
      'atardecer',
      'Última luz',
      'Románticos',
      'vino',
      {
        colores: p('#1C0A1E', '#20103F', '#FFF1DC', '#FFE9D6', '#FFC27A'),
        forma: 'pliego',
        ...gr('vertical', '#8E2F62', '#F58A54'),
        ...si('montes'),
        letraTitulo: 'La Belle Aurore',
        letraTexto: 'Jost',
        estilo: 'resplandor',
        ...C({ constelaciones: false, nombres: false }),
        alinea: 'centro'
      }
    ],
    [
      'picado',
      'Papel picado',
      'México',
      'mango',
      {
        marco: 'picado',
        alinea: 'centro',
        letraTitulo: 'Gloock',
        letraTexto: 'Familjen Grotesk',
        estilo: 'destello',
        orla: 'cuentas',
        ...C({ nombres: false }),
        via: { fuerza: 1.2, estilo: 'trama' }
      }
    ],
    [
      'volcanes',
      'Los volcanes',
      'México',
      'ciruela',
      {
        colores: p('#F3D9C4', '#1F1B4A', '#FFF6E6', '#3A1D3F', '#FF8A5C'),
        forma: 'pliego',
        ...gr('vertical', '#7C3F78', '#F7A072'),
        ...si('volcanes'),
        letraTitulo: 'Rufina',
        mirada: '135',
        estilo: 'destello',
        ...C({ constelaciones: false })
      }
    ],
    [
      'mexica',
      'Cielo mexica',
      'México',
      'barro',
      {
        cultura: 'mexica',
        resaltar: false,
        letraTitulo: 'League Gothic',
        letraTexto: 'Familjen Grotesk',
        ...t({ mayTitulo: true, espTitulo: 0.03 }),
        orla: 'cuentas',
        estilo: 'anillo',
        ...ln('continua', 2.4, 1.7),
        tamRotulo: 1.25,
        ...C({ nombres: false }),
        nombresC: 'la'
      }
    ],
    [
      'maya',
      'Cielo maya',
      'México',
      'jade',
      {
        cultura: 'maya',
        resaltar: false,
        letraTitulo: 'Marcellus',
        letraTexto: 'Marcellus',
        ...t({ mayTitulo: true, espTitulo: 0.05, tamTitulo: 0.9 }),
        orla: 'doble',
        estilo: 'anillo',
        ...ln('continua', 2.2, 1.7),
        tamRotulo: 1.2,
        ...C({ nombres: false }),
        nombresC: 'la',
        alinea: 'centro'
      }
    ],
    [
      'talavera',
      'Talavera',
      'México',
      'talavera',
      {
        forma: 'medallon',
        orla: 'doble',
        marco: 'redondo',
        alinea: 'centro',
        letraTitulo: 'Gloock',
        letraTexto: 'Jost',
        estilo: 'destello',
        ...C({ nombres: false, cardinales: false }),
        via: { fuerza: 1.1, estilo: 'trama' }
      }
    ],
    [
      'desierto',
      'Noche en el desierto',
      'México',
      'cempasuchil',
      {
        forma: 'ventana',
        ...gr('vertical', '#7A2B5E', '#F2703A'),
        ...si('desierto'),
        letraTitulo: 'Young Serif',
        letraTexto: 'Familjen Grotesk',
        estilo: 'destello',
        ...C({ constelaciones: false })
      }
    ],
    [
      'plano',
      'Plano',
      'Técnicos',
      'plano',
      {
        letraTitulo: 'Spline Sans Mono',
        letraTexto: 'Spline Sans Mono',
        ...t({ mayTitulo: true, tamTitulo: 0.72 }),
        orla: 'grados',
        marco: 'fino',
        datosComo: 'tabla',
        ...C({ cuadricula: true, ecuador: true, ecliptica: true, messier: true }),
        cuad: { tipo: 'altazimut', paso: 'amplia' },
        estilo: 'rayos',
        nombresC: 'abr',
        resaltar: false,
        ...ln('continua', 0.8)
      }
    ],
    [
      'ficha',
      'Ficha',
      'Técnicos',
      'grafito',
      {
        acomodo: 'lateral',
        letraTitulo: 'League Gothic',
        letraTexto: 'Familjen Grotesk',
        ...t({ mayTitulo: true, espTitulo: 0.02 }),
        datosComo: 'tabla',
        orla: 'linea',
        ...C({ nombres: false })
      }
    ],
    [
      'profundo',
      'Cielo profundo',
      'Técnicos',
      'noche',
      {
        colores: p('#07080C', '#07080C', '#F5F3EE', '#F5F3EE', '#FFD79A'),
        magnitud: 8,
        estilo: 'resplandor',
        ...C({ lineas: false, constelaciones: false, nombres: false, cardinales: false, colorReal: true }),
        resaltar: false,
        astros: { ...BASE.astros, color: 'natural' },
        orla: 'no',
        alinea: 'centro',
        letraTitulo: 'Jost',
        letraTexto: 'Jost',
        ...t({ mayTitulo: true, espTitulo: 0.3, tamTitulo: 0.58, espTexto: 0.04 }),
        via: { fuerza: 1.5, estilo: 'manchas' }
      }
    ],
    [
      'vinilo',
      'Disco',
      'Técnicos',
      'noche',
      {
        colores: p('#F2C230', '#141212', '#FFF8E4', '#141212', '#E8432E'),
        orla: 'no',
        ...C({ cuadricula: true, constelaciones: false, nombres: false, cardinales: false }),
        cuad: { tipo: 'altazimut', paso: 'surcos' },
        letraTitulo: 'Familjen Grotesk',
        letraTexto: 'Familjen Grotesk',
        ...ln('continua', 0.9, 0.9),
        resaltar: false
      }
    ],
    [
      'naipe',
      'Naipe',
      'Técnicos',
      'nieve',
      {
        colores: p('#FBF7EE', '#B3261E', '#FFF6E8', '#2A1512', '#F2B632'),
        marco: 'naipe',
        forma: 'hexagono',
        orla: 'doble',
        alinea: 'centro',
        letraTitulo: 'Gloock',
        letraTexto: 'Spectral',
        estilo: 'atlas',
        ...C({ constelaciones: false, nombres: false, cardinales: false }),
        via: { fuerza: 1.2, estilo: 'trama' }
      }
    ],
    [
      'estreno',
      'Función de estreno',
      'Técnicos',
      'vino',
      {
        colores: p('#101820', '#101820', '#F7EFDD', '#F7EFDD', '#FF5A3C'),
        acomodo: 'cartelera',
        letraTitulo: 'League Gothic',
        letraNombres: 'Familjen Grotesk',
        letraTexto: 'Jost',
        ...t({ mayTitulo: true, tamTitulo: 1.7, espTitulo: 0.01, mayNombres: true }),
        datosComo: 'corrido',
        alinea: 'centro',
        orla: 'no',
        ...gr('radial', '#0C3C4A', '#101820'),
        ...C({ cardinales: false, constelaciones: false, nombres: false }),
        estilo: 'resplandor'
      }
    ],
    [
      'escalera',
      'Dos llegadas',
      'Dos cielos',
      'lavanda',
      { dos: 'escalera', letraTitulo: 'Rufina', orla: 'marcas', ...C({ constelaciones: false }) }
    ],
    [
      'orbita',
      'En órbita',
      'Dos cielos',
      'cempasuchil',
      {
        dos: 'orbita',
        letraTitulo: 'Young Serif',
        orla: 'linea',
        estilo: 'destello',
        ...C({ constelaciones: false, cardinales: false })
      }
    ],
    [
      'union',
      'Un solo cielo',
      'Dos cielos',
      'bugambilia',
      {
        dos: 'union',
        alinea: 'centro',
        letraTitulo: 'La Belle Aurore',
        letraTexto: 'Jost',
        orla: 'no',
        ...C({ constelaciones: false, nombres: false, cardinales: false }),
        estilo: 'destello'
      }
    ],
    [
      'pareja',
      'Lado a lado',
      'Dos cielos',
      'noche',
      {
        dos: 'lado',
        alinea: 'centro',
        letraTitulo: 'Italiana',
        letraTexto: 'Jost',
        orla: 'linea',
        marco: 'fino',
        ...C({ constelaciones: false, cardinales: false })
      }
    ],
    [
      'corazones',
      'Dos corazones',
      'Dos cielos',
      'rosado',
      {
        dos: 'lado',
        forma: 'corazon',
        alinea: 'centro',
        letraTitulo: 'Pinyon Script',
        letraTexto: 'Spectral',
        orla: 'linea',
        ...C({ constelaciones: false, nombres: false, cardinales: false })
      }
    ]
  ].map(([id, nombre, grupo, paleta, v]) => ({ id, nombre, grupo, paleta, v }));

  const copia = o => JSON.parse(JSON.stringify(o)),
    ESTILO = Object.keys(BASE);
  function aplicar(d, id) {
    // deja el contenido intacto y cambia el aspecto
    const q = DISENOS.find(x => x.id === id);
    if (!q) return d;
    const { dos, colores, ...v } = q.v,
      n = copia({
        ...d,
        ...BASE,
        ...v,
        diseno: id,
        paleta: colores ? '' : q.paleta,
        colores: colores || PALETAS[q.paleta][1],
        pos: {}
      });
    if (dos) n.dos = { ...n.dos, on: true, acomodo: dos, auto: !d.dos.on || !!d.dos.auto };
    else if (n.dos.auto) n.dos = { ...n.dos, on: false, auto: false };
    return n;
  }
  function completar(j) {
    // rellena lo que falte en un diseño guardado, aunque sea de una versión anterior
    const mezcla = (a, b) => {
      if (Array.isArray(a)) return Array.isArray(b) ? b : a;
      if (a && typeof a === 'object') {
        const r = {};
        const libre = a === INICIO.pos;
        for (const k of new Set([...Object.keys(a), ...(libre || !Object.keys(a).length ? Object.keys(b || {}) : [])]))
          r[k] = k in a ? mezcla(a[k], b && typeof b === 'object' ? b[k] : undefined) : b[k];
        return r;
      }
      return b === undefined || b === null || typeof b !== typeof a ? a : b;
    };
    const d = mezcla(INICIO, j);
    if (j && !j.v) {
      d.v = 2;
      d.nombresC = j.latin ? 'la' : 'es';
      d.diseno = '';
    }
    d.paleta = j && typeof j.paleta === 'string' ? j.paleta : d.paleta;
    return copia(d);
  }

  // lo que trae escrito un cartel nuevo, según el idioma del editor. En español es lo que dice INICIO.
  const EJEMPLO = {
    en: {
      textos: {
        titulo: 'Your first sky',
        frase: 'This is how it all shone up there the night you arrived.',
        signo: 'star sign'
      },
      dos: { pie1: 'The night you arrived', pie2: 'The night I arrived' },
      cancion: { titulo: 'Our song' },
      idioma: 'en',
      nombresC: 'la'
    }
  };
  function nuevo(idioma) {
    const n = copia(INICIO);
    for (const [k, v] of Object.entries(EJEMPLO[idioma] || {})) n[k] = typeof v === 'object' ? { ...n[k], ...v } : v;
    return n;
  }
  // el cartel de ejemplo cambia de idioma junto con el editor. Si la persona ya escribió su título o su frase, se queda como está
  function traducir(d, a) {
    const antes = nuevo(a === 'en' ? 'es' : 'en'),
      ahora = nuevo(a),
      n = copia(d),
      cambia = (q, x, y, claves) => {
        for (const k of claves) if (q[k] === x[k]) q[k] = y[k];
      };
    if (d.textos.titulo !== antes.textos.titulo || d.textos.frase !== antes.textos.frase) return d;
    for (const g of ['textos', 'dos', 'cancion']) cambia(n[g], antes[g], ahora[g], Object.keys(EJEMPLO.en[g]));
    cambia(n, antes, ahora, d.cultura === 'iau' ? ['idioma', 'nombresC'] : ['idioma']);
    return n;
  }
  const Disenos = { PALETAS, BASE, INICIO, DISENOS, ESTILO, aplicar, completar, nuevo, traducir };
  raiz.Disenos = Disenos;
  if (typeof module === 'object' && module.exports) module.exports = Disenos;
})(typeof self !== 'undefined' ? self : globalThis);
