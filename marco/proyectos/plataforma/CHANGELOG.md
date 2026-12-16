# Changelog · Plataforma

Generado desde `proyecto.json → cambios` con `npm run cambio`; no se edita a mano.

## Sin publicar

### Demo

- `CH-064` **Ajuste**: Roles: lo que el Comité y el Admin no hacen del trabajo del Metodólogo sale como «No aplica», y los pasos de flujo que ocurren dentro de una pantalla también se pueden abrir · 2026-12-16
- `CH-063` **Nuevo**: 27 casos guiados nuevos de Comité y Admin (30 en total): dashboard, eventos, medallería, registro de medallas, asignaciones por evento e historial y recorridos entre roles, con rol, historias, flujo y resumen _(plataforma)_ · 2026-12-16
- `CH-062` **Ajuste**: Documentación: «Para qué existe» suma los trabajos del Metodólogo, las historias de Comité y Admin pasan de 23 a 53 y la descripción de cada rol dice todo lo que hace · 2026-12-16
- `CH-061` **Nuevo**: 15 casos guiados del Metodólogo en la web para el ciclo olímpico (asignaciones, clasificación, perfil, progresión, trayectoria, chequeos y enfrentamientos), la actualización obligatoria y el ingreso sin login _(metodologos)_ · 2026-12-16
- `CH-059` **Nuevo**: La app móvil de Metodólogos sale también dentro de Plataforma, con selector Web / Móvil / Ambos, y suma la pantalla «Mis asignaciones» _(plataforma)_ · 2026-12-15
- `CH-058` **Ajuste**: Colores y medidas sueltos pasan a tokens --naotech-* y a componentes del SDK en lo nuevo de Plataforma y Metodólogos _(plataforma)_ · 2026-12-15
- `CH-057` **Arreglo**: Selectores y campos de texto del SDK mostraban doble borde al enfocarse, también dentro del dashboard _(plataforma)_ · 2026-12-15
- `CH-056` **Ajuste**: Etiqueta «Olímpico» con punto del color del SDK en las listas y en el dashboard _(plataforma)_ · 2026-12-15
- `CH-055` **Ajuste**: Paginado alineado a la derecha en Perfiles, Seguimiento y Medallería _(plataforma)_ · 2026-12-15
- `CH-054` **Ajuste**: Seguimiento: totales con nwt-stat-card (cifras animadas al filtrar), nombre largo del evento con puntos suspensivos y nwt-tooltip, y columnas reorganizadas _(plataforma)_ · 2026-12-15
- `CH-053` **Ajuste**: Progresión en la app: las marcas pasan de tabla a tarjetas para que no se corten los nombres de evento; la web conserva la tabla _(metodologos)_ · 2026-12-15
- `CH-052` **Ajuste**: Perfil del deportista: «Trayectoria deportiva» y «Evaluaciones» van como secciones con título y subtítulo afuera de la tarjeta, ambas en línea de tiempo, y el botón «Ver evaluación» alineado al texto _(metodologos)_ · 2026-12-15
- `CH-051` **Ajuste**: Detalle de evento: sin deportes de conjunto o sin deportes asignados sale un solo aviso, sin la sección Enfrentamientos; estados vacíos del SDK más pequeños y con botón de fondo; menos alto de la lista _(metodologos)_ · 2026-12-15
- `CH-050` **Ajuste**: Enfrentamientos: el registro se ve como marcador (equipo, vs, equipo) con la marca «Ganador» arriba del nombre o «Empate», sin el bloque verde _(metodologos)_ · 2026-12-15
- `CH-049` **Nuevo**: Eventos: «Nuevo chequeo» abre un pop up en la web, con el mismo formulario de la app _(metodologos)_ · 2026-12-15
- `CH-048` **Nuevo**: Perfil del deportista: botones «Editar perfil» (datos generales guardados en el navegador) y «Descargar perfil» (Excel) _(metodologos)_ · 2026-12-15
- `CH-047` **Ajuste**: Dashboard general: «Medallistas recurrentes» y las tres vistas de «Comparar» pasan a nwt-datatable, y los badges de constancia a nwt-badge _(plataforma)_ · 2026-12-09
- `CH-046` **Ajuste**: Dashboard general: el CSS del panel de filtros, leyendas y comparador usa tokens --naotech-* en vez de colores y medidas sueltas _(plataforma)_ · 2026-12-09
- `CH-045` **Nuevo**: Menú: «Trayectoria», tablero con filtros de evento, deporte, modalidad y prueba, tendencia del grupo y detalle por deportista _(metodologos)_ · 2026-12-09
- `CH-044` **Nuevo**: Perfil del deportista: «Registrar resultado» en modal; la marca aparece en Progresión _(metodologos)_ · 2026-12-09
- `CH-043` **Nuevo**: Perfil del deportista: pestaña «Progresión» con gráfica de línea (oficial sólida, no oficial punteada), referencias y comparación con otro deportista _(metodologos)_ · 2026-12-09
- `CH-042` **Nuevo**: Perfil del deportista: datos generales (identificación, contacto, documentos y complementaria) y foto de muestra en el avatar _(metodologos)_ · 2026-12-09
- `CH-041` **Nuevo**: Calendario y resultados muestra lo registrado desde la app (muestra) y Seguimiento lo suma a las evaluaciones hechas _(plataforma)_ · 2026-12-09
- `CH-040` **Nuevo**: Nominal suma el filtro por prueba _(plataforma)_ · 2026-12-09
- `CH-039` **Nuevo**: De la nómina a los resultados de un deportista, y del resultado a su fila en Nominal _(plataforma)_ · 2026-12-09
- `CH-038` **Ajuste**: El Admin también ve la clasificación del ciclo, en modo consulta _(plataforma)_ · 2026-12-09
- `CH-037` **Nuevo**: Perfiles de deporte y de delegación dentro de la plataforma, enlazados desde las listas _(plataforma)_ · 2026-12-09
- `CH-036` **Nuevo**: Etiqueta provisional del deporte (Prioritario, Estratégico, En desarrollo) en Deportes, Nominal, Medallería y Asignaciones _(plataforma)_ · 2026-12-09
- `CH-035` **Nuevo**: El listado de eventos suma el selector Olímpico / No olímpico / Todos (regla provisional: más de la mitad de los deportes son olímpicos) _(plataforma)_ · 2026-12-09
- `CH-034` **Ajuste**: Etiqueta del deporte (Prioritario, Estratégico, En desarrollo) junto al nombre en el mapa de calor y las tablas _(plataforma)_ · 2026-12-09
- `CH-033` **Nuevo**: Deportistas recurrentes: cada nombre lleva a sus resultados en el evento _(plataforma)_ · 2026-12-09
- `CH-032` **Nuevo**: Deportistas del dashboard: clasificación junto al nombre y filtro por clasificación (Comité y Admin) _(plataforma)_ · 2026-12-09
- `CH-031` **Nuevo**: Deportes: vista «Comparar» con evento contra evento, deporte contra deporte y Colombia contra otros países _(plataforma)_ · 2026-12-09
- `CH-030` **Nuevo**: Efectividad: columna de edad promedio por deporte _(plataforma)_ · 2026-12-09
- `CH-029` **Nuevo**: Deportistas y género: edad promedio por deporte con el promedio general y la reserva joven marcada (edades de muestra) _(plataforma)_ · 2026-12-09
- `CH-028` **Nuevo**: Enfrentamientos con marcador y ganador también en el detalle de evento de la web _(metodologos)_ · 2026-12-09
- `CH-027` **Nuevo**: Formulario de chequeo o competencia no oficial, con deportistas de «Mis deportes», y detalle de chequeo con registro de resultados no oficiales _(metodologos)_ · 2026-12-09
- `CH-026` **Nuevo**: Eventos: botón «Nuevo chequeo» y chequeos con etiqueta «No oficial» en tarjetas y tabla _(metodologos)_ · 2026-12-09
- `CH-025` **Ajuste**: «Solo deportes con priorizados» pasa a la barra de filtros de Efectividad _(plataforma)_ · 2026-12-09
- `CH-024` **Nuevo**: Pestaña «Olímpico 2028» con aviso de pendiente del levantamiento de requerimientos _(plataforma)_ · 2026-12-09
- `CH-023` **Nuevo**: Filtros «Olímpico / No olímpico» y de género en Deportes, Efectividad y Deportistas y género _(plataforma)_ · 2026-12-09
- `CH-022` **Nuevo**: Cada gráfica del dashboard tiene debajo un texto visible que explica qué se ve y cómo se calcula _(plataforma)_ · 2026-12-09
- `CH-021` **Nuevo**: El dashboard abre con «Periodo y eventos» en dos pasos: atajos por año, rango y lista de eventos con casillas _(plataforma)_ · 2026-12-09
- `CH-020` **Ajuste**: La etiqueta «Olímpico» de Medallería y el nuevo selector usan el mismo criterio _(plataforma)_ · 2026-12-09
- `CH-019` **Nuevo**: Selector «Olímpico / No olímpico / Todos» en Deportes, Nominal y Medallería _(plataforma)_ · 2026-12-09
- `CH-018` **Nuevo**: El Comité ve la clasificación del ciclo (Priorizado o Estratégico) de cada deportista en la nómina, en Medallería y en los resultados, y puede filtrar por ella _(plataforma)_ · 2026-12-09
- `CH-017` **Nuevo**: Seguimiento de evaluaciones: el Comité y el Admin ven por metodólogo cuántas evaluaciones tienen asignadas, hechas y pendientes, con filtro por evento y deporte _(plataforma)_ · 2026-12-09
- `CH-016` **Ajuste**: Asignaciones: el rol Admin ahora la ve en modo consulta, sin editar; un indicador en app.js abre la edición si lo piden _(plataforma)_ · 2026-12-09
- `CH-015` **Nuevo**: Mis asignaciones y filtro «Mis deportes» en el detalle del evento _(metodologos)_ · 2026-12-07
- `CH-014` **Nuevo**: Perfil del deportista con trayectoria en línea de tiempo y bloque de evaluaciones ligadas a evento, prueba y fecha _(metodologos)_ · 2026-12-07
- `CH-013` **Nuevo**: Clasificación del ciclo olímpico (priorizado y estratégico) y etiqueta Olímpico: el metodólogo marca desde el perfil y se ve y se filtra en los listados _(metodologos)_ · 2026-12-07
- `CH-012` **Nuevo**: Asignaciones: el Comité asigna deportes a metodólogos, en general o por evento, con resumen e historial · 2026-12-07
- `CH-011` **Nuevo**: Medallería: consulta de medallas por deportista, deporte, modalidad y prueba, con el evento, la etiqueta Olímpico y el detalle de cada medalla · 2026-12-07
- `CH-010` **Ajuste**: Género y Deportistas se unen en una sola pestaña del dashboard: «Deportistas y género» · 2026-12-07
- `CH-009` **Nuevo**: El gráfico de dispersión del dashboard tiene el filtro «Solo deportes con priorizados» · 2026-12-07
- `CH-008` **Ajuste**: La pestaña «Potencial» del dashboard pasa a llamarse «Efectividad» y ordena los deportes de mayor a menor efectividad · 2026-12-07

## v0.2.0 · 2026-12-04

### Demo

- `CH-007` **Nuevo**: Estados de la web de Metodólogos (cargando, error, sin conexión, vacío) desde el panel _(metodologos)_ · 2026-12-04
- `CH-006` **Nuevo**: Perfil web en dos cards (deportista | datos) con pestañas Calificar / Historial _(metodologos)_ · 2026-12-04
- `CH-005` **Nuevo**: Rol Metodólogo: la web de Metodólogos (calificar deportistas) entra a la Plataforma como una app más _(metodologos)_ · 2026-12-04

## v0.1.0 · 2026-12-04

### Demo

- `CH-004` **Ajuste**: Imágenes oficiales de eventos y logo Colombia | Eventos en el menú · 2026-12-04
- `CH-003` **Nuevo**: Dashboard con selector de año inicial y final: carga, vacío y error · 2026-12-04
- `CH-002` **Nuevo**: Medallería por deporte y país, con registro de medallas para Admin · 2026-12-04
- `CH-001` **Nuevo**: Demo montada en el marco: roles Comité y Admin, escenarios y pantallas · 2026-12-04
