"""Actualiza la copia de DB Survivors (app/src/main/assets/www/dbsurvivors) con la de dbsurvivors.xyz.
Baja index.html y assets.js, más la música, los sonidos y las fuentes nuevas que nombre el juego, y vuelve a
poner los cambios de la app: window.DBS_OFFLINE (su modo sin servidor) y el bloque «todo en local»
(oculta cuentas, donaciones y redes, y ningún enlace sale del juego). Si algo falla, no toca nada.
Lo corría todos los días .github/workflows/actualizar-dbsurvivors.yml. Uso: python3 actualizar.py
YA NO SE USA: la web cerró (404 desde el 20/12/2026). La copia quedó congelada en su versión final (4/12/2026);
si se corriera y bajara algo, después hay que volver a pasar tools/dbsurvivors/preservar.py."""
import os, re, sys, urllib.request

SITE = 'https://www.dbsurvivors.xyz/'
DST = os.path.join(os.path.dirname(__file__), '..', '..', 'app', 'src', 'main', 'assets', 'www', 'dbsurvivors')
UA = {'User-Agent': 'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Mobile Safari/537.36'}

def get(path):
    with urllib.request.urlopen(urllib.request.Request(SITE + path, headers=UA), timeout=60) as r:
        if r.status != 200: raise RuntimeError(f'{path}: HTTP {r.status}')
        return r.read()

html = get('').decode('utf-8')
assets = get('assets.js')
# Que de verdad sea el juego y no una página de error
if 'DBS_ASSETS' not in assets.decode('utf-8', 'ignore')[:200] or '<canvas' not in html or len(html) < 200_000:
    sys.exit('La descarga no parece el juego: no se cambia nada')
# Todo en local: sin cuentas, sin donaciones, sin redes y sin enlaces que salgan del juego
LOCAL = ('<style id="dbs-local">#h-acc,#accbox,#acct,#co-acc,#k-acc,#rk-acc,#s-account,#h-kofi-w,#h-kofi,#h-cafe,#kofim,'
         '#e-sup,#s-sup,#supbox,#sup-cafe,#h-soc,#h-dc,.socb,.dcb,.kofib,.lp-ic small,a.legal-a[href="terminos.html"]'
         '{display:none!important}</style><script id="dbs-local-js">(function(){var o=location.origin;'
         'function ext(h){try{return new URL(h,location.href).origin!==o}catch(e){return false}}'
         'document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");'
         'if(a&&ext(a.getAttribute("href"))){e.preventDefault();e.stopPropagation()}},true);'
         'var w=window.open;window.open=function(u){return u&&ext(u)?null:w.apply(window,arguments)}})()</script>')
if 'window.DBS_OFFLINE' not in html:
    html = html.replace('<head>', '<head><script>window.DBS_OFFLINE=1</script>', 1)
if 'id="dbs-local"' not in html:
    html = html.replace('</head>', LOCAL + '</head>', 1)
cambios = []
def escribir(rel, data):
    p = os.path.join(DST, rel)
    viejo = open(p, 'rb').read() if os.path.exists(p) else None
    if viejo != data:
        os.makedirs(os.path.dirname(p), exist_ok=True)
        open(p, 'wb').write(data); cambios.append(rel)
escribir('index.html', html.encode('utf-8'))
escribir('assets.js', assets)
# Música, sonidos y fuentes que nombra el juego y que todavía no están
for rel in sorted(set(re.findall(r'''["'`]((?:music|sfx|fonts)/[\w./-]+\.(?:mp3|ogg|m4a|wav|woff2?|ttf))["'`]''', html))):
    if not os.path.exists(os.path.join(DST, rel)):
        try: escribir(rel, get(rel))
        except Exception as e: print('no se pudo bajar', rel, e)
print('\n'.join(cambios) if cambios else 'sin cambios')
