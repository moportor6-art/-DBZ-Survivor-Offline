# DB Survivors Collection (APK offline)

Una sola app Android con los dos juegos, cada uno completo y sin internet:

- **DB Survivors** (dbsurvivors.xyz) · **edición final** (4/12/2026): su creador dejó de darle soporte y la web cerró
  el 20/12/2026; la app guarda esa última versión, jugable sin conexión (botón «DB Survivors · Edición final» del menú)
- **DBZ Survivor** (dbz-survivor.com, v2.35.1)

Al abrir la app aparece un menú para elegir. El botón **Atrás** dentro de un juego pregunta antes de volver al menú; en el menú cierra la app.
Cada juego guarda sus partidas por separado (no se mezclan).

## Mundos de prueba (worldgen)

En DBZ Survivor, la ventana de **Niveles bonus** trae cuatro tarjetas **🧪** con escenarios generados por
[worldgen](https://github.com/moportor6-art/worldgen): **Namek de los lagos**, **Tierra baldía**, **Ciudad destruida**
(manzanas y calles) e **Isla del Torneo** (mar alrededor y el ring en medio). El agua y las mesetas no se pisan. Cada uno
usa los enemigos y jefes del nivel en que se basa (`js/mods/mundos.js`, `js/mods/worldgen.js`).

## Todo en local

La app no tiene cuentas, donaciones, pagos ni redes: no se muestran y ningún enlace sale de la app
(`js/mods/local.js`, el bloque «todo en local» que `tools/dbsurvivors/actualizar.py` le pone a DB Survivors
y `MainActivity`, que no abre nada afuera). El ranking de DBZ Survivor es local: tus mejores partidas en el teléfono.
Lo único que usa internet: el actualizador (GitHub) y el co-op de DBZ Survivor (PeerJS), si lo usas.

## Opción A: compilar con GitHub (sin instalar nada, incluso desde el celular)

1. Crea un repositorio nuevo en github.com (puede ser privado).
2. Sube todo el contenido de esta carpeta (incluida la carpeta oculta `.github`).
   - Desde PC: `git init`, `git add .`, `git commit -m "inicio"`, `git remote add origin <url>`, `git push -u origin main`
   - Desde la web: "Add file → Upload files" y arrastra las carpetas.
3. Ve a la pestaña **Actions**: se ejecuta "Compilar APK" sola (tarda ~3-5 min).
4. Entra a la ejecución terminada → sección **Artifacts** → descarga `DBSurvivors-APK` (un .zip con la .apk).
5. Pasa la .apk al teléfono e instálala (permite "instalar apps de fuentes desconocidas").

## Opción B: compilar en la PC (Windows)

1. Instala Android Studio.
2. File → Open → esta carpeta. Espera a que termine "Gradle sync".
3. Build → Build App Bundle(s) / APK(s) → Build APK(s).
   O en la terminal: `gradlew.bat assembleRelease`
4. La APK queda en `app/build/outputs/apk/release/`.

## Estructura

- `app/src/main/assets/www/launcher/` → menú de selección
- `app/src/main/assets/www/dbsurvivors/` → juego 1 (cambio mínimo: `window.DBS_OFFLINE` activa su modo sin servidor, el mismo que usa al abrirse como archivo)
- `app/src/main/assets/www/dbzsurvivor/` → juego 2 (PeerJS y la fuente Fredoka incluidas localmente en vez de CDN)
  - `js/` → el juego base (no se edita) · `js/mods/` → todo lo nuestro (reglas y mapa en `js/mods/LEEME.md`)
- `tests/smoke.cjs` → prueba automática: juega sola con todos los guerreros y niveles; GitHub no publica la APK si falla
- `app/src/main/java/.../MainActivity.java` → WebView a pantalla completa que sirve los juegos desde la app

## Actualizar un juego

DB Survivors ya no se actualiza: la web cerró (404 desde el 20/12/2026) y la copia quedó congelada en su versión final
(4/12/2026). `tools/dbsurvivors/preservar.py` la deja jugable sin conexión (sin rastreo de anuncios, sin lo que necesitaba
su servidor —cooperativo, Torneo del Poder, rankings, cuentas—, sin imágenes rotas y con el botón para volver a DBZ Survivor).
La actualización diaria (`.github/workflows/actualizar-dbsurvivors.yml`, `tools/dbsurvivors/actualizar.py`) quedó apagada;
solo se puede correr a mano, y después hay que volver a pasar `preservar.py`.
Lo que la copia nunca bajó y ya no existe: las ilustraciones de anime de `img/` (cortes, retratos grandes, fondos) y las
páginas aparte (cómo jugar, wiki, notas, créditos).

## Créditos de sprites y mapas

- Buu's Fury (The Spriters Resource): soldados Majin ripeados por SpYn; mapas de West City, Planeta del Gran Kaio y
  Roshi's Island por -Bwar-; HFIL por Flint829; Templo de Kami por SpYn y Ghost.
- Dragon Ball Sagas (estilo Legendary Super Warriors): Jiren de Exigeek y Keegixe; Toppo de thekrillmaster
- Hit (estilo Legacy of Goku / Buu's Fury): OrdoMandalore (tools/hojas/hit.py)
  (hojas armadas con `tools/hojas/u11.py`).
- Gohan Bestia: hoja "Ultimate LSW" de Andresz2021 (armada con `tools/swl/gohan_bestia2.py`; la anterior, de BlackSanyT con AlexKX29 y orumaitoobeso, queda en `tools/swl/gohan_bestia.py`).
- Black Freezer: hoja de autor desconocido (armada con `tools/swl/black_freezer.py`).
- Dragon Ball GT (armadas con `tools/swl/gt`, originales en `tools/swl/gt/hojas`): Goku niño, Goku SSJ4, Vegeta SSJ y Super Baby Vegeta de *Dragon Ball GT: Transformation* (GBA), ripeadas por Darkbolt99; el General Rildo, ripeado por Nemu; Super 17 de Vairen Morningstar; Syn y Omega Shenron de AlquimistaSK (ULSW); Nova, Eis y Haze Shenron de «Mr. Satan» (Rage, Oceanus y Naturon son recoloreados suyos); Gogeta SSJ4 de YoshidaMitooBR (SWL+); Gogeta Xeno SSJ4 de Black Vinas (ULSW); los esbirros de una hoja de autor desconocido; el Baby Ozaru dorado es el Ozaru del juego recoloreado.
- Tanda Harukanaru (Zarbon y su forma monstruo, Dodoria, Nail, Rey Cold, Cui, Appule, mercenarios de Freezer, Gozu, Mezu, Vegeta con rastreador, Freezer en su nave, 2.ª, 3.ª, final y 100%, y Mecha Freezer): sprites de *Dragon Ball Z: Harukanaru Densetsu* ripeados por Metal-Franky (armados con `tools/swl/harukanaru/build_all.py`).
- Formas recoloreadas (Goku Dios, Vegeta Ego, Gohan Bestia, Orange Piccolo): hechas a partir de las hojas del juego (tools/recolor).
- Efectos de aura, transformación de Goku, impactos y fuego: de DB Survivors (dbsurvivors.xyz), sacados con
  `tools/hojas/dbs_fx.py` del juego incluido en la app.
- Transformaciones cuadro a cuadro (Goku SSJ3, Vegeta SSJ, Gogeta, Vegito, Super Buu, Kid Buu, Broly): hojas de
  Dragon Ball Z: Buu's Fury ripeadas por SpYn, cortadas con `tools/hojas/transformaciones.py`.

## Efectos KanaWorks

DBZ Survivor suma efectos de [KanaWorks SAKUGA VFX](https://github.com/kanaworksai-hue/kanaworks-sakuga-vfx)
(VFX: KanaWorks_AI, @KanaWorks_AI), usados con permiso del autor y pasados a pixel con `tools/vfx_pixel.py`:
destello en los críticos, rayo y explosión de los jefes, columna al subir de nivel y aura al transformarte.
Se eligen en **Gráficos → Efectos KanaWorks** (Todos / Jefes y formas / Apagados).
