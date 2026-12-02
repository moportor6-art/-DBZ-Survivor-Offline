'use strict';
// ─── Fusión: efectos KanaWorks (VFX: KanaWorks_AI @KanaWorks_AI, con permiso del autor) ───
// Se dibujan ENCIMA de los efectos del juego (no reemplazan nada): destello en los críticos, rayo al llegar un jefe,
// explosión al derrotarlo, columna al subir de nivel y aura al transformarse. El elemento sale del color del aura del
// guerrero (dorado → luz, rojo → fuego, azul → agua, violeta → rayo…), así sirve para todos sin una tabla.
// Hojas en assets/vfx/ (tools/vfx_pixel.py). Opción en Gráficos → Efectos KanaWorks. Se carga después de graficos.js.
(() => {
  const IDX = window.SAKUGA_IDX;
  if (!IDX) return;
  const IMG = {}, MAX = 24;
  let fx = [], ultCrit = -1;
  const modo = () => { try { return window.fusionGfxState().E.vfx || 'todos'; } catch (e) { return 'todos'; } };
  const img = id => IMG[id] || (IMG[id] = Object.assign(new Image(), { src: 'assets/vfx/' + id + '.png' }));
  function elemento(color) {
    const n = parseInt(String(color || '#ffe14d').slice(1, 7), 16), r = (n >> 16) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
    if (d < 0.15) return l < 0.35 ? 'dark' : 'light';   // blanco o gris
    let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h = (h * 60 + 360) % 360;
    if (l < 0.3) return 'dark';
    return h < 30 || h >= 330 ? 'fire' : h < 70 ? 'light' : h < 165 ? 'poison' : h < 200 ? 'ice' : h < 250 ? 'water' : h < 285 ? 'thunder' : 'dark';
  }
  window.fusionVfxElem = elemento;   // para las pruebas
  // sigue: pegado a ese guerrero; atras: no se usa (el mundo se dibuja de una vez), queda encima con transparencia
  function poner(id, x, y, s, op = {}) {
    if (modo() === 'no' || !IDX[id] || fx.length >= MAX) return;
    fx.push({ id, x, y, s, t0: G.t, pasadas: op.pasadas || 1, sigue: op.sigue || null });
  }
  function dibujar() {
    if (!fx.length || typeof bctx === 'undefined') return;
    fx = fx.filter(f => {
      const m = IDX[f.id];
      let k = Math.floor((G.t - f.t0) * m.fps);
      if (k < 0 || k >= m.n * f.pasadas || (f.sigue && (f.sigue.dead || f.sigue.gone))) return false;
      const im = img(f.id);
      if (!im.complete) return true;
      k %= m.n;
      const x = f.sigue ? f.sigue.x : f.x, y = f.sigue ? f.sigue.y + 12 : f.y, w = m.w * f.s, h = m.h * f.s;
      bctx.drawImage(im, (k % 8) * m.w, Math.floor(k / 8) * m.h, m.w, m.h, Math.round(x - m.px * w), Math.round(y - m.py * h), Math.round(w), Math.round(h));
      return true;
    });
  }
  const envolver = (nombre, fn) => { try { fn(); } catch (e) { console.warn('[sakuga] ' + nombre + ' desactivado:', e); } };

  envolver('dibujo', () => {   // el mundo va en el lienzo chico (bctx); justo antes de pasarlo a la pantalla
    const pw = presentWorld;
    presentWorld = function (...a) { if (G && (G.mode === 'play' || G.mode === 'pause')) dibujar(); return pw.apply(this, a); };
  });
  envolver('criticos', () => {   // damageEnemy marca el crítico con texto grande (big = 2)
    const at = addText;
    addText = function (x, y, text, color, big, ...r) {
      if (big === 2 && G && G.me && modo() === 'todos' && G.t - ultCrit > 0.12) {   // como mucho uno cada 0.12 s
        ultCrit = G.t;
        poner(elemento(G.me.c.aura) + '_impact_01', x, y + 6, 0.4);
      }
      return at.call(this, x, y, text, color, big, ...r);
    };
  });
  envolver('jefes', () => {
    const sb = spawnBoss, ke = killEnemy;
    spawnBoss = function (...a) {
      const r = sb.apply(this, a);
      for (const e of G.enemies) if (e.boss && !e._sk) { e._sk = 1; poner('thunder_strike_01', e.x, e.y + 10, 0.7); }
      return r;
    };
    killEnemy = function (e, ...a) {
      if (e && e.boss && !e.dead) {
        poner('fire_impact_03', e.x, e.y - 6, 1.1);
        poner(elemento(e.def && (e.def.aura || (e.def.look && e.def.look.top))) + '_impact_01', e.x, e.y - 6, 0.8);
        poner('light_column_01', e.x, e.y + 10, 0.7);
      }
      return ke.call(this, e, ...a);
    };
  });
  envolver('nivel', () => {
    const gx = gainXp;
    gainXp = function (...a) {
      const antes = G.level, r = gx.apply(this, a);
      if (G.level > antes && modo() === 'todos' && G.me) poner('light_column_01', 0, 0, 0.45, { sigue: G.me });
      return r;
    };
  });
  envolver('transformación', () => {
    const dt = doTransform;
    doTransform = function (P, ...a) {
      const antes = P && P.transformed, r = dt.call(this, P, ...a);
      if (P && P.transformed > 0 && !(antes > 0)) poner(elemento(P.c.aura) + '_aura_01', 0, 0, 0.5, { sigue: P, pasadas: 3 });
      return r;
    };
  });
  envolver('reinicio', () => {   // partida nueva: G.t vuelve a 0
    const ng = newGame;
    newGame = function (...a) { fx = []; ultCrit = -1; return ng.apply(this, a); };
  });
  if (modo() !== 'no') Object.keys(IDX).forEach(img);   // precarga (2.7 MB) para que el primero no salga tarde
  window.fusionVfx = () => fx.length;   // para las pruebas
})();
