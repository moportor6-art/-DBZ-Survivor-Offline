"""Preservación de DB Survivors (www/dbsurvivors): su versión final, del 4/12/2026.
Su creador dejó de darle soporte y la web cerró (devuelve 404 desde el 20/12/2026), así que la copia queda
congelada y este parche la deja jugable para siempre sin conexión. Se puede correr las veces que haga falta:
  · sin el rastreo de anuncios de X/Twitter (el código se queda, pero no se llama)
  · oculta lo que necesitaba su servidor: cooperativo, Torneo del Poder, rankings y los avisos de crear cuenta
    (además de lo que ya ocultaba el bloque «todo en local» de actualizar.py: cuentas, donaciones y redes)
  · oculta los enlaces a páginas que nunca se copiaron (Cómo jugar, wiki, notas de versión, créditos)
  · las imágenes que la copia no tiene (ilustraciones de anime en img/: nunca se bajaron y ya no existen)
    no se ven rotas: se esconden
  · un pie «Edición final» con el botón para volver a DBZ Survivor
Uso: python3 tools/dbsurvivors/preservar.py"""
import os

F = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'app', 'src', 'main', 'assets', 'www', 'dbsurvivors', 'index.html')
html = open(F, encoding='utf-8').read()

PIXEL = 'if(window.dbsXOk())window.dbsXPixel();'
if PIXEL in html:
    html = html.replace(PIXEL, '/* preservación: sin rastreo de anuncios */', 1)

BLOQUE = ('<style id="dbs-final">#b-coop,#b-pvp-w,#hdly-s,#hdly-rk,#h-rank,#h-roomcol,.legal-links,#wiki-a{display:none!important}'
          '#dbs-final-pie{margin:10px auto 4px;text-align:center;font:600 13px/1.4 system-ui,sans-serif;color:#ffd93b;text-shadow:0 1px 2px #000}'
          '#dbs-final-pie small{display:block;font-weight:400;font-size:11px;color:#e8e0ff}'
          '#dbs-final-pie button{margin-top:6px;font:700 13px system-ui,sans-serif;padding:7px 14px;border-radius:8px;'
          'border:2px solid #ffd93b;background:rgba(0,0,0,.45);color:#ffd93b}</style>'
          '<script id="dbs-final-js">(function(){'
          'addEventListener("error",function(e){var t=e.target;if(t&&t.tagName==="IMG")t.style.visibility="hidden"},true);'
          'function pie(){var f=document.querySelector(".hrow-a");if(!f||document.getElementById("dbs-final-pie"))return;'
          'var d=document.createElement("div");d.id="dbs-final-pie";'
          'd.innerHTML="DB Survivors · Edición final (4/12/2026)<small>Preservada para jugar sin conexión</small>'
          '<button type=button>← Volver a DBZ Survivor</button>";'
          'd.querySelector("button").onclick=function(){location.href=location.protocol+"//"+location.hostname.replace(/^dbsurvivors/,"dbzsurvivor")+"/"};'
          'f.insertAdjacentElement("afterend",d)}'
          'document.readyState==="loading"?addEventListener("DOMContentLoaded",pie):pie();setTimeout(pie,1500)})()</script>')
import re
html = re.sub(r'<style id="dbs-final">.*?</script>', '', html, count=1, flags=re.S)   # (si ya estaba, se rehace)
html = html.replace('</head>', BLOQUE + '</head>', 1)
open(F, 'w', encoding='utf-8').write(html)
print('ok: edición final preservada')
