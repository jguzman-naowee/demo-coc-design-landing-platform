/* Generado por generar.mjs; no se edita a mano. */
window.AVANCES={
 "generado": "2026-12-16",
 "desde": "2026-12-04",
 "actividad": {
  "2026-12-16": 11,
  "2026-12-15": 11,
  "2026-12-14": 9,
  "2026-12-07": 5,
  "2026-12-06": 8,
  "2026-12-04": 16
 },
 "autores": {
  "Jorge": 55,
  "Isa": 5
 },
 "commits": 60,
 "puntos": [
  {
   "id": 1,
   "capa": "Plataforma · Dashboard",
   "titulo": "Pestaña «Potencial» → «Efectividad»",
   "hacer": "Le cambiamos el nombre a la pestaña: de «Potencial» a «Efectividad», porque lo que muestra es qué tan bien convertimos las finales en podios, no cuánto potencial tiene cada deporte.",
   "fuente": "Correo de Vanessa Angulo · «Requerimiento Ajustes Ciclo Olímpico» · 4 dic 2026",
   "pedido": "Cambiar la denominación de la pestaña «Potencial» por «Efectividad», dado que la información presentada actualmente corresponde a indicadores de eficiencia o efectividad y no a una medición del potencial deportivo.",
   "ref": "1. Dashboard general",
   "nota": "Listo. La pestaña ahora se llama «Efectividad». Dejé los ids internos como estaban para no romper nada. Ojo: las notas de la reunión del 20 de noviembre decían «índices»; seguí el correo de Vanessa del 4 de diciembre, que es más reciente.",
   "estado": "ok",
   "nom": "Resuelto",
   "captura": "../ciclo-olimpico/despues/dashboard-potencial.png",
   "url": "platform/dashboards/dashboard-general.html"
  },
  {
   "id": 2,
   "capa": "Plataforma · Dashboard",
   "titulo": "Gráfico de efectividad ordenado de mayor a menor",
   "hacer": "El gráfico de efectividad se ordena del deporte más efectivo al menos efectivo.",
   "fuente": "Correo de Vanessa Angulo · «Requerimiento Ajustes Ciclo Olímpico» · 4 dic 2026",
   "pedido": "Ajustar la visualización del gráfico de efectividad para ordenar los deportes desde el mayor hasta el menor nivel de efectividad.",
   "ref": "1. Dashboard general",
   "nota": "Listo. «Finales por deporte» va del más efectivo al menos efectivo; si dos empatan, gana el que tiene más podios.",
   "estado": "ok",
   "nom": "Resuelto",
   "captura": "../ciclo-olimpico/despues/p02-foco.png",
   "url": ""
  },
  {
   "id": 3,
   "capa": "Plataforma · Dashboard",
   "titulo": "Filtro de priorizados en el gráfico de dispersión",
   "hacer": "Ponemos una casilla en los filtros para ver solo los deportes que tienen deportistas priorizados.",
   "fuente": "Correo de Vanessa Angulo · «Requerimiento Ajustes Ciclo Olímpico» · 4 dic 2026",
   "pedido": "Agregar filtro de priorizados al gráfico de dispersión.",
   "ref": "1. Dashboard general",
   "nota": "Listo. En la barra de filtros de la pestaña «Efectividad» hay una casilla «Solo deportes con priorizados», junto a Tipo de deporte y Género. Con los datos de ahora deja 12 deportes. La mediana se calcula sobre los que se ven, y eso lo explica el texto de ayuda. Falta que lo mires tú.",
   "estado": "ok",
   "nom": "Resuelto",
   "captura": "../ciclo-olimpico/despues/dashboard-potencial-filtro.png",
   "url": "platform/dashboards/dashboard-general.html"
  },
  {
   "id": 4,
   "capa": "Plataforma · Dashboard",
   "titulo": "Promedio de edad como variable de análisis",
   "hacer": "Mostramos la edad promedio de cada deporte para ver dónde hay reserva joven y comparar edades entre eventos.",
   "fuente": "Correo de Vanessa Angulo · «Requerimiento Ajustes Ciclo Olímpico» · 4 dic 2026",
   "pedido": "Incorporar el promedio de edad de los deportistas como variable de análisis, permitiendo identificar la disponibilidad de reserva deportiva y comparar los rangos de edad entre eventos.",
   "ref": "1. Dashboard general",
   "nota": "Listo. En «Deportistas y género» hay barras de edad promedio por deporte, del más joven al más veterano, con una línea en el promedio general y los deportes por debajo teñidos de naranja (reserva joven). En Efectividad se sumó la columna «Edad prom.». Las edades son de muestra y están marcadas; el modelo del dashboard no trae fecha de nacimiento.",
   "estado": "ok",
   "nom": "Resuelto",
   "captura": "../ciclo-olimpico/despues/p04-foco.png",
   "url": ""
  },
  {
   "id": 5,
   "capa": "Plataforma · Dashboard",
   "titulo": "Clasificación del deporte: prioritarios / estratégicos / en desarrollo",
   "hacer": "Cada deporte lleva su etiqueta: prioritario, estratégico o en desarrollo, según la clasificación que definió el COC.",
   "fuente": "Correo de Vanessa Angulo · «Requerimiento Ajustes Ciclo Olímpico» · 4 dic 2026",
   "pedido": "Incorporar la clasificación de los deportes según su condición estratégica: prioritarios, estratégicos y en desarrollo, de acuerdo con la clasificación definida por el COC.",
   "ref": "1. Dashboard general",
   "nota": "Listo. Cada deporte lleva una etiqueta sutil (Prioritario, Estratégico o En desarrollo) calculada de los conteos del Excel, marcada como provisional. Sale en el dashboard y en las listas de la plataforma. Si el deporte no está en la lista del COC (Baloncesto, Escalada) no se pinta nada.",
   "estado": "ok",
   "nom": "Resuelto",
   "captura": "../ciclo-olimpico/despues/dashboard-etiqueta-deporte.png",
   "url": "platform/dashboards/dashboard-general.html?perfil=comite&rol=comite"
  },
  {
   "id": 6,
   "capa": "Plataforma · Dashboard",
   "titulo": "Pestaña nueva «Métricas de potencial»",
   "hacer": "Agregamos una pestaña nueva con las métricas de potencial. Por ahora queda el espacio con datos de ejemplo, hasta que PMO mande el análisis.",
   "fuente": "Correo de Vanessa Angulo · «Requerimiento Ajustes Ciclo Olímpico» · 4 dic 2026",
   "pedido": "Agregar pestaña de métricas de potencial (PMO compartirá el análisis a incluir).",
   "ref": "1. Dashboard general",
   "nota": "No aplica. Validado por Miguel López con Cristian Ramírez el 15-dic: no se crea la pestaña; queda solo «Efectividad» y la progresión por prueba ya está en el perfil del deportista (pestaña «Progresión») y en Trayectoria. Revisé el dashboard: tiene Resumen, Evolución, Deportes, Efectividad, Deportistas y género y «Olímpico 2028», sin ninguna pestaña de ejemplo.",
   "estado": "ok",
   "nom": "No aplica",
   "captura": "../ciclo-olimpico/antes/dashboard-potencial.png",
   "url": "platform/dashboards/dashboard-general.html"
  },
  {
   "id": 7,
   "capa": "Plataforma · Dashboard",
   "titulo": "Unificar pestañas Deportistas y Género",
   "hacer": "Juntamos «Deportistas» y «Género» en una sola pestaña, porque se leen mejor juntas.",
   "fuente": "Correo de Vanessa Angulo · «Requerimiento Ajustes Ciclo Olímpico» · 4 dic 2026",
   "pedido": "Unificar las pestañas deportistas y género.",
   "ref": "1. Dashboard general",
   "nota": "Listo. Quedó una sola pestaña, «Deportistas y género»: arriba los medallistas y abajo el peso de las mujeres. Si alguien tenía guardada la pestaña vieja de Género, ahora abre esta. El paginado de la lista de medallistas usa el componente de paginación del SDK y va alineado a la derecha.",
   "estado": "ok",
   "nom": "Resuelto",
   "captura": "../ciclo-olimpico/despues/dashboard-deportistas.png",
   "url": "platform/dashboards/dashboard-general.html"
  },
  {
   "id": 8,
   "capa": "Plataforma · Dashboard",
   "titulo": "Medallas: vista comparativa",
   "hacer": "Rehacemos la vista de medallas para que se pueda comparar, no solo listar.",
   "fuente": "Correo de Vanessa Angulo · «Requerimiento Ajustes Ciclo Olímpico» · 4 dic 2026",
   "pedido": "Medallas: redefinir vista de medallas de manera que muestre una comparativa.",
   "ref": "1. Dashboard general",
   "nota": "Listo en dos de tres modos. En Deportes hay una vista «Comparar»: evento contra evento (con variación ▲▼) y deporte contra deporte. El modo Colombia contra otros países queda con un aviso, porque el dashboard no tiene medallas por país y no quise inventarlas. La variación usa medallas absolutas. En la tabla los encabezados de eventos y cifras van centrados, con «…» si el nombre es largo (el completo sale al pasar el cursor); el de la primera columna va a la izquierda sobre sus etiquetas y las cifras quedan centradas bajo su columna.",
   "estado": "ok",
   "nom": "Resuelto",
   "captura": "../ciclo-olimpico/despues/dashboard-comparar.png",
   "url": "platform/dashboards/dashboard-general.html?perfil=comite&rol=comite"
  },
  {
   "id": 9,
   "capa": "Plataforma · Transversal",
   "titulo": "Perfiles de deportes y delegaciones (validar inclusión)",
   "hacer": "Revisamos que cada deporte y cada delegación tengan su perfil, y creamos los que falten.",
   "fuente": "Correo de Vanessa Angulo · «Requerimiento Ajustes Ciclo Olímpico» · 4 dic 2026",
   "pedido": "Validar la inclusión de perfiles de deportes y delegaciones en plataforma.",
   "ref": "2.",
   "nota": "Listo. En la landing las fichas de deportes ya estaban completas; faltaban 11 delegaciones y ahora tienen ficha mínima con «Aún no hay más información». En la plataforma hay perfiles nuevos de deporte y de delegación, enlazados desde las listas. El paginado de las tablas del perfil queda a la derecha.",
   "estado": "ok",
   "nom": "Resuelto",
   "captura": "../ciclo-olimpico/despues/plataforma-perfil-deporte.png",
   "url": "platform/index.html?rol=comite&perfil=comite#/deportes/Judo"
  },
  {
   "id": 10,
   "capa": "Plataforma · Transversal",
   "titulo": "Clasificar deportistas según priorización del comité (filtro + etiqueta en todas las vistas)",
   "hacer": "Cada deportista queda clasificado según lo que decidió el comité, y esa etiqueta se puede ver y filtrar en todas las pantallas donde aparecen deportistas.",
   "fuente": "Correo de Vanessa Angulo · «Requerimiento Ajustes Ciclo Olímpico» · 4 dic 2026",
   "pedido": "Clasificar deportistas teniendo en cuenta la priorización realizada por el comité. Esta clasificación debe quedar como filtro y etiqueta en todas las vistas que se requiera filtrar o reconocer deportistas.",
   "ref": "3.",
   "nota": "Listo. La clasificación sale como etiqueta sutil en el dashboard (lista de recurrentes, con filtro) y en la vista del metodólogo; el Admin también la ve en consulta. Faltan dos sitios que no eran míos: el listado de integrantes en deportista.js y la cabecera de evaluacion.js.",
   "estado": "ok",
   "nom": "Resuelto",
   "captura": "../ciclo-olimpico/despues/dashboard-clasificacion.png",
   "url": "platform/dashboards/dashboard-general.html?perfil=comite&rol=comite"
  },
  {
   "id": 11,
   "capa": "Plataforma · Transversal",
   "titulo": "Experiencia para que el metodólogo marque priorizados",
   "hacer": "El metodólogo puede marcar a un deportista como priorizado desde su perfil, escogiendo la categoría, y cambiarla después.",
   "fuente": "Correo de Vanessa Angulo · «Requerimiento Ajustes Ciclo Olímpico» · 4 dic 2026",
   "pedido": "Se debe crear una experiencia para que el metodólogo pueda realizar esta marcación en la plataforma.",
   "ref": "3.",
   "nota": "Listo. En el perfil del deportista hay una tarjeta «Clasificación del ciclo olímpico» donde el metodólogo elige entre sin clasificar, priorizado o alguno de los tres estratégicos, y se puede cambiar cuando quiera. Los equipos no se clasifican porque los criterios del Comité son por atleta. En la web el perfil se reorganizó con más jerarquía: nombre grande con su estado, franja de datos clave, Identificación y Contacto en una tarjeta ancha, Documentos con avance y la clasificación debajo, con los tamaños de las demás vistas. Las pantallas vacías de Calificar e Historial ahora muestran un solo texto bajo el icono.",
   "estado": "ok",
   "nom": "Resuelto",
   "captura": "../ciclo-olimpico/despues/metodologos-web-deportista-clasif.png",
   "url": "metodologos/web.html?sesion=1#/deportista/d1?evento=e3"
  },
  {
   "id": 12,
   "capa": "Plataforma · Transversal",
   "titulo": "Marcar deportes olímpicos + etiqueta donde aparezca el deporte",
   "hacer": "Cada deporte olímpico lleva una etiqueta «Olímpico» en cualquier lugar donde se muestre.",
   "fuente": "Correo de Vanessa Angulo · «Requerimiento Ajustes Ciclo Olímpico» · 4 dic 2026",
   "pedido": "Marcar deportes olímpicos, y que en cada lugar de la plataforma donde se muestre el deporte se visualice la etiqueta si es olímpico.",
   "ref": "4.",
   "nota": "Listo. La etiqueta «Olímpico» sale ahora en cada lugar de la plataforma donde se muestra un deporte: la lista y el encabezado de Deportes, Calendario, Nominal (género y tabla de deportes), Medallería, la tabla de la delegación, Asignaciones, Seguimiento, el perfil del deporte y el dashboard (deportes constantes, comparar, edad, efectividad), además de los chips del perfil en Metodólogos. Sale de un solo punto, junto a la etiqueta de prioridad, así que cualquier vista nueva que use la etiqueta del deporte la hereda. Aviso: la lista de deportes olímpicos sigue siendo provisional hasta que el COC mande la oficial.",
   "estado": "ok",
   "nom": "Resuelto",
   "captura": "../ciclo-olimpico/despues/plataforma-deportes-olimpico.png",
   "url": "platform/index.html?rol=comite&perfil=comite"
  },
  {
   "id": 13,
   "capa": "Plataforma · Dashboard de eventos",
   "titulo": "Conexión bidireccional deportistas ↔ resultados",
   "hacer": "Desde el dashboard de eventos se puede saltar de un deportista a sus resultados y de un resultado de vuelta al deportista.",
   "fuente": "Correo de Vanessa Angulo · «Requerimiento Ajustes Ciclo Olímpico» · 4 dic 2026",
   "pedido": "Incluir conexión de las vistas para la consulta de deportistas y resultados de manera bidireccional.",
   "ref": "5. Dashboard de eventos",
   "nota": "Listo. En el evento, el deportista de Nominal lleva a su calendario de resultados y, desde un resultado, el nombre del colombiano lleva a su fila en Nominal. En el dashboard, cada recurrente enlaza a sus resultados. Ojo: los nombres del dashboard son ficticios y casi ninguno existe en la plataforma, así que ese enlace hoy filtra y no encuentra a nadie.",
   "estado": "ok",
   "nom": "Resuelto",
   "captura": "../ciclo-olimpico/despues/dashboard-clasificacion.png",
   "url": "platform/dashboards/dashboard-general.html?perfil=comite&rol=comite"
  },
  {
   "id": 14,
   "capa": "Plataforma · Dashboard de eventos",
   "titulo": "Pestaña Deportistas: filtros priorizados, ligas, deporte, prueba",
   "hacer": "En la pestaña de deportistas del evento se puede filtrar por priorizados, liga, deporte y prueba.",
   "fuente": "Correo de Vanessa Angulo · «Requerimiento Ajustes Ciclo Olímpico» · 4 dic 2026",
   "pedido": "En la pestaña de deportistas incluir filtros de priorizados, ligas, deporte y prueba.",
   "ref": "5. Dashboard de eventos",
   "nota": "Parcial. En «Nominal» (la lista de deportistas del evento) la nómina de Colombia tiene estos filtros, que están marcados en rojo en la captura: «Clasificación» para ver solo priorizados o estratégicos (más el selector Olímpico / No olímpico), «Deporte» y «Prueba» (las pruebas cambian según el deporte elegido), además de búsqueda, categoría y jornada. Falta «Ligas»: la plataforma no tiene ese dato, así que no inventé el filtro; queda como duda para Vanessa. La pestaña «Deportistas» ya no está en la barra del evento: sus filtros viven en Nominal.",
   "estado": "pe",
   "nom": "Pendiente de validación por negocio",
   "captura": "../ciclo-olimpico/despues/plataforma-nominal-filtros.png",
   "url": "platform/index.html?rol=comite&perfil=comite#/eventos/jja-2026?tab=inscripciones"
  },
  {
   "id": 15,
   "capa": "Perfil del deportista",
   "titulo": "6.1 Datos generales (identificación, contacto, foto, documentos, complementaria)",
   "hacer": "Armamos la sección de datos generales: identificación, contacto, foto y documentos.",
   "fuente": "Correo de Vanessa Angulo · «Requerimiento Ajustes Ciclo Olímpico» · 4 dic 2026",
   "pedido": "Información de identificación y datos personales · contacto y ubicación · fotografía y documentos de identificación · información complementaria para inscripción y participación (PMO validará con el cliente).",
   "ref": "6.1 Datos generales",
   "nota": "Listo. En el perfil hay cuatro tarjetas nuevas: Identificación, Contacto, Documentos (solo estado: entregado, pendiente o vencido) e Información complementaria, más una foto de muestra en el avatar. Todo es de muestra y está marcado. En la web, Documentos muestra «1 de 3 entregados» con barra de avance y la información complementaria destaca talla y peso.",
   "estado": "ok",
   "nom": "Resuelto",
   "captura": "../ciclo-olimpico/despues/metodologos-web-datos-generales.png",
   "url": "metodologos/web.html?sesion=1#/deportista/d1?evento=e3"
  },
  {
   "id": 16,
   "capa": "Perfil del deportista",
   "titulo": "6.2 Trayectoria deportiva (historial, resultados, posiciones, cronología)",
   "hacer": "Contamos la historia del deportista: en qué eventos ha competido, qué resultado sacó en cada prueba y en qué orden.",
   "fuente": "Correo de Vanessa Angulo · «Requerimiento Ajustes Ciclo Olímpico» · 4 dic 2026",
   "pedido": "Historial de participación en eventos · resultados por evento, deporte, modalidad y prueba · posiciones y medallas · consulta cronológica.",
   "ref": "6.2 Trayectoria deportiva",
   "nota": "Listo. El perfil cuenta la historia del deportista en una línea de tiempo: evento, deporte, modalidad y prueba. Donde no hay resultado dice «Sin resultado registrado»; no inventé cifras. Trayectoria deportiva va como sección propia (título y subtítulo afuera de la tarjeta) y su botón «Ver sus N evaluaciones» baja a las evaluaciones.",
   "estado": "ok",
   "nom": "Resuelto",
   "captura": "../ciclo-olimpico/despues/metodologos-web-deportista-trayectoria.png",
   "url": "metodologos/web.html?sesion=1#/deportista/d1?evento=e3"
  },
  {
   "id": 17,
   "capa": "Perfil del deportista",
   "titulo": "6.3 Progresión de marcas (comparar, gráficos, oficial vs. no oficial)",
   "hacer": "Mostramos cómo han cambiado sus marcas entre eventos, separando las oficiales de las de chequeos.",
   "fuente": "Correo de Vanessa Angulo · «Requerimiento Ajustes Ciclo Olímpico» · 4 dic 2026",
   "pedido": "Visualización de la evolución de las marcas · comparación entre participaciones · gráficos de evolución según deporte y prueba · diferenciación entre resultados oficiales y marcas de chequeos o competencias no oficiales.",
   "ref": "6.3 Progresión de marcas y resultados",
   "nota": "Listo. El perfil tiene una pestaña «Progresión»: línea de marcas por prueba (oficial sólida, no oficial punteada), con puntos clicables, tabla debajo, referencias contra su mejor marca y el promedio, y comparación con otro deportista. Solo hay marcas numéricas para atletismo, natación, ciclismo y gimnasia; en los demás sale un aviso.",
   "estado": "ok",
   "nom": "Resuelto",
   "captura": "../ciclo-olimpico/despues/metodologos-web-progresion.png",
   "url": "metodologos/web.html?sesion=1#/deportista/d1?evento=e3"
  },
  {
   "id": 18,
   "capa": "Perfil del deportista",
   "titulo": "6.4 Evaluación cualitativa (por evento, prueba, fecha; histórico)",
   "hacer": "El perfil muestra las evaluaciones cualitativas, cada una ligada a su evento, prueba y fecha, y se llega a ellas desde el historial.",
   "fuente": "Correo de Vanessa Angulo · «Requerimiento Ajustes Ciclo Olímpico» · 4 dic 2026",
   "pedido": "Consulta de las evaluaciones cualitativas · asociación de cada evaluación con evento, prueba y fecha · acceso desde el historial y la progresión · consulta del histórico.",
   "ref": "6.4 Evaluación cualitativa",
   "nota": "Listo. El perfil tiene una sección «Evaluaciones», también en línea de tiempo como la trayectoria, con cada evaluación ligada a su prueba, evento y fecha. Se llega desde la trayectoria y desde el historial. Aviso: el texto de las conclusiones es el de muestra que ya existía y se repite. Cada renglón lleva su botón «Ver evaluación», alineado al texto.",
   "estado": "ok",
   "nom": "Resuelto",
   "captura": "../ciclo-olimpico/despues/metodologos-web-deportista-evaluaciones.png",
   "url": "metodologos/web.html?sesion=1#/deportista/d1?evento=e3"
  },
  {
   "id": 19,
   "capa": "Perfil del deportista",
   "titulo": "6.5 Clasificación (marcar, consultar desde metodólogo/gestor/comité, vista Dirección COC)",
   "hacer": "La clasificación aparece en el perfil y la pueden ver el metodólogo, el gestor y el comité, incluida la Dirección del COC.",
   "fuente": "Correo de Vanessa Angulo · «Requerimiento Ajustes Ciclo Olímpico» · 4 dic 2026",
   "pedido": "Permitir que los metodólogos clasifiquen deportistas como priorizados · consultarlos desde el perfil del metodólogo, gestor y comité · visualizar la clasificación en la vista de seguimiento de la Dirección del COC.",
   "ref": "6.5 Clasificación de deportistas",
   "nota": "Listo en la parte del Comité: en la plataforma ve la clasificación como una etiqueta sutil (Priorizado o Estratégico) en la nómina, en Medallería y en los resultados, y la puede filtrar. Dos avisos: «Dirección COC» no existe como rol en el marco, así que no hay una vista aparte; y la clasificación de los deportistas de la plataforma es de muestra, porque no traen el id de la app.",
   "estado": "ok",
   "nom": "Resuelto",
   "captura": "../ciclo-olimpico/despues/plataforma-clasificacion.png",
   "url": "platform/index.html?rol=comite&perfil=comite#/eventos/copa-coc-cali-2026?tab=medalleria"
  },
  {
   "id": 20,
   "capa": "Perfil web del metodólogo",
   "titulo": "7.1 Asignación de metodólogos (a deportes, a eventos, restringir consulta, historial)",
   "hacer": "Cada metodólogo ve los deportes que tiene asignados y solo puede consultar esos, con su historial de asignaciones.",
   "fuente": "Correo de Vanessa Angulo · «Requerimiento Ajustes Ciclo Olímpico» · 4 dic 2026",
   "pedido": "Asignación general de metodólogos a deportes o disciplinas · asignaciones específicas a eventos · cada metodólogo consulta los deportistas de sus deportes · restringir la consulta según las asignaciones · consultar asignaciones vigentes e historial.",
   "ref": "7.1 Asignación y gestión de metodólogos",
   "nota": "Listo, tal como lo decidiste: el filtro «Mis deportes» queda activo por defecto y el metodólogo puede pasar a «Todos». No es una restricción dura; si Vanessa pide que de verdad no vea deportes ajenos, se quita el botón «Todos» y se ajustan los casos guiados.",
   "estado": "ok",
   "nom": "Resuelto",
   "captura": "../ciclo-olimpico/despues/metodologos-web-evento.png",
   "url": "metodologos/web.html?sesion=1#/evento/e3"
  },
  {
   "id": 21,
   "capa": "Perfil web del metodólogo",
   "titulo": "7.2 Eventos, chequeos y competencias no oficiales",
   "hacer": "El metodólogo puede crear chequeos y competencias no oficiales, asociarles deportistas y pruebas, y registrar marcas, siempre diferenciadas de lo oficial.",
   "fuente": "Correo de Vanessa Angulo · «Requerimiento Ajustes Ciclo Olímpico» · 4 dic 2026",
   "pedido": "Registrar chequeos deportivos, controles técnicos y competencias no oficiales · asociar deportistas y pruebas · registrar marcas · diferenciarlos de las competencias oficiales · que alimenten el historial y las gráficas.",
   "ref": "7.2 Eventos, chequeos y competencias no oficiales",
   "nota": "Listo. En Eventos (web) hay un botón «Nuevo chequeo», con icono «+», arriba a la derecha del título; abre el formulario en un pop up del SDK (datos del chequeo, deportistas y notas, con «Cancelar» y «Guardar chequeo» fijos abajo) y al guardar el chequeo aparece en la lista; los chequeos salen con la etiqueta «No oficial» y se les registran resultados. No entran a medallería ni al dashboard, pero sí cuentan en la Progresión como no oficiales.",
   "estado": "ok",
   "nom": "Resuelto",
   "captura": "../ciclo-olimpico/despues/metodologos-web-eventos-chequeo.png",
   "url": "metodologos/web.html?sesion=1#/eventos"
  },
  {
   "id": 22,
   "capa": "Perfil web del metodólogo",
   "titulo": "7.3 Edición y descarga del perfil",
   "hacer": "Se puede editar el perfil y descargar un documento con todos los datos del deportista, para armar inscripciones a eventos internacionales.",
   "fuente": "Correo de Vanessa Angulo · «Requerimiento Ajustes Ciclo Olímpico» · 4 dic 2026",
   "pedido": "Consultar, editar y descargar la información del perfil (identidad, datos personales, fotografía, consentimientos, información de salud) en un documento consolidado.",
   "ref": "7.3 Edición y descarga del perfil",
   "nota": "Listo, menos la parte de salud. En el perfil del deportista (web) hay dos botones arriba a la derecha: «Descargar perfil» (naranja, el principal) baja un Excel con identificación, contacto, documentos e información complementaria; «Editar» abre un pop up para cambiar identificación, contacto, talla, peso y observaciones, y el cambio se ve en el perfil al guardar. Los cambios son de muestra y se guardan en el navegador. No agregué salud ni consentimientos: sigue pendiente que PMO decida qué entra.",
   "estado": "pe",
   "nom": "Pendiente de validación por negocio",
   "captura": "../ciclo-olimpico/despues/metodologos-web-perfil-acciones.png",
   "url": "metodologos/web.html?sesion=1#/deportista/d1?evento=e3"
  },
  {
   "id": 23,
   "capa": "Perfil web del metodólogo",
   "titulo": "7.4 Dashboard de trayectoria (marcas históricas, filtros, tendencias, detalle)",
   "hacer": "Un tablero con la trayectoria: marcas históricas, filtros por evento, deporte, modalidad y prueba, y tendencias.",
   "fuente": "Correo de Vanessa Angulo · «Requerimiento Ajustes Ciclo Olímpico» · 4 dic 2026",
   "pedido": "Consultar resultados y marcas históricas · filtros por evento, deporte, modalidad y prueba · progresión · posiciones y medallas · tendencias · detalle de los resultados.",
   "ref": "7.4 Dashboard de trayectoria deportiva",
   "nota": "Listo. Hay una entrada «Trayectoria» en el menú web del metodólogo: filtros de evento, deporte, modalidad y prueba, tendencia del grupo, y detalle por deportista que enlaza a su perfil. Arranca con «Mis deportes» y se puede pasar a «Todos».",
   "estado": "ok",
   "nom": "Resuelto",
   "captura": "../ciclo-olimpico/despues/metodologos-web-trayectoria.png",
   "url": "metodologos/web.html?sesion=1#/trayectoria"
  },
  {
   "id": 24,
   "capa": "Perfil web del metodólogo",
   "titulo": "7.5 Consulta de medallería (por deportista, deporte, modalidad, prueba; evento; tipo de competencia)",
   "hacer": "La consulta de medallas muestra cada medalla por deportista, deporte, modalidad y prueba, con el evento donde se ganó y el tipo de competencia.",
   "fuente": "Correo de Vanessa Angulo · «Requerimiento Ajustes Ciclo Olímpico» · 4 dic 2026",
   "pedido": "Consultar las medallas por deportista, deporte, modalidad y prueba · identificar el evento · diferenciar por tipo de competencia · consultar el detalle de pruebas y eventos.",
   "ref": "7.5 Consulta de medallería",
   "nota": "Listo. La medallería tiene la sección «Consulta de medallas»: filtra por deportista, deporte, modalidad y prueba, muestra el evento donde se ganó y un detalle de cada medalla. La modalidad la separé del nombre del deporte porque no existe como dato. El tipo de competencia sale siempre «Oficial» hasta que haya chequeos reales. El paginado de la consulta quedó a la derecha.",
   "estado": "ok",
   "nom": "Resuelto",
   "captura": "../ciclo-olimpico/despues/plataforma-medalleria-consulta.png",
   "url": "platform/index.html?rol=comite&perfil=comite"
  },
  {
   "id": 25,
   "capa": "Rol Gestor Comité",
   "titulo": "Crear el rol y su vista",
   "hacer": "Creamos el rol Gestor Comité para seguir cómo avanzan los metodólogos: asignaciones, evaluaciones hechas y pendientes.",
   "fuente": "Correo de Vanessa Angulo · «Requerimiento Ajustes Ciclo Olímpico» · 4 dic 2026",
   "pedido": "Fortalecer el rol Gestor Comité: avance de cada metodólogo, estado de asignaciones, resumen de evaluaciones, registros pendientes e información consolidada de seguimiento.",
   "ref": "8. Rol Gestor Comité",
   "nota": "Listo. Hay una pantalla nueva «Seguimiento» para Comité y Admin, solo de lectura: por metodólogo, cuántas evaluaciones tiene asignadas, hechas y pendientes, con filtro por evento y deporte. Las cifras son de muestra y coherentes con las asignaciones. El paginado de la tabla quedó a la derecha, como en las demás. Los totales son tarjetas del SDK (nwt-stat-card) con las cifras animadas al cambiar un filtro, y el nombre largo del evento se acorta con tooltip.",
   "estado": "ok",
   "nom": "Resuelto",
   "captura": "../ciclo-olimpico/despues/plataforma-seguimiento.png",
   "url": "platform/index.html?rol=comite&perfil=comite#/seguimiento"
  },
  {
   "id": 26,
   "capa": "Rol Gestor Comité",
   "titulo": "Asignar deportes a metodólogos (general y por evento)",
   "hacer": "Desde la plataforma se asignan deportes a metodólogos, de forma general o para un evento específico.",
   "fuente": "Correo de Vanessa Angulo · «Requerimiento Ajustes Ciclo Olímpico» · 4 dic 2026",
   "pedido": "Asignar deportes a metodólogos (en general y eventos).",
   "ref": "8. Rol Gestor Comité",
   "nota": "Listo. Hay una pantalla nueva «Asignaciones» (solo rol Comité): una tabla de deportes por metodólogo, con alcance general o por evento y un historial. Decidiste que Admin también la vea, solo en modo consulta: ve la tabla y el historial pero no puede marcar; si lo piden, se abre la edición cambiando un solo indicador en el código.",
   "estado": "ok",
   "nom": "Resuelto",
   "captura": "../ciclo-olimpico/despues/plataforma-asignaciones.png",
   "url": "platform/index.html?rol=comite&perfil=comite#/asignaciones"
  },
  {
   "id": 27,
   "capa": "Dashboard clasificación e inversión",
   "titulo": "Punto 9",
   "hacer": "Reservamos el lugar del dashboard de clasificación e inversión. No se puede diseñar todavía: falta el levantamiento con el cliente.",
   "fuente": "Correo de Vanessa Angulo · «Requerimiento Ajustes Ciclo Olímpico» · 4 dic 2026",
   "pedido": "Dashboard de clasificación deportiva e indicadores de inversión (pendiente de levantamiento detallado con el cliente).",
   "ref": "9.",
   "nota": "",
   "estado": "pe",
   "nom": "Pendiente de validación del cliente",
   "captura": "../ciclo-olimpico/antes/plataforma-dashboards.png",
   "url": "platform/index.html?rol=comite&perfil=comite"
  },
  {
   "id": 28,
   "capa": "Tablero proyección olímpica",
   "titulo": "Punto 10",
   "hacer": "Reservamos el lugar del tablero de proyección olímpica, a la espera del levantamiento con analítica.",
   "fuente": "Correo de Vanessa Angulo · «Requerimiento Ajustes Ciclo Olímpico» · 4 dic 2026",
   "pedido": "Tablero de seguimiento de deportistas con proyección olímpica (pendiente de levantamiento con analítica).",
   "ref": "10.",
   "nota": "",
   "estado": "pe",
   "nom": "Pendiente de validación del cliente",
   "captura": "../ciclo-olimpico/antes/plataforma-dashboards.png",
   "url": "platform/index.html?rol=comite&perfil=comite"
  },
  {
   "id": 29,
   "capa": "App Metodólogos",
   "titulo": "Consultar deportistas por deporte/disciplina asignados",
   "hacer": "En la app, el metodólogo ve los deportistas de los deportes que tiene asignados.",
   "fuente": "Correo de Vanessa Angulo · «Requerimiento Ajustes Ciclo Olímpico» · 4 dic 2026",
   "pedido": "Permitir consultar los deportistas asociados a los deportes y disciplinas asignados.",
   "ref": "APP Metodólogos",
   "nota": "Listo. En el detalle del evento, el filtro «Mis deportes» viene activo y deja solo los deportistas de los deportes asignados; con «Todos» se ve todo. Dentro de los casos guiados arranca en «Todos» para no romperlos.",
   "estado": "ok",
   "nom": "Resuelto",
   "captura": "../ciclo-olimpico/despues/metodologos-web-evento.png",
   "url": "metodologos/index.html?sesion=1#/evento/e3"
  },
  {
   "id": 30,
   "capa": "App Metodólogos",
   "titulo": "Registrar resultados y marcas",
   "hacer": "En la app se pueden registrar resultados y marcas.",
   "fuente": "Correo de Vanessa Angulo · «Requerimiento Ajustes Ciclo Olímpico» · 4 dic 2026",
   "pedido": "Habilitar el registro de resultados y marcas por parte de cada metodólogo.",
   "ref": "APP Metodólogos",
   "nota": "Listo, como primera versión de muestra. «Registrar resultado» está en el perfil (hoja inferior en la app, modal en la web) con prueba, marca, tipo, posición y nota; lo guardado aparece en Progresión. Danna está analizando el módulo de digitación de EV Slide para la versión real.",
   "estado": "ok",
   "nom": "Resuelto",
   "captura": "../ciclo-olimpico/despues/metodologos-web-registrar.png",
   "url": "metodologos/index.html?sesion=1#/evento/e3"
  },
  {
   "id": 31,
   "capa": "App Metodólogos",
   "titulo": "Asignaciones de eventos y deportistas del usuario",
   "hacer": "El metodólogo ve en la app sus asignaciones de eventos y deportistas.",
   "fuente": "Correo de Vanessa Angulo · «Requerimiento Ajustes Ciclo Olímpico» · 4 dic 2026",
   "pedido": "Permitir consultar las asignaciones de eventos y deportistas correspondientes a cada usuario.",
   "ref": "APP Metodólogos",
   "nota": "Listo. «Mis asignaciones» está en el perfil de la app, con la misma pantalla de la web. Para la demo, el metodólogo de muestra es RTELLEZ.",
   "estado": "ok",
   "nom": "Resuelto",
   "captura": "../ciclo-olimpico/despues/metodologos-app-asignaciones.png",
   "url": "metodologos/index.html?sesion=1#/asignaciones"
  },
  {
   "id": 32,
   "capa": "App Metodólogos",
   "titulo": "Perfil del deportista y validar la información",
   "hacer": "En el perfil dentro de la app se puede revisar la información del deportista y validarla.",
   "fuente": "Correo de Vanessa Angulo · «Requerimiento Ajustes Ciclo Olímpico» · 4 dic 2026",
   "pedido": "Permitir consultar el perfil del deportista y validar la información disponible.",
   "ref": "APP Metodólogos",
   "nota": "Listo. El perfil dentro de la app muestra la clasificación, la trayectoria y las evaluaciones, pensado para 390 px. Falta que lo mires tú.",
   "estado": "ok",
   "nom": "Resuelto",
   "captura": "../ciclo-olimpico/despues/metodologos-app-perfil-deportista.png",
   "url": "metodologos/index.html?sesion=1#/deportista/d1?evento=e3"
  },
  {
   "id": 33,
   "capa": "App Metodólogos",
   "titulo": "Resultados de enfrentamientos de los eventos asignados",
   "hacer": "Se pueden agregar los resultados de los enfrentamientos de los eventos asignados.",
   "fuente": "Correo de Vanessa Angulo · «Requerimiento Ajustes Ciclo Olímpico» · 4 dic 2026",
   "pedido": "Agregar resultados de enfrentamientos de los eventos deportivos en los que se asigne.",
   "ref": "APP Metodólogos",
   "nota": "Listo. En el detalle del evento, la sección «Deportes de conjunto» muestra los enfrentamientos con un formulario de marcador y ganador. Los cruces son de muestra y están marcados. Con «Mis deportes» activo nacen ocultos hasta pulsar «Ver todos». El resultado registrado se ve como marcador: equipo, vs, equipo, con la marca «Ganador» sobre el nombre o «Empate». Si el evento no tiene deportes de conjunto, sale un solo aviso y se oculta la sección.",
   "estado": "ok",
   "nom": "Resuelto",
   "captura": "../ciclo-olimpico/despues/metodologos-app-enfrentamientos.png",
   "url": "metodologos/index.html?sesion=1#/evento/e3"
  },
  {
   "id": 34,
   "capa": "App Metodólogos",
   "titulo": "Evaluar si se actualizan datos del deportista desde la app",
   "hacer": "Hay que decidir si el metodólogo podrá actualizar datos del deportista desde la app o solo consultarlos.",
   "fuente": "Correo de Vanessa Angulo · «Requerimiento Ajustes Ciclo Olímpico» · 4 dic 2026",
   "pedido": "Evaluar la posibilidad de gestionar y actualizar información de los deportistas desde el aplicativo.",
   "ref": "APP Metodólogos",
   "nota": "",
   "estado": "pe",
   "nom": "Pendiente de validación por negocio",
   "captura": "../ciclo-olimpico/antes/metodologos-app-perfil-deportista.png",
   "url": "metodologos/index.html?sesion=1#/deportista/d1?evento=e3"
  },
  {
   "id": 35,
   "capa": "App Metodólogos",
   "titulo": "Lo registrado en la app se ve en la plataforma web",
   "hacer": "Lo que se registre en la app aparece enseguida en la plataforma web.",
   "fuente": "Correo de Vanessa Angulo · «Requerimiento Ajustes Ciclo Olímpico» · 4 dic 2026",
   "pedido": "Garantizar que la información registrada desde el aplicativo esté disponible para consulta desde la plataforma web.",
   "ref": "APP Metodólogos",
   "nota": "Listo en demo. Lo registrado en la app queda en un almacén compartido; la plataforma lo muestra al final de Calendario y resultados con la etiqueta «Registrado desde la app» y lo suma en Seguimiento. Como los eventos de ambos lados no comparten ids, dejé una correspondencia de muestra entre e1–e5 y los eventos de la plataforma.",
   "estado": "ok",
   "nom": "Resuelto",
   "captura": "../ciclo-olimpico/despues/plataforma-registrado-app.png",
   "url": "metodologos/index.html?sesion=1#/evento/e3"
  },
  {
   "id": 36,
   "capa": "Landing",
   "titulo": "Navegación e integración bidireccional (deportistas, eventos, pruebas, resultados, medallería)",
   "hacer": "En la landing, deportistas, eventos, pruebas, resultados y medallería se enlazan entre sí para navegar de ida y vuelta.",
   "fuente": "Correo de Vanessa Angulo · «Requerimiento Ajustes Ciclo Olímpico» · 4 dic 2026",
   "pedido": "Fortalecer la navegación y la integración de información entre las diferentes secciones, garantizando que los datos de deportistas, eventos, pruebas, resultados y medallería se encuentren vinculados y permitan una consulta dinámica y bidireccional.",
   "ref": "Landing",
   "nota": "Listo. En la landing, la ficha del evento enlaza a su medallería, delegaciones y deportistas, y todo vuelve al evento; las fichas de deportista, prueba y ronda enlazan a su ronda en el calendario. «Volver» regresa a donde venías y el scroll solo se restaura con atrás o adelante. Revisé 9.130 enlaces y ninguno quedó roto.",
   "estado": "ok",
   "nom": "Resuelto",
   "captura": "../ciclo-olimpico/despues/landing-evento-enlaces.png",
   "url": "landing/index.html#/eventos/jja-2026"
  },
  {
   "id": 37,
   "capa": "Landing",
   "titulo": "Revisar diseño: coherencia e identidad de Naowee",
   "hacer": "Revisamos el diseño de la landing para que tenga la coherencia y la identidad de Naowee.",
   "fuente": "Correo de Vanessa Angulo · «Requerimiento Ajustes Ciclo Olímpico» · 4 dic 2026",
   "pedido": "Revisión del diseño para manejar coherencia e identidad de Naowee.",
   "ref": "Landing",
   "nota": "No aplica. La landing no lleva la identidad visual de Naowee: es el sitio del Comité Olímpico y conserva su propio diseño. La identidad de Naowee (SDK y foundations) se usa en la plataforma y en la app de Metodólogos.",
   "estado": "ok",
   "nom": "No aplica",
   "captura": "../ciclo-olimpico/antes/landing-inicio.png",
   "url": "landing/index.html"
  },
  {
   "id": 38,
   "capa": "Transversal",
   "titulo": "Entrada en el changelog por cada tanda",
   "hacer": "Cada tanda de cambios queda anotada en el changelog del proyecto.",
   "fuente": "Reglas de trabajo de esta entrega",
   "pedido": "Cada tanda de cambios queda anotada en el changelog del proyecto.",
   "ref": "Acuerdos del proyecto",
   "nota": "Listo. Anoté en el changelog de Plataforma las tandas de cambios (CH-008 a CH-015 y, con los ajustes del 15-dic, CH-048 a CH-058) y en el de Metodólogos · App (CH-005 a CH-011 y CH-012 a CH-018). Quedan como pendientes de la próxima versión; no cerré versión.",
   "estado": "ok",
   "nom": "Resuelto",
   "captura": "../ciclo-olimpico/antes/marco-portada.png",
   "url": "marco/"
  },
  {
   "id": 39,
   "capa": "Transversal",
   "titulo": "Nota «no pasa a prod» en datos de ejemplo",
   "hacer": "Los datos inventados llevan una nota en el código que dice «muestra, no pasa a prod».",
   "fuente": "Reglas de trabajo de esta entrega",
   "pedido": "Los datos inventados llevan la nota «muestra, no pasa a producción».",
   "ref": "Acuerdos del proyecto",
   "nota": "Listo. Los datos de muestra (marcas de clasificación, asignaciones y su historial) llevan una nota en el código que dice que no pasan a producción.",
   "estado": "ok",
   "nom": "Resuelto",
   "captura": "../ciclo-olimpico/antes/marco-portada.png",
   "url": "marco/"
  },
  {
   "id": 40,
   "capa": "Transversal",
   "titulo": "Usar Stencil y foundations al máximo (landing queda fuera)",
   "hacer": "Revisamos que todo lo nuevo use componentes Stencil y foundations; la landing queda fuera.",
   "fuente": "Reglas de trabajo de esta entrega",
   "pedido": "Todo lo nuevo se construye con Stencil y foundations; la landing queda fuera.",
   "ref": "Acuerdos del proyecto",
   "nota": "Listo. Todo lo nuevo está construido con componentes y tokens del SDK (Stencil y foundations). La landing no se tocó.",
   "estado": "ok",
   "nom": "Resuelto",
   "captura": "../ciclo-olimpico/despues/dashboard-comparar.png",
   "url": "platform/dashboards/dashboard-general.html?perfil=comite&rol=comite"
  },
  {
   "id": 41,
   "capa": "Plataforma · Dashboard",
   "titulo": "Arrancar con la selección de años y rediseñar cómo se eligen eventos y años",
   "hacer": "El dashboard general abre pidiendo los años y, con eso, se eligen los eventos de forma más fácil. Pedido en el Levantamiento COC del 4 de diciembre.",
   "fuente": "Levantamiento COC · 4 dic 2026",
   "pedido": "Arrancar el dashboard con la selección de años y rediseñar cómo se eligen eventos y años.",
   "ref": "Dashboard",
   "nota": "Listo. El dashboard abre con una tarjeta «Periodo y eventos» en dos pasos: primero el año (atajos o rango) y luego los eventos con casillas, con «Elegir todos» y «Solo el más reciente». Reemplacé el selector hecho a mano. Falta que lo mires tú.",
   "estado": "ok",
   "nom": "Resuelto",
   "captura": "../ciclo-olimpico/despues/dashboard-periodo-eventos.png",
   "url": "platform/dashboards/dashboard-general.html"
  },
  {
   "id": 42,
   "capa": "Plataforma · Dashboard",
   "titulo": "Textos descriptivos visibles debajo de cada gráfica",
   "hacer": "Cada gráfica lleva debajo un texto corto que explica qué se está viendo y cómo se calcula, sin tener que pasar el mouse.",
   "fuente": "Levantamiento COC · 4 dic 2026",
   "pedido": "Textos descriptivos visibles debajo de cada gráfica.",
   "ref": "Dashboard",
   "nota": "Listo. Cada gráfica tiene debajo un texto visible que explica qué se ve y cómo se calcula; cambia según la medida elegida y dice cuando hay filtros activos.",
   "estado": "ok",
   "nom": "Resuelto",
   "captura": "../ciclo-olimpico/despues/dashboard-textos-graficas.png",
   "url": "platform/dashboards/dashboard-general.html"
  },
  {
   "id": 43,
   "capa": "Plataforma · Transversal",
   "titulo": "Filtros olímpico / no olímpico en todas las vistas, y género, ligas y pruebas en los tableros",
   "hacer": "Un selector de «Olímpico / No olímpico / Todos» en cada vista donde aparecen deportes o deportistas, y filtros por género, liga y prueba en los tableros de gestión.",
   "fuente": "Levantamiento COC · 4 dic 2026",
   "pedido": "Filtros olímpico / no olímpico en todas las vistas, y género, ligas y pruebas en los tableros.",
   "ref": "Transversal",
   "nota": "Listo. El selector «Olímpico / No olímpico / Todos» está en Deportes, Nominal, Medallería y el listado de eventos (un evento es olímpico si más de la mitad de sus deportes lo son), y los filtros de tipo de deporte y género están en el dashboard. Liga y prueba en el dashboard no existen en los datos. Con la lista provisional solo Santa Fe sale «No olímpico».",
   "estado": "ok",
   "nom": "Resuelto",
   "captura": "../ciclo-olimpico/despues/plataforma-eventos-olimpico.png",
   "url": "platform/index.html?rol=comite&perfil=comite#/eventos"
  },
  {
   "id": 44,
   "capa": "Landing",
   "titulo": "Quitar el texto encimado en los banners y actualizar fechas de eventos",
   "hacer": "En la landing se corrige la superposición de textos en los banners principales y se actualizan las fechas de los eventos. Las notas del 7 de diciembre dicen que es prioridad.",
   "fuente": "Comité de Ejecución · Portafolio Deportes · 7 dic 2026",
   "pedido": "Los ajustes de la landing son prioridad: quitar el texto encimado en los banners y actualizar las fechas de los eventos.",
   "ref": "Landing",
   "nota": "Listo. Arreglé tres causas del texto encimado en los banners: la imagen por defecto traía «EVENTOS» dibujado, el banner de evento no tenía velo oscuro y su altura fija recortaba títulos largos. Las fechas ya coincidían con la plataforma. Abre la landing en 1512, 1024 y 390 px. Pendiente tuyo: si Santa Fe inicia el 12 o el 13 de septiembre.",
   "estado": "ok",
   "nom": "Resuelto",
   "captura": "../ciclo-olimpico/despues/landing-banner.png",
   "url": "landing/index.html"
  },
  {
   "id": 45,
   "capa": "Plataforma · Dashboard",
   "titulo": "Tablero de los Juegos Olímpicos 2028 (espacio reservado)",
   "hacer": "Se reserva el lugar del tablero de seguimiento a la clasificación de los Juegos Olímpicos 2028. Vanessa va a hacer el levantamiento; por ahora queda un espacio con aviso.",
   "fuente": "Levantamiento COC · 4 dic 2026",
   "pedido": "Tablero de seguimiento a la clasificación de los Juegos Olímpicos 2028 (Vanessa hará el levantamiento).",
   "ref": "Dashboard",
   "nota": "Listo, como espacio reservado: hay una pestaña «Olímpico 2028» con un aviso de que falta el levantamiento de requerimientos. El aviso es la alerta informativa del SDK, con su icono, ajustada al texto y centrada; título, texto y alerta van agrupados. No inventé métricas.",
   "estado": "ok",
   "nom": "Resuelto",
   "captura": "../ciclo-olimpico/despues/dashboard-olimpico-2028.png",
   "url": "platform/dashboards/dashboard-general.html"
  }
 ],
 "proyectos": [
  {
   "id": "plataforma",
   "nombre": "Plataforma",
   "meta": {
    "descripcion": "Gestión de eventos, calendario, medallería y deportistas del Ciclo Olímpico.",
    "roles": [
     {
      "nombre": "Comité Olímpico",
      "desc": "Consulta analítica, eventos, perfiles y medallería; asigna deportes a los metodólogos y sigue su avance."
     },
     {
      "nombre": "Admin",
      "desc": "Ve lo mismo que el Comité, registra medallas y consulta Asignaciones sin poder editarlas."
     },
     {
      "nombre": "Metodólogo",
      "desc": "Trabaja en su propia app: ve sus deportes asignados, califica, registra resultados y chequeos y marca la clasificación del ciclo."
     }
    ],
    "trabajos": [
     "Comité: ver cómo va Colombia en el ciclo",
     "Comité: encontrar un evento y saber en qué momento está",
     "Comité: revisar lo que pasó en un evento",
     "Comité: saber cuántas medallas ganó Colombia y en qué",
     "Comité: decidir qué metodólogo acompaña qué deporte",
     "Comité: saber si los metodólogos están al día",
     "Comité: reconocer a quién se prioriza",
     "Admin: completar el medallero con lo que el resultado no reparte",
     "Admin: revisar lo que decide el Comité sin cambiarlo",
     "Admin: consultar el ciclo y los eventos como el Comité",
     "Metodólogo: entrar y encontrar mi evento",
     "Metodólogo: saber a quién me toca",
     "Metodólogo: calificar una prueba",
     "Metodólogo: consultar a un deportista",
     "Metodólogo: seguir su evolución",
     "Metodólogo: clasificar al deportista en el ciclo",
     "Metodólogo: registrar fuera del calendario",
     "Metodólogo: recibir avisos de mis deportistas",
     "Metodólogo: revisar mi carga y mi cuenta"
    ],
    "flujos": [
     "Analizar el ciclo en el dashboard",
     "Consultar un evento de punta a punta",
     "Medallería: consultar y registrar",
     "Gestionar metodólogos: asignar y seguir",
     "De la nómina a los perfiles",
     "Mi día: entrar y ver qué me toca (web y móvil)",
     "Calificar a un deportista de punta a punta (web y móvil)",
     "Calificar un equipo y a sus integrantes (web y móvil)",
     "Seguir a un deportista: ficha, ciclo, progresión y resultados (web y móvil)",
     "Registrar fuera del calendario: chequeo no oficial y enfrentamientos",
     "Avisos y notificaciones: del celular a la bandeja"
    ],
    "cifras": {
     "historias": 88,
     "casos": 65,
     "vistas": 55,
     "flujos": 11,
     "capturas": 125,
     "cambios": 63
    },
    "nuevos": [
     "El gráfico de dispersión del dashboard tiene el filtro «Solo deportes con priorizados»",
     "Medallería: consulta de medallas por deportista, deporte, modalidad y prueba, con el evento, la etiqueta Olímpico y el detalle de cada medalla",
     "Asignaciones: el Comité asigna deportes a metodólogos, en general o por evento, con resumen e historial",
     "Clasificación del ciclo olímpico (priorizado y estratégico) y etiqueta Olímpico: el metodólogo marca desde el perfil y se ve y se filtra en los listados",
     "Perfil del deportista con trayectoria en línea de tiempo y bloque de evaluaciones ligadas a evento, prueba y fecha",
     "Mis asignaciones y filtro «Mis deportes» en el detalle del evento",
     "Seguimiento de evaluaciones: el Comité y el Admin ven por metodólogo cuántas evaluaciones tienen asignadas, hechas y pendientes, con filtro por evento y deporte",
     "El Comité ve la clasificación del ciclo (Priorizado o Estratégico) de cada deportista en la nómina, en Medallería y en los resultados, y puede filtrar por ella",
     "Selector «Olímpico / No olímpico / Todos» en Deportes, Nominal y Medallería",
     "El dashboard abre con «Periodo y eventos» en dos pasos: atajos por año, rango y lista de eventos con casillas",
     "Cada gráfica del dashboard tiene debajo un texto visible que explica qué se ve y cómo se calcula",
     "Filtros «Olímpico / No olímpico» y de género en Deportes, Efectividad y Deportistas y género",
     "Pestaña «Olímpico 2028» con aviso de pendiente del levantamiento de requerimientos",
     "Eventos: botón «Nuevo chequeo» y chequeos con etiqueta «No oficial» en tarjetas y tabla",
     "Formulario de chequeo o competencia no oficial, con deportistas de «Mis deportes», y detalle de chequeo con registro de resultados no oficiales",
     "Enfrentamientos con marcador y ganador también en el detalle de evento de la web",
     "Deportistas y género: edad promedio por deporte con el promedio general y la reserva joven marcada (edades de muestra)",
     "Efectividad: columna de edad promedio por deporte",
     "Deportes: vista «Comparar» con evento contra evento, deporte contra deporte y Colombia contra otros países",
     "Deportistas del dashboard: clasificación junto al nombre y filtro por clasificación (Comité y Admin)",
     "Deportistas recurrentes: cada nombre lleva a sus resultados en el evento",
     "El listado de eventos suma el selector Olímpico / No olímpico / Todos (regla provisional: más de la mitad de los deportes son olímpicos)",
     "Etiqueta provisional del deporte (Prioritario, Estratégico, En desarrollo) en Deportes, Nominal, Medallería y Asignaciones",
     "Perfiles de deporte y de delegación dentro de la plataforma, enlazados desde las listas",
     "De la nómina a los resultados de un deportista, y del resultado a su fila en Nominal",
     "Nominal suma el filtro por prueba",
     "Calendario y resultados muestra lo registrado desde la app (muestra) y Seguimiento lo suma a las evaluaciones hechas",
     "Perfil del deportista: datos generales (identificación, contacto, documentos y complementaria) y foto de muestra en el avatar",
     "Perfil del deportista: pestaña «Progresión» con gráfica de línea (oficial sólida, no oficial punteada), referencias y comparación con otro deportista",
     "Perfil del deportista: «Registrar resultado» en modal; la marca aparece en Progresión",
     "Menú: «Trayectoria», tablero con filtros de evento, deporte, modalidad y prueba, tendencia del grupo y detalle por deportista",
     "Perfil del deportista: botones «Editar perfil» (datos generales guardados en el navegador) y «Descargar perfil» (Excel)",
     "Eventos: «Nuevo chequeo» abre un pop up en la web, con el mismo formulario de la app",
     "La app móvil de Metodólogos sale también dentro de Plataforma, con selector Web / Móvil / Ambos, y suma la pantalla «Mis asignaciones»",
     "15 casos guiados del Metodólogo en la web para el ciclo olímpico (asignaciones, clasificación, perfil, progresión, trayectoria, chequeos y enfrentamientos), la actualización obligatoria y el ingreso sin login",
     "27 casos guiados nuevos de Comité y Admin (30 en total): dashboard, eventos, medallería, registro de medallas, asignaciones por evento e historial y recorridos entre roles, con rol, historias, flujo y resumen",
     "Rol Metodólogo: la web de Metodólogos (calificar deportistas) entra a la Plataforma como una app más",
     "Perfil web en dos cards (deportista | datos) con pestañas Calificar / Historial",
     "Estados de la web de Metodólogos (cargando, error, sin conexión, vacío) desde el panel",
     "Demo montada en el marco: roles Comité y Admin, escenarios y pantallas",
     "Medallería por deporte y país, con registro de medallas para Admin",
     "Dashboard con selector de año inicial y final: carga, vacío y error"
    ]
   },
   "version": "0.3.0",
   "fecha": "2026-12-16",
   "anterior": "0.2.0",
   "repo": "https://github.com/jguzman-naowee/demo-coc-design-landing-platform",
   "cambios": [
    {
     "id": "CH-008",
     "tipo": "ajuste",
     "texto": "La pestaña «Potencial» del dashboard pasa a llamarse «Efectividad» y ordena los deportes de mayor a menor efectividad",
     "fecha": "2026-12-07",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-009",
     "tipo": "nuevo",
     "texto": "El gráfico de dispersión del dashboard tiene el filtro «Solo deportes con priorizados»",
     "fecha": "2026-12-07",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-010",
     "tipo": "ajuste",
     "texto": "Género y Deportistas se unen en una sola pestaña del dashboard: «Deportistas y género»",
     "fecha": "2026-12-07",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-011",
     "tipo": "nuevo",
     "texto": "Medallería: consulta de medallas por deportista, deporte, modalidad y prueba, con el evento, la etiqueta Olímpico y el detalle de cada medalla",
     "fecha": "2026-12-07",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-012",
     "tipo": "nuevo",
     "texto": "Asignaciones: el Comité asigna deportes a metodólogos, en general o por evento, con resumen e historial",
     "fecha": "2026-12-07",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-013",
     "tipo": "nuevo",
     "texto": "Clasificación del ciclo olímpico (priorizado y estratégico) y etiqueta Olímpico: el metodólogo marca desde el perfil y se ve y se filtra en los listados",
     "fecha": "2026-12-07",
     "app": "metodologos",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-014",
     "tipo": "nuevo",
     "texto": "Perfil del deportista con trayectoria en línea de tiempo y bloque de evaluaciones ligadas a evento, prueba y fecha",
     "fecha": "2026-12-07",
     "app": "metodologos",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-015",
     "tipo": "nuevo",
     "texto": "Mis asignaciones y filtro «Mis deportes» en el detalle del evento",
     "fecha": "2026-12-07",
     "app": "metodologos",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-016",
     "tipo": "ajuste",
     "texto": "Asignaciones: el rol Admin ahora la ve en modo consulta, sin editar; un indicador en app.js abre la edición si lo piden",
     "fecha": "2026-12-09",
     "app": "plataforma",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-017",
     "tipo": "nuevo",
     "texto": "Seguimiento de evaluaciones: el Comité y el Admin ven por metodólogo cuántas evaluaciones tienen asignadas, hechas y pendientes, con filtro por evento y deporte",
     "fecha": "2026-12-09",
     "app": "plataforma",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-018",
     "tipo": "nuevo",
     "texto": "El Comité ve la clasificación del ciclo (Priorizado o Estratégico) de cada deportista en la nómina, en Medallería y en los resultados, y puede filtrar por ella",
     "fecha": "2026-12-09",
     "app": "plataforma",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-019",
     "tipo": "nuevo",
     "texto": "Selector «Olímpico / No olímpico / Todos» en Deportes, Nominal y Medallería",
     "fecha": "2026-12-09",
     "app": "plataforma",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-020",
     "tipo": "ajuste",
     "texto": "La etiqueta «Olímpico» de Medallería y el nuevo selector usan el mismo criterio",
     "fecha": "2026-12-09",
     "app": "plataforma",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-021",
     "tipo": "nuevo",
     "texto": "El dashboard abre con «Periodo y eventos» en dos pasos: atajos por año, rango y lista de eventos con casillas",
     "fecha": "2026-12-09",
     "app": "plataforma",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-022",
     "tipo": "nuevo",
     "texto": "Cada gráfica del dashboard tiene debajo un texto visible que explica qué se ve y cómo se calcula",
     "fecha": "2026-12-09",
     "app": "plataforma",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-023",
     "tipo": "nuevo",
     "texto": "Filtros «Olímpico / No olímpico» y de género en Deportes, Efectividad y Deportistas y género",
     "fecha": "2026-12-09",
     "app": "plataforma",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-024",
     "tipo": "nuevo",
     "texto": "Pestaña «Olímpico 2028» con aviso de pendiente del levantamiento de requerimientos",
     "fecha": "2026-12-09",
     "app": "plataforma",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-025",
     "tipo": "ajuste",
     "texto": "«Solo deportes con priorizados» pasa a la barra de filtros de Efectividad",
     "fecha": "2026-12-09",
     "app": "plataforma",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-026",
     "tipo": "nuevo",
     "texto": "Eventos: botón «Nuevo chequeo» y chequeos con etiqueta «No oficial» en tarjetas y tabla",
     "fecha": "2026-12-09",
     "app": "metodologos",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-027",
     "tipo": "nuevo",
     "texto": "Formulario de chequeo o competencia no oficial, con deportistas de «Mis deportes», y detalle de chequeo con registro de resultados no oficiales",
     "fecha": "2026-12-09",
     "app": "metodologos",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-028",
     "tipo": "nuevo",
     "texto": "Enfrentamientos con marcador y ganador también en el detalle de evento de la web",
     "fecha": "2026-12-09",
     "app": "metodologos",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-029",
     "tipo": "nuevo",
     "texto": "Deportistas y género: edad promedio por deporte con el promedio general y la reserva joven marcada (edades de muestra)",
     "fecha": "2026-12-09",
     "app": "plataforma",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-030",
     "tipo": "nuevo",
     "texto": "Efectividad: columna de edad promedio por deporte",
     "fecha": "2026-12-09",
     "app": "plataforma",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-031",
     "tipo": "nuevo",
     "texto": "Deportes: vista «Comparar» con evento contra evento, deporte contra deporte y Colombia contra otros países",
     "fecha": "2026-12-09",
     "app": "plataforma",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-032",
     "tipo": "nuevo",
     "texto": "Deportistas del dashboard: clasificación junto al nombre y filtro por clasificación (Comité y Admin)",
     "fecha": "2026-12-09",
     "app": "plataforma",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-033",
     "tipo": "nuevo",
     "texto": "Deportistas recurrentes: cada nombre lleva a sus resultados en el evento",
     "fecha": "2026-12-09",
     "app": "plataforma",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-034",
     "tipo": "ajuste",
     "texto": "Etiqueta del deporte (Prioritario, Estratégico, En desarrollo) junto al nombre en el mapa de calor y las tablas",
     "fecha": "2026-12-09",
     "app": "plataforma",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-035",
     "tipo": "nuevo",
     "texto": "El listado de eventos suma el selector Olímpico / No olímpico / Todos (regla provisional: más de la mitad de los deportes son olímpicos)",
     "fecha": "2026-12-09",
     "app": "plataforma",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-036",
     "tipo": "nuevo",
     "texto": "Etiqueta provisional del deporte (Prioritario, Estratégico, En desarrollo) en Deportes, Nominal, Medallería y Asignaciones",
     "fecha": "2026-12-09",
     "app": "plataforma",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-037",
     "tipo": "nuevo",
     "texto": "Perfiles de deporte y de delegación dentro de la plataforma, enlazados desde las listas",
     "fecha": "2026-12-09",
     "app": "plataforma",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-038",
     "tipo": "ajuste",
     "texto": "El Admin también ve la clasificación del ciclo, en modo consulta",
     "fecha": "2026-12-09",
     "app": "plataforma",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-039",
     "tipo": "nuevo",
     "texto": "De la nómina a los resultados de un deportista, y del resultado a su fila en Nominal",
     "fecha": "2026-12-09",
     "app": "plataforma",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-040",
     "tipo": "nuevo",
     "texto": "Nominal suma el filtro por prueba",
     "fecha": "2026-12-09",
     "app": "plataforma",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-041",
     "tipo": "nuevo",
     "texto": "Calendario y resultados muestra lo registrado desde la app (muestra) y Seguimiento lo suma a las evaluaciones hechas",
     "fecha": "2026-12-09",
     "app": "plataforma",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-042",
     "tipo": "nuevo",
     "texto": "Perfil del deportista: datos generales (identificación, contacto, documentos y complementaria) y foto de muestra en el avatar",
     "fecha": "2026-12-09",
     "app": "metodologos",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-043",
     "tipo": "nuevo",
     "texto": "Perfil del deportista: pestaña «Progresión» con gráfica de línea (oficial sólida, no oficial punteada), referencias y comparación con otro deportista",
     "fecha": "2026-12-09",
     "app": "metodologos",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-044",
     "tipo": "nuevo",
     "texto": "Perfil del deportista: «Registrar resultado» en modal; la marca aparece en Progresión",
     "fecha": "2026-12-09",
     "app": "metodologos",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-045",
     "tipo": "nuevo",
     "texto": "Menú: «Trayectoria», tablero con filtros de evento, deporte, modalidad y prueba, tendencia del grupo y detalle por deportista",
     "fecha": "2026-12-09",
     "app": "metodologos",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-046",
     "tipo": "ajuste",
     "texto": "Dashboard general: el CSS del panel de filtros, leyendas y comparador usa tokens --naotech-* en vez de colores y medidas sueltas",
     "fecha": "2026-12-09",
     "app": "plataforma",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-047",
     "tipo": "ajuste",
     "texto": "Dashboard general: «Medallistas recurrentes» y las tres vistas de «Comparar» pasan a nwt-datatable, y los badges de constancia a nwt-badge",
     "fecha": "2026-12-09",
     "app": "plataforma",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-048",
     "tipo": "nuevo",
     "texto": "Perfil del deportista: botones «Editar perfil» (datos generales guardados en el navegador) y «Descargar perfil» (Excel)",
     "fecha": "2026-12-15",
     "app": "metodologos",
     "commits": [
      "1035eb1"
     ]
    },
    {
     "id": "CH-049",
     "tipo": "nuevo",
     "texto": "Eventos: «Nuevo chequeo» abre un pop up en la web, con el mismo formulario de la app",
     "fecha": "2026-12-15",
     "app": "metodologos",
     "commits": [
      "1035eb1"
     ]
    },
    {
     "id": "CH-050",
     "tipo": "ajuste",
     "texto": "Enfrentamientos: el registro se ve como marcador (equipo, vs, equipo) con la marca «Ganador» arriba del nombre o «Empate», sin el bloque verde",
     "fecha": "2026-12-15",
     "app": "metodologos",
     "commits": [
      "1035eb1"
     ]
    },
    {
     "id": "CH-051",
     "tipo": "ajuste",
     "texto": "Detalle de evento: sin deportes de conjunto o sin deportes asignados sale un solo aviso, sin la sección Enfrentamientos; estados vacíos del SDK más pequeños y con botón de fondo; menos alto de la lista",
     "fecha": "2026-12-15",
     "app": "metodologos",
     "commits": [
      "1035eb1"
     ]
    },
    {
     "id": "CH-052",
     "tipo": "ajuste",
     "texto": "Perfil del deportista: «Trayectoria deportiva» y «Evaluaciones» van como secciones con título y subtítulo afuera de la tarjeta, ambas en línea de tiempo, y el botón «Ver evaluación» alineado al texto",
     "fecha": "2026-12-15",
     "app": "metodologos",
     "commits": [
      "1035eb1"
     ]
    },
    {
     "id": "CH-053",
     "tipo": "ajuste",
     "texto": "Progresión en la app: las marcas pasan de tabla a tarjetas para que no se corten los nombres de evento; la web conserva la tabla",
     "fecha": "2026-12-15",
     "app": "metodologos",
     "commits": [
      "1035eb1"
     ]
    },
    {
     "id": "CH-054",
     "tipo": "ajuste",
     "texto": "Seguimiento: totales con nwt-stat-card (cifras animadas al filtrar), nombre largo del evento con puntos suspensivos y nwt-tooltip, y columnas reorganizadas",
     "fecha": "2026-12-15",
     "app": "plataforma",
     "commits": [
      "1035eb1"
     ]
    },
    {
     "id": "CH-055",
     "tipo": "ajuste",
     "texto": "Paginado alineado a la derecha en Perfiles, Seguimiento y Medallería",
     "fecha": "2026-12-15",
     "app": "plataforma",
     "commits": [
      "1035eb1"
     ]
    },
    {
     "id": "CH-056",
     "tipo": "ajuste",
     "texto": "Etiqueta «Olímpico» con punto del color del SDK en las listas y en el dashboard",
     "fecha": "2026-12-15",
     "app": "plataforma",
     "commits": [
      "1035eb1"
     ]
    },
    {
     "id": "CH-057",
     "tipo": "arreglo",
     "texto": "Selectores y campos de texto del SDK mostraban doble borde al enfocarse, también dentro del dashboard",
     "fecha": "2026-12-15",
     "app": "plataforma",
     "commits": [
      "1035eb1"
     ]
    },
    {
     "id": "CH-058",
     "tipo": "ajuste",
     "texto": "Colores y medidas sueltos pasan a tokens --naotech-* y a componentes del SDK en lo nuevo de Plataforma y Metodólogos",
     "fecha": "2026-12-15",
     "app": "plataforma",
     "commits": [
      "1035eb1"
     ]
    },
    {
     "id": "CH-059",
     "tipo": "nuevo",
     "texto": "La app móvil de Metodólogos sale también dentro de Plataforma, con selector Web / Móvil / Ambos, y suma la pantalla «Mis asignaciones»",
     "fecha": "2026-12-15",
     "app": "plataforma",
     "commits": [
      "e47e65b"
     ]
    },
    {
     "id": "CH-061",
     "tipo": "nuevo",
     "texto": "15 casos guiados del Metodólogo en la web para el ciclo olímpico (asignaciones, clasificación, perfil, progresión, trayectoria, chequeos y enfrentamientos), la actualización obligatoria y el ingreso sin login",
     "fecha": "2026-12-16",
     "app": "metodologos",
     "commits": [
      "8926cc4"
     ]
    },
    {
     "id": "CH-062",
     "tipo": "ajuste",
     "texto": "Documentación: «Para qué existe» suma los trabajos del Metodólogo, las historias de Comité y Admin pasan de 23 a 53 y la descripción de cada rol dice todo lo que hace",
     "fecha": "2026-12-16",
     "commits": [
      "8926cc4"
     ]
    },
    {
     "id": "CH-063",
     "tipo": "nuevo",
     "texto": "27 casos guiados nuevos de Comité y Admin (30 en total): dashboard, eventos, medallería, registro de medallas, asignaciones por evento e historial y recorridos entre roles, con rol, historias, flujo y resumen",
     "fecha": "2026-12-16",
     "app": "plataforma",
     "commits": [
      "8926cc4"
     ]
    },
    {
     "id": "CH-064",
     "tipo": "ajuste",
     "texto": "Roles: lo que el Comité y el Admin no hacen del trabajo del Metodólogo sale como «No aplica», y los pasos de flujo que ocurren dentro de una pantalla también se pueden abrir",
     "fecha": "2026-12-16",
     "commits": [
      "e07a57a"
     ]
    }
   ]
  },
  {
   "id": "landing",
   "nombre": "Landing",
   "meta": {
    "descripcion": "Sitio público de eventos: calendario, resultados y medallería.",
    "roles": [
     {
      "nombre": "Visitante",
      "desc": "Consulta eventos, medallería y fichas sin iniciar sesión."
     }
    ],
    "trabajos": [
     "Aficionado: saber qué eventos hay y en qué momento están",
     "Aficionado o prensa: seguir lo que se juega hoy",
     "Aficionado: saber quién va ganando",
     "Familiar o aficionado: seguir a una persona o a una delegación",
     "Aficionado: planear ver una prueba",
     "Prensa o analista: llevarse los datos oficiales",
     "Cualquier visitante: avisar de un error"
    ],
    "flujos": [
     "Seguir un evento en curso",
     "Consultar un evento finalizado y su medallería",
     "Planear: un evento próximo, sus sedes y escenarios",
     "Explorar personas: deportistas y delegaciones",
     "Conocer los deportes de un evento y sus pruebas",
     "Buscar y no encontrar: vacíos, enlaces rotos y reportar una novedad"
    ],
    "cifras": {
     "historias": 25,
     "casos": 15,
     "vistas": 27,
     "flujos": 6,
     "capturas": 75,
     "cambios": 20
    },
    "nuevos": [
     "Los datos que la API aún no trae llevan una marca «Supuesto» con lo que falta, y se pueden ocultar con ?supuestos=0",
     "Cada deporte, prueba, ronda, deportista, delegación, escenario, sede y ciudad tiene su ficha, con migas de pan y listados",
     "Toda delegación declarada por un evento tiene ficha; las 11 sin resultados muestran una ficha mínima con sus eventos y «Aún no hay más información»",
     "La ficha del evento enlaza a su medallería, delegaciones y deportistas, y la medallería y toda ficha enlazan de vuelta al evento",
     "Las fichas de deportista, prueba y ronda enlazan a su ronda en Calendario y resultados",
     "La pestaña Deportes pasa a ser una lista de deportes desplegable: al abrir uno se ven sus pruebas agrupadas por género en columnas, con accesos a «Calendario y resultados» y a la ficha del deporte",
     "15 casos guiados que recorren los seis flujos del visitante con clics reales, cada uno con sus historias, su flujo y un resumen",
     "Demo montada en el marco: portada, eventos y medallería pública"
    ]
   },
   "version": "1.0.0",
   "fecha": "2026-12-16",
   "anterior": "0.1.0",
   "repo": "https://github.com/jguzman-naowee/demo-coc-design-landing-platform",
   "cambios": [
    {
     "id": "CH-003",
     "tipo": "ajuste",
     "texto": "Todo nombre en resultados, podios, medallería y deportes lleva a su ficha",
     "fecha": "2026-12-07",
     "commits": [
      "3ee3ebe",
      "f35df87"
     ]
    },
    {
     "id": "CH-004",
     "tipo": "nuevo",
     "texto": "Los datos que la API aún no trae llevan una marca «Supuesto» con lo que falta, y se pueden ocultar con ?supuestos=0",
     "fecha": "2026-12-07",
     "commits": [
      "494060b",
      "f35df87"
     ]
    },
    {
     "id": "CH-006",
     "tipo": "nuevo",
     "texto": "Cada deporte, prueba, ronda, deportista, delegación, escenario, sede y ciudad tiene su ficha, con migas de pan y listados",
     "fecha": "2026-12-07",
     "app": "landing",
     "commits": [
      "494060b",
      "f35df87"
     ]
    },
    {
     "id": "CH-007",
     "tipo": "arreglo",
     "texto": "El texto de los banners principales ya no se encima con el arte ni con el logo de la foto",
     "fecha": "2026-12-09",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-008",
     "tipo": "arreglo",
     "texto": "Los eventos sin foto propia muestran el degradado de marca en el banner, sin el rótulo «EVENTOS» horneado en la imagen",
     "fecha": "2026-12-09",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-009",
     "tipo": "ajuste",
     "texto": "El banner de cada evento crece según su contenido y deja de recortar títulos y etiquetas largos",
     "fecha": "2026-12-09",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-010",
     "tipo": "nuevo",
     "texto": "Toda delegación declarada por un evento tiene ficha; las 11 sin resultados muestran una ficha mínima con sus eventos y «Aún no hay más información»",
     "fecha": "2026-12-09",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-011",
     "tipo": "nuevo",
     "texto": "La ficha del evento enlaza a su medallería, delegaciones y deportistas, y la medallería y toda ficha enlazan de vuelta al evento",
     "fecha": "2026-12-09",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-012",
     "tipo": "nuevo",
     "texto": "Las fichas de deportista, prueba y ronda enlazan a su ronda en Calendario y resultados",
     "fecha": "2026-12-09",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-013",
     "tipo": "arreglo",
     "texto": "«Volver» regresa a la página de la que se venía y el scroll se restaura solo con atrás o adelante, no con un clic nuevo",
     "fecha": "2026-12-09",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-014",
     "tipo": "ajuste",
     "texto": "Menú lateral reorganizado: Inicio, Eventos e «Iniciar sesión» arriba, Comité, Olimpismo y Programas con sus hijos siempre visibles (tres columnas en escritorio), redes y «Reporta novedad» en el pie fijo",
     "fecha": "2026-12-15",
     "app": "landing",
     "commits": [
      "e47e65b"
     ]
    },
    {
     "id": "CH-015",
     "tipo": "ajuste",
     "texto": "«Eventos» del menú lleva al listado de eventos de la propia landing, sin depender del marco, y la cabecera gana sombra al hacer scroll",
     "fecha": "2026-12-15",
     "app": "landing",
     "commits": [
      "e47e65b"
     ]
    },
    {
     "id": "CH-016",
     "tipo": "rompe",
     "texto": "La pestaña Deportes pasa a ser una lista de deportes desplegable: al abrir uno se ven sus pruebas agrupadas por género en columnas, con accesos a «Calendario y resultados» y a la ficha del deporte",
     "fecha": "2026-12-15",
     "app": "landing",
     "commits": [
      "e47e65b"
     ]
    },
    {
     "id": "CH-017",
     "tipo": "ajuste",
     "texto": "Todas las fichas comparten un encabezado nuevo: imagen según el tipo, título solo con el nombre, género, estado y «Nuestro país» como etiquetas, cifras clave en casillas y acciones a la derecha",
     "fecha": "2026-12-15",
     "app": "landing",
     "commits": [
      "e47e65b"
     ]
    },
    {
     "id": "CH-018",
     "tipo": "nuevo",
     "texto": "15 casos guiados que recorren los seis flujos del visitante con clics reales, cada uno con sus historias, su flujo y un resumen",
     "fecha": "2026-12-16",
     "app": "landing",
     "commits": [
      "8926cc4"
     ]
    },
    {
     "id": "CH-019",
     "tipo": "ajuste",
     "texto": "Documentación: 13 historias nuevas (calendario, fichas de ronda, prueba, sede y ciudad, búsqueda, estados vacíos y reintento del reporte), ligadas a flujos y trabajos",
     "fecha": "2026-12-16",
     "commits": [
      "8926cc4"
     ]
    },
    {
     "id": "CH-020",
     "tipo": "ajuste",
     "texto": "Roles: la matriz muestra qué puede el Visitante y qué no, y la tabla de apps explica en qué se diferencia del resto",
     "fecha": "2026-12-16",
     "commits": [
      "e07a57a"
     ]
    },
    {
     "id": "CH-021",
     "tipo": "arreglo",
     "texto": "Los supuestos de Anexos abren su documento; antes daban error",
     "fecha": "2026-12-16",
     "commits": [
      "e07a57a"
     ]
    }
   ]
  },
  {
   "id": "metodologos-app",
   "nombre": "Metodólogos · App",
   "meta": {
    "descripcion": "App móvil del metodólogo: eventos, deportistas y calificación.",
    "roles": [
     {
      "nombre": "Metodólogo",
      "desc": "Ve sus deportes asignados, califica a sus deportistas, registra resultados y enfrentamientos y marca la clasificación del ciclo."
     }
    ],
    "trabajos": [
     "Entrar y encontrar mi evento",
     "Saber a quién me toca",
     "Calificar una prueba",
     "Consultar a un deportista",
     "Seguir su evolución",
     "Clasificar al deportista",
     "Saber qué me asignaron",
     "Registrar un marcador",
     "Enterarme a tiempo"
    ],
    "flujos": [
     "Mi día: entrar y ver qué me toca",
     "Calificar a un deportista de punta a punta",
     "Calificar un equipo y a sus integrantes",
     "Seguir a un deportista: ficha, ciclo, progresión y resultados",
     "Registrar el marcador de un enfrentamiento",
     "Avisos y notificaciones: del celular a la bandeja"
    ],
    "cifras": {
     "historias": 35,
     "casos": 35,
     "vistas": 18,
     "flujos": 6,
     "capturas": 33,
     "cambios": 21
    },
    "nuevos": [
     "Clasificación del ciclo olímpico y etiqueta Olímpico en el perfil, las tarjetas y el filtro de deportistas",
     "Perfil del deportista con trayectoria en línea de tiempo y bloque de evaluaciones",
     "Mis asignaciones (desde Mi perfil) y filtro «Mis deportes» en el detalle del evento",
     "Detalle de evento: sección «Enfrentamientos» en «Deportes de conjunto», con marcador y ganador guardados en un registro compartido con la plataforma",
     "Perfil del deportista: datos generales y foto de muestra",
     "Perfil del deportista: pestaña «Progresión» con gráfica, tabla, referencias y comparación",
     "Perfil del deportista: «Registrar resultado» en hoja inferior; la marca aparece en Progresión",
     "Perfil del deportista: botones «Editar perfil» y «Descargar perfil» (Excel)",
     "Eventos: «Nuevo chequeo» abre un pop up en la web",
     "14 casos guiados nuevos: actualización obligatoria, ciclo olímpico (asignaciones, clasificación, datos generales, trayectoria del grupo y evaluaciones, progresión, registrar resultado y enfrentamientos) y lo que solo existe en la web",
     "Demo montada en el marco: app móvil de Metodólogos con 21 casos guiados",
     "Calificar a cada integrante dentro de la prueba de conjunto; los integrantes heredan las pruebas del equipo",
     "La sesión se conserva hasta cerrar sesión"
    ]
   },
   "version": "0.2.0",
   "fecha": "2026-12-16",
   "anterior": "0.1.0",
   "repo": "https://github.com/jguzman-naowee/demo-coc-design-landing-platform",
   "cambios": [
    {
     "id": "CH-005",
     "tipo": "nuevo",
     "texto": "Clasificación del ciclo olímpico y etiqueta Olímpico en el perfil, las tarjetas y el filtro de deportistas",
     "fecha": "2026-12-07",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-006",
     "tipo": "nuevo",
     "texto": "Perfil del deportista con trayectoria en línea de tiempo y bloque de evaluaciones",
     "fecha": "2026-12-07",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-007",
     "tipo": "nuevo",
     "texto": "Mis asignaciones (desde Mi perfil) y filtro «Mis deportes» en el detalle del evento",
     "fecha": "2026-12-07",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-008",
     "tipo": "nuevo",
     "texto": "Detalle de evento: sección «Enfrentamientos» en «Deportes de conjunto», con marcador y ganador guardados en un registro compartido con la plataforma",
     "fecha": "2026-12-09",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-009",
     "tipo": "nuevo",
     "texto": "Perfil del deportista: datos generales y foto de muestra",
     "fecha": "2026-12-09",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-010",
     "tipo": "nuevo",
     "texto": "Perfil del deportista: pestaña «Progresión» con gráfica, tabla, referencias y comparación",
     "fecha": "2026-12-09",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-011",
     "tipo": "nuevo",
     "texto": "Perfil del deportista: «Registrar resultado» en hoja inferior; la marca aparece en Progresión",
     "fecha": "2026-12-09",
     "commits": [
      "ab93e46"
     ]
    },
    {
     "id": "CH-012",
     "tipo": "nuevo",
     "texto": "Perfil del deportista: botones «Editar perfil» y «Descargar perfil» (Excel)",
     "fecha": "2026-12-15",
     "commits": [
      "1035eb1"
     ]
    },
    {
     "id": "CH-013",
     "tipo": "nuevo",
     "texto": "Eventos: «Nuevo chequeo» abre un pop up en la web",
     "fecha": "2026-12-15",
     "commits": [
      "1035eb1"
     ]
    },
    {
     "id": "CH-014",
     "tipo": "ajuste",
     "texto": "Enfrentamientos: marcador con «Ganador» arriba del nombre o «Empate», sin el bloque verde",
     "fecha": "2026-12-15",
     "commits": [
      "1035eb1"
     ]
    },
    {
     "id": "CH-015",
     "tipo": "ajuste",
     "texto": "Detalle de evento: un solo aviso cuando no hay deportes de conjunto o asignados; estados vacíos del SDK más pequeños",
     "fecha": "2026-12-15",
     "commits": [
      "1035eb1"
     ]
    },
    {
     "id": "CH-016",
     "tipo": "ajuste",
     "texto": "Perfil del deportista: «Trayectoria deportiva» y «Evaluaciones» como secciones con línea de tiempo y botón «Ver evaluación» alineado",
     "fecha": "2026-12-15",
     "commits": [
      "1035eb1"
     ]
    },
    {
     "id": "CH-017",
     "tipo": "ajuste",
     "texto": "Progresión: marcas en tarjetas en la app, sin nombres cortados",
     "fecha": "2026-12-15",
     "commits": [
      "1035eb1"
     ]
    },
    {
     "id": "CH-018",
     "tipo": "arreglo",
     "texto": "Selectores y campos de texto sin doble borde al enfocarse",
     "fecha": "2026-12-15",
     "commits": [
      "1035eb1"
     ]
    },
    {
     "id": "CH-020",
     "tipo": "ajuste",
     "texto": "Documentación: historia de la actualización obligatoria; la trayectoria del grupo y las funciones solo web quedan ligadas a sus pantallas y trabajos",
     "fecha": "2026-12-16",
     "commits": [
      "8926cc4"
     ]
    },
    {
     "id": "CH-021",
     "tipo": "nuevo",
     "texto": "14 casos guiados nuevos: actualización obligatoria, ciclo olímpico (asignaciones, clasificación, datos generales, trayectoria del grupo y evaluaciones, progresión, registrar resultado y enfrentamientos) y lo que solo existe en la web",
     "fecha": "2026-12-16",
     "app": "metodologos",
     "commits": [
      "8926cc4"
     ]
    },
    {
     "id": "CH-022",
     "tipo": "ajuste",
     "texto": "Roles: la matriz muestra qué hace el Metodólogo en el celular y, en gris, lo que solo está en la web",
     "fecha": "2026-12-16",
     "commits": [
      "e07a57a"
     ]
    }
   ]
  }
 ]
};
