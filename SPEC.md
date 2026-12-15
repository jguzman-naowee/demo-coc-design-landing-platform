# Prototipo unificado · Plataforma + Landing (contrato compartido)

Dos prototipos HTML navegables de la MISMA experiencia de eventos, con la piel de cada front:

- `platform/` → Naowee Suite (app interna). Piel: `@naowee-tech/sdk-frontend-foundations` (tokens `--naotech-*`, clases `nwt-*`) y, donde convenga, los componentes Stencil reales (`vendor/stencil/nwt`). Fuente Inter.
- `landing/` → Landing Ciclo Olímpico. Piel: la marca de producción del landing: **Mulish**, azul `#2e2dc4` (confirmado contra el CSS de producción), acento `#e8b923`, tinta `#1a1a1a`. Se declara en `landing/shell.css` y se reafirma en un `<style>` de `landing/index.html` (después de `tabs.css`, que redefine las variables `--lp-*`); Mulish por Google Fonts. `vendor/brand.css`/`base.css`/`globals.css` son Tailwind v4 (`@theme`) y NO se cargan: solo sirven de referencia de escala/contenedor (1240 px).

Se sirven con un servidor estático (los módulos Stencil no cargan por `file://`):
`cd design-landing-platform && python3 -m http.server 4300` → `http://localhost:4300/platform/` y `/landing/`.

## Fuente de verdad del diseño
El canvas de diseño (Artifact) https://claude.ai/artifact/Af1kzeGPirnTgRSanabYia, página **Unificación**. Léelo con la herramienta Artifact (`action: "read"`, `path: "project/<archivo>"`, y guarda/lee el archivo local que devuelve). Boards de la plataforma: `u-app-listado`, `u-app-resumen` (Dashboard reservado + cabecera de 3 cards), `u-app-calres`, `u-app-deportes`, `u-app-medalleria`; del landing: `u-pub-listado`, `u-pub-portada`, `u-pub-resumen`, `u-pub-calres`, `u-pub-deportes`, `u-pub-medalleria`, `u-pub-finalizado`; y `u-matriz` (reglas qué comparten/qué difiere). Esos boards fijan estructura, jerarquía y comportamiento; **la piel de la plataforma sale de los repos reales (foundations/Stencil)**; la del landing sigue la marca `#2e2dc4`/Mulish ya confirmada contra producción (el `#263888`/Roboto de `vendor/brand.css` quedó obsoleto).
Repos de referencia: `~/Naowee/suite-mf-events-lite` (plataforma: `src/events/presentation/pages/**`, `src/reports/...`, estilos `*.scss`), `~/Naowee/landing-web-olympic-cycle` (landing: `src/modules/**`, `src/shared/components/**`), `~/Naowee/sdk-frontend-foundations` (tokens/componentes), `~/Naowee/sdk-stencil-components`.

## Datos
`shared/data.js` (global `window.OLC`, sin red). **Orden de scripts obligatorio** en los `index.html` de ambos prototipos: `<script src="../shared/real/model.js"></script>` ANTES de `<script src="../shared/data.js"></script>` (model.js define `window.OLC_REAL`; si falta, el evento principal cae al generador sintético). Después van `tabs/*.js`, `app.js` y `../shared/switcher.js` (`data-current="platform|landing"`: conmutador flotante entre ambos prototipos).

**Reglas de dominio.** Las filas de un resultado son **deportistas** compitiendo contra otros deportistas; cada deportista tiene su país. «Colombia / los colombianos» = los deportistas colombianos (0, 1 o varios por prueba). Todos los eventos son **internacionales**, con países. Se dice «deportista», «participantes» y «delegación». La **delegación es una entidad propia** (país, municipio, departamento o independiente; decisión de Jorge, 7 dic 2026): en los datos de hoy toda delegación es un país (`tipo:'pais'`), pero el modelo ya admite los otros tipos. Códigos de país **ISO-2** (`CO` = Colombia, `BR`, `AR`…; no 3 letras). En relevos/equipos la fila puede ser el equipo («Colombia (relevo)»).

**Tiempo.** `OLC.HOY = '2026-09-18'`; `OLC.estado(evento)` → Próximo | En curso | Finalizado contra HOY. Estado de prueba (sintético): fecha < HOY Finalizado, fecha > HOY Programado (sin filas ni resultados), fecha = HOY mixto. Real: el estado viene del fixture (el día 18 trae solo Finalizado); lo Finalizado con fecha > HOY (días 20 y 24: 359 fases) se degrada a Programado, sin filas, sin medallas, con `colombianos[]` conservados (puesto/marca/medalla en null) y `match.marcador/ganador` en null. `OLC.estado(evento)` no toma pruebas.

**Eventos.** `OLC.eventos()` y `OLC.datosDe(code)` devuelven la misma forma para todos. `suramericanos-sante-fe-2026` («XIII Juegos Suramericanos Santa Fe 2026», 13–26 sep 2026, En curso) sale de `window.OLC_REAL` (evento, deportes, pruebas, dias; 60 deportes, 14 jornadas, 2.827 fases; `evento.paises` = 15); el resto es sintético determinista con la misma forma: `jja-2026` (En curso), `judo-suram-2026` (En curso), `nacionales-juveniles-2026` (En curso), `copa-coc-cali-2026`, `panam-pesas-2026`, `gp-atletismo-2026` (Finalizados, con medallería), `intercolegiados-2026`, `natacion-nacional-2026`, `paradeportivo-2026`, `suram-ciclismo-2026` (Próximos: sin resultados ni medallas). Los `code` se conservan. `datosDe(code)` → `{ evento, estado, colombia, deportes:[{codigo,nombre,escenario,pruebas}], pruebas, dias:[ISO], paises:[{pais,paisNombre}], medallero(deporteCode?) }`. Alcance mostrado siempre «Internacional · N países» (`evento.paises`). `datosDe(code)` devuelve `null` si el code no existe.

**Prueba (fase)** — contrato ÚNICO (real y sintético):
`{ id, deporte, deporteNombre, nombre, fase, ronda, sexo('F'|'M'|'X'), sexoNombre, escenario, fecha(ISO), estado('Finalizado'|'Programado'; 'En vivo' reservado), tipo('ranking'|'match'), tipoMarca, filas, match?, colombianos, participa, resumen }`. Solo en el real, opcionales: `hora` ('HH:MM', fases Programadas) y `sinResultado:true` (Programada en un día con resultados descargados cuyo resultado no vino). `tipoMarca` real: 's'|'m'|'kg'|'pts'|'' (sintético: 't'|'d'|'p'|'k'|'-'); la marca ya llega formateada («10,28 s»). `escenario` real puede ser `''`. IDs real duplicados se sufijan `~2`, `~3`…
- `filas`: `[{puesto, deportista, pais, paisNombre, marca|null, medalla('Oro'|'Plata'|'Bronce'|null)}]`, ordenadas; `[]` si Programada y, en el real, **siempre `[]` en `tipo:'match'`**. `pais`/`paisNombre` pueden ser `null` en el real (7 nombres sin país, p. ej. «BYE»: ver Límites del dato real). `marca` null si el deporte no tiene marca. `medalla` = puesto 1/2/3 **y** prueba Finalizada (combate: oro/plata).
- `match` (solo `tipo:'match'`): `{ a:{nombre,pais,paisNombre}, b:{...}, marcador|null, ganador:'a'|'b'|null }`. Los sintéticos lo usan en deportes de combate (judo, boxeo, taekwondo, lucha); el real lo trae donde hay enfrentamientos (867 de las 1.419 fases finalizadas; `marcador` string tipo «5 – 0»; Programadas con `match` solo si el nombre sugiere enfrentamiento).
- `colombianos`: `[{puesto|null, deportista, marca|null, medalla|null}]`, 0, 1 o 2+ por prueba (uno dentro del top y otro fuera es posible); en Programada `puesto/marca/medalla` = null. En `tipo:'match'` real, `puesto` y `marca` son siempre null (aun Finalizada) y `medalla` viene del summary. Reemplaza al antiguo objeto único `prueba.colombia` y a sus alias (`pos`, `fueraDeTabla`, `colombia.puesto`), **eliminados**.
- `participa = colombianos.length > 0`.
- `resumen` (chip de la fila colapsada): `{deportista, pais, marca|null, medalla|null, colombiano:boolean}` o `null` (en el real ranking sin entradas viene `{deportista:null, pais:null, …}`). En `match` real `marca` = marcador. Regla: el **mejor colombiano** si compite alguno (aunque quedara 5.º); si no, el ganador. Programada: el colombiano (sin marca) o `null`.

**Evento: `datosDe(code).colombia`** (siempre existe) = `{ medallas:{oro,plata,bronce,total}, posicion:n|null, de:n|null, deportistas:n, atletas:n, participa:n_pruebas, porDeporte:[{deporte,deporteNombre,oro,plata,bronce,total}] }`. `medallas` = medallas de colombianos hasta HOY; `posicion` = lugar de `CO` en el medallero por país y `de` = n países del evento (ambos null si no hay medallas); `deportistas` = colombianos distintos con nombre en pruebas; `atletas` = inscritos (real: 419 de `OLC_REAL.colombia.atletas`; sintético: número plausible). Real hoy (HOY): 28/22/15 = 65 medallas, posición 2.ª, 171 deportistas con nombre, 473 pruebas con colombianos. `OLC_REAL.colombia` trae además los totales oficiales de todo el evento (69/61/62 = 192), distintos de `datosDe().colombia.medallas` porque este corta en HOY. **`porDeporte` y `atletas` están expuestos pero SIN usar en la UI: ver «Decisiones abiertas».**

**Medallero por PAÍS** (`datosDe(code).medallero(deporteCode?)`, sin cambios de semántica ni de UI hasta que Jorge decida; ver «Decisiones abiertas»): `[{pais:'CO', paisNombre, oro, plata, bronce, total, pos}]` ordenado oro/plata/bronce, solo países con medallas; se calcula sumando las medallas de las `filas` de las pruebas Finalizadas (más las medallas de colombianos que la fila no registre, p. ej. combates reales). Para el real NO se usa `OLC_REAL.medallero` porque incluye jornadas posteriores a HOY y el propio modelo avisa de que no cuadra con el oficial (el oficial es solo Colombia). Hoy por país es parcial: solo 8 de 14 jornadas tienen resultados. `datosDe(code).paises` = `[{pais,paisNombre}]` con Colombia primero.

**Funciones (sin HTML; cada piel las pinta con sus clases):**
- `OLC.resultadoFilas(prueba, top=3)` → top N de `filas` + (si hay colombianos con resultado fuera del top) `{tipo:'separador'}` + **cada** colombiano fuera del top con su puesto real. Elementos: `{tipo:'fila', puesto, deportista, pais, paisNombre, marca, medalla, colombiano:boolean}`; los colombianos dentro del top van marcados `colombiano:true` en su sitio. Para `tipo:'match'` (con `prueba.match`) devuelve `[{tipo:'match', a, b, marcador, ganador, colombiano:boolean}]` (también Programada, con marcador/ganador null); sin `match` cae a la ruta ranking. Sin filas (Programada ranking) devuelve `[]`. Colombianos SIEMPRE resaltados (fondo amarillo suave) en cada piel.
- `OLC.colombianoEtiqueta(prueba, c)` → «Mosquera Andrea · CO · 2.º · 10,28 s · Plata» (marca/medalla se omiten si no existen; sin puesto, p. ej. combate, solo «Nombre · CO[ · Medalla]»; «· parcial» si En vivo; Programada: «Mosquera Andrea · CO»).
- `OLC.colombiaEtiqueta(prueba)` → resumen de la prueba: `''` si no hay colombianos; Programada «1 colombiano compite» / «N colombianos compiten»; si hay resultados, lista corta de etiquetas separadas por « | » (máx. 2, «| +N»).
- `OLC.colombiaDia(data, iso)` → `{ compite:n_pruebas_con_colombianos, medallas:{oro,plata,bronce,total} }` (medallas de colombianos ese día). Siempre devuelve objeto.
- `OLC.bandera(iso2, w=20)` → `{src:'https://flagcdn.com/w20/co.png', srcset:'https://flagcdn.com/w40/co.png 2x'}` o `null` si no es ISO-2 (`/^[A-Za-z]{2}$/`). `OLC.paisNombre(iso2)` → nombre en español (para `title`; `''` si vacío, el código en mayúsculas si no lo conoce).
- Formato: `OLC.fechaLarga/fechaCorta/diaCorto(iso)`. Otros exports: `OLC.HOY`, `OLC.SEXO` (`{F,M,X}` → nombre), `OLC.DIAS`, `OLC.eventos()` (cada evento con `estado`), `OLC.estado(evento)`, `OLC.datosDe(code)`.

**Chip de país** (ambas pieles): bandera a la izquierda del código ISO-2 dentro del chip, `<img alt="" width="20" height="15" loading="lazy" ...>` con `src`/`srcset` de `OLC.bandera`, `onerror="this.remove()"` (queda el código); el `title="{paisNombre}"` va en el chip contenedor (`nwtab-cc` / `lp-cc`); sin descargar banderas al repo ni usar librerías; backlink opcional a https://flagpedia.net en el pie.

**Fila de resultado: bandera sola + nombre (regla por categoría de «nombre del participante»).** La fila se pinta `[bandera 20×15] nombre` (bandera de `OLC.bandera(pais)` a la izquierda, sin código ISO-2 al lado; `title="{paisNombre}"` en la bandera). El nombre no siempre es un deportista; auditado con node sobre el real (2.827 fases) y el sintético:

| Categoría | Real | Sintético | Presentación |
|---|---|---|---|
| Deportista normal («Pumputis Caio») | resto | resto | bandera + nombre; el colombiano resalta como hoy |
| Equipo / conjunto = nombre del país («Brasil»; `deportista === paisNombre`) | 803 filas (632 tras degradar futuras) + 378 lados de `match` (GAR, HOC, VBV, BALM, REM, PEN_MOD, RUG, TEN_MES…) | no (usa sufijo) | bandera + nombre del país tal cual, sin repetir el país en otro sitio |
| País con sufijo («Brasil (relevo)», «(dobles)») | 0 | 40–88 filas por evento con pruebas de relevo/dobles | bandera + texto completo con el sufijo |
| BYE | 3 lados de `match` (ESG 8FNL; 2 llegan a `resumen`) | no | sin bandera, nombre atenuado (`opacity:.55`, sin negrita), `aria-label="Descanso (BYE)"`; nunca en `resumen` ni cuenta como ganador |
| Deportista sin país (`pais:null`, 6 nombres: Loran Jayden, Williams Fabian, Elhage Philip, Martis Sedney, Santhiappan Guru, Huizer Mikayla; NAT, BOX, TIR_DEP) | 10 filas + 2 lados de `match` (1 en `resumen`) | no | sin bandera, **con** el nombre; reservar el hueco de 20 px para alinear la columna |
| `deportista` null/vacío | 37 fases GAR/VEL (`M.------…QUAL.1000xx`, Finalizadas sin `filas`, `resumen.deportista:null`) | no | no es una fila: la fase muestra «Sin resultados disponibles»; el `resumen` nulo no pinta chip |
| Estado en la marca (`RET`, `WD`, `EL`, `W`/`L`) | RET 1, WD 4, EL 2 (EDR/EJP); `pais` y nombre están bien | no | bandera + nombre normales; la marca se muestra como etiqueta de estado («Retirado», «Retirada», «Eliminado»), nunca como tiempo |
| Pareja con «/» (remo doble) | 27 filas / 6 `resumen` (REM) normalizadas por integrante | no | hoy: «Becker Evaldo / Tuchtenhagen Piedro», bandera + nombre |
| Mayúsculas inconsistentes tras normalizar / `pais` no ISO-2 | 0 (solo la pareja con «/») | 0 | n/a |

Regla de implementación: la fila decide por datos, no por deporte: `bandera = OLC.bandera(f.pais)`; `pais==null` → sin bandera, hueco reservado; `nombre==='BYE'` → variante atenuada; `nombre` vacío → no se genera fila. Corrección de datos pendiente (no aplicada): (1) ya aplicada: `normN` normaliza cada integrante de una pareja «/» por separado; (2) `build-model.cjs`: omitir (o marcar `sinResultado:true`) las 37 fases Finalizadas sin `filas` de GAR/VEL para que no salgan como fila vacía.

**Discrepancias detectadas por la auditoría (reglas vigentes):**
1. El interruptor Colombia se oculta cuando `data.colombia.participa === 0` (ningún colombiano en el evento).
2. La pestaña/sección Medallería se oculta en eventos sin medallas (`medallero().length === 0`, p. ej. Próximos), en ambas apps; `deportistas` (plataforma) se oculta si no hay pruebas.
3. El alias `fueraDeTabla` ya no existe: «fuera del top» se deduce de `resultadoFilas` (separador + filas con `colombiano:true` tras él).

## Límites del dato real y cómo se genera `model.js`
`shared/real/model.js` (`window.OLC_REAL`, ~1,7 MB) se genera con `node shared/real/build-model.cjs` a partir de `shared/real/event.json` y `day-YYYY-MM-DD.json` (fixtures del landing real; sin dependencias; imprime un reporte). No editar `model.js` a mano. Límites conocidos:
- Solo 8 de 14 jornadas tienen resultados descargados (13, 14, 15, 16, 17, 18, 20 y 24 sep). Las demás fases salen Programadas.
- Truncados: los días 13, 14 y 15 traen 200 de 215/219/246 resultados y el 24 trae 193 de 346 (el 20 no se trunca: 166). Las fases que no vinieron quedan Programadas con `sinResultado:true`.
- 55 fases quedan sin partir: `nombre` = `fase` completa (la heurística no encontró palabra de ronda); 166 tienen `ronda` vacía.
- 7 nombres sin país (`pais:null`, p. ej. «BYE», «Loran Jayden»); hoy `datosDe().paises` los cuenta como una entrada `null`.
- **Nombres de persona: «Apellido(s) Nombre(s)» en Camel Case** (cada palabra con inicial mayúscula y el resto en minúscula, partículas incluidas: «De Oliveira Samuel», «Calle Bedoya Emiliano», «Giraldo Montoya Juan Jose», «Cerro Castillo Rafael De Jesus»; guion y apóstrofe capitalizan la parte siguiente: «Silva-Santos», «O'Brien»; iniciales con punto se conservan: «Ribeiro M. Eduarda»). Regla ÚNICA en `normalizarNombre` (`build-model.cjs`, exportada como `OLC_REAL.normalizarNombre`); `shared/data.js` lleva una copia idéntica (el generador sintético arma «APELLIDO Nombre» y la pasa por ella): si se toca una, se toca la otra. Entradas: (a) «APELLIDO(S) Nombre(s)» en el fixture: ya viene apellido-primero, solo cambia la capitalización; (b) nombre primero con el apellido en mayúsculas al final: el apellido pasa al frente; (c) todo minúscula (o todo mayúscula) «nombres apellidos» de colombianos: heurística por unidades (partícula de/del/la/da/dos/… se pega a la palabra que sigue): 3 unidades = 1 nombre + 2 apellidos, 4+ = 2 nombres + 2 apellidos, 2 = 1 + 1; (d) parejas «A / B»: cada integrante por separado, unidos con « / ». Se dejan TAL CUAL: países, equipos y sufijos («Brasil», «Brasil (relevo)», «Colombia (dobles)»), «BYE» y cualquier texto Title Case sin pista de apellido. Límites: la heurística (c) se equivoca con nombres compuestos de 3 palabras o apellidos con partícula no listada; un nombre Title Case de persona sin pista (p. ej. «Ana María López») no se reordena. Ordenar por apellido en la UI es ordenar por `deportista`.
- Sexo: del texto de la fase; si no, del prefijo del id (`M.`/`W.`/`X.`; 114 casos); 0 fallos.
- Medallas por fila: solo la del deportista del summary; el resto se infiere por puesto 1-3 cuando es consistente. `OLC_REAL.medallero` no cuadra con el oficial (que es solo Colombia: 69/61/62, `medallasColombiaPorDeporte`, sí cuadra con la suma por deporte).
- `organismo: 'ODESUR'` y la descripción son derivados (el fixture no los trae); `sedes` vacío.

## Rutas (hash) y contexto
- Plataforma: `#/eventos` (listado, por defecto) · `#/eventos/<code>?tab=<tab>&...` (p. ej. `#/eventos/copa-coc-cali-2026?tab=medalleria`)
- Landing: `#/` (portada = listado por estados; también `#/eventos` y `#/soporte` enfocan sus secciones) · `#/eventos/<code>?tab=<tab>&...` (p. ej. `#/eventos/jja-2026?tab=calendario-resultados&colombia=0`)
- Tabs (`tab=`): `dashboard` (SOLO plataforma; espacio reservado, sin contenido; el landing nunca lo tiene), `calendario-resultados`, `deportes`, `medalleria`, `deportistas` (SOLO plataforma).
- Orden de pestañas y pestaña por defecto (la primera):
  - Plataforma (cualquier estado): dashboard · deportes · calendario-resultados · medalleria · deportistas. Defecto: `calendario-resultados` (el Dashboard es un slot reservado; abre en Calendario si el usuario no eligió otra).
  - Landing (cualquier estado, incluido Finalizado): deportes · calendario-resultados · medalleria. Defecto: `deportes`. Sin dashboard ni reordenamiento por estado.
- `PARAMS` del hash (plataforma: `['sexo','colombia','dia','deporte','q','tab','vista','prueba']`; el landing acepta cualquier clave no vacía). Parámetros de filtro globales (persisten al cambiar de pestaña): `sexo` (`F`|`M`|`X`|vacío = todos), `colombia` (**ausente = ENCENDIDO**: solo pruebas con Colombia; `colombia=0` = apagado, todas las pruebas; el interruptor se oculta si `data.colombia.participa` es 0; el contador «N de M pruebas» se conserva), `dia` (ISO, jornada seleccionada), `deporte` (código), `q` (búsqueda); además `prueba=<id>` (tabla completa de una prueba) y `vista`. Ejemplos válidos de `<code>`: `suramericanos-sante-fe-2026`, `jja-2026`, `copa-coc-cali-2026`, `suram-ciclismo-2026` (Próximo, sin Medallería).
- Cada tab es un módulo independiente que se registra así y NO toca el router:
```js
window.Tabs = window.Tabs || {};
window.Tabs['calendario-resultados'] = { render(el, ctx) { el.innerHTML = '...'; /* y listeners */ } };
```
`ctx` lo construye el shell: `{ audience:'platform'|'landing', data: OLC.datosDe(code), event: data.evento, params:{...}, go(patch), href(patch), ui }`. `go(patch)` mezcla `patch` en los parámetros del hash y vuelve a renderizar (`render` se invoca de nuevo); `href(patch)` devuelve el `#/...` equivalente; `ctx.ui` es un objeto en memoria que sobrevive a los re-render (úsalo para colapsables abiertos/cerrados).
- El shell incluye los scripts de las tabs con `<script src="tabs/<tab>.js">` y el CSS `tabs/tabs.css`; los archivos de tabs los escribe otro agente: el shell debe tolerar que aún no existan (muestra un mensaje «Sección en construcción»).

## Explorador de fichas (landing)
Todo nombre visible en la landing lleva a su ficha. Datos: `shared/explorador/indice.js` (`window.OLCX`, solo lectura sobre `OLC`; no toca `model.js`). Supuestos y pedidos a dev: un `.md` por pedido en `marco/proyectos/landing/docs/supuestos/`, visibles en la pestaña «Supuestos» de la Documentación. Vistas: `landing/fichas/fichas.js` (`window.Fichas`, `window.LPX` con los enlaces que usan las pestañas). Plan completo: `.claude/plans/total-navigation/`.
- **Rutas** (hash): `#/eventos/:code/{deportes|pruebas|deportistas|delegaciones|escenarios|sedes}[/:id[/:ronda]]` y `#/ciudades/:slug` (la ciudad cruza eventos). Las URL se arman solo con `OLCX.href.*`.
- **Entidades:** deporte (código), prueba (madre: deporte+nombre+sexo, **derivada**), ronda (`prueba.id`), deportista (`nombre-slug` + delegación, **id supuesto**), delegación (`pais-<iso>`, tipo `pais`), escenario, sede, ciudad. Una fila con el nombre del país (equipo) o con sufijo «(relevo)» enlaza a la delegación; una pareja «A / B» a dos deportistas; BYE sin enlace.
- **Supuestos:** el dato que la API no trae se inventa de forma determinista. Desde el 14-dic-2026 no se marca en pantalla: cada supuesto vive en el `.md` de su pedido a dev (`marco/proyectos/landing/docs/supuestos/`). En Santa Fe (real) el escenario y la sede son ilustrativos; en los eventos de muestra el escenario se reubica en una sede del propio evento.
- **Stencil en la landing:** solo dentro de las fichas. `landing/fichas/naotech-tokens.css` se genera con `node landing/scripts/tokens-naotech.cjs` (solo variables de `styles.css`: el archivo completo trae reglas globales que cambiarían toda la landing).
- **Encabezado de ficha** (15-dic-2026, CH-017): uno solo para todas, `cab()` en `fichas.js`. Orden: imagen por familia (cuadro índigo = deporte, cuadro con borde = prueba/ronda, avatar = deportista, bandera 144×96 = delegación, cuadro gris con pin/edificio = lugares; la foto la reemplaza cuando el dato exista) · tipo · título solo con el nombre · subtítulo opcional · etiquetas (género, estado, «Nuestro país») · acciones · casillas con rótulo (cifras grandes en Protagonistas y Ciudad). La ronda se titula con su fase y nombra la prueba debajo. Las migas terminan en el padre y «Volver» solo se ve por debajo de 760 px. Listados (`cabLista`): título con el total como etiqueta, sin imagen ni rótulo.
- **Pestañas:** `LPX.nom/del/dep/prueba/ronda` envuelven cada nombre; los encabezados que son `<button>` (fase colapsable) no llevan enlace adentro: el enlace va en el cuerpo («Ficha de la prueba»).

## Shell de la plataforma (sidebar)
Archivos: `platform/index.html`, `platform/app.js` (sección «side panel»), `platform/shell.css` (bloque «shell»), `platform/assets/sdk-web-stub.js`, `platform/assets/ComiteOlimpico.png`. Referencia real: `suite-web-events-lite/src/App.tsx` y `src/config/menu.ts`.

**Componente real.** `<nwt-sidebar id="nws-sidebar" mode="responsive" breakpoint="961" persist-key="nws:sidebar:collapsed" logout-label="Cerrar sesión">` del bundle Stencil vendorizado (`vendor/stencil/nwt/nwt.esm.js`, cargado como `type=module`). El chunk del sidebar (`p-caf7e2e8.entry.js`) es byte a byte el de `@naowee-tech/sdk-stencil-components` 3.1.0 que usa el MF real. Es scoped (sin shadow DOM): lo estilizan `vendor/foundations/dist/components.css`. `menus` es propiedad JS (no atributo): `app.js` asigna `$side.menus = [...]`. `breakpoint="961"` hace que el componente pase a `drawer` por debajo de 961 px (el MF real usa su default, 1024); coincide con el corte `max-width:960px` de `shell.css` y `app.js`. `persist-key` guarda en `localStorage` el colapso a rail (clave propia `nws:sidebar:collapsed`; la del MF real es `suite:sidebar:collapsed`).

**Qué no existe y se armó a mano.** En Stencil no hay `nwt-main-layout`: `NwtMainLayout` es un componente React de `@naowee-tech/sdk-frontend-react` (solo está en el `dist` del paquete publicado). Se replica a mano la estructura: `div.nws-app` (flex, `min-height:100vh`) con el `nwt-sidebar` (sticky, `height:100vh`; `position:fixed` en modo drawer) y `div.nws-content` (columna flex). Las reglas `.nwt-main-layout*` del real NO se copiaron; el prototipo usa clases `nws-*` propias (`.nws-app`, `.nws-sidebar`, `.nws-content`, `.nws-head`, `.nws-logo`). `--naotech-divider-height: var(--naotech-sizing-48)` se fija en `.nws-sidebar` igual que el real. En lugar de `nwt-toolbar` hay `.nws-head`: botón de menú (solo ≤960 px) + `.nws-topbar` (miga de pan «Naowee Suite / …», generada en `app.js`).

**Menú (constante `MENU` en `app.js`; mismo orden, labels, íconos y secciones que `src/config/menu.ts`).** Como en el real, `section` solo va en el primer ítem de cada grupo.

| id | Label | Ícono | Sección | Ruta hash | Destino |
|---|---|---|---|---|---|
| `olympic-cycle-dashboard` | Dashboard Ciclo Olímpico | `view-columns` | ANALÍTICA | `#/dashboards` | espacio reservado («Se redefine en otro frente») |
| `data-dashboards` | Dashboards | `view-columns` | (grupo ANALÍTICA) | `#/analytics/dashboards` | «No incluido en este prototipo» |
| `data-reports` | Reportes | `file` | (grupo ANALÍTICA) | `#/analytics/reports` | «No incluido en este prototipo» |
| `events` | Eventos | `categories` | EVENTOS | `#/eventos` | listado y detalle (pantalla real del prototipo) |
| `management` | Gestión deportiva | `avatar` | DIRECTORIO | `#/management` | «No incluido en este prototipo» |
| `users` | Gestión de usuarios | `user` | (grupo DIRECTORIO) | `#/users` | «No incluido en este prototipo» |

Cuatro ítems (`Dashboards`, `Reportes`, `Gestión deportiva`, `Gestión de usuarios`, tabla `EMPTY` de `app.js`) pintan una página con el título y «No incluido en este prototipo». El prototipo muestra los seis ítems siempre: no hay permisos ni roles (en el real el menú se filtra por permisos y `hidden`). La ruta real de Eventos es `/events?view=cards`; aquí es `#/eventos`. El ítem activo lo calcula `app.js` (`syncMenu` en cada `render`, reasignando `menus` con una referencia nueva): `/dashboards` activa el primero, las rutas vacías su ítem, y listado y detalle activan «Eventos». La navegación se hace interceptando `nwtMenuClick` (`detail.route`) y asignando `location.hash`. `app.js` agrega `aria-current="page"` al enlace activo (MutationObserver sobre el sidebar). **Cerrar sesión del sidebar ya NO tiene manejador: queda con `aria-disabled="true"` y `title="No incluido en este prototipo"`** (app.js líneas 146–148).

**Logo.** `<div class="nws-logo"><img class="nws-logo__entity" src="assets/ComiteOlimpico.png" alt="Comité Olímpico Colombiano"></div>` como hijo por defecto (slot) del `nwt-sidebar`; alto `var(--naotech-sizing-56)` (56 px), ancho auto; `.nwt-sidebar__toolbar__logo:has(>.nws-logo){flex:1}` lo alinea a la derecha del header. Es la variante del Comité Olímpico del `Logo` del MF real (la del SUID usa un logo por CDN y no está replicada). El PNG es copia del de `suite-web-events-lite/src/commons/presentation/components/Logo/`.

**Drawer en ≤960 px.** Lo conmuta el propio `nwt-sidebar` (`mode="responsive"`); `app.js` agrega: botón `#nws-menubtn` (visible solo ≤960 px) con `aria-expanded` y `aria-controls="nws-sidebar"`, sincronizado con el evento `nwtOpenChange`; `inert` sobre el sidebar mientras el drawer está cerrado; al abrir, el foco va al botón de colapso del sidebar y al cerrar vuelve al botón de menú (salvo que se cerrara por navegar: entonces queda en el contenido); foco atrapado con Tab/Shift+Tab dentro del sidebar; clic fuera cierra (`closeDrawer()`); Esc lo cierra por el propio componente (su `keydown`, no `app.js`). Al navegar desde el menú el drawer se cierra. **Scrim propio:** el `.nwt-sidebar__backdrop` del SDK mide 0×0 (es un popover vacío), así que `shell.css` lo oculta (`display:none!important`) y pinta un `body:has(.nws-sidebar.nwt-sidebar--mode-drawer.nwt-sidebar--open)::after` con `--naotech-color-black-alpha-40` y `z-index` del drawer menos 1. También se oculta el conmutador flotante (`.olc-sw`) con el drawer abierto, porque lo tapaba.

**Contenedor `nws` y cortes responsivos.** `.nws-main` declara `container:nws/inline-size`. Regla: **los cortes responsivos del contenido van con `@container nws (...)`, no con `@media`**, porque el ancho útil depende del sidebar (274 px expandido, 4 rem en rail, 0 en drawer), no del viewport. Los `@media` que sí existen son los del propio shell (drawer a 960 px, padding de la miga a 720 px, `prefers-reduced-motion`). Pendiente: `platform/tabs/tabs.css` todavía tiene 6 `@media` (1180/761, 960, 760, 480, 640 px) que no siguen esta regla.

**Importmap y stub.** `index.html` declara `<script type="importmap">{"imports":{"@naowee-tech/sdk-frontend-web":"./assets/sdk-web-stub.js"}}</script>`. Un chunk compartido del bundle Stencil (`vendor/stencil/nwt/p-fd46a2aa.entry.js`) hace `import {normalizeFormats, acceptAttrFromFormats, checkFileFormat, checkFileContent} from "@naowee-tech/sdk-frontend-web"`, que es un paquete npm sin build en este prototipo; sin el mapa el módulo falla al resolver ese especificador. `sdk-web-stub.js` exporta esas cuatro funciones como stubs inertes (`normalizeFormats` devuelve su argumento o `[]`, `acceptAttrFromFormats` devuelve `''`, `checkFileFormat` devuelve `true`, `checkFileContent` devuelve `Promise.resolve(true)`). Solo evita el error de resolución; los campos de archivo no se usan en el prototipo. El importmap debe ir antes del `<script type="module">` que carga `nwt.esm.js`.

**Diferencias con el shell real.**
- Fuente: el prototipo usa Inter (`@font-face` en `platform/index.html`); el MF real carga Sora.
- Falta `nwt-toolbar` con el menú de usuario (avatar + «Cerrar sesión»): el prototipo no tiene sesión; el sidebar sí muestra su pie «Cerrar sesión» (`logout-label`), sin acción.
- En el real, el botón del drawer del toolbar usa el ícono `burger-menu` y el menú de usuario el chevron `arrow-ios-down`; ninguno existe en `vendor/foundations/dist/icons.css`. El prototipo usa un SVG inline para el botón de menú.
- `persist-key` y `breakpoint` distintos (arriba); rutas hash en lugar de `BrowserRouter`; sin filtrado por permisos; sin variante de logo SUID.

## Diferencias conocidas con producción
- Fuente Inter vs Sora (plataforma).
- Sin sesión, roles ni permisos: menú completo siempre; sin menú de usuario ni cierre de sesión funcional.
- Breakpoint del drawer 961 (prototipo) vs 1024 (default del componente en el MF real); clave de persistencia distinta.
- Cuatro ítems del menú llevan a «No incluido en este prototipo» y «Dashboard Ciclo Olímpico» es un espacio reservado.
- Ruta de Eventos: `#/eventos` vs `/events?view=cards`; el shell es HTML/CSS/JS plano, no `NwtMainLayout` (React).
- `nwt-sidebar` real, pero scrim, foco atrapado, `inert` y `aria-current` son código propio del prototipo.
- Logo solo en variante Comité Olímpico.

## Componentes y comportamiento que deben coincidir en ambas pieles
(mismo marcado lógico, distinta piel; detalles en los boards del canvas)
- **Tag de sexo** pegado al nombre de la prueba (Femenino ● / Masculino ○ / Mixto ◐ + texto), nunca columna aparte.
- **Estados** con la misma insignia: En curso / Próximo / Finalizado (evento); En vivo / Finalizado / Programado (prueba). Sin «Borrador»/«Activo».
- **Cabecera de detalle**: plataforma = 3 cards independientes (título + estado + Ciclo Olímpico; datos del evento con sedes; gestor y descripción); landing = hero con foto + card de datos con sedes (idéntica a la de la plataforma).
- **Tarjeta de evento** idéntica en ambos (solo el landing lleva imagen arriba); pie «Ver detalle →».
- **Calendario y resultados**: barra de filtros global (sexo + interruptor Colombia + Deporte/Prueba/Ronda), mini calendario por jornada + lista del día; grupos de deporte colapsables y, dentro, cada prueba colapsable (por defecto abiertas las En vivo y las de Colombia); «Expandir todo / Contraer todo»; sin hora, solo el día; fila = cabecera (nombre + tag sexo, «ronda · escenario», estado + enlace arriba a la derecha) + tabla cebra. **Resultado por prueba (ambas pieles, vía `OLC.resultadoFilas`):** top N (landing 3, plataforma 5) + cada colombiano fuera del top tras separador; los colombianos SIEMPRE marcados (fondo amarillo suave + `OLC.colombianoEtiqueta`); fila colapsada = `prueba.resumen` + badge de estado; `tipo:'match'` pinta la fila de enfrentamiento. «Ver resultado completo» en ambos lleva a `prueba=<id>` (tabla completa con «Volver al calendario»). **Elementos nuevos:** resumen de Colombia por día (`OLC.colombiaDia`), marca en el mini calendario (+ leyenda «Colombia») y cifra de evento en cabecera/hero (`data.colombia`).
- **Deportes** (plataforma): maestro-detalle (lista de deportes con buscador y conteo a la izquierda; tabla de pruebas a la derecha con «Buscar prueba», columnas Prueba (nombre + tag sexo) [· Fases solo plataforma] · Próxima competencia (solo día) · Estado [· Inscritos solo plataforma]); mismo filtro de sexo global; sin acordeones ni chips. Por debajo de 960 px el maestro-detalle se apila (lista en fila con scroll horizontal, tabla a todo el ancho) y el nombre de la prueba nunca hace wrap (DC-089).
- **Deportes** (landing, desde el 15-dic-2026, CH-016): acordeón donde el deporte es protagonista. Filas grandes (ícono, nombre, pruebas y géneros); un solo deporte abierto a la vez, en la URL (`deporte=`). El bloque abierto trae resumen (pruebas, fases si hay más de una, sede), accesos «Calendario y resultados» y «Ficha del deporte», y las pruebas por género en columnas con divisor vertical; toda la fila de la prueba es un enlace a su ficha. Sin estado, fecha, filtro de sexo, buscador de pruebas ni modal: eso vive en Calendario y resultados. Al abrirse, el bloque oculta su divisor y los vecinos.
- **Medallería**: tarjetas oro/plata/bronce + total; conmutador General | Por deporte (+ selector de deporte); tabla **Top 5 + Colombia fijada** si no está en el top (separador «··· Colombia · posición N de M»; si ya está, no crece y se resalta); «Ver medallero completo». La semántica de Medallería queda pendiente de decisión de Jorge (hoy: medallero por país); en eventos Próximos no hay medallas (estado vacío).
- **Plataforma, extras**: pestaña Deportistas (derivada de podios y colombianos del modelo, no de inscritos reales: búsqueda por nombre, filtro por deporte, paginación), buscador y «Mis eventos | Todos» en el listado, Dashboard reservado.
- **Landing, extras**: portada con secciones separadas En curso / Próximos / Finalizados (+ formulario de soporte), cabecera y pie públicos, hero con foto (placeholder etiquetado).

## Calidad exigida
- HTML/CSS/JS plano (sin build, sin frameworks, sin dependencias de red salvo Google Fonts (Mulish) en el landing y las banderas de flagcdn.com). Accesible: botones/enlaces reales, `aria-expanded`/`aria-pressed`/`aria-current`, foco visible, contraste AA, touch ≥ 44 px, responsive hasta 390 px.
- Español formal. Sin emojis; iconos SVG inline (o `nwt-icon` / fuente `icons.css` en la plataforma).
- La revisión visual es de Jorge (ver `CLAUDE.md`): nada de capturas ni navegador por parte del agente; se verifica leyendo el código y se reporta qué queda para su ojo. Sirve con `python3 -m http.server`. No commits, no push, no instalar dependencias globales.

## Revisión COC (oct 2026): parámetros y piezas añadidas

- `?hoy=AAAA-MM-DD` simula la fecha (`OLC.HOY`); el marco lo expone como escenario (p. ej. 2026-10-05 = cero eventos en curso).
- `?perfil=gestor|comite` (plataforma, se recuerda en `localStorage`): el Gestor Comité ve Dashboard y Eventos (todos), sin Ciudadanía ni Organismos ni «Carga masiva».
- Orden de pestañas por estado: Finalizado = Información · Medallería · Deportes · (Nominal) · Calendario y resultados · Boletines; En curso = Información · Calendario y resultados · Deportes · (Nominal) · Medallería · Boletines.
- Medalla pintada solo en rondas que premian (`OLC` `rondaPremia`, marca `premia` en filas); el dato queda intacto para el medallero.
- `shared/sport-icons.js` (íconos por código real), `shared/boletines.js` (CSV/PDF al vuelo), `platform/tabs/carga-masiva.js` (demo, no persiste).
- El dashboard filtra por periodo Desde – Hasta (un año por defecto) en lugar del selector de años.

## Contrato de datos propuesto para la Medallería (sin confirmar con backend)
Es lo que la demo ya consume (`OLC.datosDe`, `OLC.capturadas`); si la API real difiere, se adapta el modelo, no la UI.
- **Medallero por país** (evento): `[{pais, paisNombre, oro, plata, bronce, total, pos}]`, ordenado oro, plata, bronce.
- **Medallas por país y deporte** (evento): `[{pais, deporte, deporteNombre, oro, plata, bronce, total}]`; la suma por deporte debe igualar el `total` del país.
- **Medallas de Colombia por deportista** (evento): `[{id, deporte, prueba, deportista, sexo, metal}]` con `sexo` F|M|X|U y `metal` oro|plata|bronce.
- **Registro de medallas** (solo Admin; el Comité Olímpico solo lee): crear y quitar ítems `{id, evento, pais, deporte, prueba, sexo, deportista, metal}`; lo registrado debe sumarse al medallero y al desglose.
- **Podio** (conteo en Resultados): una prueba finalizada con medallistas cuenta una vez por prueba y género; nunca por fila de resultado.

## Decisiones abiertas (pendientes de Jorge)
1. **Medallería real solo-Colombia.** La web real muestra solo las medallas de Colombia por deporte (`OLC_REAL.medallasColombiaPorDeporte`, totales oficiales 69 oro / 61 plata / 62 bronce), no un ranking de países. Hoy los prototipos pintan el medallero por país (parcial: 8 de 14 jornadas) con Colombia fijada. `datosDe().colombia.porDeporte` ya existe, sin uso en la UI. Resuelta (nov 2026, PROD-63): la Medallería muestra Colombia por deporte, deportista y género, y conserva el medallero de países como resumen y tabla completa; el % del total y el puesto se mantienen para el Comité.
2. **Titular de portada «deporte colombiano».** El landing dice «El punto de encuentro del deporte colombiano» (`landing/app.js`), mientras los eventos son internacionales; falta confirmar el copy.
3. **Vocabulario «Género» vs «Sexo».** El parámetro y el campo son `sexo` (`F`/`M`/`X`, «Femenino/Masculino/Mixto»); falta decidir si la UI rotula el filtro «Sexo» o «Género».

## Cómo regenerar datos y probar
- Regenerar el evento real: `cd design-landing-platform && node shared/real/build-model.cjs` (reescribe `shared/real/model.js` y reporta fases, truncados y medallero).
- Servir: `python3 -m http.server 4300` desde `design-landing-platform` y abrir `/platform/` y `/landing/`; probar rutas como `#/eventos/jja-2026?tab=calendario-resultados&colombia=0`.
- Verificación: hay un script de verificación en el scratchpad de la sesión, no versionado; no forma parte del repo.

## Marco de demos (`marco/`)

- Instalado con `new-demo --sobre` del `design-demo-framework`; no edita la app y apunta a `platform/` y `landing/` con `inicio`.
- Dos proyectos (`plataforma`, `landing`, etiqueta COC). Roles `comite` (por defecto) y `admin` por `?rol=`; escenario `?hoy=`.
- Ganchos en la app: `shared/embed.js` manda `demo-ruta` y define `window.DEMO.restablecer()`; `roles-panel.js` se oculta con `?marco=1`.
- Correr: `cd marco && RAIZ=.. npm run dev`. Historial en la vista Cambios (v0.1.0).
- **Metodólogos** (`metodologos/`, copia de `design-demo-metodologos@4db7df9`): app estática con versión móvil (`index.html`) y web (`web.html`) que comparten pantallas y datos.
  En el marco: rol **Metodólogo** del proyecto Plataforma (segunda app `metodologos`, solo web) y proyecto «Metodólogos · App» (móvil, sin roles). Home: Landing, Metodólogos · App, Plataforma.
- Ganchos de la app copiada (`js/demo-hooks.js`): `demo-ruta`, `demo-sim` (estados de la web), `DEMO.restablecer()`, `?marco=1` (sin panel de casos propio) y `?aviso=` (notificación al cargar, casos web 6.x).
  La sesión de mentira se conserva en `localStorage` hasta cerrar sesión; `?sesion=0` parte sin ella y `?sesion=1` entra directo.
- Límite: la Plataforma y Metodólogos son **dos bases de código** (shells, routers y datos distintos). El rol cambia de app en el marco; unificarlas en una sola plataforma es una segunda fase.
- Casos de Metodólogos: se generan con `node metodologos/scripts/generar-casos-marco.cjs` (fusiona `casos.js` + `casos-web.js` y reescribe las URL al marco).
