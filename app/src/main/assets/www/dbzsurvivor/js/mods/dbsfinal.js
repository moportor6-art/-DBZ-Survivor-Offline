'use strict';
// ─── DB Survivors · Edición final ───
// Su creador dejó de darle soporte y la web cerró (20/12/2026). La app guarda su versión final (4/12/2026) en
// www/dbsurvivors, jugable sin conexión (tools/dbsurvivors/preservar.py). Este botón del menú la abre;
// desde allá, «← Volver a DBZ Survivor» (o el botón atrás del teléfono) trae de vuelta.
(() => {
  const EN = () => typeof LANG !== 'undefined' && LANG === 'en';
  const btn = document.createElement('button');
  btn.id = 'btnDbsFinal';
  btn.className = 'btn ghost';
  const texto = () => { btn.textContent = EN() ? 'DB Survivors · Final edition' : 'DB Survivors · Edición final'; };
  texto(); setTimeout(texto, 0);
  btn.onclick = () => { location.href = location.protocol + '//' + location.hostname.replace(/^dbzsurvivor/, 'dbsurvivors') + '/'; };
  const ancla = document.getElementById('btnDaily') || document.getElementById('btnAchs');
  if (ancla) ancla.after(btn); else (document.getElementById('menu') || document.body).appendChild(btn);
  const css = document.createElement('style');
  css.textContent = '#btnDbsFinal{border-color:#ffb43b;color:#ffb43b}';
  document.head.appendChild(css);
})();
