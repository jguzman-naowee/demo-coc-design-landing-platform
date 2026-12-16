# Changelog · Landing

Generado desde `proyecto.json → cambios` con `npm run cambio`; no se edita a mano.

## Sin publicar

### Demo

- `CH-021` **Arreglo**: Los supuestos de Anexos abren su documento; antes daban error · 2026-12-16
- `CH-020` **Ajuste**: Roles: la matriz muestra qué puede el Visitante y qué no, y la tabla de apps explica en qué se diferencia del resto · 2026-12-16
- `CH-019` **Ajuste**: Documentación: 13 historias nuevas (calendario, fichas de ronda, prueba, sede y ciudad, búsqueda, estados vacíos y reintento del reporte), ligadas a flujos y trabajos · 2026-12-16
- `CH-018` **Nuevo**: 15 casos guiados que recorren los seis flujos del visitante con clics reales, cada uno con sus historias, su flujo y un resumen _(landing)_ · 2026-12-16
- `CH-017` **Ajuste**: Todas las fichas comparten un encabezado nuevo: imagen según el tipo, título solo con el nombre, género, estado y «Nuestro país» como etiquetas, cifras clave en casillas y acciones a la derecha — La ronda se titula con su fase y nombra la prueba debajo; los listados de sedes, deportistas y delegaciones muestran el total como etiqueta; las migas ya no repiten el nombre y «Volver» solo aparece en móvil. _(landing)_ · 2026-12-15
- `CH-016` **Rompe**: La pestaña Deportes pasa a ser una lista de deportes desplegable: al abrir uno se ven sus pruebas agrupadas por género en columnas, con accesos a «Calendario y resultados» y a la ficha del deporte — Salen la tabla con estado y fecha por prueba, el filtro de género, el buscador de pruebas y el modal de móvil; el estado y las fechas viven en Calendario y resultados. _(landing)_ · 2026-12-15 · [.md de contexto](cambios/CH-016-la-pestana-deportes-pasa-a-ser-una.md) · [abrir en la demo](../../../landing/index.html#/eventos/suramericanos-sante-fe-2026?tab=deportes)
- `CH-015` **Ajuste**: «Eventos» del menú lleva al listado de eventos de la propia landing, sin depender del marco, y la cabecera gana sombra al hacer scroll _(landing)_ · 2026-12-15
- `CH-014` **Ajuste**: Menú lateral reorganizado: Inicio, Eventos e «Iniciar sesión» arriba, Comité, Olimpismo y Programas con sus hijos siempre visibles (tres columnas en escritorio), redes y «Reporta novedad» en el pie fijo _(landing)_ · 2026-12-15
- `CH-013` **Arreglo**: «Volver» regresa a la página de la que se venía y el scroll se restaura solo con atrás o adelante, no con un clic nuevo · 2026-12-09
- `CH-012` **Nuevo**: Las fichas de deportista, prueba y ronda enlazan a su ronda en Calendario y resultados · 2026-12-09
- `CH-011` **Nuevo**: La ficha del evento enlaza a su medallería, delegaciones y deportistas, y la medallería y toda ficha enlazan de vuelta al evento · 2026-12-09
- `CH-010` **Nuevo**: Toda delegación declarada por un evento tiene ficha; las 11 sin resultados muestran una ficha mínima con sus eventos y «Aún no hay más información» · 2026-12-09
- `CH-009` **Ajuste**: El banner de cada evento crece según su contenido y deja de recortar títulos y etiquetas largos · 2026-12-09
- `CH-008` **Arreglo**: Los eventos sin foto propia muestran el degradado de marca en el banner, sin el rótulo «EVENTOS» horneado en la imagen · 2026-12-09
- `CH-007` **Arreglo**: El texto de los banners principales ya no se encima con el arte ni con el logo de la foto · 2026-12-09
- `CH-006` **Nuevo**: Cada deporte, prueba, ronda, deportista, delegación, escenario, sede y ciudad tiene su ficha, con migas de pan y listados — Las fichas se enlazan entre sí en los dos sentidos. _(landing)_ · 2026-12-07 · [abrir en la demo](../../../landing/index.html#/eventos/suramericanos-sante-fe-2026/deportistas/giraldo-montoya-juan-jose-co) · código en GitHub: [494060b](https://github.com/jguzman-naowee/demo-coc-design-landing-platform/commit/494060b)
- `CH-004` **Nuevo**: Los datos que la API aún no trae llevan una marca «Supuesto» con lo que falta, y se pueden ocultar con ?supuestos=0 · 2026-12-07 · [abrir en la demo](../../../landing/index.html#/eventos/suramericanos-sante-fe-2026/deportistas/giraldo-montoya-juan-jose-co) · código en GitHub: [494060b](https://github.com/jguzman-naowee/demo-coc-design-landing-platform/commit/494060b)
- `CH-003` **Ajuste**: Todo nombre en resultados, podios, medallería y deportes lleva a su ficha · 2026-12-07 · [abrir en la demo](../../../landing/index.html#/eventos/suramericanos-sante-fe-2026?tab=medalleria) · código en GitHub: [3ee3ebe](https://github.com/jguzman-naowee/demo-coc-design-landing-platform/commit/3ee3ebe)

## v0.1.0 · 2026-12-04

### Demo

- `CH-002` **Ajuste**: Imágenes oficiales de eventos y podio con banderas · 2026-12-04
- `CH-001` **Nuevo**: Demo montada en el marco: portada, eventos y medallería pública · 2026-12-04
