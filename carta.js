/* First Sky · otras piezas para imprimir o grabar con el mismo cielo:
   planisferio (rueda y funda), carta para observar, hoja que explica el cielo y pieza para grabado láser. Cada una devuelve carteles listos para salida.js. */
(function (raiz) {
  'use strict';
  const nodo = typeof module === 'object' && module.exports,
    usa = (n, g) => (nodo ? require(n) : raiz[g]);
  const C = usa('./cielo.js', 'Cielo'),
    Z = usa('./trazos.js', 'Trazos'),
    L = usa('./letras.js', 'Letras'),
    I = usa('./idioma.js', 'Idioma'),
    M = usa('./mapa.js', 'Mapa'),
    Q = usa('./piezas.js', 'Piezas'),
    X = usa('./disenos.js', 'Disenos');
  const G = Math.PI / 180,
    { P, circulo, rect, tramo, mez } = Z,
    { letra, dividir } = L,
    NEGRO = '#111111',
    GRIS = '#8A8A8A';
  const TX = {
    es: {
      rueda: 'Rueda de estrellas',
      cara: ['cara norte', 'cara sur'],
      funda: 'Funda',
      norte: 'NORTE',
      sur: 'SUR',
      este: 'ESTE',
      oeste: 'OESTE',
      recorta: 'Recorta',
      dobla: 'Dobla hacia atrás y pega',
      ventana: 'Recorta esta ventana',
      hora: 'La escala del arco es la hora de tu reloj',
      verano: 'En horario de verano, réstale una hora a tu reloj.',
      como: 'Cómo armarlo',
      usar: 'Cómo usarlo',
      arma1: [
        'Imprime a tamaño real, en hojas gruesas si puedes.',
        'Recorta la rueda y la funda. Abre la ventana con una navaja.',
        'Dobla las pestañas, pégalas a un cartón del mismo tamaño y mete la rueda.'
      ],
      arma2: [
        'Imprime las cuatro hojas a tamaño real.',
        'Recorta las dos ruedas y pégalas espalda con espalda, con las marcas de arriba juntas.',
        'Recorta las fundas y sus ventanas. Pégalas una contra otra por las pestañas y mete la rueda.'
      ],
      uso1: [
        'Gira la rueda hasta que la fecha quede junto a la hora.',
        'La ventana muestra lo que hay arriba en ese momento.',
        'Voltea hacia donde mires y sostén ese rumbo abajo.'
      ],
      uso2: [
        'Gira la rueda hasta que la fecha quede junto a la hora.',
        'Mira al norte con la cara norte y al sur con la cara sur.',
        'Lo de abajo de la ventana es el horizonte; lo de arriba, el cenit.'
      ],
      para: 'Hecho para',
      planetas: 'Los planetas y la Luna no aparecen porque cambian de lugar entre las estrellas.',
      titulo: 'El cielo sobre',
      tips: [
        'Espera 15 minutos en la oscuridad para que se acostumbren tus ojos.',
        'Levanta la hoja sobre tu cabeza, con el norte de la hoja hacia el norte.',
        'El centro es lo que tienes justo arriba y la orilla es el horizonte.',
        'Los círculos marcan 30° y 60° de altura. Un puño con el brazo estirado mide unos 10°.'
      ],
      esanoche: 'Esa noche',
      altura: 'de altura',
      ninguno: 'Ningún planeta a simple vista sobre el horizonte.',
      bajo: 'bajo el horizonte',
      sol: 'El Sol sale a las {0} y se pone a las {1}.',
      dia: 'A esa hora todavía hay luz de día.',
      ex: {
        que: 'Qué había en el cielo',
        rumbos: ['norte', 'noreste', 'este', 'sureste', 'sur', 'suroeste', 'oeste', 'noroeste'],
        leer: 'Cómo leer el mapa',
        leer1:
          'Es el cielo completo, como si te acostaras a mirar hacia arriba con la cabeza hacia el norte. Por eso el este queda a la izquierda.',
        leer2:
          'El centro es lo que estaba justo encima y la orilla es el horizonte. Entre más grande el punto, más brillante la estrella.',
        semana: 'La Luna esos días',
        hsol: 'El Sol',
        sol1: 'Amaneció a las {0} y se ocultó a las {1}: el día duró {2} horas y {3} minutos.',
        dia: 'A esa hora era de día. Las estrellas estaban ahí, pero la luz del Sol no dejaba verlas.',
        crepusculo: 'A esa hora quedaba luz de crepúsculo.',
        noche: 'A esa hora ya era noche cerrada.',
        hluna: 'La Luna',
        luna1: '{0}, con {1} % del disco iluminado.',
        luna2: 'Estaba a {0}° de altura hacia el {1} y a {2} km de aquí.',
        luna3: 'Estaba bajo el horizonte, a {0} km de aquí.',
        luna4: 'La siguiente {0} fue el {1}.',
        hplan: 'Los planetas',
        plan1: '{0}, en {1}, a {2}° de altura hacia el {3}.',
        plan2: 'Bajo el horizonte: {0}.',
        plan3: 'Ninguno de los que se ven a simple vista estaba arriba.',
        hbri: 'La estrella más brillante',
        bri: '{0}, a {1} años luz. La luz que llegó ese día salió en {2}.',
        bri2: '{0}, a {1} años luz. La luz que llegó ese día salió hace más de dos mil años.',
        halta: 'La más alta',
        alta: '{0}, a {1}° del punto más alto del cielo.',
        hsigno: 'Su signo',
        sig1: 'Es {0}, y ese día el Sol también se veía en la constelación de {1}.',
        sig2: 'Es {0}, aunque ese día el Sol se veía en la constelación de {1}. Los signos se fijaron hace unos dos mil años y desde entonces el eje de la Tierra ha ido girando.',
        hluz: 'La luz de ese día',
        luz1: '{0} está a {1} años luz. La luz que salió de ahí ese día llegó aquí en {2}.',
        luz2: '{0} está a {1} años luz. La luz que salió de ahí ese día llegará aquí en {2}.',
        hcuantas: 'Cuántas estrellas',
        cuantas: 'En un cielo oscuro se podían ver unas {0} estrellas a simple vista.'
      }
    },
    pt: {
      rueda: 'Planisfério celeste',
      cara: ['face norte', 'face sul'],
      funda: 'Capa',
      norte: 'NORTE',
      sur: 'SUL',
      este: 'LESTE',
      oeste: 'OESTE',
      recorta: 'Recorte',
      dobla: 'Dobre para trás e cole',
      ventana: 'Recorte esta janela',
      hora: 'O arco indica a hora do relógio',
      verano: 'No horário de verão, subtraia uma hora do relógio.',
      como: 'Como montar',
      usar: 'Como usar',
      arma1: [
        'Imprima em tamanho real, de preferência em papel grosso.',
        'Recorte o disco e a capa. Abra a janela com um estilete.',
        'Dobre as abas, cole-as num cartão do mesmo tamanho e encaixe o disco.'
      ],
      arma2: [
        'Imprima as quatro folhas em tamanho real.',
        'Recorte os discos e cole um no verso do outro, alinhando as marcas do topo.',
        'Recorte as capas e as janelas. Una as capas pelas abas e encaixe o disco.'
      ],
      uso1: [
        'Gire o disco até alinhar a data com a hora.',
        'A janela mostra o céu daquele momento.',
        'Olhe em qualquer direção e mantenha esse lado para baixo.'
      ],
      uso2: [
        'Gire o disco até alinhar a data com a hora.',
        'Use a face norte ao olhar para o norte e a sul ao olhar para o sul.',
        'A base da janela é o horizonte e o topo fica acima da sua cabeça.'
      ],
      para: 'Feito para',
      planetas: 'A Lua e os planetas não aparecem porque se movem entre as estrelas.',
      titulo: 'O céu de',
      tips: [
        'Deixe os olhos se adaptarem ao escuro por 15 minutos.',
        'Segure a folha acima da cabeça, com o norte apontado para o norte.',
        'O centro fica acima da cabeça e a borda é o horizonte.',
        'Os círculos marcam 30° e 60° de altura. Com o braço estendido, o punho cobre cerca de 10°.'
      ],
      esanoche: 'Naquela noite',
      altura: 'de altura',
      ninguno: 'Nenhum planeta visível a olho nu acima do horizonte.',
      bajo: 'abaixo do horizonte',
      sol: 'O Sol nasce às {0} e se põe às {1}.',
      dia: 'Ainda há luz do dia nessa hora.',
      ex: {
        que: 'O que havia no céu',
        rumbos: ['norte', 'nordeste', 'leste', 'sudeste', 'sul', 'sudoeste', 'oeste', 'noroeste'],
        leer: 'Como ler o mapa',
        leer1: 'Imagine o céu inteiro visto deitado, com a cabeça para o norte. Por isso o leste fica à esquerda.',
        leer2: 'O centro fica acima da cabeça e a borda é o horizonte. Quanto maior o ponto, mais brilhante é a estrela.',
        semana: 'A Lua naquela semana',
        hsol: 'O Sol',
        sol1: 'Nasceu às {0} e se pôs às {1}. O dia durou {2} horas e {3} minutos.',
        dia: 'Era dia. As estrelas estavam lá, mas a luz do Sol as escondia.',
        crepusculo: 'Ainda era crepúsculo nessa hora.',
        noche: 'Já estava totalmente escuro.',
        hluna: 'A Lua',
        luna1: '{0}, com {1}% do disco iluminado.',
        luna2: 'Estava a {0}° de altura na direção {1}, a {2} km de distância.',
        luna3: 'Estava abaixo do horizonte, a {0} km de distância.',
        luna4: 'A próxima fase de {0} foi em {1}.',
        hplan: 'Os planetas',
        plan1: '{0}, em {1}, a {2}° de altura na direção {3}.',
        plan2: 'Abaixo do horizonte: {0}.',
        plan3: 'Nenhum planeta visível a olho nu estava acima do horizonte.',
        hbri: 'A estrela mais brilhante',
        bri: '{0}, a {1} anos-luz. A luz que chegou naquele dia saiu de lá em {2}.',
        bri2: '{0}, a {1} anos-luz. A luz que chegou naquele dia saiu de lá há mais de dois mil anos.',
        halta: 'A mais alta',
        alta: '{0}, a {1}° do ponto mais alto do céu.',
        hsigno: 'Seu signo',
        sig1: 'É {0}. Naquele dia, o Sol também estava na constelação de {1}.',
        sig2: 'É {0}, mas naquele dia o Sol estava na constelação de {1}. Os signos foram definidos há cerca de dois mil anos. Desde então, o eixo da Terra mudou de orientação.',
        hluz: 'A luz daquele dia',
        luz1: '{0} fica a {1} anos-luz. A luz que saiu de lá naquele dia chegou aqui em {2}.',
        luz2: '{0} fica a {1} anos-luz. A luz que saiu de lá naquele dia chegará aqui em {2}.',
        hcuantas: 'Quantas estrelas',
        cuantas: 'Sob um céu escuro, cerca de {0} estrelas eram visíveis a olho nu.'
      }
    },
    en: {
      rueda: 'Star wheel',
      cara: ['north side', 'south side'],
      funda: 'Sleeve',
      norte: 'NORTH',
      sur: 'SOUTH',
      este: 'EAST',
      oeste: 'WEST',
      recorta: 'Cut',
      dobla: 'Fold back and glue',
      ventana: 'Cut out this window',
      hora: 'The scale on the arc is your clock time',
      verano: 'During daylight saving time, subtract one hour from your clock.',
      como: 'How to build it',
      usar: 'How to use it',
      arma1: [
        'Print at actual size, on heavy paper if you can.',
        'Cut out the wheel and the sleeve. Open the window with a craft knife.',
        'Fold the tabs, glue them to a card of the same size and slide the wheel in.'
      ],
      arma2: [
        'Print all four sheets at actual size.',
        'Cut out both wheels and glue them back to back, with the top marks together.',
        'Cut out the sleeves and their windows. Glue them to each other by the tabs and slide the wheel in.'
      ],
      uso1: [
        'Turn the wheel until the date meets the time.',
        'The window shows what is up at that moment.',
        'Face any direction and hold that side at the bottom.'
      ],
      uso2: [
        'Turn the wheel until the date meets the time.',
        'Face north with the north side and south with the south side.',
        'The bottom of the window is the horizon; the top is straight up.'
      ],
      para: 'Made for',
      planetas: 'Planets and the Moon are missing because they move among the stars.',
      titulo: 'The sky over',
      tips: [
        'Give your eyes 15 minutes in the dark to adapt.',
        'Hold the sheet over your head, with its north side pointing north.',
        'The center is straight up and the edge is the horizon.',
        'The circles mark 30° and 60° of height. A fist at arm’s length spans about 10°.'
      ],
      esanoche: 'That night',
      altura: 'high',
      ninguno: 'No naked-eye planets above the horizon.',
      bajo: 'below the horizon',
      sol: 'The Sun rises at {0} and sets at {1}.',
      dia: 'There is still daylight at that time.',
      ex: {
        que: 'What was in the sky',
        rumbos: ['north', 'northeast', 'east', 'southeast', 'south', 'southwest', 'west', 'northwest'],
        leer: 'How to read the map',
        leer1: 'It is the whole sky, as if you lay down looking up with your head to the north. That is why east is on the left.',
        leer2: 'The center is what was straight up and the edge is the horizon. The larger the dot, the brighter the star.',
        semana: 'The Moon that week',
        hsol: 'The Sun',
        sol1: 'It rose at {0} and set at {1}: the day lasted {2} hours and {3} minutes.',
        dia: 'It was daytime. The stars were there, but sunlight hid them.',
        crepusculo: 'There was still twilight at that time.',
        noche: 'It was fully dark by then.',
        hluna: 'The Moon',
        luna1: '{0}, with {1}% of its disc lit.',
        luna2: 'It was {0}° high toward the {1}, {2} km away.',
        luna3: 'It was below the horizon, {0} km away.',
        luna4: 'The next {0} was on {1}.',
        hplan: 'The planets',
        plan1: '{0}, in {1}, {2}° high toward the {3}.',
        plan2: 'Below the horizon: {0}.',
        plan3: 'No naked-eye planet was up.',
        hbri: 'The brightest star',
        bri: '{0}, {1} light-years away. The light that arrived that day had left in {2}.',
        bri2: '{0}, {1} light-years away. The light that arrived that day had left more than two thousand years ago.',
        halta: 'The highest one',
        alta: '{0}, {1}° from the highest point of the sky.',
        hsigno: 'Their sign',
        sig1: 'It is {0}, and that day the Sun was also in the constellation {1}.',
        sig2: 'It is {0}, although that day the Sun was in the constellation {1}. The signs were set about two thousand years ago, and Earth’s axis has been turning ever since.',
        hluz: 'The light from that day',
        luz1: '{0} is {1} light-years away. The light that left it that day arrived here in {2}.',
        luz2: '{0} is {1} light-years away. The light that left it that day will arrive here in {2}.',
        hcuantas: 'How many stars',
        cuantas: 'Under a dark sky, about {0} stars were visible to the naked eye.'
      }
    }
  };
  const tx = i => TX[i] || TX[i === 'es' ? 'es' : 'en'];
  // texto en renglones: devuelve trazos y la altura siguiente
  function parrafos(L0, x, y, ancho, tam, o = {}) {
    const it = [],
      f = (o.negro ? 'n:' : 't:') + (o.letra || 'Familjen Grotesk');
    for (const [i, s] of L0.entries()) {
      const san = o.lista ? tam * 1.5 : 0;
      if (o.lista) {
        const n = letra('n:' + (o.letra || 'Familjen Grotesk'), String(i + 1), tam);
        it.push({ d: n.d, f: NEGRO, o: [x, y + tam * 0.8] });
      }
      for (const l of dividir(f, s, tam, ancho - san)) {
        it.push({ d: letra(f, l, tam).d, f: NEGRO, o: [x + san, y + tam * 0.8] });
        y += tam * 1.38;
      }
      y += o.lista ? tam * 0.35 : 0;
    }
    return [it, y];
  }

  /* ---------- planisferio ----------
     Mapa polar equidistante. Cara norte: el ángulo, desde arriba y en sentido horario, es ascensión recta menos tiempo sideral; la cara sur va al revés.
     Entre 28° norte y 28° sur una sola rueda deformaría mucho el cielo del otro polo, así que se hacen dos caras. */
  function planisferio(d, D, lugar, o = {}) {
    const lat = lugar.lat,
      doble = Math.abs(lat) < 28,
      t = tx(d.idioma),
      fecha = o.fecha || new Date(),
      T = 'Familjen Grotesk',
      [W, H] = o.hoja || [215.9, 279.4],
      Rt = Math.min(W / 2 - 17, 91),
      Rm = Rt - 10.5,
      caras = doble ? [1, -1] : [lat >= 0 ? 1 : -1];
    const ano = fecha.getUTCFullYear(),
      a1 = C.desfase(Date.UTC(ano, 0, 15), lugar.zona),
      a2 = C.desfase(Date.UTC(ano, 6, 15), lugar.zona),
      fijo = Math.min(a1, a2),
      corr = lugar.lon / 15 - fijo / 60; // horas entre el reloj y la hora solar media
    const rot = C.motor.Rotation_EQJ_EQD(C.motor.MakeTime(fecha)).rot,
      prec = v => [0, 1, 2].map(i => rot[0][i] * v[0] + rot[1][i] * v[1] + rot[2][i] * v[2]),
      E = D.estrellas,
      voz = I.voz(d.idioma);
    const polo = [Math.cos(lat * G), 0, Math.sin(lat * G)],
      mer = [-Math.sin(lat * G), 0, Math.cos(lat * G)]; // en [norte, oeste, arriba]
    const res = [];
    for (const s of caras) {
      // la ventana termina antes de la escala de horas
      const orilla = doble ? Math.max(91, 90 - s * lat + 12) : 180 - Math.abs(lat),
        max = (orilla * Rm) / (Rm - (doble ? 10 : 14)),
        k = Rm / max,
        en = (rho, a, cx, cy) => [cx + rho * k * Math.sin(a), cy - rho * k * Math.cos(a)];
      const eq = v => {
        const q = Math.asin(Math.max(-1, Math.min(1, v[2]))) / G;
        return [90 - s * q, s * Math.atan2(v[1], v[0])];
      }; // [distancia al polo, ángulo en la rueda]
      const hor = v => {
        const q = Math.asin(Math.max(-1, Math.min(1, v[0] * polo[0] + v[2] * polo[2]))) / G,
          h = Math.atan2(v[1], v[0] * mer[0] + v[2] * mer[2]);
        return [90 - s * q, -s * h];
      };
      // rueda
      const cx = W / 2,
        cy = 14 + Rt,
        base = [],
        est = [],
        rot2 = [],
        ocup = [],
        radio = v => 0.16 + 0.115 * Math.max(0, 5.2 - v) ** 1.42,
        pos = i => eq(prec([E.p[i * 3], E.p[i * 3 + 1], E.p[i * 3 + 2]]));
      const curva = (pts, w, c, g) => {
          let q = '',
            on = false;
          for (const p of pts) {
            if (p[0] > max) {
              on = false;
              continue;
            }
            const z = en(p[0], p[1], cx, cy);
            q += (on ? 'L' : 'M') + Z.n2(z[0]) + ' ' + Z.n2(z[1]);
            on = true;
          }
          if (q.includes('L')) base.push({ d: q, s: c, w, g });
        },
        serie = (n, f) => [...Array(n + 1).keys()].map(f);
      for (const de of [-60, -30, 30, 60]) {
        const r = 90 - s * de;
        if (r < max && r > 0) base.push({ d: circulo(cx, cy, r * k), s: '#C9C9C9', w: 0.12 });
      }
      if (90 < max) base.push({ d: circulo(cx, cy, 90 * k), s: GRIS, w: 0.2 });
      for (let h = 0; h < 24; h += 2)
        curva(
          [
            [h % 6 ? 20 : 4, s * h * 15 * G],
            [max, s * h * 15 * G]
          ],
          0.12,
          '#D4D4D4'
        );
      const ob = 23.436 * G;
      curva(
        serie(180, i => {
          const l = i * 2 * G;
          return eq([Math.cos(l), Math.sin(l) * Math.cos(ob), Math.sin(l) * Math.sin(ob)]);
        }),
        0.22,
        GRIS,
        [1.6, 1.2]
      );
      const lim = o.magnitud || 5.2,
        pts = [];
      for (let i = 0; i < E.n && E.v[i] <= lim; i++) {
        const p = pos(i);
        if (p[0] > max - 0.6) continue;
        const z = en(p[0], p[1], cx, cy);
        pts.push(...z, radio(E.v[i]));
        if (E.v[i] < 4) ocup.push([z[0], z[1], radio(E.v[i]) + 0.3]);
        if ((E.v[i] < 1.5 || E.hip[i] === 11767) && D.nombres.has(E.hip[i]))
          rot2.push([D.nombres.get(E.hip[i]), z, p[1], radio(E.v[i]), 0]);
      }
      for (const c of D.constelaciones) {
        let q = '';
        for (const l of c.l)
          for (let j = 0; j < l.length - 1; j++) {
            const a = E.indice.get(l[j]),
              b = E.indice.get(l[j + 1]),
              A = prec([E.p[a * 3], E.p[a * 3 + 1], E.p[a * 3 + 2]]),
              B = prec([E.p[b * 3], E.p[b * 3 + 1], E.p[b * 3 + 2]]),
              n = 6,
              S = serie(n, i => eq(C.norm([0, 1, 2].map(w => A[w] + ((B[w] - A[w]) * i) / n))));
            if (S.some(p => p[0] > max)) continue;
            q += Z.linea(S.map(p => en(p[0], p[1], cx, cy)));
          }
        if (q) base.push({ d: q, s: '#6E6E6E', w: 0.24 });
        const v = [...new Set(c.l.flat())].map(h => E.indice.get(h)),
          m = C.norm(v.map(i => [E.p[i * 3], E.p[i * 3 + 1], E.p[i * 3 + 2]]).reduce((a, b) => a.map((x, i) => x + b[i]))),
          p = eq(prec(m));
        if (p[0] < max - 5) rot2.push([d.nombresC === 'abr' ? c.id : c[d.nombresC] || c.la, en(p[0], p[1], cx, cy), p[1], 0, 1]);
      }
      est.push({ pt: pts, f: NEGRO });
      const let2 = [],
        cajas = [];
      rot2.sort((a, b) => a[4] - b[4]);
      for (const [s0, z, a, r, tipo] of rot2) {
        // rótulos derechos cuando la estrella está en lo más alto
        const tm = tipo ? 2.05 : 2.3,
          l = letra((tipo ? 't:' : 'n:') + T, tipo ? s0.toUpperCase() : s0, tm, tipo ? 0.08 : 0),
          c = Math.cos(a),
          n = Math.sin(a);
        let mejor = null;
        for (const [u, v] of tipo
          ? [
              [-l.w / 2, 0],
              [-l.w / 2, 3],
              [-l.w / 2, -3],
              [-l.w / 2 + 4, 1.6],
              [-l.w / 2 - 4, 1.6],
              [-l.w / 2, 6],
              [-l.w / 2, -6]
            ]
          : [
              [r + 0.5, tm * 0.32],
              [-r - 0.5 - l.w, tm * 0.32],
              [-l.w / 2, r + tm],
              [-l.w / 2, -r - 0.7]
            ]) {
          const q = [
            [u + l.w * 0.15, v - tm * 0.3],
            [u + l.w * 0.5, v - tm * 0.3],
            [u + l.w * 0.85, v - tm * 0.3]
          ].map(([x, y]) => [z[0] + x * c - y * n, z[1] + x * n + y * c]);
          let m = 0;
          for (const [x, y] of q) {
            for (const e of ocup) m += Math.max(0, e[2] + tm * 0.42 - Math.hypot(x - e[0], y - e[1]));
            for (const e of cajas) m += 2 * Math.max(0, tm * 0.95 + l.w * 0.1 - Math.hypot(x - e[0], y - e[1]));
            if (Math.hypot(x - cx, y - cy) > Rm - 2) m += 50;
          }
          if (!mejor || m < mejor.m - 0.05) mejor = { m, u, v, q };
        }
        if (mejor.m > (tipo ? 2.6 : 2.2)) continue;
        cajas.push(...mejor.q);
        const q = Z.mover(l.d, [c, n, -n, c, z[0] + mejor.u * c - mejor.v * n, z[1] + mejor.u * n + mejor.v * c]);
        let2.push({ d: q, s: '#FFFFFF', w: 0.55 }, { d: q, f: tipo ? '#555555' : NEGRO });
      }
      // aro de fechas: cada día va donde pasa su medianoche solar media
      const aro = [
          { d: circulo(cx, cy, Rm), s: NEGRO, w: 0.3 },
          { d: circulo(cx, cy, Rt), s: NEGRO, w: 0.35 }
        ],
        diaAng = n =>
          s * ((280.4606 + 0.98564736 * ((Date.UTC(ano, 0, 1 + n) - Date.UTC(2000, 0, 1, 12)) / 864e5) + 180) % 360) * G,
        bis = new Date(Date.UTC(ano, 1, 29)).getUTCMonth() === 1;
      let r1 = '',
        r5 = '';
      const giraTexto = (s0, a, r, tm, f, col = NEGRO, tr = 0) => {
        const l = letra(f + T, s0, tm, tr),
          c = Math.cos(a),
          n = Math.sin(a),
          x = cx + r * n,
          y = cy - r * c;
        return { d: Z.mover(l.d, [c, n, -n, c, x - (c * l.w) / 2, y - (n * l.w) / 2]), f: col };
      };
      for (let n = 0; n < 365 + bis; n++) {
        const f = new Date(Date.UTC(ano, 0, 1 + n)),
          dd = f.getUTCDate(),
          a = diaAng(n),
          q = (r0, r) =>
            P('M', cx + r0 * Math.sin(a), cy - r0 * Math.cos(a)) + P('L', cx + r * Math.sin(a), cy - r * Math.cos(a));
        if (dd === 1) {
          r5 += q(Rm, Rt);
        } else if (dd % 5 === 0 && dd < 30) {
          r5 += q(Rm, Rm + 2.4);
          aro.push(giraTexto(String(dd), a, Rm + 3.3, 1.9, 't:'));
        } else r1 += q(Rm, Rm + 1.5);
        if (dd === 15)
          aro.push(
            giraTexto(
              new Intl.DateTimeFormat(voz.local, { month: 'long', timeZone: 'UTC' }).format(f).toUpperCase(),
              a,
              Rm + 6.5,
              2.7,
              'n:',
              NEGRO,
              0.08
            )
          );
      }
      aro.push(
        { d: r1, s: NEGRO, w: 0.12 },
        { d: r5, s: NEGRO, w: 0.26 },
        { d: P('M', cx - 2, cy) + P('L', cx + 2, cy) + P('M', cx, cy - 2) + P('L', cx, cy + 2), s: NEGRO, w: 0.2 },
        {
          d: Z.poligono([
            [cx, cy - Rt - 0.6],
            [cx - 1.4, cy - Rt - 3.4],
            [cx + 1.4, cy - Rt - 3.4]
          ]),
          f: NEGRO
        }
      );
      const pie = [],
        ti = letra('Rufina', t.rueda, 8),
        sub = [doble ? t.cara[s > 0 ? 0 : 1] : '', `${t.para} ${I.lugar(lugar, d.idioma)}`].filter(Boolean).join('. ');
      let y = cy + Rt + 10;
      pie.push({ d: ti.d, f: NEGRO, o: [14, y + 6] });
      let q = parrafos([sub[0].toUpperCase() + sub.slice(1) + '.', t.planetas], 14, y + 10, (W - 34) / 2, 3.4);
      pie.push(...q[0]);
      const x2 = W / 2 + 3;
      q = parrafos([t.como], x2, y, (W - 34) / 2, 3.7, { negro: 1 });
      pie.push(...q[0]);
      q = parrafos(doble ? t.arma2 : t.arma1, x2, q[1] + 1, (W - 34) / 2, 3.4, { lista: 1 });
      pie.push(...q[0]);
      res.push({
        nombre: 'rueda' + (s > 0 ? 'N' : 'S'),
        W,
        H,
        sang: 0,
        grupos: [
          { id: 'papel', items: [{ d: rect(0, 0, W, H), f: '#FFFFFF' }] },
          { id: 'rueda', items: [...base, ...est, ...let2, ...aro] },
          { id: 'pie', items: pie }
        ],
        cara: s,
        k,
        max,
        corr,
        diaAng,
        eq,
        centro: [cx, cy]
      });
    }
    for (const s of caras) {
      // funda con ventana y escala de horas
      const r = res.find(x => x.cara === s),
        { k, max } = r,
        x0 = W / 2,
        y0 = 14 + Rm + 3,
        Rh = Rm - 0.4,
        en = p => [x0 + p[0] * k * Math.sin(p[1]), y0 - p[0] * k * Math.cos(p[1])],
        hor = v => {
          const q = Math.asin(Math.max(-1, Math.min(1, v[0] * polo[0] + v[2] * polo[2]))) / G,
            h = Math.atan2(v[1], v[0] * mer[0] + v[2] * mer[2]);
          return [90 - s * q, -s * h];
        };
      const rumbo = az => [Math.cos(az * G), -Math.sin(az * G), 0],
        borde = [];
      if (!doble) for (let a = 0; a < 360; a += 3) borde.push(hor(rumbo(a)));
      else {
        const ini = s > 0 ? 270 : 90,
          z = 12 * G;
        for (let a = 0; a <= 180; a += 3) borde.push(hor(rumbo(ini + a)));
        const fin = rumbo(ini + 180),
          arr = [s > 0 ? -Math.sin(z) : Math.sin(z), 0, Math.cos(z)];
        for (let a = 3; a < 180; a += 3) borde.push(hor([0, 1, 2].map(i => fin[i] * Math.cos(a * G) + arr[i] * Math.sin(a * G))));
      }
      const vent = borde.map(en),
        it = [],
        corte = '#111111',
        tab = 11,
        yb = y0 + Rt + 1.2,
        xl = x0 - Rt - 1.2,
        xr = x0 + Rt + 1.2;
      // contorno: arco de horas arriba, bolsa abajo y tres pestañas
      const a0 = 118 * G,
        p0 = [x0 - Rh * Math.sin(a0), y0 - Rh * Math.cos(a0)],
        p1 = [x0 + Rh * Math.sin(a0), y0 - Rh * Math.cos(a0)];
      it.push({
        d:
          P('M', xl, yb) +
          P('L', xl, p0[1]) +
          P('L', ...p0) +
          tramo(x0, y0, Rh, -a0, a0, false) +
          P('L', xr, p1[1]) +
          P('L', xr, yb) +
          'Z',
        s: corte,
        w: 0.35
      });
      it.push(
        {
          d:
            P('M', xl, yb - 1) +
            P('L', xl - tab, yb - 6) +
            P('L', xl - tab, p0[1] + 6) +
            P('L', xl, p0[1] + 1) +
            P('M', xr, yb - 1) +
            P('L', xr + tab, yb - 6) +
            P('L', xr + tab, p0[1] + 6) +
            P('L', xr, p0[1] + 1) +
            P('M', xl + 1, yb) +
            P('L', xl + 6, yb + tab) +
            P('L', xr - 6, yb + tab) +
            P('L', xr - 1, yb),
          s: corte,
          w: 0.25
        },
        { d: P('M', xl, p0[1]) + P('L', xl, yb) + P('L', xr, yb) + P('L', xr, p1[1]), s: corte, w: 0.25, g: [1.4, 1.2] },
        { d: Z.poligono(vent), s: corte, w: 0.4 }
      );
      const tl = letra('t:' + T, t.dobla, 2.6);
      it.push({ d: tl.d, f: NEGRO, o: [x0 - tl.w / 2, yb + 6.6] });
      let h1 = '',
        h2 = '';
      for (let q = -28; q <= 28; q++) {
        const hr = q / 4,
          reloj = ((hr % 24) + 24) % 24,
          a = -s * (hr + corr) * 15 * G;
        if (Math.abs(a) > 112 * G) continue;
        const z = (r0, r9) =>
          P('M', x0 + r0 * Math.sin(a), y0 - r0 * Math.cos(a)) + P('L', x0 + r9 * Math.sin(a), y0 - r9 * Math.cos(a));
        if (q % 4) h1 += z(Rh, Rh - (q % 2 ? 1.1 : 1.8));
        else {
          h2 += z(Rh, Rh - 3);
          const l = letra(
              'n:' + T,
              d.reloj === '24' ? String(reloj) : reloj === 0 ? '12' : String(reloj > 12 ? reloj - 12 : reloj),
              3.1
            ),
            c = Math.cos(a),
            n = Math.sin(a),
            rr = Rh - 6;
          it.push({ d: Z.mover(l.d, [c, n, -n, c, x0 + rr * n - (c * l.w) / 2, y0 - rr * c - (n * l.w) / 2]), f: NEGRO });
        }
      }
      it.push({ d: h1, s: NEGRO, w: 0.14 }, { d: h2, s: NEGRO, w: 0.3 }); // rumbos fuera de la ventana
      for (const [n, az] of [
        [t.norte, 0],
        [t.este, 90],
        [t.sur, 180],
        [t.oeste, 270]
      ]) {
        if (doble && ((s > 0 && az === 180) || (s < 0 && az === 0))) continue;
        const p = en(hor(rumbo(az))),
          q = en(hor([rumbo(az)[0] * Math.cos(0.05), rumbo(az)[1] * Math.cos(0.05), Math.sin(0.05)])),
          l = letra('n:' + T, n, 2.9, 0.1),
          a = Math.atan2(p[0] - q[0], -(p[1] - q[1])),
          ab = Math.cos(a) < -0.01 ? a + Math.PI : a,
          x = p[0] + 3.4 * Math.sin(a),
          y = p[1] - 3.4 * Math.cos(a),
          c = Math.cos(ab),
          m = Math.sin(ab);
        it.push({ d: Z.mover(l.d, [c, m, -m, c, x - (c * l.w) / 2 - m * 1, y - (m * l.w) / 2 + c * 1]), f: NEGRO });
      }
      const cen = vent.reduce((a, b) => [a[0] + b[0] / vent.length, a[1] + b[1] / vent.length], [0, 0]),
        lv = letra('t:' + T, t.ventana, 3);
      it.push({ d: lv.d, f: GRIS, o: [cen[0] - lv.w / 2, cen[1]] });
      const lh = letra('t:' + T, t.hora, 3);
      it.push({ d: lh.d, f: NEGRO, o: [x0 - lh.w / 2, yb - 5] });
      let y = yb + tab + 8;
      const col = (W - 34) / 2;
      let q = parrafos([t.usar], 14, y, col, 3.7, { negro: 1 });
      it.push(...q[0]);
      q = parrafos(doble ? t.uso2 : t.uso1, 14, q[1] + 1, col, 3.4, { lista: 1 });
      it.push(...q[0]);
      const no = [`${t.para} ${I.lugar(lugar, d.idioma)} (${I.coord(lugar.lat, lugar.lon, d.formatoCoord, d.idioma)[0]}).`];
      if (a1 !== a2) no.push(t.verano);
      q = parrafos([t.funda + (doble ? ', ' + t.cara[s > 0 ? 0 : 1] : '')], W / 2 + 3, y, col, 3.7, { negro: 1 });
      it.push(...q[0]);
      q = parrafos(no, W / 2 + 3, q[1] + 1, col, 3.4);
      it.push(...q[0]);
      res.push({
        nombre: 'funda' + (s > 0 ? 'N' : 'S'),
        W,
        H,
        sang: 0,
        grupos: [
          { id: 'papel', items: [{ d: rect(0, 0, W, H), f: '#FFFFFF' }] },
          { id: 'funda', items: it }
        ],
        cara: s,
        vent,
        centro: [x0, y0],
        hor,
        k
      });
    }
    return res;
  }

  /* ---------- carta en blanco y negro para salir a observar ---------- */
  function cartaObservar(d, D, cielo, o = {}) {
    const [W, H] = o.hoja || [215.9, 279.4],
      t = tx(d.idioma),
      voz = I.voz(d.idioma),
      S = cielo.S,
      u = W / 100,
      blanco = { papel: '#FFFFFF', cielo: '#FFFFFF', estrella: NEGRO, tinta: NEGRO, acento: NEGRO };
    const e = {
        ...X.nuevo(),
        idioma: d.idioma,
        nombresC: d.nombresC,
        reloj: d.reloj,
        colores: blanco,
        capas: { ...X.BASE.capas, cuadricula: true, ecliptica: true, viaLactea: true, messier: true },
        via: { fuerza: 1, estilo: 'curvas' },
        cuad: { tipo: 'altazimut', paso: 'amplia' },
        magnitud: o.magnitud || 5,
        nombresHasta: 2.3,
        resaltar: false,
        letraTexto: 'Familjen Grotesk',
        orla: 'grados',
        tamEstrella: 1.12,
        tamRotulo: 1.45
      },
      messier = D.messier && { ...D, messier: D.messier.filter(m => m.v < 6.6) };
    const R = W / 2 - 23,
      y0 = 41,
      geo = Q.hazGeo(e, S, 'circulo', [W / 2 - R, y0, 2 * R, 2 * R], u, 0),
      r = M.dibujar(e, messier || D, D && S, geo),
      g = [
        { id: 'papel', items: [{ d: rect(0, 0, W, H), f: '#FFFFFF' }] },
        { id: 'cielo', clip: geo.F, items: r.items },
        { id: 'orla', items: Q.hazOrla(e, geo, u, S, cielo, true) }
      ],
      it = [];
    const a = Q.lineas(e, cielo.q),
      ti = letra('Rufina', `${t.titulo} ${I.ciudad(cielo.q.lugar, d.idioma)}`, 9.4),
      z = Math.min(1, (W - 28) / ti.w);
    it.push({ d: ti.d, f: NEGRO, o: [14, 17.5], e: z });
    const su = letra('t:Familjen Grotesk', `${a.fecha.replace(/\.$/, '')}. ${a.coords}`, 3.7);
    it.push({ d: su.d, f: NEGRO, o: [14, 24] });
    const y = y0 + 2 * R + 15,
      col = (W - 36) / 2;
    let q = parrafos([t.usar], 14, y, col, 4, { negro: 1 });
    it.push(...q[0]);
    q = parrafos(t.tips, 14, q[1] + 1, col, 3.3, { lista: 1 });
    it.push(...q[0]);
    const h = x =>
        x
          ? new Intl.DateTimeFormat(voz.local, {
              timeZone: cielo.q.lugar.zona,
              hour: 'numeric',
              minute: '2-digit',
              hour12: d.reloj === '12' || (d.reloj !== '24' && /^(es|en)$/.test(d.idioma))
            }).format(x)
          : '',
      rumbo = b => voz.rumbos[Math.round(b.az / 22.5) % 16],
      N = [],
      arriba = S.planetas.filter(b => b.alt > 0);
    if (S.sol.alt > -6) N.push(t.dia);
    if (cielo.dia && cielo.dia.sol.sale && cielo.dia.sol.pone)
      N.push(t.sol.replace('{0}', h(cielo.dia.sol.sale)).replace('{1}', h(cielo.dia.sol.pone)));
    N.push(
      `${voz.fases[S.luna.fase]}, ${Math.round(S.luna.ilum * 100)}${voz.ilum}, ${S.luna.alt > 0 ? `${Math.round(S.luna.alt)}° ${t.altura}, ${rumbo(S.luna)}` : t.bajo}.`
    );
    if (!arriba.length) N.push(t.ninguno);
    for (const b of arriba) N.push(`${voz.astros[b.id]}: ${Math.round(b.alt)}° ${t.altura}, ${rumbo(b)}.`);
    q = parrafos([t.esanoche], W / 2 + 4, y, col, 4, { negro: 1 });
    it.push(...q[0]);
    q = parrafos(
      N.map(s => s.replace(/\.\.$/, '.')),
      W / 2 + 4,
      q[1] + 1,
      col,
      3.3
    );
    it.push(...q[0]);
    g.push({ id: 'textos', items: it });
    return { nombre: 'carta', W, H, sang: 0, grupos: g, visibles: r.visibles };
  }

  /* ---------- hoja que explica el cielo, para acompañar el cartel ---------- */
  function explica(d, D, cielo, o = {}) {
    const [W, H] = o.hoja || [215.9, 279.4],
      t = tx(d.idioma).ex,
      voz = I.voz(d.idioma),
      S = cielo.S,
      q = cielo.q,
      E = D.estrellas,
      loc = voz.local,
      num = (n, x = 0) => n.toLocaleString(loc, { maximumFractionDigits: x }),
      pon = (s, ...v) => v.reduce((a, x, i) => a.replace('{' + i + '}', x), s),
      F = L.lista('t:' + d.letraTexto) ? d.letraTexto : 'Familjen Grotesk',
      co = d.colores,
      tinta = Z.contraste('#FFFFFF', co.tinta) >= 6 ? co.tinta : Z.contraste('#FFFFFF', co.cielo) >= 6 ? co.cielo : '#1A1A1A',
      acento = Z.contraste('#FFFFFF', co.acento) >= 2.6 ? co.acento : tinta;
    const hh = x =>
        x
          ? I.hora(
              new Intl.DateTimeFormat('en-GB', {
                timeZone: q.lugar.zona,
                hour: '2-digit',
                minute: '2-digit',
                hourCycle: 'h23'
              }).format(x),
              d.reloj,
              d.idioma
            )
          : '',
      dia = x =>
        new Intl.DateTimeFormat(loc, { timeZone: q.lugar.zona, day: 'numeric', month: 'long', year: 'numeric' }).format(x),
      rumbo = b => t.rumbos[Math.round(b.az / 45) % 8],
      cons = id => {
        const k = D.constelaciones.find(c => c.id === id);
        return k ? (d.idioma === 'es' ? k.es : k.la) : id;
      },
      nombre = i => C.nombreEstrella(E, i, D.nombres, d.idioma),
      une = a => I.lista(a, d.idioma);
    const R = [],
      a = Q.lineas(d, q),
      sol = cielo.dia && cielo.dia.sol;
    {
      const L0 = [];
      if (sol && sol.sale && sol.pone && sol.pone > sol.sale) {
        const m = Math.round((sol.pone - sol.sale) / 6e4);
        L0.push(pon(t.sol1, hh(sol.sale), hh(sol.pone), Math.floor(m / 60), m % 60));
      }
      if (!q.sinHora) L0.push(t[S.luz]);
      if (L0.length) R.push([t.hsol, L0.join(' ')]);
    }
    {
      const l = S.luna,
        km = num(Math.round(l.dist * 149597.8707) * 1000),
        L0 = [
          pon(t.luna1, voz.fases[l.fase], Math.round(l.ilum * 100)),
          l.alt > 0 ? pon(t.luna2, Math.round(l.alt), rumbo(l), km) : pon(t.luna3, km)
        ],
        f = C.fases(cielo.utc, 4).find(f => f.cuarto === 2 || f.cuarto === 0);
      if (f) L0.push(pon(t.luna4, voz.fases[f.nombre].toLowerCase(), dia(f.utc)));
      R.push([t.hluna, L0.join(' ')]);
    }
    {
      const arriba = S.planetas.filter(b => b.alt > 0),
        bajo = S.planetas.filter(b => b.alt <= 0).map(b => voz.astros[b.id]),
        L0 = arriba.map(b => pon(t.plan1, voz.astros[b.id], cons(b.constelacion), Math.round(b.alt), rumbo(b)));
      if (!arriba.length) L0.push(t.plan3);
      else if (bajo.length) L0.push(pon(t.plan2, une(bajo)));
      R.push([t.hplan, ...L0]);
    }
    {
      let i = 0;
      while (i < 60 && S.H[i * 3 + 2] < 0.09) i++;
      const l = C.distancia(E, i),
        ano = l && Math.round(+q.fecha.slice(0, 4) - l.al);
      if (l) R.push([t.hbri, pon(ano > 0 ? t.bri : t.bri2, nombre(i), num(l.al, l.al < 100 ? 1 : 0), ano)]);
      const z = C.estrellaCenit(E, S, D.nombres);
      if (z) R.push([t.halta, pon(t.alta, nombre(z.i), num(Math.max(1, Math.round(z.dist))))]);
    }
    {
      const g = S.signo.id,
        c = S.sol.constelacion;
      R.push([t.hsigno, pon(g === c ? t.sig1 : t.sig2, voz.signos[g], cons(c))]);
    }
    {
      const an = (Date.now() - cielo.utc) / 31557600000,
        i =
          d.luz && d.luz.on && E.indice.has(d.luz.hip)
            ? E.indice.get(d.luz.hip)
            : an > 4
              ? (C.estrellaLuz(E, an, S)[0] || {}).i
              : undefined,
        l = i !== undefined && C.distancia(E, i);
      if (l) {
        const ll = new Date(+cielo.utc + l.al * 31557600000);
        R.push([t.hluz, pon(ll < Date.now() ? t.luz1 : t.luz2, nombre(i), num(l.al, 1), ll.getUTCFullYear())]);
      }
    }
    let n = 0;
    for (let i = 0; i < E.n && E.v[i] <= 6.5; i++) if (S.H[i * 3 + 2] > 0) n++;
    R.push([t.hcuantas, pon(t.cuantas, num(Math.round(n / 100) * 100))]);
    // mapa chico con lo principal
    const m = 16,
      dm = 84,
      x2 = m + dm + 11,
      an2 = W - m - x2,
      it = [],
      T1 = L.lista(d.letraTitulo) ? d.letraTitulo : 'Rufina',
      ti = letra(T1, t.que, 11),
      z = Math.min(1, (W - 2 * m) / ti.w),
      y0 = m + 26,
      u = dm / 86;
    it.push({ d: ti.d, f: tinta, o: [m, m + 9.5], e: z });
    const su = letra('t:' + F, `${a.lugar}. ${a.fecha}`, 4),
      zs = Math.min(1, (W - 2 * m) / su.w);
    it.push({ d: su.d, f: tinta, o: [m, m + 17.5], e: zs });
    const e = {
        ...X.nuevo(),
        idioma: d.idioma,
        nombresC: d.nombresC,
        colores: { ...co, papel: '#FFFFFF', tinta },
        capas: { ...X.BASE.capas, constelaciones: false, nombres: true },
        magnitud: 4.6,
        nombresHasta: 0.9,
        resaltar: false,
        letraTexto: F,
        orla: 'marcas',
        tamEstrella: 1.35,
        tamRotulo: 1.5,
        grad: d.grad && d.grad.tipo !== 'no' ? d.grad : X.BASE.grad
      },
      geo = Q.hazGeo(e, S, 'circulo', [m + 2.6, y0 + 2.6, dm - 5.2, dm - 5.2], u, 0),
      r = M.dibujar(e, D, S, geo),
      claro = Z.contraste('#FFFFFF', co.cielo) < 1.2;
    const g = [
      { id: 'papel', items: [{ d: rect(0, 0, W, H), f: '#FFFFFF' }] },
      { id: 'cielo', clip: geo.F, items: [{ d: geo.F, f: geo.fondo }, ...r.items] },
      { id: 'orla', items: Q.hazOrla(e, geo, u, S, cielo, claro) }
    ];
    const bloque = (x, y, ancho, R0, k) => {
      const s = [],
        tm = 3.55 * k;
      for (const [h, ...ps] of R0) {
        const l = letra('n:' + F, h, 4 * k);
        s.push({ d: l.d, f: acento === tinta ? tinta : mez(acento, tinta, 0.25), o: [x, y + 3.2 * k] });
        y += 6.1 * k;
        for (const p of ps) {
          for (const w of dividir('t:' + F, p, tm, ancho)) {
            s.push({ d: letra('t:' + F, w, tm).d, f: tinta, o: [x, y + tm * 0.8] });
            y += tm * 1.42;
          }
          if (ps.length > 1) y += 0.5 * k;
        }
        y += 3.6 * k;
      }
      return [s, y];
    };
    let k = 1.06,
      der;
    do {
      der = bloque(x2, y0, an2, R, k);
      k -= 0.03;
    } while (der[1] > H - 22 && k > 0.6);
    it.push(...der[0]);
    let [iz, y] = bloque(m, y0 + dm + 8, dm, [[t.leer, t.leer1, t.leer2]], Math.min(1, k + 0.03));
    it.push(...iz);
    // la Luna de esa semana
    if (y < H - 48) {
      const ro = 4.4,
        paso = dm / 7,
        yy = y + 14;
      const l = letra('n:' + F, t.semana, 4);
      it.push({ d: l.d, f: acento === tinta ? tinta : mez(acento, tinta, 0.25), o: [m, y + 3.2] });
      const osc = Z.lum(co.cielo) < 0.4 ? co.cielo : tinta;
      for (let i = 0; i < 7; i++) {
        const f = new Date(+cielo.utc + (i - 3) * 864e5),
          p = C.lunaEn(f),
          cx = m + paso * (i + 0.5),
          rr = i === 3 ? ro * 1.18 : ro;
        it.push(
          { d: circulo(cx, yy, rr), f: osc },
          { d: Z.faseLuna(cx, yy, rr * 0.93, p.ilum, p.angulo < 180 === q.lugar.lat >= 0 ? 0 : Math.PI), f: '#FFFFFF' }
        );
        if (i === 3) it.push({ d: circulo(cx, yy, rr + 1.2), s: acento, w: 0.5 });
        const n0 = letra('t:' + F, new Intl.DateTimeFormat(loc, { timeZone: q.lugar.zona, day: 'numeric' }).format(f), 3.3);
        it.push({ d: n0.d, f: tinta, o: [cx - n0.w / 2, yy + ro + 5.6] });
      }
    }
    const cr = letra('t:' + F, I.creditos(d.idioma, 'iau'), 2.5);
    it.push({ d: cr.d, f: mez('#FFFFFF', tinta, 0.7), o: [m, H - 12], e: Math.min(1, (W - 2 * m) / cr.w) });
    g.push({ id: 'textos', items: it });
    return { nombre: 'explica', W, H, sang: 0, grupos: g, visibles: n, ajuste: k };
  }

  /* ---------- pieza para grabado láser ---------- */
  function curvo(s, f, tam, cx, cy, r, tr = 0, abajo = false) {
    // texto alrededor de un círculo
    const tot = letra(f, s, tam, tr).w;
    let d = '';
    for (let i = 0; i < s.length; i++) {
      if (!s[i].trim()) continue;
      const x0 = i ? letra(f, s.slice(0, i), tam, tr).w + tr * tam : 0,
        l = letra(f, s[i], tam),
        m = x0 + l.w / 2 - tot / 2,
        a = ((abajo ? -1 : 1) * m) / r + (abajo ? Math.PI : 0),
        g = abajo ? a + Math.PI : a,
        c = Math.cos(g),
        n = Math.sin(g),
        rr = abajo ? r + tam * 0.7 : r;
      d += Z.mover(l.d, [c, n, -n, c, cx + rr * Math.sin(a) - (c * l.w) / 2, cy - rr * Math.cos(a) - (n * l.w) / 2]);
    }
    return d;
  }
  const PIEZAS = [
      ['redonda', 'Redonda'],
      ['corazon', 'Corazón'],
      ['placa', 'Placa']
    ],
    MATERIALES = {
      plata: ['Plata', '#D9DDE0', '#3B4046'],
      dorado: ['Dorado', '#E3C076', '#4A3512'],
      madera: ['Madera', '#D8B384', '#4A2C14'],
      negro: ['Acrílico negro', '#1D1E22', '#F4F4F2'],
      cuero: ['Cuero', '#A4683C', '#3A1F0D']
    };
  function grabado(d, D, cielo, o = {}) {
    // o: {pieza, medida en mm, reverso, aro (texto alrededor), lineas, material}
    const S = cielo.S,
      m = o.medida || 25,
      pieza = o.pieza || 'redonda',
      [, mat, tin] = MATERIALES[o.material || 'plata'],
      E = D.estrellas,
      W0 = pieza === 'placa' ? m * 0.62 : m,
      H0 = pieza === 'corazon' ? m * 0.93 : m,
      mar = Math.max(2, m * 0.08),
      W = o.reverso ? 2 * W0 + 3 * mar : W0 + 2 * mar,
      H = H0 + 2 * mar;
    const forma = (x, y) =>
        pieza === 'corazon'
          ? Z.corazon(x, y, W0, H0)
          : pieza === 'placa'
            ? Z.redondo(x, y, W0, H0, W0 * 0.12)
            : circulo(x + m / 2, y + m / 2, m / 2),
      aro = o.aro && pieza === 'redonda' ? o.aro.trim() : '',
      b = aro ? m * 0.115 : m * 0.045,
      tl = L.lista('n:Jost') ? 'n:Jost' : 'n:Familjen Grotesk';
    const x = mar,
      y = mar,
      caja =
        pieza === 'placa'
          ? [x + W0 * 0.07, y + W0 * 0.07, W0 * 0.86, H0 - W0 * 0.14 - (o.reverso ? 0 : m * 0.16)]
          : pieza === 'corazon'
            ? [x + b, y + b, W0 - 2 * b, H0 - 2.2 * b]
            : [x + b, y + b, m - 2 * b, m - 2 * b],
      e = { ...X.nuevo(), campo: 1 },
      geo = Q.hazGeo(e, S, pieza === 'corazon' ? 'corazon' : pieza === 'placa' ? 'redondeado' : 'circulo', caja, m / 100, 0),
      Rm = Math.min(caja[2], caja[3]) / 2,
      lim = o.magnitud || (Rm < 13 ? 3.1 : Rm < 20 ? 3.6 : Rm < 35 ? 4.3 : 5),
      graba = [],
      lin = [],
      h = i => [S.H[i * 3], S.H[i * 3 + 1], S.H[i * 3 + 2]],
      pts = [];
    const enLinea = new Set(),
      radio = v => Math.max(0.09, Rm * (0.005 + 0.034 * (Math.max(0, lim + 0.4 - v) / (lim + 1.8)) ** 1.5));
    const set = d.cultura && d.cultura !== 'iau' && D.culturas ? D.culturas[d.cultura] : D.constelaciones;
    if (o.lineas !== false)
      for (const k of set)
        for (const l of k.l)
          for (let j = 0; j < l.length - 1; j++) {
            const i = E.indice.get(l[j]),
              q = E.indice.get(l[j + 1]);
            if (E.v[i] > lim + 0.9 || E.v[q] > lim + 0.9 || S.H[i * 3 + 2] < 0 || S.H[q * 3 + 2] < 0) continue;
            const A = geo.pr.a(h(i)),
              B = geo.pr.a(h(q));
            if (!geo.dentro(A, 0.1) || !geo.dentro(B, 0.1)) continue;
            enLinea.add(i).add(q);
            const c = (a, z, r) => {
              const n = Math.hypot(z[0] - a[0], z[1] - a[1]);
              return [a[0] + (z[0] - a[0]) * Math.min(0.42, r / n), a[1] + (z[1] - a[1]) * Math.min(0.42, r / n)];
            };
            lin.push({
              d: Z.linea([c(A, B, radio(E.v[i]) + Rm * 0.012), c(B, A, radio(E.v[q]) + Rm * 0.012)]),
              s: tin,
              w: Math.max(0.08, Rm * 0.007)
            });
          }
    for (let i = 0; i < E.n && E.v[i] <= lim + 0.9; i++) {
      if (S.H[i * 3 + 2] < 0 || (E.v[i] > lim && !enLinea.has(i))) continue;
      const p = geo.pr.a(h(i)),
        r = radio(E.v[i]);
      if (geo.dentro(p, r + 0.1)) pts.push(p[0], p[1], r);
    }
    if (S.luna.alt > 0) {
      const p = geo.pr.a(S.luna.h),
        r = Math.max(0.5, Rm * 0.055);
      if (geo.dentro(p, r)) {
        const s = C.norm([0, 1, 2].map(i => S.sol.h[i] - S.luna.h[i] * C.punto(S.sol.h, S.luna.h))),
          q = geo.pr.a(C.norm([0, 1, 2].map(i => S.luna.h[i] + s[i] * 0.03))) || p;
        graba.push(
          { d: circulo(...p, r), s: tin, w: Math.max(0.08, Rm * 0.008) },
          { d: Z.faseLuna(...p, r * 0.94, S.luna.ilum, Math.atan2(q[1] - p[1], q[0] - p[0])), f: tin }
        );
      }
    }
    graba.push({ pt: pts, f: tin }, { d: geo.F, s: tin, w: Math.max(0.1, Rm * 0.012) });
    if (aro) {
      let t = m * 0.062,
        w = letra(tl, aro.toUpperCase(), t, 0.14).w;
      const lar = 2 * Math.PI * (m / 2 - b * 0.68) * 0.94;
      if (w > lar) t *= lar / w;
      graba.push({ d: curvo(aro.toUpperCase(), tl, t, x + m / 2, y + m / 2, m / 2 - b * 0.68, 0.14), f: tin });
    }
    const a = Q.lineas(d, cielo.q),
      texto = (cx, cy, an, R0) => {
        let hh = 0;
        const L1 = R0.filter(r => r[0]).map(([s, t, f]) => {
          let l = letra(f, s, t),
            z = Math.min(1, an / l.w);
          hh += t * 1.34 * z;
          return [l, t, z];
        });
        let yy = cy - hh / 2;
        for (const [l, t, z] of L1) {
          graba.push({ d: l.d, f: tin, o: [cx - (l.w * z) / 2, yy + t * z * 0.98], e: z });
          yy += t * 1.34 * z;
        }
      },
      datos = [
        [d.textos.titulo, m * 0.105, d.letraTitulo],
        [d.textos.nombres, m * 0.066, tl],
        [a.dia, m * 0.06, tl],
        [a.hora, m * 0.052, tl],
        [d.textos.lugar || a.lugar, m * 0.052, tl],
        [a.coords, m * 0.045, tl]
      ];
    const cortes = [{ d: forma(x, y), s: '#E0382A', w: 0.1 }];
    if (o.reverso) {
      const x2 = x + W0 + mar;
      cortes.push({ d: forma(x2, y), s: '#E0382A', w: 0.1 });
      texto(x2 + W0 / 2, y + H0 * (pieza === 'corazon' ? 0.4 : 0.5), W0 * (pieza === 'placa' ? 0.82 : 0.72), datos);
    } else if (pieza === 'placa')
      texto(x + W0 / 2, y + H0 - m * 0.1, W0 * 0.84, [
        [d.textos.titulo, m * 0.075, d.letraTitulo],
        [a.dia, m * 0.042, tl]
      ]);
    const fondo = [{ d: rect(0, 0, W, H), f: '#F2F0ED' }, ...cortes.map(c => ({ d: c.d, f: mat }))];
    return {
      nombre: 'grabado',
      W,
      H,
      sang: 0,
      limite: lim,
      minimo: Math.min(...pts.filter((_, i) => i % 3 === 2)) * 2,
      grupos: [
        { id: 'material', items: fondo },
        { id: 'lineas', items: lin },
        { id: 'graba', items: graba }
      ],
      archivo: {
        W,
        H,
        grupos: [
          { id: 'grabado', items: [...lin, ...graba].map(i => ({ ...i, f: i.f && '#000000', s: i.s && '#000000' })) },
          { id: 'corte', items: cortes }
        ]
      },
      capas: [
        { nombre: 'GRABADO', color: 7, items: graba },
        { nombre: 'LINEAS', color: 5, items: lin },
        { nombre: 'CORTE', color: 1, items: cortes }
      ]
    };
  }

  const Carta = { planisferio, cartaObservar, explica, grabado, curvo, PIEZAS, MATERIALES };
  raiz.Carta = Carta;
  if (nodo) module.exports = Carta;
})(typeof self !== 'undefined' ? self : globalThis);
