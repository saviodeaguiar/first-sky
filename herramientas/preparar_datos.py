"""First Sky: arma la carpeta datos/ a partir de los catálogos oficiales.

    pip install -r herramientas/requisitos.txt
    python3 herramientas/preparar_datos.py

La primera vez descarga los originales a herramientas/crudo/ (unos 9 MB). Si los archivos ya están
ahí, no los vuelve a bajar. No hace falta correr esto para usar el editor: datos/ ya viene listo.
De dónde sale cada archivo y con qué licencia queda anotado en datos/fuentes.json.
"""
import base64
import csv
import datetime
import importlib.metadata
import json
import math
import pathlib
import re
import urllib.parse
import urllib.request
import warnings

import astropy.units as u
import geonamescache
import numpy as np
from astropy.coordinates import FK4, SkyCoord
from astropy.io.votable import parse_single_table
from scipy.ndimage import gaussian_filter

warnings.filterwarnings('ignore')
AQUI = pathlib.Path(__file__).resolve().parent
CRUDO = AQUI / 'crudo'
DATOS = AQUI.parent / 'datos'

# ---------- originales ----------
HEASARC = 'https://heasarc.gsfc.nasa.gov/xamin/vo/tap/sync?REQUEST=doQuery&LANG=ADQL&FORMAT=votable'
GITHUB = 'https://raw.githubusercontent.com/'
STELLARIUM = GITHUB + 'Stellarium/stellarium/master/skycultures/'
ASTROMETRIA = 'SELECT hip_number,ra,dec,pm_ra,pm_dec,vmag,bv_color FROM hipparcos WHERE '
CONSULTAS = {  # tablas de NASA HEASARC
    'estrellas.xml': (20000, 'SELECT hip_number,ra,dec,pm_ra,pm_dec,parallax,parallax_error,vmag,bv_color FROM hipparcos WHERE vmag<=6.5'),
    'tenues_1.xml': (40000, ASTROMETRIA + 'vmag>6.5 AND vmag<=7.4'),
    'tenues_2.xml': (40000, ASTROMETRIA + 'vmag>7.4 AND vmag<=8.0'),
    'tycho.xml': (100000, 'SELECT FLOOR(lii/2) AS l,FLOOR((bii+90)/2) AS b,COUNT(*) AS n FROM tycho2 GROUP BY FLOOR(lii/2),FLOOR((bii+90)/2)'),
    'messier.xml': (200, 'SELECT name,alt_name,ra,dec,constell,dimension,vmag,object_type,notes FROM messier'),
}
ORIGINALES = {n: f'{HEASARC}&MAXREC={m}&QUERY={urllib.parse.quote(q)}' for n, (m, q) in CONSULTAS.items()}
ORIGINALES |= {
    'nombres_iau.txt': 'https://www.pas.rochester.edu/~emamajek/WGSN/IAU-CSN.txt',
    'designaciones.json': GITHUB + 'ofrohn/d3-celestial/master/data/starnames.json',
    'iau.json': STELLARIUM + 'modern_iau/index.json',
    'aztec.json': STELLARIUM + 'aztec/index.json',
    'maya.json': STELLARIUM + 'maya/index.json',
}


def original(nombre):
    """Devuelve la ruta del archivo original y lo descarga si falta."""
    f = CRUDO / nombre
    if not f.exists():
        print('descargando', nombre)
        CRUDO.mkdir(exist_ok=True)
        with urllib.request.urlopen(ORIGINALES[nombre], timeout=300) as r:
            f.write_bytes(r.read())
    return f


def tabla(nombre):
    return parse_single_table(str(original(nombre))).to_table()


def num(x, decimales):
    """Número con decimales fijos, o vacío si el catálogo no trae el dato."""
    try:
        x = float(x)
    except (TypeError, ValueError):
        return ''
    return '' if math.isnan(x) else f'{x:.{decimales}f}'


def guarda_csv(nombre, columnas, filas):
    with open(DATOS / nombre, 'w', newline='', encoding='utf-8') as f:
        w = csv.writer(f, lineterminator='\n')
        w.writerow(columnas.split())
        w.writerows(filas)


def guarda_lista(nombre, lista, compacta=True):
    """Un renglón por elemento, para que los cambios se puedan revisar."""
    sep = (',', ':') if compacta else (', ', ': ')
    texto = ',\n'.join(json.dumps(x, ensure_ascii=False, separators=sep) for x in lista)
    (DATOS / nombre).write_text(f'[\n{texto}\n]\n', encoding='utf-8')


fuentes = {}


def anota(archivo, de, **datos):
    """Registra de dónde salió un archivo. La fecha es la de descarga del original."""
    dia = datetime.date.fromtimestamp(original(de).stat().st_mtime).isoformat() if de in ORIGINALES else de
    orden = ['que', 'fuente', 'licencia', 'url']
    fuentes[archivo] = {k: datos[k] for k in orden if k in datos} | {'descargado': dia} | {k: v for k, v in datos.items() if k not in orden}


# ---------- estrellas que alcanza a ver el ojo ----------
def estrellas():
    designaciones = json.loads(original('designaciones.json').read_text(encoding='utf-8'))
    S = []
    for r in sorted(tabla('estrellas.xml'), key=lambda r: float(r['vmag'])):
        h = int(r['hip_number'])
        S.append(dict(hip=h, ra=num(r['ra'], 5), dec=num(r['dec'], 5), pmra=num(r['pm_ra'], 0) or '0', pmdec=num(r['pm_dec'], 0) or '0',
                      v=num(r['vmag'], 2), bv=num(r['bv_color'], 2), plx=num(r['parallax'], 2), eplx=num(r['parallax_error'], 2),
                      desig=DESIGNACIONES.get(h) or designacion(designaciones.get(str(h), {}))))
    return S


GRIEGAS = dict(zip('αβγδεζηθικλμνξοπρστυφχψω', 'Alp Bet Gam Del Eps Zet Eta The Iot Kap Lam Mu Nu Xi Omi Pi Rho Sig Tau Ups Phi Chi Psi Ome'.split(), strict=True))
DESIGNACIONES = {78727: 'Xi Sco', 88567: 'Gam1Sgr', 103571: '1Eps Equ', 115125: '94 Aqr'}  # faltan en d3-celestial


def designacion(x):
    """Número de Flamsteed y letra de Bayer en forma corta: '9Alp CMa', '31Omi1Cyg', '70 Oph'."""
    m = re.match(r'([α-ω])(\d?)', x.get('bayer', ''))
    numero, letra = x.get('flam', ''), GRIEGAS[m[1]] + m[2] if m else ''
    return f"{numero}{letra}{'' if letra[-1:].isdigit() else ' '}{x['c']}" if numero or letra else ''


def tenues(vistas):
    T = []
    for f in ('tenues_1.xml', 'tenues_2.xml'):
        for r in tabla(f):
            T.append((float(r['vmag']), int(r['hip_number']), num(r['ra'], 4), num(r['dec'], 4), num(r['pm_ra'], 0) or '0', num(r['pm_dec'], 0) or '0', num(r['bv_color'], 2)))
    return [[h, ra, de, pr, pd, f'{v:.2f}', bv] for v, h, ra, de, pr, pd, bv in sorted(T) if h not in vistas]


# ---------- constelaciones ----------
IDS = '''And Ant Aps Aqr Aql Ara Ari Aur Boo Cae Cam Cnc CVn CMa CMi Cap Car Cas Cen Cep Cet Cha Cir Col Com CrA CrB Crv Crt Cru Cyg Del Dor Dra Equ Eri For
Gem Gru Her Hor Hya Hyi Ind Lac Leo LMi Lep Lib Lup Lyn Lyr Men Mic Mon Mus Nor Oct Oph Ori Pav Peg Per Phe Pic Psc PsA Pup Pyx Ret Sge Sgr Sco Scl Sct Ser Sex
Tau Tel Tri TrA Tuc UMa UMi Vel Vir Vol Vul'''.split()
ESPANOL = '''Andrómeda|Máquina Neumática|Ave del Paraíso|Acuario|Águila|Altar|Aries|Cochero|Boyero|Cincel|Jirafa|Cáncer|Lebreles|Can Mayor|Can Menor|Capricornio|Quilla|Casiopea|
Centauro|Cefeo|Ballena|Camaleón|Compás|Paloma|Cabellera de Berenice|Corona Austral|Corona Boreal|Cuervo|Copa|Cruz del Sur|Cisne|Delfín|Dorado|Dragón|Caballito|Erídano|Horno|
Géminis|Grulla|Hércules|Reloj|Hidra|Hidra Macho|Indio|Lagarto|Leo|León Menor|Liebre|Libra|Lobo|Lince|Lira|Mesa|Microscopio|Unicornio|Mosca|Escuadra|Octante|Ofiuco|Orión|Pavo|
Pegaso|Perseo|Fénix|Pintor|Piscis|Pez Austral|Popa|Brújula|Retículo|Flecha|Sagitario|Escorpio|Escultor|Escudo|Serpiente|Sextante|Tauro|Telescopio|Triángulo|Triángulo Austral|
Tucán|Osa Mayor|Osa Menor|Vela|Virgo|Pez Volador|Zorra'''.replace('\n', '').split('|')
ES = dict(zip(IDS, ESPANOL, strict=True))


def constelaciones(iau, vistas):
    C = []
    for c in iau['constellations']:
        k = c['id'].split()[-1]
        assert all(h in vistas for linea in c['lines'] for h in linea), f'falta una estrella de {k}'
        C.append(dict(id=k, la=c['common_name']['native'], es=ES[k], en=c['common_name'].get('english', ''), l=c['lines']))
    assert {c['id'] for c in C} == set(ES)
    return C


def fronteras(iau):
    """Fronteras de Delporte, de las coordenadas de 1875 a las actuales. Los tramos largos se parten para que sigan la curva."""
    hms = lambda s: sum(float(x) / 60**i for i, x in enumerate(s.split(':'))) * 15
    dms = lambda s: (-1 if s[0] == '-' else 1) * sum(float(x) / 60**i for i, x in enumerate(s.lstrip('+-').split(':')))
    nombre = {k.upper(): k for k in ES}
    tramos, quienes = [], []
    for e in iau['edges']:
        p = e.split()
        tipo, a1, d1, a2, d2 = p[1], hms(p[2]), dms(p[3]), hms(p[4]), dms(p[5])
        if tipo[0] == 'P':  # sobre un paralelo
            da = (a2 - a1) % 360 if tipo[1] == '+' else -((a1 - a2) % 360)
            n = max(1, int(abs(da) * math.cos(math.radians(d1)) / 2) + 1, int(abs(da) / 6) + 1)
            tramos.append(([a1 + da * i / n for i in range(n + 1)], [d1] * (n + 1)))
        else:  # sobre un meridiano
            n = max(1, int(abs(d2 - d1) / 4) + 1)
            tramos.append(([a1] * (n + 1), [d1 + (d2 - d1) * i / n for i in range(n + 1)]))
        quienes.append([nombre[x.upper()[:3]] for x in p[6:8]])
    todo = SkyCoord(np.concatenate([a for a, _ in tramos]) % 360 * u.deg, np.concatenate([d for _, d in tramos]) * u.deg, frame=FK4(equinox='B1875')).icrs
    i, sale = 0, []
    for (a, _), c in zip(tramos, quienes):
        j = i + len(a)
        sale.append(dict(c=c, p=[[round(float(x), 2), round(float(y), 2)] for x, y in zip(todo.ra.deg[i:j], todo.dec.deg[i:j])]))
        i = j
    return sale


# ---------- nombres propios ----------
def nombres(brillo):
    N = {}
    for linea in original('nombres_iau.txt').read_text(encoding='utf-8').splitlines():
        if not linea.strip() or linea[0] in '#$<':
            continue
        m = re.match(r'(.{18})(.{18})(.{14})' + r'\s+'.join([r'(\S+)'] * 9), linea)
        if m and m[11].isdigit() and int(m[11]) in brillo and m[7] in ('_', 'A', 'Aa', '*'):  # solo la estrella principal de cada sistema
            N.setdefault(int(m[11]), m[2].strip())
    return sorted(N.items(), key=lambda x: brillo[x[0]])


# ---------- Vía Láctea ----------
def via_lactea():
    """Estrellas por grado cuadrado en celdas de 2 grados de longitud y latitud galácticas, en escala logarítmica de 0 a 255."""
    a = np.zeros((90, 180))
    for r in tabla('tycho.xml'):
        a[min(int(r['b']), 89), int(r['l']) % 180] += r['n']
    b = np.radians(-90 + 2 * np.arange(91))
    densidad = a / (np.degrees(np.sin(b[1:]) - np.sin(b[:-1])) * 2)[:, None]
    for k in range(4):  # cerca de los polos las celdas son diminutas: se promedia el anillo
        densidad[k], densidad[89 - k] = densidad[k].mean(), densidad[89 - k].mean()
    s = gaussian_filter(np.log10(densidad + 1), (0.8, 0.8), mode=('nearest', 'wrap'))
    bajo, alto = np.log10(58), np.log10(215)
    brillo = (np.clip((s - bajo) / (alto - bajo), 0, 1) * 255).astype(np.uint8)
    return dict(filas=90, columnas=180, paso=2, datos=base64.b64encode(brillo.tobytes()).decode()), int(a.sum())


# ---------- objetos Messier ----------
MESSIER = {1: 'Nebulosa del Cangrejo', 6: 'Cúmulo de la Mariposa', 7: 'Cúmulo de Ptolomeo', 8: 'Nebulosa de la Laguna', 11: 'Cúmulo del Pato Salvaje', 13: 'Cúmulo de Hércules',
           16: 'Nebulosa del Águila', 17: 'Nebulosa Omega', 20: 'Nebulosa Trífida', 27: 'Nebulosa de la Haltera', 31: 'Galaxia de Andrómeda', 33: 'Galaxia del Triángulo',
           42: 'Nebulosa de Orión', 44: 'El Pesebre', 45: 'Las Pléyades', 51: 'Galaxia del Remolino', 57: 'Nebulosa del Anillo', 63: 'Galaxia del Girasol', 64: 'Galaxia del Ojo Negro',
           81: 'Galaxia de Bode', 82: 'Galaxia del Cigarro', 97: 'Nebulosa del Búho', 101: 'Galaxia del Molinete', 104: 'Galaxia del Sombrero'}
TIPO = {'GB': 'globular', 'OC': 'abierto', 'S': 'galaxia', 'E': 'galaxia', 'E?': 'galaxia', 'IR': 'galaxia', 'SB': 'galaxia', 'DI': 'nebulosa', 'PL': 'planetaria', '': 'otro'}


def messier():
    M = []
    for r in tabla('messier.xml'):
        n = int(re.sub(r'\D', '', str(r['name'])))
        M.append([n, str(r['alt_name']).strip(), round(float(r['ra']), 4), round(float(r['dec']), 4), num(r['vmag'], 1), TIPO[str(r['object_type']).strip()], MESSIER.get(n, '')])
    return sorted(M)


# ---------- cielos mexica y maya ----------
CULTURAS = {
    'aztec': dict(id='mexica', nombre='Mexica', licencia='GNU GPL v2.0',
        autores='Enrique Gómez Candelario y el equipo de Stellarium, a partir de los Primeros Memoriales y el Códice Florentino de Sahagún',
        es={'Mamalhuaztli': 'Palos del fuego nuevo', 'Tianquiztli': 'Mercado', 'Citlaltlachtli': 'Juego de pelota de las estrellas', 'Xonecuilli': 'Pie torcido', 'Colotl Ixayac': 'Rostro de alacrán'}),
    'maya': dict(id='maya', nombre='Maya', licencia='CC BY-NC-SA 4.0',
        autores='Eduardo Rodas-Quito y Javier Mejuto, Universidad Nacional Autónoma de Honduras, a partir del Códice de París y los murales de Bonampak',
        es={'Way Paat Ahiin': 'Caimán de la espalda hueca', 'Aak': 'Tortuga', "Oxib' Xk'ub'": 'Tres piedras del fogón', 'kitamob': 'Pecaríes', 'Xoc': 'Tiburón', "Siina'an": 'Alacrán', 'Kaan': 'Serpiente',
            'Paddler Gods': 'Dioses remeros', 'Zool': 'Murciélago', "Kulte'": 'Búho', "Ch'oom": 'Zopilote', 'Kimi': 'Muerte', "B'alaam": 'Jaguar', 'Uo': 'Sapo'}),
}


def cultura(carpeta):
    q, C = CULTURAS[carpeta], []
    for k in json.loads(original(carpeta + '.json').read_text(encoding='utf-8'))['constellations']:
        n = k['common_name'].get('native') or k['common_name'].get('pronounce')
        C.append(dict(id=k['id'].split()[-1], la={'kitamob': 'Kitamob', 'Paddler Gods': 'Dioses remeros'}.get(n, n), es=q['es'][n], en=k['common_name']['english'], l=k['lines']))
    url = f'https://github.com/Stellarium/stellarium/tree/master/skycultures/{carpeta}'
    j = dict(id=q['id'], nombre=q['nombre'], licencia=q['licencia'], autores=q['autores'], fuente=url, constelaciones=C)
    (DATOS / f"cielo-{q['id']}.json").write_text(json.dumps(j, ensure_ascii=False, indent=1), encoding='utf-8')
    anota(f"cielo-{q['id']}.json", carpeta + '.json', que=f"Figuras del cielo {q['id']} (numeros Hipparcos)", fuente=q['autores'] + '. Tomado de Stellarium', licencia=q['licencia'], url=url,
          registros=len(C), nota='Son interpretaciones academicas y siguen en discusion. Traduccion propia de los nombres')


# ---------- ciudades ----------
ESTADOS = '''|Aguascalientes|Baja California|Baja California Sur|Campeche|Chiapas|Chihuahua|Coahuila|Colima|Ciudad de México|Durango|Guanajuato|Guerrero|Hidalgo|Jalisco|Estado de México|
Michoacán|Morelos|Nayarit|Nuevo León|Oaxaca|Puebla|Querétaro|Quintana Roo|San Luis Potosí|Sinaloa|Sonora|Tabasco|Tamaulipas|Tlaxcala|Veracruz|Yucatán|Zacatecas'''.replace('\n', '').split('|')
INEGI = {('Monterrey', 19): (25.6646972, -100.3108917), ('Guadalajara', 14): (20.6763889, -103.3422222), ('Puebla', 21): (19.0439897, -98.1974947),
         ('Mérida', 31): (20.9671842, -89.6243650), ('Tijuana', 2): (32.5324608, -117.0189133), ('Aguascalientes', 1): (21.8798228, -102.2960467)}
# países donde se habla alguno de los idiomas del cartel
CERCANOS = '''ES AR CL CO PE VE EC BO PY UY CR PA GT HN SV NI CU DO PR AD US GB IE CA AU NZ ZA JM MT
FR BE CH LU MC PT BR IT SM DE AT LI'''.split()
EN_ESPANOL = {
    'London': 'Londres', 'New York City': 'Nueva York', 'Tokyo': 'Tokio', 'Beijing': 'Pekín', 'Moscow': 'Moscú', 'Berlin': 'Berlín', 'Rome': 'Roma', 'Milan': 'Milán',
    'Munich': 'Múnich', 'Vienna': 'Viena', 'Geneva': 'Ginebra', 'Lisbon': 'Lisboa', 'Seoul': 'Seúl', 'Athens': 'Atenas', 'Cairo': 'El Cairo', 'Brussels': 'Bruselas',
    'Florence': 'Florencia', 'Venice': 'Venecia', 'Naples': 'Nápoles', 'Turin': 'Turín', 'Prague': 'Praga', 'Warsaw': 'Varsovia', 'Stockholm': 'Estocolmo',
    'Copenhagen': 'Copenhague', 'Havana': 'La Habana', 'Philadelphia': 'Filadelfia', 'New Orleans': 'Nueva Orleans', 'Marseille': 'Marsella', 'Zürich': 'Zúrich',
    'Hamburg': 'Hamburgo', 'Köln': 'Colonia', 'Frankfurt am Main': 'Fráncfort', 'Istanbul': 'Estambul', 'Jerusalem': 'Jerusalén', 'Sydney': 'Sídney',
    'Shanghai': 'Shanghái', 'Singapore': 'Singapur',
}
COMUN = {
    'Tuxtla': 'Tuxtla Gutiérrez', 'Ciudad Nezahualcoyotl': 'Ciudad Nezahualcóyotl', 'Paraiso': 'Paraíso', 'San Martin Texmelucan de Labastida': 'San Martín Texmelucan',
    'Teziutlan': 'Teziutlán', 'Túxpam de Rodríguez Cano': 'Tuxpan', 'Heróica Zitácuaro': 'Zitácuaro', 'León de los Aldama': 'León', 'Victoria de Durango': 'Durango',
    'Xalapa de Enríquez': 'Xalapa', 'Santiago de Querétaro': 'Querétaro', 'Acapulco de Juárez': 'Acapulco', 'Heroica Matamoros': 'Matamoros',
    'Pachuca de Soto': 'Pachuca', 'Naucalpan de Juárez': 'Naucalpan', 'Poza Rica de Hidalgo': 'Poza Rica', 'Zamora de Hidalgo': 'Zamora', 'Heroica Guaymas': 'Guaymas',
    'Iguala de la Independencia': 'Iguala', 'Heroica Ciudad de Juchitán de Zaragoza': 'Juchitán de Zaragoza', 'Ciudad de Villa de Álvarez': 'Villa de Álvarez',
    'Silao de la Victoria': 'Silao', 'Ciudad Apodaca': 'Apodaca', 'Ciudad General Escobedo': 'General Escobedo', 'La Piedad de Cabadas': 'La Piedad',
    'Texcoco de Mora': 'Texcoco', 'Ciudad López Mateos': 'Atizapán de Zaragoza', 'Benito Juarez': 'Benito Juárez', 'Oaxaca': 'Oaxaca de Juárez',
}


def ciudades():
    """Todo México desde 500 habitantes, los países donde se habla alguno de los idiomas del cartel desde 15,000 y el resto del mundo desde 60,000."""
    R = []
    for c in geonamescache.GeonamesCache(min_city_population=500).get_cities().values():
        pais, hab, n = c['countrycode'], c['population'], c['name']
        mx = pais == 'MX'
        if not ((mx and hab >= 500) or (pais in CERCANOS and hab >= 15000) or hab >= 60000):
            continue
        region = ESTADOS[int(c['admin1code'])] if mx else c['admin1code'] if pais == 'US' else ''
        lat, lon, otros = c['latitude'], c['longitude'], []
        if mx and hab >= 20000:
            if n in COMUN and hab > 50000:
                otros.append(n)
                n = COMUN[n]
            for x in c['alternatenames']:
                if re.fullmatch(r'[A-Za-zÁÉÍÓÚÜÑáéíóúüñ .]{5,45}', x) and len(x) > len(n) + 3 and x not in otros and len(otros) < 4:
                    otros.append(x)
        if mx and n == 'Mexico City':
            n = 'Ciudad de México'
        if mx and hab > 300000:
            lat, lon = INEGI.get((n, int(c['admin1code'])), (lat, lon))
        if hab > 200000 and not (n == 'London' and pais == 'CA'):
            n = EN_ESPANOL.get(n, n)
        R.append([n, region, pais, round(lat, 4), round(lon, 4), c['timezone'], hab, '|'.join(otros)])
    R.sort(key=lambda r: -r[6])
    zonas, vistas, sale = sorted({r[5] for r in R}), set(), []
    for r in R:
        k = (r[0], r[1], r[2], round(r[3], 1), round(r[4], 1))
        if r[2] == 'MX' and k in vistas:
            continue
        vistas.add(k)
        sale.append(r[:5] + [zonas.index(r[5]), r[6], r[7]])
    return sale, zonas, len(R)


def principal():
    DATOS.mkdir(exist_ok=True)
    iau = json.loads(original('iau.json').read_text(encoding='utf-8'))
    S = estrellas()
    vistas = {s['hip'] for s in S}
    T = tenues(vistas)

    C = constelaciones(iau, vistas)
    B = nombres({s['hip']: float(s['v']) for s in S})
    # HIP 17664, una de las Pléyades, hace falta para el trazo mexica del Tianquiztli
    r = next(t for t in T if t[0] == 17664)
    T.remove(r)
    guarda_csv('estrellas.csv', 'hip ra dec pmra pmdec v bv plx eplx desig', [list(s.values()) for s in S] + [r + ['', '', '']])
    anota('estrellas.csv', 'estrellas.xml', que='Posicion ICRS (epoca J1991.25), movimiento propio, magnitud V, color B-V, paralaje y designacion de las estrellas con V<=6.5',
          fuente='ESA 1997, The Hipparcos and Tycho Catalogues (ESA SP-1200), copia de NASA HEASARC: tabla hipparcos', licencia='CC BY-NC 3.0 IGO. Credit: ESA',
          url='https://www.cosmos.esa.int/web/hipparcos/catalogues', registros=len(S) + 1,
          designaciones='Letras de Bayer y numeros de Flamsteed: d3-celestial, Olaf Frohn (BSD 3-Clause), https://github.com/ofrohn/d3-celestial',
          nota='Incluye HIP 17664 (V 6.8), una de las Pleyades, por el trazo mexica del Tianquiztli')

    guarda_lista('constelaciones.json', C)
    anota('constelaciones.json', 'iau.json', que='88 constelaciones de la IAU y los trazos que unen sus estrellas (numeros Hipparcos)',
          fuente='Cartas de la IAU con Sky & Telescope (trazos de Alan MacRobert), digitalizadas por el equipo de Stellarium, cultura modern_iau',
          licencia='CC BY-SA 4.0 (Stellarium); cartas IAU/S&T CC BY 4.0', url='https://github.com/Stellarium/stellarium/tree/master/skycultures/modern_iau', registros=len(C),
          nota='La IAU define constelaciones y fronteras; los trazos no son oficiales. Nombres en espanol: traduccion habitual')

    F = fronteras(iau)
    guarda_lista('fronteras.json', F)
    anota('fronteras.json', 'iau.json', que='Fronteras oficiales de las constelaciones (Delporte 1930), convertidas de B1875 a ICRS',
          fuente='IAU; digitalizacion de P. Barbier incluida en Stellarium modern_iau', url=iau['edges_source'], registros=len(F))

    guarda_lista('nombres.json', B, compacta=False)
    anota('nombres.json', 'nombres_iau.txt', que='Nombres propios de estrellas adoptados por la IAU, por numero Hipparcos', fuente='IAU Catalog of Star Names, WGSN, version del 4 de abril de 2022',
          licencia='CC BY 4.0', url=ORIGINALES['nombres_iau.txt'], registros=len(B))

    V, total = via_lactea()
    (DATOS / 'vialactea.json').write_text(json.dumps(V))
    anota('vialactea.json', 'tycho.xml', que='Brillo relativo de la Via Lactea: estrellas por grado cuadrado en celdas galacticas de 2 grados',
          fuente='Conteo propio de los 2.5 millones de estrellas del catalogo Tycho-2 (Hog y otros, 2000), pedido a NASA HEASARC. Aqui no va el catalogo, solo cuantas hay en cada zona',
          url='https://heasarc.gsfc.nasa.gov/w3browse/all/tycho2.html', registros=total)

    R, zonas, n = ciudades()
    guarda_csv('ciudades.csv', 'nombre region pais lat lon zona poblacion otros', R)
    guarda_lista('zonas.json', zonas)
    anota('ciudades.csv', 'paquete geonamescache ' + importlib.metadata.version('geonamescache'), que='Coordenadas, zona horaria y poblacion de ciudades y pueblos',
          fuente='GeoNames (paquete geonamescache); 6 ciudades mexicanas con las coordenadas del Catalogo Unico del INEGI', licencia='CC BY 4.0', url='https://www.geonames.org/', registros=n,
          nota='GeoNames e INEGI difieren entre 0.1 y 3.6 km en las 6 ciudades cotejadas, menos de 0.04 grados en el cielo')

    guarda_csv('estrellas-tenues.csv', 'hip ra dec pmra pmdec v bv', T)
    anota('estrellas-tenues.csv', 'tenues_1.xml', que='Estrellas mas tenues de lo que alcanza el ojo, 6.5 < V <= 8', fuente='ESA 1997, The Hipparcos and Tycho Catalogues (ESA SP-1200), copia de NASA HEASARC: tabla hipparcos',
          licencia='CC BY-NC 3.0 IGO. Credit: ESA', url='https://www.cosmos.esa.int/web/hipparcos/catalogues', registros=len(T))

    M = messier()
    guarda_csv('messier.csv', 'm otro ra dec v tipo nombre', M)
    anota('messier.csv', 'messier.xml', que='109 objetos del catalogo Messier', fuente='NASA HEASARC: tabla messier', url='https://heasarc.gsfc.nasa.gov/w3browse/all/messier.html', registros=len(M),
          nota='M102 no aparece en la tabla de la NASA: suele considerarse una repeticion de M101. Los nombres en espanol son los de uso comun')
    for c in CULTURAS:
        cultura(c)
    (DATOS / 'fuentes.json').write_text(json.dumps(fuentes, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    print({k: v['registros'] for k, v in fuentes.items()})


if __name__ == '__main__':
    principal()
