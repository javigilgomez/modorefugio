#!/usr/bin/env python3
"""Genera tarjetas Open Graph 1200x630 (una por pagina) a partir de dist/.
Uso: npm run build && python3 scripts/gen-og.py && npm run build   (la 2a pasada hace que Base.astro enlace las imagenes nuevas)
- Lee titulo (h1) de cada pagina indexable en dist/, escribe PNG en public/og/<slug>.png y dist/og/<slug>.png
- slug = ruta con '/' -> '-' (ej. /preparate/agua/ -> preparate-agua.png)
- No pisa imagenes existentes que NO haya generado este script (playbooks, categorias, default: las hace postbuild.mjs)
- Fuentes reales del sistema (Bricolage Grotesque + Inter). Registro en scripts/og-manifest.json
"""
import sys, re, os, glob, html, json
from PIL import Image, ImageDraw, ImageFont

SITE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
DIST, PUB = os.path.join(SITE_DIR, 'dist'), os.path.join(SITE_DIR, 'public')
FONT_DIRS = ['/usr/share/fonts/truetype/sand-box/google', '/usr/share/fonts/truetype']
def find_font(name):
    for d in FONT_DIRS:
        for f in glob.glob(f'{d}/**/{name}', recursive=True): return f
    raise SystemExit('Fuente no encontrada: ' + name)
BRI = find_font('BricolageGrotesque-VariableFont_opsz,wdth,wght.ttf')
INT = find_font('Inter-VariableFont_opsz,wght.ttf')
def bri(size, wght=800):
    f = ImageFont.truetype(BRI, size); f.set_variation_by_axes([min(96, max(12, size / 2)), wght, 100]); return f
def inter(size, wght=700):
    f = ImageFont.truetype(INT, size); f.set_variation_by_axes([min(32, max(14, size / 2)), wght]); return f

url = re.search(r"url:\s*'(https://[^']+)'", open(os.path.join(SITE_DIR, 'src/data/site.ts'), encoding='utf8').read()).group(1)
DOMAIN = url.replace('https://', '')
CFG = {
 'modorefugio.com': dict(brand='MODO REFUGIO', flag=['#AA151B', '#F1BF00', '#AA151B'], lv={'avanzado': 'AVANZADO', 'prepper': 'NIVEL PREPPER'}, skip=r'^/(aviso-legal|cookies|privacidad|divulgacion-afiliados)/$', sec={
   'playbook': 'THE PLAYBOOK', 'imprescindibles': 'IMPRESCINDIBLES', 'empieza-aqui': 'EMPIEZA AQUÍ', 'herramientas': 'HERRAMIENTAS', 'calculadora': 'CALCULADORA', 'descargas': 'DESCARGAS', 'sobre-nosotros': 'SOBRE NOSOTROS', 'telefonos-de-emergencia': 'EMERGENCIAS', 'preparate': 'PREPÁRATE'},
   cat={'agua': 'AGUA', 'alimentos': 'ALIMENTOS', 'comunicaciones': 'COMUNICACIONES', 'documentos-y-dinero': 'DOCUMENTOS Y DINERO', 'energia-y-luz': 'ENERGÍA Y LUZ', 'familia': 'FAMILIA', 'higiene-y-saneamiento': 'HIGIENE', 'mascotas': 'MASCOTAS', 'mochila-72h': 'MOCHILA 72H', 'refugio-y-temperatura': 'REFUGIO Y TEMPERATURA', 'salud-y-botiquin': 'SALUD Y BOTIQUÍN', 'seguridad': 'SEGURIDAD', 'riesgo': 'POR TIPO DE RIESGO', 'prepper': 'NIVEL PREPPER'}),
 'modorifugio.it': dict(brand='MODO RIFUGIO', flag=['#009246', '#F4F5F0', '#CE2B37'], lv={'avanzato': 'AVANZATO', 'prepper': 'LIVELLO PREPPER'}, skip=r'^/(cookie|privacy|informativa-affiliazione|note-legali)/$', sec={
   'playbook': 'PLAYBOOK', 'indispensabili': 'INDISPENSABILI', 'inizia-qui': 'INIZIA QUI', 'strumenti': 'STRUMENTI', 'calcolatore': 'CALCOLATORE', 'download': 'DOWNLOAD', 'chi-siamo': 'CHI SIAMO', 'numeri-di-emergenza': 'EMERGENZA', 'preparati': 'EMERGENZA'},
   cat={'acqua': 'ACQUA', 'animali-domestici': 'ANIMALI DOMESTICI', 'casa-caldo-e-freddo': 'CASA, CALDO E FREDDO', 'cibo': 'CIBO', 'comunicazioni': 'COMUNICAZIONI', 'documenti-e-denaro': 'DOCUMENTI E DENARO', 'energia-e-luce': 'ENERGIA E LUCE', 'famiglia': 'FAMIGLIA', 'igiene-e-servizi': 'IGIENE', 'salute-e-primo-soccorso': 'PRIMO SOCCORSO', 'sicurezza-in-casa': 'SICUREZZA IN CASA', 'zaino-72h': 'ZAINO 72H', 'rischio': 'PER TIPO DI RISCHIO', 'prepper': 'LIVELLO PREPPER'}),
 'zufluchtmodus.de': dict(brand='ZUFLUCHTMODUS', flag=['#111111', '#DD0000', '#FFCE00'], lv={'fortgeschritten': 'FORTGESCHRITTEN', 'prepper': 'PREPPER-LEVEL'}, skip=r'^/(impressum|datenschutz|cookies|affiliate-hinweis)/$', sec={
   'notfall': 'NOTFALL', 'ausruestung': 'AUSRÜSTUNG', 'notvorrat': 'NOTVORRAT', 'start': 'START', 'rechner': 'RECHNER', 'downloads': 'DOWNLOADS', 'ueber-uns': 'ÜBER UNS', 'notrufnummern': 'NOTRUF', 'vorsorge': 'VORSORGE'},
   cat={'dokumente-bargeld': 'DOKUMENTE & BARGELD', 'familie': 'FAMILIE', 'gesundheit': 'GESUNDHEIT', 'haustiere': 'HAUSTIERE', 'hygiene': 'HYGIENE', 'kommunikation': 'KOMMUNIKATION', 'lebensmittel': 'LEBENSMITTEL', 'notfallrucksack': 'NOTFALLRUCKSACK', 'sicherheit-zuhause': 'SICHERHEIT', 'strom-licht': 'STROM & LICHT', 'wasser': 'WASSER', 'wohnung-hitze-kaelte': 'HITZE & KÄLTE', 'nach-risiko': 'NACH RISIKO', 'prepper': 'PREPPER-LEVEL', 'stromausfall': 'STROMAUSFALL'}),
}[DOMAIN]

def kicker(path):
    parts = [p for p in path.strip('/').split('/') if p]
    if not parts: return CFG['brand']
    sec = CFG['sec'].get(parts[0], parts[0].replace('-', ' ').upper())
    rest = parts[1:]
    lvl = None
    if rest and rest[-1] in CFG['lv']: lvl = CFG['lv'][rest[-1]]; rest = rest[:-1]
    cat = CFG['cat'].get(rest[0]) if rest else None
    if parts[0] in ('preparate', 'preparati', 'vorsorge') and cat:
        k = cat
    elif parts[0] == 'notfall' and cat:
        k = sec + ' · ' + cat
    else:
        k = sec
    return k + (' · ' + lvl if lvl else '')

# ---------- render ----------
W, H, S = 1200, 630, 2
BG1, BG2 = (20, 53, 47), (9, 29, 25)
AMBER, SAND, WHITE = '#F2A33A', '#E5DDCB', '#FFFFFF'
M = 72

def bg():
    im = Image.new('RGB', (W * S, H * S))
    g = Image.linear_gradient('L').resize((W * S, H * S))
    top = Image.new('RGB', (W * S, H * S), BG1); bot = Image.new('RGB', (W * S, H * S), BG2)
    im = Image.composite(bot, top, g)
    d = ImageDraw.Draw(im)
    # motivo: circulo punteado + anillos tenues (eco del simbolo de marca), abajo a la derecha
    cx, cy = 1040 * S, 470 * S
    for r, c, w in [(300, (24, 62, 55), 3), (230, (28, 70, 62), 3), (160, (24, 62, 55), 3)]:
        d.ellipse([cx - r * S, cy - r * S, cx + r * S, cy + r * S], outline=c, width=w * S)
    return im

def wrap(text, font, maxw):
    lines, cur = [], ''
    for w in text.split():
        t = (cur + ' ' + w).strip()
        if font.getlength(t) <= maxw: cur = t
        else:
            if cur: lines.append(cur)
            cur = w
    if cur: lines.append(cur)
    return lines

def fit_title(title, maxw, maxh):
    for size in range(78, 47, -2):
        f = bri(size * S, 800)
        lines = wrap(title, f, maxw * S)
        lh = int(size * 1.1)
        if len(lines) * lh <= maxh and all(f.getlength(l) <= maxw * S for l in lines): return f, lines, lh
    # recorte con puntos suspensivos
    size = 50; f = bri(size * S, 800); lh = int(size * 1.1); n = maxh // lh
    words = title.split()
    while words:
        lines = wrap(' '.join(words) + '…', f, maxw * S)
        if len(lines) <= n: return f, lines, lh
        words.pop()
    return f, [title[:40] + '…'], lh

def tracked(d, xy, text, font, fill, track):
    x, y = xy
    for ch in text:
        d.text((x, y), ch, font=font, fill=fill); x += font.getlength(ch) + track
    return x

def tracked_len(text, font, track): return sum(font.getlength(c) + track for c in text) - track

def card(title, kick):
    im = bg(); d = ImageDraw.Draw(im)
    # bandera (3 barras) arriba a la derecha
    fx = (W - M - 90) * S
    for i, c in enumerate(CFG['flag']):
        d.rectangle([fx + i * 30 * S, 64 * S, fx + (i * 30 + 28) * S, 72 * S], fill=c)
    # kicker (pastilla ambar)
    kf = inter(24 * S, 800); kt = kick
    tw = tracked_len(kt, kf, 3 * S)
    px, py = 22 * S, 12 * S
    d.rounded_rectangle([M * S, 52 * S, M * S + tw + 2 * px, 52 * S + 24 * S + 2 * py + 6 * S], radius=8 * S, fill=AMBER)
    tracked(d, (M * S + px, 52 * S + py), kt, kf, '#14352F', 3 * S)
    # titulo
    f, lines, lh = fit_title(title, W - 2 * M, 330)
    y = 160 * S
    d.rectangle([M * S - 28 * S, y + 6 * S, M * S - 20 * S, y + (len(lines) * lh - 8) * S], fill=AMBER)
    for l in lines:
        d.text((M * S, y), l, font=f, fill=WHITE); y += lh * S
    # pie: linea, icono + marca, dominio
    d.rectangle([M * S, 520 * S, (W - M) * S, 522 * S], fill=(58, 90, 80))
    icon = Image.open(os.path.join(PUB, 'icon-192.png')).convert('RGBA').resize((52 * S, 52 * S), Image.LANCZOS)
    im.paste(icon, (M * S, 544 * S), icon)
    bf = bri(30 * S, 800)
    tracked(d, ((M + 68) * S, 553 * S), CFG['brand'], bf, AMBER, 3 * S)
    df = inter(30 * S, 600)
    d.text(((W - M) * S - df.getlength(DOMAIN), 555 * S), DOMAIN, font=df, fill=SAND)
    out = im.resize((W, H), Image.LANCZOS)
    return out

def save(im, paths):
    for p in paths:
        os.makedirs(os.path.dirname(p), exist_ok=True)
        im.save(p, 'PNG', optimize=True)
    size = os.path.getsize(paths[0])
    if size > 190 * 1024:  # paleta adaptativa si pesa demasiado
        q = im.quantize(colors=160, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
        for p in paths: q.save(p, 'PNG', optimize=True)
        size = os.path.getsize(paths[0])
    return size

def pages():
    for f in sorted(glob.glob(DIST + '/**/index.html', recursive=True)):
        p = '/' + os.path.relpath(f, DIST)[:-10]
        if p == '/' : continue
        if any(x in p for x in ('/og/', '/imprimir', '/drucken', '/stampa', 'pack')) or re.match(CFG['skip'], p): continue
        s = open(f, encoding='utf8').read()
        if 'noindex' in s[:20000]: continue
        m = re.search(r'<h1[^>]*>(.*?)</h1>', s, re.S)
        t = html.unescape(re.sub(r'<[^>]+>', '', m.group(1))) if m else None
        if not t:
            m = re.search(r'property="og:title" content="([^"]+)"', s); t = html.unescape(m.group(1)) if m else None
        if t: yield p, re.sub(r'\s+', ' ', t).strip()

def main():
    mf = os.path.join(SITE_DIR, 'scripts', 'og-manifest.json')
    mine = set(json.load(open(mf))) if os.path.exists(mf) else set()
    # default.png de respaldo lo genera postbuild.mjs (tpl); si faltara, lo creamos
    done, kept, total = [], [], 0
    for p, title in pages():
        slug = '-'.join(x for x in p.strip('/').split('/'))
        fn = slug + '.png'
        pub = os.path.join(PUB, 'og', fn)
        if os.path.exists(pub) and slug not in mine: kept.append(slug); continue
        size = save(card(title, kicker(p)), [pub, os.path.join(DIST, 'og', fn)])
        done.append(slug); total += size
        print(f'{fn}  {size // 1024} kB  [{kicker(p)}] {title[:70]}')
    json.dump(sorted(set(done) | mine), open(mf, 'w'), indent=1)
    print(f'GENERADAS {len(done)} ({total // 1024} kB en total) · conservadas (ya tenian imagen propia) {len(kept)}')

if __name__ == '__main__': main()
