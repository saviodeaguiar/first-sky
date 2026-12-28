/* First Sky · composición del cartel.
   componer() acomoda mapas, textos y figuras, y devuelve grupos de trazos en milímetros; salida.js los convierte en archivo.
   Los textos se ajustan solos al espacio libre. Cada bloque suma además el desplazamiento y tamaño que le dio la persona (d.pos). */
(function (raiz) {
  'use strict';
  const nodo = typeof module === 'object' && module.exports,
    usa = (n, g) => (nodo ? require(n) : raiz[g]);
  const C = usa('./cielo.js', 'Cielo'),
    Z = usa('./trazos.js', 'Trazos'),
    L = usa('./letras.js', 'Letras'),
    I = usa('./idioma.js', 'Idioma'),
    M = usa('./mapa.js', 'Mapa'),
    Q = usa('./piezas.js', 'Piezas');
  const G = Math.PI / 180,
    { P, mez, lum, contraste, circulo, rect, redondo, arco } = Z,
    { letra, dividir, parejo } = L;

  const ACOMODOS = [
    ['abajo', 'Texto abajo'],
    ['arriba', 'Título arriba'],
    ['cartelera', 'Cartelera'],
    ['lateral', 'Título vertical']
  ];
  const DOBLES = [
    ['escalera', 'En escalera'],
    ['lado', 'Lado a lado'],
    ['orbita', 'En órbita'],
    ['union', 'Unidos']
  ];
  const DATOS = [
    ['lineas', 'Renglones'],
    ['corrido', 'Corrido'],
    ['tabla', 'Ficha técnica']
  ];

  /* ---------- textos: cada pieza sabe medirse a una escala k y dibujarse ---------- */
  function fabrica(X) {
    const { d, u, T } = X,
      tp = d.tipo || {},
      kT = tp.tamTitulo || 1,
      kX = tp.tamTexto || 1,
      aire = tp.intTexto || 1,
      eT = tp.espTitulo || 0,
      eX = tp.espTexto || 0,
      alta = (s, si) => (si ? s.toLocaleUpperCase(d.idioma || 'es') : s),
      minimo = X.px ? 2.1 : Math.min(1.9, 2.2 * u);
    const cola = (l, t, al) => Math.max(0, l.y1 + 0.12 * t - al * 0.26),
      alza = (L0, t, al) =>
        L0.length > 1
          ? al + Math.max(0, ...L0.slice(0, -1).map((l, i) => cola(l, t, al) + Math.max(0, -L0[i + 1].y0 - 0.8 * t) * 0.5))
          : al; // las letras manuscritas bajan más que un renglón normal
    const parrafo = (id, L0, tam, al, col = X.ti) => ({
      id,
      h: al * L0.length + (L0.length ? cola(L0[L0.length - 1], tam, al) : 0),
      w: Math.max(0, ...L0.map(l => l.w)),
      pinta: (ini, y) => L0.map((l, i) => ({ d: l.d, f: col, o: [ini(l.w), y + al * (i + 0.74)] })),
      n: L0.length,
      tam
    });
    return {
      titulo: s => (k, kd, ancho) => {
        s = alta(s.trim(), tp.mayTitulo);
        let t = 7.4 * u * k * kT,
          l = [s];
        const f = d.letraTitulo,
          w = letra(f, s, t, eT).w;
        let quepa = w <= ancho;
        if (!quepa) {
          if (w * 0.64 <= ancho && !s.includes('\n')) t *= ancho / w;
          else {
            t *= 0.74;
            l = parejo(f, s, t, ancho, eT);
            const mx = Math.max(...l.map(x => letra(f, x, t, eT).w));
            if (mx > ancho) t *= ancho / mx;
          }
        }
        const R = l.map(x => letra(f, x, t, eT));
        return { ...parrafo('titulo', R, t, alza(R, t, t * 0.98)), sep: 1.5 * u * k, topo: !quepa };
      },
      nombres: s => (k, kd, ancho) => {
        s = alta(s.trim(), tp.mayNombres);
        const f = d.letraNombres || d.letraTitulo,
          tr = tp.mayNombres ? 0.16 : 0;
        let t = 3.5 * u * k * kT * (tp.mayNombres ? 0.66 : 1);
        const w = letra(f, s, t, tr).w;
        if (w > ancho) t *= ancho / w;
        return { ...parrafo('nombres', [letra(f, s, t, tr)], t, t * 1.12), sep: 1.5 * u * k };
      },
      frase: s => (k, kd, ancho) => {
        const t = 1.95 * u * k * kX,
          l = parejo('t:' + T, s.trim(), t, Math.min(ancho, 62 * u), eX);
        return {
          ...parrafo(
            'frase',
            l.map(x => letra('t:' + T, x, t, eX)),
            t,
            t * 1.36 * aire
          ),
          sep: 1.9 * u * k
        };
      },
      firma: s => (k, kd, ancho) => {
        const t = 2.5 * u * kd * kX,
          l = dividir(d.letraTitulo, s.trim(), t, ancho);
        return {
          ...parrafo(
            'firma',
            l.map(x => letra(d.letraTitulo, x, t)),
            t,
            t * 1.28
          ),
          sep: 1.2 * u * kd
        };
      },
      datos: R => (k, kd, ancho) => {
        // renglones [peso, texto]
        const t = Math.max(1.16 * u * kd * kX, minimo),
          m = tp.mayTexto,
          tr = eX + (m ? 0.09 : 0),
          z = m ? 0.88 : 1,
          l = R.flatMap(([p, s]) => dividir(p + T, alta(s, m), t * z, ancho, tr).map(x => letra(p + T, x, t * z, tr)));
        return { ...parrafo('datos', l, t, t * 1.46 * aire), sep: 1.6 * u * kd };
      },
      corrido: R => (k, kd, ancho) => {
        const t = Math.max(1.02 * u * kd * kX, minimo * 0.94),
          s = R.map(r => alta(r[1], true)).join('  ·  '),
          tr = 0.1 + eX,
          l = parejo('t:' + T, s, t, ancho, tr);
        return {
          ...parrafo(
            'datos',
            l.map(x => letra('t:' + T, x.replace(/^·\s*|\s*·$/g, ''), t, tr)),
            t,
            t * 1.62 * aire
          ),
          sep: 1.6 * u * kd
        };
      },
      tabla: R => (k, kd, ancho) => {
        // celdas [rótulo, valor]; un valor largo ocupa dos columnas
        const t = Math.max(1.12 * u * kd * kX, minimo),
          n = Math.max(2, Math.min(R.length, Math.floor(ancho / ((X.px ? 11.5 : 15.5) * u)))),
          a = ancho / n,
          alto = t * 3.7,
          rot = t * 0.78,
          filas = [[]];
        let c = 0;
        for (const [r, v] of R) {
          const w = letra('n:' + T, v, t * 1.08),
            q = letra('t:' + T, alta(r, true), rot, 0.08),
            s = n > 2 && Math.max(w.w, q.w) > (a - 1.6 * u) * 1.12 ? 2 : 1;
          if (c + s > n) {
            filas.push([]);
            c = 0;
          }
          filas[filas.length - 1].push({ w, q, c, s });
          c += s;
        }
        return {
          id: 'datos',
          h: filas.length * alto,
          w: ancho,
          tam: t,
          sep: 1.6 * u * kd,
          bloque: true,
          pinta: (ini, y) => {
            const x0 = ini(ancho),
              it = [];
            for (let f = 0; f <= filas.length; f++)
              it.push({
                d: P('M', x0, y + f * alto) + P('L', x0 + ancho, y + f * alto),
                s: X.ti,
                w: ((f % filas.length ? 0.2 : 0.42) * u) / 5
              });
            filas.forEach((F, f) =>
              F.forEach(({ w, q, c, s }) => {
                const x = x0 + c * a + (c ? 0.9 * u : 0),
                  yy = y + f * alto,
                  cabe = s * a - 1.6 * u;
                it.push(
                  { d: q.d, f: mez(X.papel, X.ti, 0.72), o: [x, yy + t * 1.3], e: Math.min(1, cabe / q.w) },
                  { d: w.d, f: X.ti, o: [x, yy + t * 2.86], e: Math.min(1, cabe / w.w) }
                );
                if (c)
                  it.push({
                    d: P('M', x - 0.9 * u, yy + t * 0.5) + P('L', x - 0.9 * u, yy + alto - t * 0.5),
                    s: X.ti,
                    w: (0.2 * u) / 5
                  });
              })
            );
            return it;
          }
        };
      },
      pie: (id, s, R, otro) => (k, kd, ancho, der) => {
        // rótulo de cada cielo cuando hay dos. otro: el del segundo cielo, para que los dos se corten igual
        const f = d.letraTitulo,
          t = 3.1 * u * k * kT,
          t3 = Math.max(1.1 * u * k * kX, minimo),
          parte = x => {
            const q = x.trim();
            return q ? parejo(f, q, t, ancho) : [];
          },
          l0 = parte(s),
          l = (
            l0.length === 1 && /\s/.test(l0[0]) && parte(otro || '').length > 1
              ? parejo(f, l0[0], t, letra(f, l0[0], t).w * 0.7)
              : l0
          ).map(x => letra(f, x, t)),
          m = R.flatMap(([p, x]) => dividir(p + T, x, t3, ancho).map(y => letra(p + T, y, t3))),
          al = alza(l, t, t * 1.06),
          h1 = l.length * al + (l.length ? 0.8 * u * k + cola(l[l.length - 1], t, al) : 0);
        return {
          id,
          h: h1 + m.length * t3 * 1.46,
          w: Math.max(...l.map(x => x.w), ...m.map(x => x.w), 1),
          tam: t3,
          sep: 0,
          pinta: (ini, y) => [
            ...l.map((x, i) => ({ d: x.d, f: X.ti, o: [ini(x.w), y + al * i + t * 0.83] })),
            ...m.map((x, i) => ({ d: x.d, f: X.ti, o: [ini(x.w), y + h1 + t3 * 1.46 * (i + 0.74)] }))
          ]
        };
      }
    };
  }

  /* ---------- una columna de texto con figuras chicas y foto ----------
     z: {X0, X1, Y0, Y1, angosto, v: 'auto'|'centro'|'arriba'|'abajo'|'natural'}   q: {sup, inf, minis, foto, al}. Devuelve la escala que usó y dónde terminó */
  function columna(X, z, q) {
    const { u, d } = X,
      al = q.al || d.alinea,
      cen = al === 'centro',
      der = al === 'derecha',
      minis = q.minis || [],
      sup = q.sup || [],
      inf = q.inf || [],
      lado = 8.8 * u,
      altoM = minis.length ? lado + 1.55 * u + 1.95 * Math.max(u, X.px ? 1.9 : 1.7) : 0,
      anchoM = minis.length * lado + Math.max(0, minis.length - 1) * 3 * u;
    let { X0: x0, X1: x1, Y0: y0, Y1: y1 } = z,
      foto = null;
    if (q.foto) {
      // la foto va a la derecha del texto, o arriba si la columna es angosta
      let w, h;
      if (z.angosto) {
        w = x1 - x0;
        h = Math.min(w * 0.82, (y1 - y0) * 0.36);
      } else {
        h = Math.min(y1 - y0, 34.5 * u);
        w = Math.min(27.6 * u, h * 0.82);
      }
      if (d.foto.forma === 'circulo') w = h = Math.min(w, h);
      foto = z.angosto ? [x0 + (x1 - x0 - w) / 2, y0, w, h] : der ? [x0, y0, w, h] : [x1 - w, y0, w, h];
      if (z.angosto) y0 += h + 3 * u;
      else if (der) x0 += w + 3.6 * u;
      else x1 -= w + 3.6 * u;
    }
    const aLado = !foto && !z.angosto && !cen && minis.length && z.v !== 'natural',
      ancho = x1 - x0,
      anchoI = aLado ? ancho - anchoM - 4 * u : ancho,
      libre = y1 - y0;
    const suma = p => p.reduce((s, a, i) => s + a.h + (i < p.length - 1 ? a.sep : 0), 0);
    const medir = (k, kd = k) => {
      const S = sup.map(f => f(k, kd, ancho)),
        N = inf.map(f => f(k, kd, anchoI)),
        hs = suma(S),
        hi = suma(N),
        sep = S.length && N.length ? S[S.length - 1].sep : 0;
      return {
        S,
        N,
        hs,
        hi,
        sep,
        k,
        topo: S.some(p => p.topo),
        total: aLado
          ? hs + (S.length ? 3.4 * u : 0) + Math.max(hi, altoM)
          : hs + sep + hi + (minis.length ? altoM + 2.2 * u * k : 0)
      };
    };
    let k = 1,
      r = medir(1);
    for (let i = 0; i < 9 && r.total > libre && k > 0.42; i++) {
      k *= Math.max(0.86, (libre / r.total) * 0.995);
      r = medir(k);
    }
    if (!foto && z.v !== 'natural' && r.total < libre * 0.97) {
      const base = r.topo;
      for (let i = 1; i <= (aLado ? 14 : 8); i++) {
        const n = medir(1 + i * 0.045, aLado ? 1 + i * 0.012 : undefined);
        if (n.total > libre * 0.97 || (n.topo && !base)) break;
        k = n.k;
        r = n;
      }
    }
    let y = y0;
    const sobra = libre - r.total,
      v = z.v || 'auto';
    if ((z.angosto && !foto) || v === 'centro') y += Math.max(0, sobra * 0.5);
    else if (v === 'abajo') y += Math.max(0, sobra);
    else if (v === 'auto' && cen && sobra > 5 * u) y += sobra * 0.3;
    else if (v === 'auto' && !aLado && !z.angosto) y += Math.max(0, Math.min(3 * u, sobra * 0.5));
    const ini = (a, w) => t => (cen ? a + (w - t) / 2 : der ? a + w - t : a),
      ancla = (a, w) => (cen ? undefined : der ? a + w : a);
    const pon = (p, a, w) => {
      if (!p.h) return;
      const f = ini(a, w);
      X.bloque(p.id, f(p.w), y, p.w, p.h, p.pinta(f, y), ancla(a, w));
      y += p.h + p.sep;
    };
    r.S.forEach(p => pon(p, x0, ancho));
    if (aLado) {
      y = y1 - r.hi;
    }
    const xi = aLado && der ? x0 + anchoM + 4 * u : x0;
    r.N.forEach(p => pon(p, xi, anchoI));
    const fin = y;
    if (minis.length) {
      const g = aLado ? 1 : Math.min(1, ancho / anchoM),
        mx = aLado ? (der ? x0 : x1 - anchoM) : cen ? x0 + (ancho - anchoM * g) / 2 : der ? x1 - anchoM * g : x0,
        my =
          v === 'natural' || z.angosto || (cen && v === 'auto')
            ? Math.min(y + 0.6 * u + (cen && v === 'auto' && sobra > 5 * u ? sobra * 0.16 : 0), y1 - altoM * g)
            : y1 - altoM * g;
      minis.forEach((m, i) => X.mini(m, mx + i * (lado + 3 * u) * g, my, lado * g, g));
    }
    if (foto) X.ponFoto(foto);
    const tam = Math.min(...[...r.S, ...r.N].map(p => p.tam || 9));
    X.apuro.push(r.total > libre * 1.004 ? 1 + r.total / libre : Math.max(0, 0.6 - k) + (X.px ? 0 : Math.max(0, 1.75 - tam)));
    return { k, fin, tam };
  }

  /* ---------- composición completa ----------
     cielos: [{S, q, utc, dia}] con uno o dos momentos. q es {fecha, hora, sinHora, lugar}. fotos: {foto, imagen}. mem: Map que recuerda los mapas ya dibujados */
  const CLAVES = [
    'colores',
    'capas',
    'nombresC',
    'nombresHasta',
    'magnitud',
    'tamEstrella',
    'contraste',
    'estilo',
    'resaltar',
    'resaltarMas',
    'letraTexto',
    'lineasC',
    'via',
    'astros',
    'grad',
    'cuad',
    'atenua',
    'cultura',
    'idioma',
    'adornos',
    'tamRotulo',
    'mayRotulo',
    'proy',
    'giro',
    'espejo',
    'campo'
  ];
  function componer(d, D, cielos, fotos = {}, mem = new Map()) {
    // si los textos no caben, el cielo se achica lo justo para dejarles lugar
    const una = arma(d, D, cielos, fotos, mem, { e: 1 });
    if (una.apuro <= 0) return una;
    const pesa = e => arma(d, D, cielos, fotos, mem, { e, previo: una.previo }).apuro;
    let mejor = [una.apuro, 1],
      ant = 1;
    const minimo = d.acomodo === 'lateral' ? 0.3 : 0.38;
    for (let e = 0.94; e > minimo; e *= 0.94) {
      const p = pesa(e);
      if (p < mejor[0] - 1e-6) mejor = [p, e];
      if (p <= 0) {
        let a = e,
          b = ant;
        for (let i = 0; i < 3; i++) {
          const c = (a + b) / 2;
          if (pesa(c) <= 0) a = c;
          else b = c;
        }
        mejor = [0, a];
        break;
      }
      ant = e;
    }
    return mejor[1] === 1 ? una : arma(d, D, cielos, fotos, mem, { e: mejor[1] });
  }
  function arma(d, D, cielos, fotos, mem, { e: cede, previo }) {
    // cede: cuánto se achica el cielo. previo: solo medir, sin volver a dibujar el mapa
    L.limpia();
    const { W, H, px, libre } = Q.medidas(d),
      tamC = d.tamCielo * cede,
      vistos = {},
      hz = W > H * 1.05,
      u = Math.min(W, H) / 100,
      uu = u / 5,
      co = d.colores,
      sang = 5,
      T = d.letraTexto,
      dos = d.dos && d.dos.on && cielos.length > 1,
      voz = I.voz(d.idioma);
    const marco = Q.hazMarco(d, W, H, u, uu),
      m = marco.m,
      yA = m + marco.arriba + libre[0],
      yCred = H - (marco.items.length ? 6.6 : 3.9) * u - libre[1] * 0.8,
      leyR = !hz && ['circulo', 'hexagono', 'medallon', 'ovalo'].includes(d.forma) && (d.acomodo || 'abajo') === 'abajo',
      leyL = hz && d.forma !== 'pliego',
      hayLey = !dos && d.leyenda && (d.leyenda.brillo || d.leyenda.lunas),
      yPie = Math.min(H - m * 0.92 - marco.abajo - libre[1], d.ver.creditos ? yCred - 0.7 * u : H),
      yB = yPie - (hayLey && !leyR && !leyL ? 7 * u : 0),
      igual = contraste(co.papel, co.cielo) < 1.15 && !(d.grad && d.grad.tipo && d.grad.tipo !== 'no'),
      usados = new Set(),
      gr = [],
      bloques = [];
    const X = {
        d,
        D,
        u,
        uu,
        T,
        px,
        apuro: [],
        ti: co.tinta,
        papel: co.papel,
        bloque: (id, x, y, w, h, items, ancla) => bloques.push({ id, caja: [x, y, w, h], items, ancla: ancla ?? x + w / 2 })
      },
      F = fabrica(X),
      tx = d.textos,
      conFoto = d.ver.foto && fotos.foto;
    let cajaFoto = null;

    const orla = d.orla || 'marcas',
      extra =
        d.forma === 'pliego'
          ? 0
          : Q.MIRADAS.has(d.forma)
            ? 1.3
            : d.forma === 'circulo' || d.forma === 'medallon'
              ? {
                  no: d.capas.cardinales ? 0.4 : 0,
                  linea: 1.7,
                  doble: 2.2,
                  marcas: 1.7,
                  cuentas: 1.9,
                  grados: 4.8,
                  rumbos: 4.8,
                  horas: 5.2
                }[orla]
              : orla === 'no'
                ? 0
                : 2.4;
    function mapa(id, cielo, forma, caja, gu, o = {}) {
      // dibuja un cielo dentro de una caja y agrega su borde
      const S = cielo.S,
        az =
          !Q.MIRADAS.has(forma) || d.mirada === 'cenit'
            ? 0
            : d.mirada === 'auto'
              ? previo
                ? previo[id].az
                : Q.elegirMirada(D, S, a => Q.hazGeo(d, S, forma, caja, gu, a))
              : +d.mirada,
        geo = Q.hazGeo(d, S, forma, caja, gu, az);
      geo.xmin = m * 0.6;
      geo.xmax = W - m * 0.6;
      geo.marcas = o.marcas || [];
      if (previo) return { r: previo[id].r, geo, S };
      const llave = JSON.stringify([
        id,
        forma,
        caja,
        gu,
        az,
        geo.marcas,
        o.dd || 0,
        ...CLAVES.map(k => d[k]),
        L.lista('t:' + T),
        L.lista('n:' + T),
        +S.utc,
        S.lat,
        S.lon,
        D.estrellas.n,
        !!D.fronteras,
        !!D.viaLactea,
        !!D.messier,
        !!D.culturas
      ]);
      usados.add(llave);
      let r = mem.get(llave);
      if (!r) {
        r = M.dibujar(o.dd ? { ...d, ...o.dd } : d, D, S, geo);
        r.grupo = { id, clip: geo.F, items: [...(o.sinFondo ? [] : [{ d: geo.F, f: geo.fondo }]), ...r.items] };
        mem.set(llave, r);
      }
      vistos[id] = { r, az };
      return { r, geo, S };
    }
    const orlaDe = (id, x, cielo, o = {}) =>
      previo || gr.push({ id, items: Q.hazOrla(o.orla ? { ...d, orla: o.orla } : d, x.geo, u, x.S, cielo, igual) });
    const marcas = c => {
      const s = [];
      if (d.luz && d.luz.on && d.luz.hip) {
        const i = D.estrellas.indice.get(d.luz.hip);
        if (i !== undefined) s.push({ id: 'luz', hip: d.luz.hip, texto: C.nombreEstrella(D.estrellas, i, D.nombres, d.idioma) });
      }
      if (d.propia && d.propia.on && d.propia.hip) s.push({ id: 'propia', hip: d.propia.hip, texto: d.propia.texto || '' });
      if (d.cenit) {
        const z = C.estrellaCenit(D.estrellas, c.S, D.nombres);
        if (z) s.push({ id: 'cenit', hip: D.estrellas.hip[z.i], texto: D.nombres.get(D.estrellas.hip[z.i]) });
      }
      return s;
    };

    gr.push({ id: 'papel', items: [{ d: rect(-sang, -sang, W + 2 * sang, H + 2 * sang), f: co.papel }] });

    const lunaEn = (x, y, r, k, a) =>
      igual
        ? M.luna(x, y, r, k, a, co.papel, co.tinta, uu)
        : lum(co.cielo) < 0.4
          ? [
              { d: circulo(x, y, r), f: co.cielo },
              { d: Z.faseLuna(x, y, r * 0.93, k, a), f: co.estrella }
            ]
          : M.luna(x, y, r, k, a, co.cielo, co.estrella, uu);
    /* figuras chicas: Luna, signo y canción */
    X.mini = ([id, a, b, S], x, y, s, g) => {
      const it = [],
        cx = x + s / 2,
        cy = y + s / 2,
        tonos = [co.papel, co.cielo, co.estrella, co.tinta].sort((p, q) => lum(p) - lum(q));
      if (id.startsWith('luna')) it.push(...lunaEn(cx, cy, s * 0.47, S.luna.ilum, (S.luna.brillo - 90) * G));
      if (id.startsWith('signo')) {
        it.push({ d: circulo(cx, cy, s / 2), f: co.cielo });
        if (igual) it.push({ d: circulo(cx, cy, s / 2), s: co.tinta, w: 0.35 * uu });
        it.push(
          ...M.figura(
            D.constelaciones.find(c => c.id === S.signo.id),
            D,
            cx,
            cy,
            s * 0.7,
            { linea: co.acento, w: 0.38 * uu, cielo: co.cielo, estrella: co.estrella, escala: uu }
          )
        );
      }
      if (id === 'qr') {
        const osc = tonos[0],
          claro = lum(co.papel) > 0.45 ? co.papel : tonos[3],
          K = contraste(osc, claro) >= 5 ? [osc, claro] : ['#111111', '#FFFFFF'],
          n = D.qr.n,
          z = s / (n + 6);
        it.push({ d: redondo(x, y, s, s, z * 1.6), f: K[1] });
        let p = '';
        for (let f = 0; f < n; f++)
          for (let c0 = 0; c0 < n; c0++)
            if (D.qr.m[f * n + c0]) {
              let c1 = c0;
              while (c1 + 1 < n && D.qr.m[f * n + c1 + 1]) c1++;
              p += rect(x + (c0 + 3) * z, y + (f + 3) * z, (c1 - c0 + 1) * z, z * 1.004);
              c0 = c1;
            }
        it.push({ d: p, f: K[0] });
      }
      let yy = y + s + 1.55 * u * g;
      const tm = Math.max(u * g, px ? 1.9 : 1.7),
        maxw = s + 2.6 * u * g;
      [
        [a, 'n:'],
        [b, 't:']
      ].forEach(([t, p]) => {
        if (!t) return;
        let l = letra(p + T, t, tm);
        if (l.w > maxw) l = letra(p + T, t, (tm * maxw) / l.w);
        it.push({ d: l.d, f: co.tinta, o: [x + (s - l.w) / 2, yy] });
        yy += tm * 1.32;
      });
      X.bloque(id, x, y, s, yy - y - tm * 0.7, it);
    };
    X.ponFoto = ([x, y, w, h]) => {
      const f = d.foto.forma;
      cajaFoto = [x, y, w, h];
      X.bloque('foto', x, y, w, h, [
        {
          img: fotos.foto,
          x,
          y,
          w,
          h,
          clip:
            f === 'circulo'
              ? circulo(x + w / 2, y + h / 2, w / 2)
              : f === 'arco'
                ? arco(x, y, w, h)
                : f === 'corazon'
                  ? Z.corazon(x, y + (h - w * 0.93) / 2, w, w * 0.93)
                  : rect(x, y, w, h)
        }
      ]);
    };

    /* textos de un momento */
    const planetasDe = r => r.arriba.filter(n => n !== 'Sun' && n !== 'Moon').map(n => voz.astros[n]),
      E = D.estrellas;
    function datosDe(c, r, todo = true) {
      const a = Q.lineas(d, c.q),
        prim = c === cielos[0],
        R = [
          ['n:', (prim && tx.lugar) || a.lugar],
          ['t:', (prim && tx.fecha) || a.fecha]
        ];
      if (d.ver.coords) R.push(['t:', a.coords]);
      if (!todo) return R;
      if (d.ver.planetas) {
        const l = planetasDe(r);
        R.push(['t:', l.length ? voz.planetas + ': ' + I.lista(l, d.idioma) : voz.ninguno]);
      }
      if (d.luz && d.luz.on && d.luz.hip) {
        const i = E.indice.get(d.luz.hip),
          q = i !== undefined && C.distancia(E, i);
        if (q)
          R.push([
            't:',
            I.luz(d.idioma, C.nombreEstrella(E, i, D.nombres, d.idioma), q.al, new Date(+c.utc + q.al * 31557600000))
          ]);
      }
      if (d.cenit) {
        const z = C.estrellaCenit(E, c.S, D.nombres);
        if (z) R.push(['t:', `${voz.cenit}: ${D.nombres.get(E.hip[z.i])}`]);
      }
      return R;
    }
    const enZona = (t, z) =>
      t
        ? I.hora(
            new Intl.DateTimeFormat('en-GB', { timeZone: z, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(t),
            d.reloj,
            d.idioma
          )
        : '';
    function fichaDe(c, r) {
      const a = Q.lineas(d, c.q),
        S = c.S,
        R = [
          [voz.lugar, tx.lugar || a.lugar],
          [voz.fecha, tx.fecha || a.dia]
        ];
      if (a.hora) R.push([voz.hora, a.hora]);
      if (d.ver.coords) R.push([voz.lat, a.lat], [voz.lon, a.lon]);
      R.push([voz.luna, voz.fases[S.luna.fase]], [voz.signo, voz.signos[S.signo.id]]);
      if (c.dia && c.dia.sol.sale) R.push([voz.sale, enZona(c.dia.sol.sale, c.q.lugar.zona)]);
      if (c.dia && c.dia.sol.pone) R.push([voz.pone, enZona(c.dia.sol.pone, c.q.lugar.zona)]);
      if (d.ver.planetas) {
        const l = planetasDe(r);
        if (l.length) R.push([voz.planetas, l.join(', ')]);
      }
      R.push([voz.estrellas, r.visibles.toLocaleString(voz.local)]);
      return R;
    }
    const minisDe = r => {
      const S = cielos[0].S,
        s = [];
      if (d.ver.luna) {
        s.push(['luna', voz.fases[S.luna.fase], Math.round(S.luna.ilum * 100) + voz.ilum, S]);
        if (dos) {
          const B = cielos[1].S;
          s.push(['luna2', voz.fases[B.luna.fase], Math.round(B.luna.ilum * 100) + voz.ilum, B]);
        }
      }
      if (d.signo === 'siempre' || (!dos && d.signo === 'auto' && r.signoVisible < 0.6)) {
        s.push(['signo', voz.signos[S.signo.id], tx.signo, S]);
        if (dos) s.push(['signo2', voz.signos[cielos[1].S.signo.id], tx.signo2 || '', cielos[1].S]);
      }
      if (d.ver.qr && D.qr) s.push(['qr', d.cancion.titulo || '', d.cancion.artista || '']);
      return s;
    };
    const hay = {
      titulo: d.ver.titulo && tx.titulo.trim() ? [F.titulo(tx.titulo)] : [],
      nombres: d.ver.nombres !== false && (tx.nombres || '').trim() ? [F.nombres(tx.nombres)] : [],
      frase: d.ver.frase && tx.frase.trim() ? [F.frase(tx.frase)] : [],
      firma: d.ver.firma && tx.firma.trim() ? [F.firma(tx.firma)] : []
    };
    const datosP = (c, r) =>
      !d.ver.datos
        ? []
        : [
            d.datosComo === 'tabla'
              ? F.tabla(fichaDe(c, r))
              : d.datosComo === 'corrido'
                ? F.corrido(datosDe(c, r))
                : F.datos(datosDe(c, r))
          ];

    let zonaPie = yB,
      col,
      uno;
    const izq = m,
      der = W - m,
      W1 = W - 2 * m,
      alFigura = { hexagono: 1, ovalo: 1.16, corazon: 0.93 },
      reglon = 1.3 * u;
    // caja del mapa a partir del cuadrado disponible: el borde también ocupa lugar
    const cajaDe = (forma, x, y, w, h) => {
      const g = extra * u;
      let a = w - 2 * g,
        b = h - 2 * g;
      if (forma === 'ventana') {
        b = Math.min(a * 1.03, b);
        a = Math.min(a, b / 0.98);
      } else if (forma === 'domo') {
        b = Math.min(a / 2, b);
        a = 2 * b;
      } else if (forma === 'hexagono') {
        b = Math.min(b, a / 0.866);
        a = b * 0.866;
      } else if (forma === 'ovalo') {
        b = Math.min(b, a / 0.76);
        a = b * 0.76;
      } else if (forma === 'corazon') {
        b = Math.min(b, a * 0.93);
        a = b / 0.93;
      } else a = b = Math.min(a, b);
      return [x + (w - a) / 2, y + g, a, b];
    };

    if (!dos) {
      const c = cielos[0],
        forma = d.forma,
        ac = d.acomodo || 'abajo',
        opc = { marcas: marcas(c) };
      if (forma === 'pliego') {
        const a = (libre[0] ? H * 0.66 : H * (hz ? 0.6 : 0.655) * Math.min(1.12, 0.5 + d.tamCielo / 2)) * cede;
        uno = mapa('cielo', c, forma, [-sang, -sang, W + 2 * sang, a + sang], u, opc);
        gr.push(uno.r.grupo);
        orlaDe('orla', uno, c);
        let Y0 = a + (d.capas.cardinales && uno.geo.tipo === 'mirada' ? 7.2 : 4.6) * u,
          sup = [...hay.titulo, ...hay.nombres, ...hay.frase];
        if (ac !== 'abajo' && !libre[0]) {
          const t = X.ti;
          X.ti = co.estrella;
          columna(
            X,
            { X0: izq, X1: der, Y0: yA + 1 * u, Y1: a * 0.5, v: 'arriba' },
            { sup: ac === 'cartelera' ? hay.nombres : [...hay.titulo, ...hay.nombres] }
          );
          X.ti = t;
          sup = ac === 'cartelera' ? [...hay.titulo, ...hay.frase] : hay.frase;
        }
        col = columna(
          X,
          { X0: izq, X1: der, Y0, Y1: yB },
          { sup, inf: [...datosP(c, uno.r), ...hay.firma], minis: minisDe(uno.r), foto: conFoto }
        );
      } else if (hz) {
        // hoja horizontal: mapa a un lado y texto al otro
        const lado = Math.min(W * 0.56, yB - yA) * tamC,
          inv = ac === 'arriba',
          x = inv ? W - m - lado : m,
          y = (yA + yB) / 2 - lado / 2;
        let caja = cajaDe(forma, x, y, lado, lado);
        caja = [caja[0], (yA + yB) / 2 - caja[3] / 2, caja[2], caja[3]];
        uno = mapa('cielo', c, forma, caja, u, opc);
        gr.push(uno.r.grupo);
        orlaDe('orla', uno, c);
        const s = 4.6 * u;
        col = columna(
          X,
          { X0: inv ? m : x + lado + s, X1: inv ? x - s : W - m, Y0: yA + 1 * u, Y1: yB, angosto: true },
          {
            sup: [...hay.titulo, ...hay.nombres, ...hay.frase],
            inf: [...datosP(c, uno.r), ...hay.firma],
            minis: minisDe(uno.r),
            foto: conFoto
          }
        );
      } else if (ac === 'lateral') {
        // título vertical a la izquierda del mapa
        const s = hay.titulo.length ? tx.titulo.trim().replace(/\n/g, ' ') : '',
          may = d.tipo && d.tipo.mayTitulo,
          txt = may ? s.toLocaleUpperCase(d.idioma || 'es') : s,
          tr = (d.tipo && d.tipo.espTitulo) || 0,
          bw = txt ? 11.5 * u : 0,
          w = W1 - bw,
          hm = Math.min(w * 1.16, H * 0.64) * tamC,
          caja0 = cajaDe(forma, m + bw, yA, w, forma === 'ovalo' ? hm : Math.min(w, H * 0.66) * tamC),
          caja = [der - extra * u - caja0[2], caja0[1], caja0[2], caja0[3]];
        uno = mapa('cielo', c, forma, caja, u, opc);
        gr.push(uno.r.grupo);
        orlaDe('orla', uno, c);
        const y1 = caja[1] + caja[3] + extra * u;
        if (txt) {
          let t = 9 * u * ((d.tipo && d.tipo.tamTitulo) || 1),
            l = letra(d.letraTitulo, txt, t, tr);
          const lar = yB - yA,
            hMapa = y1 - yA;
          if (l.w < hMapa) {
            t *= Math.min(hMapa / l.w, 1.22);
            l = letra(d.letraTitulo, txt, t, tr);
          }
          if (l.w > lar) {
            t *= lar / l.w;
            l = letra(d.letraTitulo, txt, t, tr);
          }
          const x = m + Math.min(8 * u, l.alto * 0.74),
            yy = Math.min(yB, yA + Math.max(l.w, 0)),
            q = Z.mover(l.d, [0, -1, 1, 0, x, yy]);
          X.bloque('titulo', x - l.alto * 0.74, yy - l.w, l.alto, l.w, [{ d: q, f: co.tinta }]);
        }
        col = columna(
          X,
          { X0: m + bw, X1: der, Y0: y1 + 3.6 * u, Y1: yB },
          { sup: [...hay.nombres, ...hay.frase], inf: [...datosP(c, uno.r), ...hay.firma], minis: minisDe(uno.r), foto: conFoto }
        );
      } else {
        let y = yA,
          sup = [...hay.titulo, ...hay.nombres, ...hay.frase];
        const cima = ac === 'arriba' ? [...hay.titulo, ...hay.nombres] : ac === 'cartelera' ? hay.nombres : [];
        if (cima.length) {
          const kA = forma === 'domo' ? 1.22 : 1,
            y0 = yA + (forma === 'domo' ? 3 * u : 0),
            r = columna(
              X,
              { X0: izq, X1: der, Y0: y0, Y1: y0 + H * 0.2, v: 'natural' },
              { sup: cima.map(f => (k, kd, an) => f(k * kA, kd, an)) }
            );
          y = r.fin + 1.6 * u;
          sup = ac === 'arriba' ? hay.frase : [...hay.titulo, ...hay.frase];
        }
        const alto =
            Math.min((yB - y) * (cima.length ? 0.74 : marco.arriba > 8 * u ? 0.67 : 0.72), H * 0.632) *
            (forma === 'ovalo' ? 0.92 : 1) *
            cede,
          an = W1 * Math.min(d.tamCielo, forma === 'ovalo' ? tamC : 9),
          lado = forma === 'ovalo' ? Math.min(alto, an * 1.32) : Math.min(an, alto),
          caja = cajaDe(
            forma,
            W / 2 - (forma === 'ovalo' ? an : lado) / 2,
            y + (forma === 'domo' ? 5 * u : 0),
            forma === 'ovalo' ? an : lado,
            lado
          );
        uno = mapa('cielo', c, forma, caja, u, opc);
        gr.push(uno.r.grupo);
        orlaDe('orla', uno, c);
        const mira = uno.geo.tipo === 'mirada',
          fuera = d.capas.cardinales ? (mira ? 7.2 : forma === 'corazon' ? 4 : extra + 4.4) : mira ? 4.6 : extra + 3.6;
        col = columna(
          X,
          { X0: izq, X1: der, Y0: caja[1] + caja[3] + fuera * u, Y1: yB },
          { sup, inf: [...datosP(c, uno.r), ...hay.firma], minis: minisDe(uno.r), foto: conFoto }
        );
      }
      if (d.leyenda) leyendas(uno);
    } else {
      const [c1, c2] = cielos,
        ac = d.dos.acomodo || 'escalera',
        forma = Q.MIRADAS.has(d.forma) ? 'circulo' : d.forma,
        g = extra * u,
        pies = [c => datosDe(c, null, false)],
        pie = i => F.pie('pie' + i, d.dos['pie' + i] || '', pies[0](i === 1 ? c1 : c2), d.dos['pie' + (3 - i)]),
        op1 = { marcas: marcas(c1) },
        op2 = {};
      let a, b;
      const guDe = w => u * Math.max(0.56, Math.min(1, w / (81 * u))),
        pon = (id, c, x, y, w, o, orlaId) => {
          const h = forma === 'corazon' ? w * 0.93 : forma === 'hexagono' ? w / 0.866 : forma === 'ovalo' ? w * 1.25 : w,
            r = mapa(id, c, forma, [x, y, w, h], guDe(w), {
              ...o,
              dd: { tamRotulo: (d.tamRotulo || 1) * 1.1, nombresHasta: 1.3 }
            });
          if (orlaId !== null) {
            gr.push(r.r.grupo);
            orlaDe(orlaId || id + 'o', r, c);
          }
          r.h = h;
          return r;
        };
      const resto = (z, al) =>
        columna(X, z, {
          sup: [...hay.titulo, ...hay.nombres, ...hay.frase],
          inf: hay.firma,
          minis: minisDe(null),
          foto: conFoto,
          al
        });
      if (hz) {
        // dos mapas arriba y todo el texto debajo
        const w = Math.min((W1 - 8 * u) / 2, (yB - yA) * 0.6) * tamC - 2 * g,
          x1 = W / 2 - 4 * u - g - w,
          x2 = W / 2 + 4 * u + g,
          y = yA + g;
        if (ac === 'union') {
          const e = w * 0.3;
          [a, b] = junta(W / 2 - w + e / 2, y, W / 2 - e / 2, y, w);
        } else {
          a = pon('cielo', c1, x1, y, w, op1);
          b = pon('cielo2', c2, x2, y, w, op2);
        }
        const yt = y + Math.max(a.h, b.h) + g + 4.2 * u;
        columna(X, { X0: m, X1: W * 0.27, Y0: yt, Y1: yB, v: 'arriba' }, { sup: [pie(1)], al: 'izquierda' });
        columna(X, { X0: W * 0.73, X1: W - m, Y0: yt, Y1: yB, v: 'arriba' }, { sup: [pie(2)], al: 'derecha' });
        col = resto({ X0: W * 0.29, X1: W * 0.71, Y0: yt, Y1: yB, v: 'arriba' }, 'centro');
      } else if (ac === 'lado') {
        const w = Math.min((W1 - 5 * u) / 2, (yB - yA) * 0.56) * tamC - 2 * g,
          r = columna(
            X,
            { X0: izq, X1: der, Y0: yA + 3 * u, Y1: yA + H * 0.24, v: 'natural' },
            { sup: [...hay.titulo, ...hay.nombres].map(f => (k, kd, an) => f(k * 1.25, kd, an)) }
          ),
          h0 = w * (forma === 'ovalo' ? 1.25 : forma === 'corazon' ? 0.93 : 1),
          y = Math.max(r.fin + 3 * u, yA + (yB - yA) * 0.24) + g;
        a = pon('cielo', c1, W / 2 - 2.5 * u - g - w, y, w, op1);
        b = pon('cielo2', c2, W / 2 + 2.5 * u + g, y, w, op2);
        const yt = y + h0 + g + 4.6 * u,
          hp = (yB - yt) * 0.36,
          cc = d.alinea === 'centro' ? 'centro' : 'izquierda';
        for (const [i, x] of [
          [1, m],
          [2, W / 2 + 2.5 * u]
        ])
          columna(X, { X0: x, X1: x + (W1 - 5 * u) / 2, Y0: yt, Y1: yt + hp, v: 'arriba' }, { sup: [pie(i)], al: cc });
        col = columna(
          X,
          { X0: izq, X1: der, Y0: yt + hp + 2 * u, Y1: yB },
          { sup: hay.frase, inf: hay.firma, minis: minisDe(null), foto: conFoto }
        );
      } else if (ac === 'orbita') {
        // el segundo cielo gira alrededor del primero
        const w = Math.min(W1 * 0.86, (yB - yA) * 0.56) * tamC - 2 * g,
          x = m + g,
          y = yA + g;
        a = pon('cielo', c1, x, y, w, op1);
        const R = w / 2,
          cx = x + R,
          cy = y + R,
          w2 = w * 0.47,
          an = 128 * G,
          ro = R + w2 * 0.1,
          X2 = cx + ro * Math.sin(an) - w2 / 2,
          Y2 = cy - ro * Math.cos(an) - w2 / 2,
          sep = 1.5 * u + g * 0.72;
        gr.push({
          id: 'orbita',
          items: [
            {
              d:
                Z.tramo(cx, cy, ro + 1.2 * u + w2 * 0.12, an - 1.05, an - 0.5) +
                Z.tramo(cx, cy, ro + 1.2 * u + w2 * 0.12, an + 0.5, an + 1.05),
              s: co.tinta,
              w: 0.3 * uu,
              g: [0.01, 1.9 * uu]
            },
            { d: circulo(X2 + w2 / 2, Y2 + w2 / 2, w2 / 2 + sep), f: co.papel }
          ]
        });
        b = pon('cielo2', c2, X2, Y2, w2, op2, null);
        gr.push(b.r.grupo);
        orlaDe('cielo2o', b, c2, { orla: orla === 'no' ? 'no' : 'linea' });
        const yt = Math.max(y + w + g, Y2 + w2 + sep) + 3 * u,
          hp = (yB - yt) * 0.26;
        columna(X, { X0: m, X1: W / 2 - 2 * u, Y0: yt, Y1: yt + hp, v: 'arriba' }, { sup: [pie(1)], al: 'izquierda' });
        columna(X, { X0: W / 2 + 2 * u, X1: der, Y0: yt, Y1: yt + hp, v: 'arriba' }, { sup: [pie(2)], al: 'derecha' });
        col = resto({ X0: izq, X1: der, Y0: yt + hp + 2 * u, Y1: yB });
      } else if (ac === 'union') {
        const w = Math.min(W1 * 0.62, (yB - yA) * 0.6) * tamC - 2 * g,
          y = yA + g + 2 * u,
          sep = w * 0.306;
        [a, b] = junta(W / 2 - sep - w / 2, y, W / 2 + sep - w / 2, y, w);
        const yt = y + a.h + g + 4.4 * u,
          hp = (yB - yt) * 0.27;
        columna(X, { X0: m, X1: W / 2 - 2 * u, Y0: yt, Y1: yt + hp, v: 'arriba' }, { sup: [pie(1)], al: 'izquierda' });
        columna(X, { X0: W / 2 + 2 * u, X1: der, Y0: yt, Y1: yt + hp, v: 'arriba' }, { sup: [pie(2)], al: 'derecha' });
        col = resto({ X0: izq, X1: der, Y0: yt + hp + 2 * u, Y1: yB });
      } else {
        const w = Math.min(W1 * 0.56, (yB - yA) * 0.36) * tamC - 2 * g,
          y1 = yA + g;
        a = pon('cielo', c1, m + g, y1, w, op1);
        const y2 = y1 + a.h * 0.8 + g;
        b = pon('cielo2', c2, der - g - w, y2, w, op2);
        const ap = d.capas.cardinales ? 4.4 : 3;
        columna(
          X,
          { X0: m + w + 2 * g + ap * u, X1: der, Y0: y1, Y1: y2 + a.h * 0.08, v: 'centro' },
          { sup: [pie(1)], al: 'izquierda' }
        );
        columna(
          X,
          { X0: m, X1: der - w - 2 * g - ap * u, Y0: y2 + b.h * 0.16, Y1: y2 + b.h, v: 'centro' },
          { sup: [pie(2)], al: 'derecha' }
        );
        col = resto({ X0: izq, X1: der, Y0: y2 + b.h + g + 4.6 * u, Y1: yB });
      }
      uno = a;
      uno.dos = b;
      function junta(xa, ya, xb, yb, w) {
        // dos círculos encimados: en el cruce se ven las estrellas de los dos cielos
        const h = w,
          p = mapa('cielo', c1, 'circulo', [xa, ya, w, h], guDe(w), {
            ...op1,
            sinFondo: true,
            dd: { tamRotulo: 1.1, nombresHasta: 1.3, encima: true }
          }),
          q = mapa('cielo2', c2, 'circulo', [xb, yb, w, h], guDe(w), {
            ...op2,
            sinFondo: true,
            dd: { tamRotulo: 1.1, nombresHasta: 1.3, encima: true }
          }),
          R = w / 2,
          D0 = xb - xa,
          an = Math.acos(Math.min(1, D0 / w)),
          A = [xa + R, ya + R],
          B = [xb + R, yb + R],
          Lente =
            Z.tramo(A[0], A[1], R, Math.PI / 2 - an, Math.PI / 2 + an) +
            Z.tramo(B[0], B[1], R, Math.PI * 1.5 - an, Math.PI * 1.5 + an, false) +
            'Z';
        gr.push(
          {
            id: 'fondos',
            items: [
              { d: p.geo.F, f: p.geo.fondo },
              { d: q.geo.F, f: q.geo.fondo },
              { d: Lente, f: mez(M.medioTono(p.geo.fondo), co.acento, 0.22) }
            ]
          },
          p.r.grupo,
          q.r.grupo,
          {
            id: 'aros',
            items: [
              { d: circulo(...A, R), s: igual ? co.tinta : mez(co.cielo, co.estrella, 0.55), w: 0.3 * uu },
              { d: circulo(...B, R), s: igual ? co.tinta : mez(co.cielo, co.estrella, 0.55), w: 0.3 * uu }
            ]
          }
        );
        p.h = q.h = h;
        return [p, q];
      }
    }

    /* leyendas: escala de brillo y las Lunas de esa semana, en las esquinas que deja libres el círculo */
    function leyendas(x) {
      const k = d.leyenda,
        t = Math.max(0.95 * u, px ? 1.9 : 1.6),
        ti = co.tinta,
        inv = leyL && d.acomodo === 'arriba',
        yBr = leyR ? yA + 1.4 * u : yPie - 2.2 * u,
        yLu = leyR || leyL ? yA + 1.4 * u + (leyL ? t * 1.4 : 0) : yPie - 2.2 * u; // en las esquinas que deja libres el mapa, o en un renglón al pie
      if (k.brillo) {
        const it = [],
          y = yBr,
          n = [0, 1, 2, 3, 4, 5, 6].filter(v => v <= d.magnitud),
          r = n.map(v => M.radioDe(d, uu, v)),
          sep = 1.9 * u,
          l = letra('t:' + T, voz.brillo, t);
        let xx = 0;
        const lugar = n.map((v, i) => {
            xx += r[i];
            const c = xx;
            xx += r[i] + sep - Math.min(sep * 0.6, r[i]);
            return c;
          }),
          ancho = Math.max(xx, l.w),
          x0 = inv ? W - m - ancho : m;
        n.forEach((v, i) => {
          const q = letra('t:' + T, String(v), t * 0.86),
            cx = x0 + lugar[i];
          it.push({ d: circulo(cx, y, r[i]), f: ti }, { d: q.d, f: ti, o: [cx - q.w / 2, y + r[0] + t * 1.15] });
        });
        it.push({ d: l.d, f: ti, o: [inv ? W - m - l.w : m, y - r[0] - t * 0.5] });
        X.bloque('brillo', x0, y - r[0] - t * 1.3, ancho, 2 * r[0] + t * 2.7, it, inv ? W - m : m);
      }
      if (k.lunas) {
        const it = [],
          y = yLu,
          c = cielos[0],
          r = 1.05 * u,
          paso = 2.7 * u,
          n = 7,
          l = letra('t:' + T, voz.lunaMes, t),
          largo = (n - 1) * paso + r * 2.7,
          izqL = leyL && !inv,
          x0 = izqL ? m + r * 1.2 : W - m - (n - 1) * paso - r * 1.5;
        for (let i = 0; i < n; i++) {
          const q = C.lunaEn(new Date(+c.utc + (i - 3) * 864e5)),
            z = i === 3 ? 1.42 : 1,
            cx = x0 + i * paso;
          it.push(...lunaEn(cx, y, r * z, q.ilum, q.angulo < 180 === c.q.lugar.lat >= 0 ? 0 : Math.PI));
          if (i === 3) it.push({ d: circulo(cx, y, r * z + 0.42 * u), s: co.acento, w: 0.26 * uu });
        }
        it.push({ d: l.d, f: ti, o: [izqL ? m : W - m - l.w, y - r * 1.5 - t * 0.8] });
        const w = Math.max(largo, l.w),
          x = izqL ? m : W - m - w;
        X.bloque('lunas', x, y - r * 1.5 - t * 1.6, w, r * 3 + t * 2, it, izqL ? m : W - m);
      }
    }

    /* textos libres, imagen extra y créditos */
    for (const [i, t] of (d.libres || []).entries()) {
      if (!t.t.trim()) continue;
      const f = t.letra === 'texto' ? 't:' + T : t.letra || d.letraTitulo,
        tam = 2.4 * u * (t.tam || 1),
        l = t.t.split('\n').map(x => letra(f, x, tam)),
        w = Math.max(...l.map(x => x.w), 1),
        y = H * 0.5 + i * 4 * u,
        p = d.pos['libre' + t.id] || [0, 0],
        q = [W * (0.5 + p[0]), y + l.length * tam * 0.65 + p[1] * H],
        sobreCielo = [uno, uno.dos].some(m => m && m.geo.dentro(q));
      X.bloque(
        'libre' + t.id,
        W / 2 - w / 2,
        y,
        w,
        l.length * tam * 1.3,
        l.map((x, j) => ({ d: x.d, f: sobreCielo ? co.estrella : co.tinta, o: [W / 2 - x.w / 2, y + tam * 1.3 * (j + 0.74)] }))
      );
    }
    let cajaImagen = null;
    if (fotos.imagen && d.ver.imagen !== false) {
      // busca un hueco libre, de preferencia abajo a la derecha
      const f = fotos.imagen,
        a = f.ancho / f.alto,
        s = 2.2 * u,
        B = bloques.filter(b => !b.id.startsWith('libre')).map(b => b.caja),
        mapas = [uno, uno.dos].filter(Boolean),
        aire = (extra + 1.4 + (d.capas.cardinales ? 2.6 : 0)) * u,
        W0 = Math.min(16, 17 * a) * u;
      const choca = ([x, y, w, h]) =>
          B.some(b => b[0] < x + w + u && b[0] + b[2] + u > x && b[1] < y + h + u && b[1] + b[3] + u > y),
        tapa = ([x, y, w, h]) =>
          mapas.some(q => {
            for (let i = 0; i <= 6; i++)
              for (let j = 0; j <= 6; j++)
                if (q.geo.dentro([x - aire + ((w + 2 * aire) * i) / 6, y - aire + ((h + 2 * aire) * j) / 6])) return true;
            return false;
          });
      for (const e of [1, 0.85, 0.7, 0.58]) {
        const w = W0 * e,
          h = w / a;
        let m = null;
        for (const x of [der - w, izq, W / 2 - w / 2, ...B.flatMap(b => [b[0] - w - s, b[0] + b[2] + s])])
          for (const y of [yB - h, ...B.flatMap(b => [b[1] - h - s, b[1], b[1] + b[3] + s])]) {
            const c = [x, y, w, h];
            if (x < izq - 0.1 || x + w > der + 0.1 || y < yA || y + h > yB + 0.1 || choca(c) || tapa(c)) continue;
            const p = yB - y - h + (der - x - w) * 0.5;
            if (!m || p < m[0]) m = [p, c];
          }
        if (m) {
          cajaImagen = m[1];
          break;
        }
      }
      if (!cajaImagen) {
        X.apuro.push(0.5);
        const w = W0 * 0.58,
          h = w / a;
        cajaImagen = [der - w, yB - h, w, h];
      }
      const [x, y, w, h] = cajaImagen;
      X.bloque('imagen', x, y, w, h, [{ img: f, x, y, w, h, clip: rect(x, y, w, h) }]);
    }
    if (d.ver.creditos) {
      const t = letra('t:' + T, I.creditos(d.idioma, d.cultura), Math.max(0.52 * u, px ? 1.5 : Math.min(1.65, 1.3 * u))),
        w = W1,
        r = Math.min(1, w / t.w),
        y = yCred,
        x = d.alinea === 'centro' ? W / 2 - (t.w * r) / 2 : d.alinea === 'derecha' ? der - t.w * r : m;
      X.bloque(
        'creditos',
        x,
        y,
        t.w * r,
        t.alto,
        [{ d: t.d, f: mez(co.papel, co.tinta, 0.72), o: [x, y + t.alto * 0.74], e: r }],
        x
      );
    }
    if (marco.items.length) gr.push({ id: 'marco', items: marco.items });
    for (const b of bloques) {
      const p = d.pos[b.id] || [0, 0, 1],
        [, y0, , h] = b.caja,
        cx = b.ancla,
        cy = y0 + h / 2,
        s = p[2];
      gr.push({ ...b, bloque: true, m: [s, cx - cx * s + p[0] * W, cy - cy * s + p[1] * H] });
    }
    for (const k of mem.keys()) if (!usados.has(k)) mem.delete(k);
    return {
      W,
      H,
      px,
      sang,
      grupos: gr,
      apuro: Math.max(0, ...X.apuro),
      previo: vistos,
      cede,
      az: uno.geo.az,
      mapas: [uno, uno.dos]
        .filter(Boolean)
        .map(x => ({ geo: x.geo, S: x.S, visibles: x.r.visibles, signoVisible: x.r.signoVisible, especiales: x.r.especiales })),
      cajaFoto,
      cajaImagen,
      visibles: uno.r.visibles,
      arriba: uno.r.arriba,
      signoVisible: uno.r.signoVisible,
      faltan: L.faltan(),
      escalaTexto: col ? col.k : 1,
      letraMinima: col ? col.tam : 9
    };
  }

  const Cartel = { ...Q, ACOMODOS, DOBLES, DATOS, TITULARES: L.TITULARES, TEXTOS: L.TEXTOS, componer };
  raiz.Cartel = Cartel;
  if (nodo) module.exports = Cartel;
})(typeof self !== 'undefined' ? self : globalThis);
