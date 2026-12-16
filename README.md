# Prototipo unificado · Plataforma + Landing

Dos prototipos HTML navegables de la misma experiencia de eventos (ver `SPEC.md`).

```
cd design-landing-platform
python3 -m http.server 4300
# Plataforma: http://localhost:4300/platform/
# Landing:    http://localhost:4300/landing/
```

Con el marco de demos (`marco/`: portada, «Ver como» Comité/Admin/Metodólogo, escenarios, documentación, casos y cambios):

```
cd marco && RAIZ=.. npm run dev      # http://localhost:8770/  (también /marco/; otro puerto: PORT=8771)
```

Cada prototipo sigue abriéndose solo en las URLs de arriba. El panel propio (`demo.html`) se retiró: lo reemplaza el del marco.

**Metodólogos** (`metodologos/`): la app del metodólogo del Comité Olímpico, copiada de `design-demo-metodologos` (ver `metodologos/ORIGEN.md`). Su versión web
es el rol **Metodólogo** del proyecto Plataforma del marco; la móvil es el proyecto «Metodólogos · App». Abiertas solas: `/metodologos/web.html` y
`/metodologos/index.html`. La web entra sin login; en el móvil la sesión de mentira se conserva hasta cerrar sesión (`?sesion=0` parte sin ella).

Datos compartidos en `shared/data.js` (fecha simulada: 18 sep 2026, `OLC.HOY`). Incluye el evento real `suramericanos-sante-fe-2026` (15 países), cuyo modelo está en `shared/real/model.js`: se carga antes de `data.js` y se regenera con `node shared/real/build-model.cjs`. Los demás eventos son sintéticos. Las banderas vienen de flagcdn.com (hotlink). Las delegaciones son una entidad propia (hoy siempre un país); ver «Explorador de fichas» en `SPEC.md`.

La plataforma monta el `nwt-sidebar` real del bundle vendorizado (sin `nwt-main-layout`, que es React: el marco es HTML/CSS propio `nws-*`); un importmap en `platform/index.html` mapea `@naowee-tech/sdk-frontend-web` a `platform/assets/sdk-web-stub.js` porque el bundle Stencil lo importa y aquí no hay build. Detalle en `SPEC.md` → «Shell de la plataforma (sidebar)».
