/* First Sky · palabras del cartel en seis idiomas y formatos de fecha, hora y coordenadas.
   Los textos de la interfaz en inglés están en textos-en.json. */
(function (raiz) {
  'use strict';
  const V = {
    es: {
      nombre: 'Español',
      local: 'es-MX',
      y: 'y',
      astros: 'Sol|Luna|Mercurio|Venus|Marte|Júpiter|Saturno|Urano|Neptuno',
      rumbos: 'N E S O',
      ilum: '% iluminada',
      planetas: 'Planetas en el cielo',
      ninguno: 'Ningún planeta en el cielo',
      signos: 'Aries|Tauro|Géminis|Cáncer|Leo|Virgo|Libra|Escorpio|Sagitario|Capricornio|Acuario|Piscis',
      fases:
        'Luna nueva|Luna creciente|Cuarto creciente|Luna gibosa creciente|Luna llena|Luna gibosa menguante|Cuarto menguante|Luna menguante',
      brillo: 'Brillo de las estrellas',
      lunaMes: 'La Luna esos días',
      cenit: 'En lo más alto',
      hora: 'Hora',
      lugar: 'Lugar',
      fecha: 'Fecha',
      lat: 'Latitud',
      lon: 'Longitud',
      luna: 'Luna',
      signo: 'Signo',
      estrellas: 'Estrellas',
      sale: 'Amanecer',
      pone: 'Atardecer',
      con: 'Con',
      constelacion: 'Constelación'
    },
    en: {
      nombre: 'Inglés',
      local: 'en-US',
      y: 'and',
      astros: 'Sun|Moon|Mercury|Venus|Mars|Jupiter|Saturn|Uranus|Neptune',
      rumbos: 'N E S W',
      ilum: '% illuminated',
      planetas: 'Planets in the sky',
      ninguno: 'No planets in the sky',
      signos: 'Aries|Taurus|Gemini|Cancer|Leo|Virgo|Libra|Scorpio|Sagittarius|Capricorn|Aquarius|Pisces',
      fases: 'New moon|Waxing crescent|First quarter|Waxing gibbous|Full moon|Waning gibbous|Last quarter|Waning crescent',
      brillo: 'Star brightness',
      lunaMes: 'The Moon that week',
      cenit: 'Straight up',
      hora: 'Time',
      lugar: 'Place',
      fecha: 'Date',
      lat: 'Latitude',
      lon: 'Longitude',
      luna: 'Moon',
      signo: 'Star sign',
      estrellas: 'Stars',
      sale: 'Sunrise',
      pone: 'Sunset',
      con: 'With',
      constelacion: 'Constellation'
    },
    fr: {
      nombre: 'Francés',
      local: 'fr-FR',
      y: 'et',
      astros: 'Soleil|Lune|Mercure|Vénus|Mars|Jupiter|Saturne|Uranus|Neptune',
      rumbos: 'N E S O',
      ilum: ' % éclairée',
      planetas: 'Planètes dans le ciel',
      ninguno: 'Aucune planète dans le ciel',
      signos: 'Bélier|Taureau|Gémeaux|Cancer|Lion|Vierge|Balance|Scorpion|Sagittaire|Capricorne|Verseau|Poissons',
      fases:
        'Nouvelle lune|Premier croissant|Premier quartier|Gibbeuse croissante|Pleine lune|Gibbeuse décroissante|Dernier quartier|Dernier croissant',
      brillo: 'Éclat des étoiles',
      lunaMes: 'La Lune ces jours-là',
      cenit: 'Au plus haut',
      hora: 'Heure',
      lugar: 'Lieu',
      fecha: 'Date',
      lat: 'Latitude',
      lon: 'Longitude',
      luna: 'Lune',
      signo: 'Signe',
      estrellas: 'Étoiles',
      sale: 'Lever',
      pone: 'Coucher',
      con: 'Avec',
      constelacion: 'Constellation'
    },
    pt: {
      nombre: 'Portugués',
      local: 'pt-BR',
      y: 'e',
      astros: 'Sol|Lua|Mercúrio|Vênus|Marte|Júpiter|Saturno|Urano|Netuno',
      rumbos: 'N L S O',
      ilum: '% iluminada',
      planetas: 'Planetas no céu',
      ninguno: 'Nenhum planeta no céu',
      signos: 'Áries|Touro|Gêmeos|Câncer|Leão|Virgem|Libra|Escorpião|Sagitário|Capricórnio|Aquário|Peixes',
      fases: 'Lua nova|Lua crescente|Quarto crescente|Gibosa crescente|Lua cheia|Gibosa minguante|Quarto minguante|Lua minguante',
      brillo: 'Brilho das estrelas',
      lunaMes: 'A Lua nesses dias',
      cenit: 'No ponto mais alto',
      hora: 'Hora',
      lugar: 'Lugar',
      fecha: 'Data',
      lat: 'Latitude',
      lon: 'Longitude',
      luna: 'Lua',
      signo: 'Signo',
      estrellas: 'Estrelas',
      sale: 'Nascer do sol',
      pone: 'Pôr do sol',
      con: 'Com',
      constelacion: 'Constelação'
    },
    it: {
      nombre: 'Italiano',
      local: 'it-IT',
      y: 'e',
      astros: 'Sole|Luna|Mercurio|Venere|Marte|Giove|Saturno|Urano|Nettuno',
      rumbos: 'N E S O',
      ilum: '% illuminata',
      planetas: 'Pianeti nel cielo',
      ninguno: 'Nessun pianeta nel cielo',
      signos: 'Ariete|Toro|Gemelli|Cancro|Leone|Vergine|Bilancia|Scorpione|Sagittario|Capricorno|Acquario|Pesci',
      fases: 'Luna nuova|Luna crescente|Primo quarto|Gibbosa crescente|Luna piena|Gibbosa calante|Ultimo quarto|Luna calante',
      brillo: 'Luminosità delle stelle',
      lunaMes: 'La Luna in quei giorni',
      cenit: 'Nel punto più alto',
      hora: 'Ora',
      lugar: 'Luogo',
      fecha: 'Data',
      lat: 'Latitudine',
      lon: 'Longitudine',
      luna: 'Luna',
      signo: 'Segno',
      estrellas: 'Stelle',
      sale: 'Alba',
      pone: 'Tramonto',
      con: 'Con',
      constelacion: 'Costellazione'
    },
    de: {
      nombre: 'Alemán',
      local: 'de-DE',
      y: 'und',
      astros: 'Sonne|Mond|Merkur|Venus|Mars|Jupiter|Saturn|Uranus|Neptun',
      rumbos: 'N O S W',
      ilum: ' % beleuchtet',
      planetas: 'Planeten am Himmel',
      ninguno: 'Keine Planeten am Himmel',
      signos: 'Widder|Stier|Zwillinge|Krebs|Löwe|Jungfrau|Waage|Skorpion|Schütze|Steinbock|Wassermann|Fische',
      fases:
        'Neumond|Zunehmende Sichel|Erstes Viertel|Zunehmender Mond|Vollmond|Abnehmender Mond|Letztes Viertel|Abnehmende Sichel',
      brillo: 'Helligkeit der Sterne',
      lunaMes: 'Der Mond in diesen Tagen',
      cenit: 'Am höchsten Punkt',
      hora: 'Uhrzeit',
      lugar: 'Ort',
      fecha: 'Datum',
      lat: 'Breite',
      lon: 'Länge',
      luna: 'Mond',
      signo: 'Sternzeichen',
      estrellas: 'Sterne',
      sale: 'Sonnenaufgang',
      pone: 'Sonnenuntergang',
      con: 'Mit',
      constelacion: 'Sternbild'
    }
  };
  const IDS = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune'],
    ZOD = ['Ari', 'Tau', 'Gem', 'Cnc', 'Leo', 'Vir', 'Lib', 'Sco', 'Sgr', 'Cap', 'Aqr', 'Psc'];
  const FASES = [
    'Luna nueva',
    'Luna creciente',
    'Cuarto creciente',
    'Luna gibosa creciente',
    'Luna llena',
    'Luna gibosa menguante',
    'Cuarto menguante',
    'Luna menguante'
  ];
  for (const k in V) {
    const v = V[k];
    v.id = k;
    v.astros = Object.fromEntries(v.astros.split('|').map((n, i) => [IDS[i], n]));
    v.signos = Object.fromEntries(v.signos.split('|').map((n, i) => [ZOD[i], n]));
    v.fases = Object.fromEntries(v.fases.split('|').map((n, i) => [FASES[i], n]));
    const [n, e, s, o] = v.rumbos.split(' ');
    v.rumbos = [
      n,
      n + n + e,
      n + e,
      e + n + e,
      e,
      e + s + e,
      s + e,
      s + s + e,
      s,
      s + s + o,
      s + o,
      o + s + o,
      o,
      o + n + o,
      n + o,
      n + n + o
    ];
  }
  const voz = i => V[i] || V.es;
  const lista = (a, i) =>
    a.length < 2
      ? a.join('')
      : a.slice(0, -1).join(', ') +
        ' ' +
        (voz(i).y === 'y' && /^h?i(?!e)/i.test(a[a.length - 1]) ? 'e' : voz(i).y) +
        ' ' +
        a[a.length - 1];

  // la estrella cuya luz de aquel día está por llegar, o llegó hace poco
  const LUZ = {
    // la frase y cómo termina si la luz todavía no llega o si ya llegó
    es: ['{0}, a {1} años luz. Su luz de ese día {3}', 'llega en {2}', 'llegó en {2}'],
    en: ['{0}, {1} light-years away. Its light from that day {3}', 'arrives in {2}', 'arrived in {2}'],
    fr: ['{0}, à {1} années-lumière. Sa lumière de ce jour-là {3}', 'arrive en {2}', 'est arrivée en {2}'],
    pt: ['{0}, a {1} anos-luz. Sua luz daquele dia {3}', 'chega em {2}', 'chegou em {2}'],
    it: ['{0}, a {1} anni luce. La sua luce di quel giorno {3}', 'arriva nel {2}', 'è arrivata nel {2}'],
    de: ['{0}, {1} Lichtjahre entfernt. Ihr Licht von jenem Tag {3}', 'kommt {2} an', 'kam {2} an']
  };
  function luz(idioma, nombre, al, llega) {
    const [frase, porLlegar, llegada] = LUZ[idioma] || LUZ.es;
    return frase
      .replace('{3}', +llega < Date.now() ? llegada : porLlegar)
      .replace('{0}', nombre)
      .replace('{1}', al.toLocaleString(voz(idioma).local, { maximumFractionDigits: 1 }))
      .replace('{2}', llega.getUTCFullYear());
  }

  // de dónde salen los datos, al pie del cartel
  const CRED = {
    es: [
      'Estrellas: ESA Hipparcos.',
      'Constelaciones: IAU, Sky & Telescope y Stellarium.',
      'Figuras mexicas: Stellarium, a partir de Sahagún.',
      'Figuras mayas: E. Rodas-Quito y J. Mejuto, UNAH.',
      'Planetas verificados con NASA JPL.'
    ],
    en: [
      'Stars: ESA Hipparcos.',
      'Constellations: IAU, Sky & Telescope and Stellarium.',
      'Mexica figures: Stellarium, after Sahagún.',
      'Maya figures: E. Rodas-Quito and J. Mejuto, UNAH.',
      'Planets checked against NASA JPL.'
    ],
    fr: [
      'Étoiles : ESA Hipparcos.',
      'Constellations : IAU, Sky & Telescope et Stellarium.',
      'Figures mexicas : Stellarium, d’après Sahagún.',
      'Figures mayas : E. Rodas-Quito et J. Mejuto, UNAH.',
      'Planètes vérifiées avec NASA JPL.'
    ],
    pt: [
      'Estrelas: ESA Hipparcos.',
      'Constelações: IAU, Sky & Telescope e Stellarium.',
      'Figuras mexicas: Stellarium, a partir de Sahagún.',
      'Figuras maias: E. Rodas-Quito e J. Mejuto, UNAH.',
      'Planetas conferidos com NASA JPL.'
    ],
    it: [
      'Stelle: ESA Hipparcos.',
      'Costellazioni: IAU, Sky & Telescope e Stellarium.',
      'Figure mexica: Stellarium, da Sahagún.',
      'Figure maya: E. Rodas-Quito e J. Mejuto, UNAH.',
      'Pianeti verificati con NASA JPL.'
    ],
    de: [
      'Sterne: ESA Hipparcos.',
      'Sternbilder: IAU, Sky & Telescope und Stellarium.',
      'Mexica-Figuren: Stellarium, nach Sahagún.',
      'Maya-Figuren: E. Rodas-Quito und J. Mejuto, UNAH.',
      'Planeten geprüft mit NASA JPL.'
    ]
  };
  const creditos = (idioma, cultura) => {
    const c = CRED[idioma] || CRED.es;
    return [c[0], c[cultura === 'mexica' ? 2 : cultura === 'maya' ? 3 : 1], c[4]].join(' ');
  };

  const romano = n => {
    let s = '';
    for (const [v, l] of [
      [1000, 'M'],
      [900, 'CM'],
      [500, 'D'],
      [400, 'CD'],
      [100, 'C'],
      [90, 'XC'],
      [50, 'L'],
      [40, 'XL'],
      [10, 'X'],
      [9, 'IX'],
      [5, 'V'],
      [4, 'IV'],
      [1, 'I']
    ])
      while (n >= v) {
        s += l;
        n -= v;
      }
    return s;
  };
  const FECHAS = [
    ['larga', '25 de abril de 2004'],
    ['completa', 'domingo, 25 de abril de 2004'],
    ['puntos', '25 · 04 · 2004'],
    ['diagonal', '25/04/2004'],
    ['romana', 'XXV · IV · MMIV'],
    ['iso', '2004-04-25']
  ];
  function fecha(f, formato, idioma) {
    const [a, m, d] = f.split('-').map(Number),
      p = n => String(n).padStart(2, '0'),
      t = new Date(Date.UTC(a, m - 1, d, 12)),
      dmy = idioma === 'en' ? [p(m), p(d), a] : [p(d), p(m), a];
    if (formato === 'puntos') return dmy.join(' · ');
    if (formato === 'diagonal') return dmy.join('/');
    if (formato === 'romana') return [d, m, a].map(romano).join(' · ');
    if (formato === 'iso') return f;
    return new Intl.DateTimeFormat(voz(idioma).local, {
      timeZone: 'UTC',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      ...(formato === 'completa' ? { weekday: 'long' } : {})
    }).format(t);
  }
  const doce = (reloj, idioma) => reloj === '12' || (reloj !== '24' && (idioma === 'es' || idioma === 'en'));
  function hora(h, reloj, idioma) {
    const [a, m] = h.split(':');
    return doce(reloj, idioma)
      ? `${+a % 12 || 12}:${m}\u00a0${idioma === 'es' ? (+a < 12 ? 'a.\u00a0m.' : 'p.\u00a0m.') : +a < 12 ? 'AM' : 'PM'}`
      : `${+a}:${m}`;
  }
  function coord(lat, lon, formato, idioma) {
    const r = voz(idioma).rumbos,
      g = (v, p, n) => {
        const l = v >= 0 ? p : n;
        v = Math.abs(v);
        if (formato !== 'gms') return v.toFixed(4) + '°\u00a0' + l;
        const s = Math.round(v * 3600);
        return `${Math.floor(s / 3600)}°\u00a0${String(Math.floor(s / 60) % 60).padStart(2, '0')}'\u00a0${String(s % 60).padStart(2, '0')}"\u00a0${l}`;
      };
    return [g(lat, r[0], r[8]), g(lon, r[4], r[12])];
  }

  /* Ciudades que en inglés y en español se llaman distinto, por país: inglés=español. Después van otros nombres con
     los que se buscan, entre ellos el de datos/ciudades.csv. Están cotejados con Unicode CLDR y GeoNames. */
  const CIUDADES = {
    AE: 'Abu Dhabi=Abu Dabi|Dubai=Dubái',
    AM: 'Yerevan=Ereván',
    AT: 'Vienna=Viena=Wien|Salzburg=Salzburgo',
    AU: 'Sydney=Sídney|Adelaide=Adelaida',
    AZ: 'Baku=Bakú',
    BD: 'Dhaka=Daca|Chattogram=Chattogram=Chittagong',
    BE: 'Brussels=Bruselas=Bruxelles|Antwerp=Amberes=Antwerpen|Ghent=Gante=Gent|Bruges=Brujas=Brugge|Liège=Lieja|Leuven=Lovaina|Mechelen=Malinas',
    BF: 'Ouagadougou=Uagadugú',
    BG: 'Sofia=Sofía',
    BR: 'Rio de Janeiro=Río de Janeiro|Brasília=Brasilia|Manaus=Manaos',
    BT: 'Thimphu=Timbu',
    BZ: 'Belize City=Ciudad de Belice',
    CA: "Montreal=Montreal=Montréal|Quebec City=Quebec=Québec|St. John's=San Juan de Terranova",
    CD: 'Kinshasa=Kinsasa',
    CH: 'Zurich=Zúrich=Zürich|Geneva=Ginebra=Genève|Basel=Basilea|Bern=Berna|Lausanne=Lausana|Lucerne=Lucerna=Luzern',
    CI: 'Abidjan=Abiyán',
    CM: 'Douala=Duala|Yaoundé=Yaundé',
    CN: 'Beijing=Pekín=Peking|Shanghai=Shanghái|Guangzhou=Cantón|Nanjing=Nankín',
    CU: 'Havana=La Habana',
    CZ: 'Prague=Praga=Praha',
    DE: 'Berlin=Berlín|Munich=Múnich=München|Hamburg=Hamburgo|Cologne=Colonia=Köln|Frankfurt=Fráncfort=Frankfurt am Main|Nuremberg=Núremberg=Nürnberg|Dresden=Dresde|Hanover=Hannover|Aachen=Aquisgrán|Freiburg=Friburgo de Brisgovia|Mainz=Maguncia|Regensburg=Ratisbona|Trier=Tréveris|Göttingen=Gotinga',
    DJ: 'Djibouti=Yibuti',
    DK: 'Copenhagen=Copenhague=København|Aarhus=Aarhus=Århus',
    DZ: 'Algiers=Argel|Oran=Orán',
    EE: 'Tallinn=Tallin',
    EG: 'Cairo=El Cairo|Alexandria=Alejandría|Giza=Guiza',
    ES: 'Seville=Sevilla',
    ET: 'Addis Ababa=Adís Abeba',
    FR: 'Paris=París|Marseille=Marsella|Nice=Niza|Bordeaux=Burdeos|Strasbourg=Estrasburgo|Avignon=Aviñón|Perpignan=Perpiñán|Rouen=Ruan',
    GB: 'London=Londres|Edinburgh=Edimburgo',
    GE: 'Tbilisi=Tiflis',
    GH: 'Accra=Acra',
    GR: 'Athens=Atenas=Athina|Thessaloniki=Salónica=Thessaloníki|Piraeus=El Pireo|Patras=Patras=Pátra',
    GT: 'Guatemala City=Ciudad de Guatemala',
    HT: 'Port-au-Prince=Puerto Príncipe',
    ID: 'Jakarta=Yakarta',
    IE: 'Dublin=Dublín',
    IL: 'Jerusalem=Jerusalén|Nazareth=Nazaret',
    IN: 'New Delhi=Nueva Delhi|Mumbai=Bombay|Kolkata=Calcuta=Calcutta|Chennai=Chennai=Madras|Bengaluru=Bangalore|Varanasi=Benarés',
    IQ: 'Baghdad=Bagdad|Basra=Basora=Basrah',
    IR: 'Tehran=Teherán',
    IS: 'Reykjavik=Reikiavik=Reykjavík',
    IT: 'Rome=Roma|Milan=Milán=Milano|Naples=Nápoles=Napoli|Turin=Turín=Torino|Florence=Florencia=Firenze|Venice=Venecia=Venezia|Genoa=Génova|Bologna=Bolonia|Syracuse=Siracusa',
    JO: 'Amman=Ammán',
    JP: 'Tokyo=Tokio|Kyoto=Kioto',
    KR: 'Seoul=Seúl',
    LA: 'Vientiane=Vientián',
    LT: 'Vilnius=Vilna',
    LU: 'Luxembourg=Luxemburgo',
    LY: 'Tripoli=Trípoli',
    MA: 'Marrakesh=Marrakech|Tangier=Tánger|Fez=Fez=Fes',
    MK: 'Skopje=Skopie',
    MM: 'Yangon=Rangún=Rangoon',
    MN: 'Ulaanbaatar=Ulán Bator=Ulan Bator',
    MO: 'Macau=Macao',
    MR: 'Nouakchott=Nuakchot',
    MX: 'Mexico City=Ciudad de México=CDMX=Distrito Federal',
    NL: 'Amsterdam=Ámsterdam|The Hague=La Haya=Den Haag|Rotterdam=Róterdam|Groningen=Groninga|Nijmegen=Nimega',
    NP: 'Kathmandu=Katmandú',
    OM: 'Muscat=Mascate',
    PA: 'Panama City=Ciudad de Panamá',
    PL: 'Warsaw=Varsovia=Warszawa|Krakow=Cracovia=Kraków|Wrocław=Breslavia',
    PT: 'Lisbon=Lisboa|Porto=Oporto',
    RO: 'Bucharest=Bucarest=București',
    RS: 'Belgrade=Belgrado=Beograd',
    RU: 'Moscow=Moscú=Moskva|Saint Petersburg=San Petersburgo=St. Petersburg|Kazan=Kazán|Yekaterinburg=Ekaterimburgo|Kaliningrad=Kaliningrado|Volgograd=Volgogrado',
    SA: 'Riyadh=Riad|Mecca=La Meca=Makkah|Medina=Medina=Madinah',
    SD: 'Khartoum=Jartum',
    SE: 'Stockholm=Estocolmo|Gothenburg=Gotemburgo=Göteborg|Uppsala=Upsala',
    SG: 'Singapore=Singapur',
    SI: 'Ljubljana=Liubliana',
    SO: 'Mogadishu=Mogadiscio',
    SY: 'Damascus=Damasco|Aleppo=Alepo',
    TD: "N'Djamena=Yamena",
    TN: 'Tunis=Túnez',
    TR: 'Istanbul=Estambul|Izmir=Esmirna=İzmir',
    TW: 'Taipei=Taipéi',
    UA: 'Kyiv=Kiev|Odesa=Odesa=Odessa|Lviv=Leópolis',
    US: 'New York=Nueva York=New York City=NYC|Los Angeles=Los Ángeles|Philadelphia=Filadelfia|New Orleans=Nueva Orleans|Indianapolis=Indianápolis',
    UZ: 'Tashkent=Taskent|Samarkand=Samarcanda',
    VN: 'Ho Chi Minh City=Ciudad Ho Chi Minh=Saigon|Hanoi=Hanói',
    YE: 'Aden=Adén',
    ZA: 'Cape Town=Ciudad del Cabo|Johannesburg=Johannesburgo|Gqeberha=Gqeberha=Port Elizabeth'
  };
  for (const p in CIUDADES) CIUDADES[p] = CIUDADES[p].split('|').map(x => x.split('='));
  const region = l => (l.region && l.region !== l.nombre ? l.region : '');
  // todos los nombres de una ciudad: el inglés, el español y los demás con los que se busca
  const nombres = l => {
    if (l.pais === 'MX' && region(l)) return [l.nombre]; // en Chiapas hay otra Ciudad de México
    return (CIUDADES[l.pais] || []).find(x => x.includes(l.nombre)) || [l.nombre];
  };
  function ciudad(l, idioma) {
    const [en, es] = nombres(l);
    return (idioma === 'en' ? en : idioma === 'es' && es) || l.nombre;
  }
  const paises = {};
  function pais(clave, idioma) {
    try {
      return (paises[idioma] ??= new Intl.DisplayNames([idioma], { type: 'region' })).of(clave);
    } catch (e) {
      return clave;
    }
  }
  // «Toluca, Estado de México» o «London, United Kingdom». El país no se escribe si es México y el cartel va en español
  const lugar = (l, idioma) =>
    [ciudad(l, idioma), region(l), l.pais && !(l.pais === 'MX' && idioma === 'es') ? pais(l.pais, idioma) : '']
      .filter(Boolean)
      .join(', ');

  // el editor abre en el idioma que pide el enlace, en el que la persona eligió o en el primero de su navegador que tengamos
  const EDITOR = ['es', 'en'],
    delEditor = (enlace, elegido, navegador) =>
      [enlace, elegido, ...navegador].map(i => String(i).slice(0, 2).toLowerCase()).find(i => EDITOR.includes(i)) || 'en';

  const Idioma = {
    IDIOMAS: Object.keys(V),
    voz,
    lista,
    luz,
    creditos,
    romano,
    FECHAS,
    fecha,
    hora,
    coord,
    CIUDADES,
    nombres,
    ciudad,
    region,
    pais,
    lugar,
    delEditor
  };
  raiz.Idioma = Idioma;
  if (typeof module === 'object' && module.exports) module.exports = Idioma;
})(typeof self !== 'undefined' ? self : globalThis);
