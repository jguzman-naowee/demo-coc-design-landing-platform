# Origen

Copia de `~/Naowee/design-demo-metodologos` (`mobile/apps/metodologos/` y `docs/`), commit
`4db7df95ccee516e7411f1e94db0bd71c64a1cc2` (2026-11-25), copiada el 2026-12-04.
No se copiaron `assets/fonts/` (Helvetica, sin uso) ni el marco viejo (`mobile/`, `web/`, `shared/`, `scripts/`).
Se añadió `assets/images/naowee.svg` (logo del login, de `shared/logos/`).
A partir de aquí se edita en este repo.

## Ajustes respecto al origen (plan 03, 2026-12-04)
- `js/session.js`: la sesión se conserva en `localStorage` hasta cerrar sesión; `?sesion=0` parte sin ella, `?sesion=1` entra directo.
- `js/demo-hooks.js` (nuevo): `demo-ruta`, `demo-sim` (estados de la web) y `DEMO.restablecer()` para el marco de demos; cargado por `index.html` y `web.html`.
- `?marco=1`: `js/web.js` y `js/web-casos.js` no montan el botón ni el panel de casos propios (el panel único es el del marco).
- Rutas: `js/web.js` («Ver demo móvil» → `index.html`), `js/screens/login.js` (logo → `assets/images/naowee.svg`).
- `js/ui.js`: los avisos no se cierran solos durante un caso del marco nuevo (`body.con-caso`).
- `css/tokens.css`: sin los `@font-face` de Helvetica (no se usaban; `assets/fonts/` no se copió).
- `js/demo-hooks.js`: `?aviso=<tipo>&d=<id>&idx=<n>` hace llegar una notificación al cargar (casos web 6.x).
- Correo personal → `metodologo@ejemplo.co` en `js/data.js`, `casos-detalle.js` y `docs/app-inventario-pantallas.md`.
