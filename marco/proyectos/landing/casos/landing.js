/* Casos guiados del Landing. Cada caso arranca en la portada y recorre el sitio pulsando enlaces reales.
   Los pasos con «url» solo se usan como primer paso, para fijar un escenario o un enlace roto. */
window.CASOS = [
  { id: "1", rol: "visitante", hu: ["HU-01", "HU-05", "HU-11"], flujo: "seguir-evento",
    titulo: "Portada y eventos del ciclo", plataforma: "web",
    resumen: "De la portada al evento en curso y su menú lateral, sin iniciar sesión.",
    steps: [
      { t: "goto", body: "Empezamos en la portada pública, sin iniciar sesión." },
      { t: "note", sel: "#lp-hero", body: "El carrusel destaca los eventos en curso y los próximos." },
      { t: "note", sel: "#lp-events-box", body: "Eventos agrupados por estado: Todos, En curso y Próximamente, cada pestaña con su número." },
      { t: "click", sel: "#lp-h-t-live", body: "Elegimos «En curso»: quedan solo los eventos que se juegan hoy." },
      { t: "click", sel: "#lp-h-p .ec__go[href=\"#/eventos/jja-2026\"]", body: "Abrimos el evento de Barranquilla." },
      { t: "note", sel: ".lp-ctd", body: "El banner trae el contador del evento: Día N de M." },
      { t: "note", sel: ".lp-tabnav", body: "Solo hay pestañas con datos; en un evento en curso, Calendario y resultados va segunda." },
      { t: "click", sel: "#lp-menu", body: "Abrimos el menú lateral." },
      { t: "note", sel: ".lp-drawer__nav", body: "Inicio y Eventos llevan a páginas del sitio." },
      { t: "click", sel: "#lp-menu-x", body: "Cerramos el menú." }
    ], falta: "«Iniciar sesión» y los enlaces de Comité, Olimpismo y Programas son de muestra: aún no llevan a ningún lado." },

  { id: "2", rol: "visitante", hu: ["HU-02", "HU-05", "HU-20"], flujo: "evento-finalizado",
    titulo: "Medallería de un evento finalizado", plataforma: "web",
    resumen: "De «Eventos anteriores» a la medallería: podio, corte por deporte y detalle de un país.",
    steps: [
      { t: "goto", body: "Empezamos en la portada pública." },
      { t: "note", sel: ".lp-past", body: "«Eventos anteriores» lista los últimos eventos terminados." },
      { t: "click", sel: ".lp-past__a[href=\"#/eventos/copa-coc-cali-2026\"]", body: "Pulsamos «Ver resultados» de la Copa de Cali." },
      { t: "note", sel: "#lp-info .lp-facts__card", body: "La ficha dice «Finalizado» y no lleva contador." },
      { t: "click", sel: ".lp-tabnav__strip a[href*=\"tab=medalleria\"]", body: "En un evento finalizado la Medallería va segunda." },
      { t: "note", sel: ".lp-pod", body: "Arriba, el podio con los tres primeros." },
      { t: "note", sel: ".lp-mt-tb", body: "Solo consulta: sin registro de medallas." },
      { t: "click", sel: "[data-modo=\"deporte\"]", body: "«Por deporte» recalcula la tabla para un solo deporte." },
      { t: "note", sel: "#lp-med-dep", body: "El selector lista solo los deportes que ya tienen medallas." },
      { t: "click", sel: "[data-modo=\"general\"]", body: "Volvemos al corte General." },
      { t: "click", sel: ".lp-mrow--x [data-exp]", body: "La flecha de la fila abre las medallas de ese país por deporte." },
      { t: "note", sel: ".lp-mdet", body: "El desglose aparece bajo la fila del país." }
    ], falta: "El recorrido no puede elegir otro deporte en el selector: lo muestra, no lo cambia." },

  { id: "3", rol: "visitante", hu: ["HU-02", "HU-03"], flujo: "evento-finalizado",
    titulo: "Del medallero al deportista", plataforma: "web",
    resumen: "Del medallero de un evento a la delegación, la deportista y su prueba.",
    steps: [
      { t: "goto", body: "Empezamos en la portada pública." },
      { t: "click", sel: "#lp-events-box .ec__go[href=\"#/eventos/suramericanos-sante-fe-2026\"]", body: "Abrimos los Juegos Suramericanos Santa Fe 2026." },
      { t: "click", sel: ".lp-tabnav__strip a[href*=\"tab=medalleria\"]", body: "Pasamos a la Medallería." },
      { t: "note", sel: ".lp-mrow a", body: "Cada país del medallero es un enlace a su delegación." },
      { t: "click", sel: ".lp-mrow a[href$=\"/delegaciones/pais-co\"]", body: "Abrimos la delegación de Colombia." },
      { t: "note", sel: ".lpx-facts", body: "Ficha de la delegación: puesto, medallas, destacados y deportistas." },
      { t: "click", sel: "[data-tbl=\"dest\"] a[href*=\"/deportistas/\"]", body: "De un resultado destacado pasamos a la deportista." },
      { t: "note", sel: "[data-tbl=\"res\"]", body: "Ficha del deportista: sus rondas con puesto, marca y medalla." },
      { t: "click", sel: "[data-tbl=\"res\"] a[href*=\"/pruebas/\"]", body: "Cada ronda lleva a su prueba." },
      { t: "note", sel: ".lpx-facts", body: "La prueba reúne deporte, rondas, fecha y escenario, y lista a sus medallistas." }
    ], falta: "Identificador de deportista, foto, edad y club (pedido a dev n.º 1). Medallero por país parcial: 8 de 14 jornadas (n.º 6)." },

  { id: "4", rol: "visitante", hu: ["HU-04", "HU-11", "HU-18", "HU-19"], flujo: "planear-evento",
    titulo: "¿Dónde se juega? De la ronda a la ciudad", plataforma: "web",
    resumen: "De una ronda programada a su escenario, y de las sedes del evento a la ciudad.",
    steps: [
      { t: "goto", body: "Empezamos en la portada pública." },
      { t: "click", sel: "#lp-events-box .ec__go[href=\"#/eventos/jja-2026\"]", body: "Abrimos un evento en curso." },
      { t: "click", sel: ".lp-tabnav__strip a[href*=\"tab=calendario-resultados\"]", body: "Pasamos a Calendario y resultados." },
      { t: "click", sel: ".lp-gb", body: "Abrimos el primer deporte de la jornada de hoy." },
      { t: "note", sel: ".lp-rr-pend .lp-sub", body: "La ronda y el escenario de cada prueba son enlaces." },
      { t: "click", sel: ".lp-rr-pend .lp-sub a[href*=\"/escenarios/\"]", body: "Abrimos el escenario." },
      { t: "note", sel: "[data-tbl=\"prog\"]", body: "El escenario trae su programa: cada ronda con fecha, hora y estado." },
      { t: "click", sel: "[data-volver]", body: "«Volver» regresa al calendario." },
      { t: "click", sel: ".lp-tabnav__strip a[href*=\"tab=sedes\"]", body: "Pasamos a la pestaña Sedes." },
      { t: "click", sel: ".lp-sd-b a.lpx", body: "El nombre de la sede es un enlace." },
      { t: "note", sel: ".lpx-facts", body: "La sede muestra su ciudad, cuántos escenarios y deportes tiene." },
      { t: "click", sel: ".lpx-fact a[href*=\"/ciudades/\"]", body: "La ciudad es un enlace." },
      { t: "note", sel: "[data-tbl=\"evs\"]", body: "La ciudad reúne los eventos que alberga con sus fechas, estado y sedes." }
    ], falta: "Catálogo de sedes con escenarios, dirección y coordenadas (pedido a dev n.º 3); la ciudad como entidad (n.º 7)." },

  { id: "5", rol: "visitante", hu: ["HU-03", "HU-06", "HU-11", "HU-13", "HU-15", "HU-16"], flujo: "seguir-evento",
    titulo: "Calendario: de una jornada pasada al resultado y la ronda", plataforma: "web",
    resumen: "Elegir un día jugado, abrir el resultado completo y seguir a la ronda, la deportista y la prueba.",
    steps: [
      { t: "goto", body: "Empezamos en la portada pública." },
      { t: "click", sel: "#lp-events-box .ec__go[href=\"#/eventos/jja-2026\"]", body: "Abrimos un evento en curso." },
      { t: "click", sel: ".lp-tabnav__strip a[href*=\"tab=calendario-resultados\"]", body: "Pasamos a Calendario y resultados: abre en la jornada de hoy." },
      { t: "note", sel: ".lp-mini", body: "La tira de jornadas marca cada día como Pasada, Hoy o los días que faltan." },
      { t: "note", sel: ".lp-fl", body: "Los filtros Deporte, Prueba, Género y Ronda se ajustan a lo que existe." },
      { t: "click", sel: "[data-dia=\"2026-09-10\"]", body: "Elegimos el 10 de septiembre, una jornada ya jugada." },
      { t: "click", sel: "[data-g=\"2026-09-10|atletismo\"]", body: "Abrimos el deporte Atletismo." },
      { t: "click", sel: "[data-p=\"atletismo-0\"]", body: "Abrimos la prueba: muestra su podio." },
      { t: "click", sel: "[data-ver=\"atletismo-0\"]", body: "«Ver resultado completo» abre una ventana con la tabla entera." },
      { t: "click", sel: ".lp-mdl a[href$=\"/atletismo-0\"]", body: "El nombre de la ronda lleva a su ficha." },
      { t: "click", sel: "[data-tbl=\"filas\"] a[href*=\"/deportistas/\"]", body: "En la tabla de la ronda, cada nombre es un enlace." },
      { t: "note", sel: ".lpx-facts", body: "La ficha de la deportista trae medallas, mejor puesto y rondas disputadas." },
      { t: "click", sel: "[data-volver]", body: "«Volver» regresa a la ronda." },
      { t: "click", sel: ".lpx-sub a", body: "El subtítulo de la ronda lleva a la prueba completa." }
    ], falta: "Los filtros son listas desplegables: el recorrido los muestra pero no elige una opción." },

  { id: "6", rol: "visitante", hu: ["HU-05", "HU-09"], flujo: "evento-finalizado",
    titulo: "Boletines técnicos de un evento", plataforma: "web",
    resumen: "Encontrar el boletín de cada jornada en PDF y CSV.",
    steps: [
      { t: "goto", body: "Empezamos en la portada pública." },
      { t: "click", sel: ".lp-past__a[href=\"#/eventos/copa-coc-cali-2026\"]", body: "Abrimos la Copa de Cali desde «Eventos anteriores»." },
      { t: "click", sel: ".lp-tabnav__strip a[href*=\"tab=boletines\"]", body: "La pestaña Boletines técnicos solo existe si hay jornadas cerradas." },
      { t: "note", sel: ".lp-bol-l", body: "Un boletín por jornada, con su fecha y el número de pruebas." },
      { t: "note", sel: "[data-bol-pdf]", body: "«Ver PDF» abre el boletín en una pestaña nueva." },
      { t: "note", sel: "[data-bol-csv]", body: "«Descargar CSV» baja el archivo de la jornada." }
    ], falta: "El recorrido no abre el PDF ni baja el CSV: solo los señala." },

  { id: "7", rol: "visitante", hu: ["HU-01", "HU-05", "HU-16", "HU-18", "HU-19"], flujo: "planear-evento",
    titulo: "Planear: de la ciudad a un evento próximo, su sede y su escenario", plataforma: "web",
    resumen: "Llegar a un evento próximo por su ciudad y ver sus sedes, escenarios y rondas por programar.",
    steps: [
      { t: "goto", body: "Empezamos en la portada pública." },
      { t: "click", sel: "#lp-h-t-soon", body: "Elegimos «Próximamente»." },
      { t: "note", sel: "#lp-h-p .ec--off", body: "La tarjeta de un evento próximo se ve, pero no abre nada." },
      { t: "click", sel: "#lp-h-t-todos", body: "Volvemos a «Todos»." },
      { t: "click", sel: "#lp-events-box .ec__go[href=\"#/eventos/jja-2026\"]", body: "Abrimos un evento en Barranquilla." },
      { t: "click", sel: "#lp-info a.lpx[href=\"#/ciudades/barranquilla\"]", body: "El dato «Lugar» es un enlace a la ciudad." },
      { t: "note", sel: "[data-tbl=\"evs\"]", body: "La ciudad reúne los eventos que pasan en ella, también el próximo." },
      { t: "click", sel: "[data-tbl=\"evs\"] a[href=\"#/eventos/intercolegiados-2026\"]", body: "Abrimos el evento próximo." },
      { t: "note", sel: ".lp-ctd", body: "El banner cuenta los días que faltan." },
      { t: "click", sel: ".lp-tabnav__strip a[href*=\"tab=sedes\"]", body: "Pasamos a Sedes." },
      { t: "click", sel: ".lp-sd-b a.lpx", body: "Abrimos la primera sede." },
      { t: "click", sel: "[data-tbl=\"esc\"] a", body: "Abrimos su escenario." },
      { t: "click", sel: "[data-tbl=\"prog\"] a[href$=\"/taekwondo-39\"]", body: "Abrimos una ronda del programa." },
      { t: "note", sel: ".lpx-facts", body: "Fecha, escenario y «Por confirmar» donde la hora aún no existe." }
    ], falta: "Sedes y escenarios de los eventos de muestra son ilustrativos (Supuestos P-03 y P-07). La hora de las rondas sigue «Por confirmar»." },

  { id: "8", rol: "visitante", hu: ["HU-03", "HU-08", "HU-22"], flujo: "explorar-personas",
    titulo: "Encontrar a un deportista y llegar a su delegación", plataforma: "web",
    resumen: "De la lista de deportistas a una ficha, su delegación y la lista ya filtrada.",
    steps: [
      { t: "goto", body: "Empezamos en la portada pública." },
      { t: "click", sel: "#lp-events-box .ec__go[href=\"#/eventos/jja-2026\"]", body: "Abrimos un evento en curso." },
      { t: "click", sel: ".lp-tabnav__strip a[href*=\"tab=deportistas\"]", body: "Pasamos a Deportistas." },
      { t: "note", sel: ".lpx-filtros", body: "Buscador por nombre y filtros de Deporte y Delegación." },
      { t: "note", sel: "#lpx-cnt", body: "El contador dice cuántas personas quedan con los filtros." },
      { t: "click", sel: "[data-tbl=\"lista\"] a", body: "Abrimos la ficha de la primera persona." },
      { t: "note", sel: ".lpx-facts", body: "Medallas, mejor puesto, rondas disputadas, delegación y deportes." },
      { t: "click", sel: ".lpx-fact a.lpx-del", body: "El dato «Delegación» lleva al país." },
      { t: "click", sel: ".lpx-acts a.lpx-act", body: "«Deportistas» regresa a la lista con la delegación ya elegida." },
      { t: "note", sel: "#lpx-cnt", body: "La lista quedó reducida a esa delegación." }
    ], falta: "El recorrido no puede escribir en el buscador ni elegir en las listas: la búsqueda y la combinación de filtros se muestran sin ejecutar." },

  { id: "9", rol: "visitante", hu: ["HU-08", "HU-21"], flujo: "explorar-personas",
    titulo: "Delegaciones de un evento próximo y un país sin resultados", plataforma: "web",
    resumen: "Ver los países declarados de un evento que aún no empieza y la ficha mínima de uno.",
    steps: [
      { t: "goto", body: "Empezamos en la portada pública." },
      { t: "click", sel: "#lp-events-box .ec__go[href=\"#/eventos/jja-2026\"]", body: "Abrimos un evento en curso." },
      { t: "click", sel: "#lp-info a.lpx[href=\"#/ciudades/barranquilla\"]", body: "Vamos a su ciudad, donde se llega al evento próximo." },
      { t: "click", sel: "[data-tbl=\"evs\"] a[href=\"#/eventos/intercolegiados-2026\"]", body: "Abrimos el evento próximo." },
      { t: "click", sel: ".lp-tabnav__strip a[href*=\"tab=delegaciones\"]", body: "Pasamos a Delegaciones." },
      { t: "note", sel: "[data-tbl=\"dels\"]", body: "Los países declarados sin resultados salen con «—» en puesto y medallas." },
      { t: "click", sel: "[data-tbl=\"dels\"] a[href$=\"/delegaciones/pais-cl\"]", body: "Abrimos un país sin resultados." },
      { t: "note", sel: ".lpx-tags", body: "La ficha mínima dice «Sin resultados todavía»." },
      { t: "note", sel: ".lpx-sec", body: "Lista los eventos donde aparece el país." }
    ], falta: "De los países declarados solo se sabe el nombre y los eventos donde aparecen." },

  { id: "10", rol: "visitante", hu: ["HU-07", "HU-16", "HU-17", "HU-18", "HU-24"], flujo: "deportes-pruebas",
    titulo: "De la lista de deportes a la prueba, la ronda y el escenario", plataforma: "web",
    resumen: "Abrir un deporte y bajar a su ficha, una prueba, una ronda y su escenario.",
    steps: [
      { t: "goto", body: "Empezamos en la portada pública." },
      { t: "click", sel: "#lp-events-box .ec__go[href=\"#/eventos/jja-2026\"]", body: "Abrimos un evento en curso." },
      { t: "click", sel: ".lp-tabnav__strip a[href*=\"tab=deportes\"]", body: "Pasamos a Deportes." },
      { t: "note", sel: "#lp-qd", body: "Cada deporte se abre como acordeón; arriba hay un buscador por nombre." },
      { t: "click", sel: "[data-tg=\"atletismo\"]", body: "Abrimos Atletismo: solo hay un deporte abierto a la vez." },
      { t: "note", sel: ".lp-ac-cols", body: "Sus pruebas, en columnas por género." },
      { t: "click", sel: "a.lp-ac-btn[href*=\"/deportes/atletismo\"]", body: "«Ficha del deporte» reúne todo el deporte en una página." },
      { t: "note", sel: ".lpx-facts", body: "Pruebas, rondas, delegaciones y medallas de Colombia." },
      { t: "click", sel: "[data-tbl=\"pruebas\"] a", body: "Abrimos la primera prueba." },
      { t: "click", sel: "[data-tbl=\"rondas\"] a", body: "Abrimos su primera ronda." },
      { t: "click", sel: ".lpx-fact a[href*=\"/escenarios/\"]", body: "El escenario de la ronda es un enlace." },
      { t: "note", sel: "[data-tbl=\"prog\"]", body: "El escenario trae su programa completo." }
    ], falta: "El recorrido no puede escribir en el buscador de deportes: «Ningún deporte coincide» se ve solo a mano." },

  { id: "11", rol: "visitante", hu: ["HU-06", "HU-07", "HU-13", "HU-14"], flujo: "deportes-pruebas",
    titulo: "Calendario de un deporte y jornada sin pruebas", plataforma: "web",
    resumen: "Pasar de un deporte a su calendario filtrado y ver qué dice un día en que no compite.",
    steps: [
      { t: "goto", body: "Empezamos en la portada pública." },
      { t: "click", sel: "#lp-events-box .ec__go[href=\"#/eventos/jja-2026\"]", body: "Abrimos un evento en curso." },
      { t: "click", sel: ".lp-tabnav__strip a[href*=\"tab=deportes\"]", body: "Pasamos a Deportes." },
      { t: "click", sel: "[data-tg=\"judo\"]", body: "Abrimos Judo." },
      { t: "click", sel: "a.lp-ac-btn[href*=\"tab=calendario-resultados\"]", body: "«Calendario y resultados» lleva al calendario ya filtrado por Judo." },
      { t: "note", sel: ".lp-fl", body: "El filtro Deporte ya viene en Judo." },
      { t: "click", sel: "[data-dia=\"2026-09-14\"]", body: "Elegimos el 14 de septiembre, un día sin Judo." },
      { t: "note", sel: ".lp-empty", body: "El calendario lo dice: «Colombia no compite este día»." },
      { t: "click", sel: "[data-fl-limpiar]", body: "«Limpiar filtros» devuelve las pruebas de esa jornada." },
      { t: "note", sel: ".lp-day", body: "Ahora la jornada muestra los deportes que sí compiten ese día." }
    ], falta: "Los filtros son listas desplegables: el recorrido los muestra pero no elige una opción." },

  { id: "12", rol: "visitante", hu: ["HU-01", "HU-23"], flujo: "buscar-sin-resultado",
    titulo: "Cuando hoy no se juega nada", plataforma: "web",
    resumen: "Qué ve la persona en la portada y en el listado si no hay eventos en curso.",
    steps: [
      { t: "goto", url: "../../../landing/index.html?hoy=2026-10-05#/", body: "Escenario «Sin eventos en curso»: hoy es el 5 de octubre y ningún evento se juega." },
      { t: "click", sel: "#lp-h-t-live", body: "Elegimos «En curso»." },
      { t: "note", sel: "#lp-h-p .lp-nada", body: "El texto explica por qué está vacío y cuándo empieza el próximo evento." },
      { t: "click", sel: "#lp-h-p [data-go-tab=\"soon\"]", body: "«Ver próximos eventos» cambia a Próximamente." },
      { t: "note", sel: "#lp-h-p .ec--off", body: "Las tarjetas se ven, pero no se pueden abrir." },
      { t: "click", sel: ".lp-more a.lp-cta", body: "«Ver todos los eventos» abre el listado completo." },
      { t: "click", sel: "#lp-l-t-en-competencia", body: "Elegimos «En curso» en el listado." },
      { t: "note", sel: "#lp-l-p .lp-nada", body: "Mismo mensaje, con dos salidas." },
      { t: "click", sel: "#lp-l-p [data-go-tab=\"proximos\"]", body: "«Ver próximos eventos» cambia a Próximamente." },
      { t: "note", sel: "#lp-l-p .lp-cards", body: "Las tarjetas de eventos próximos, sin enlace." }
    ], falta: "La fecha simulada la fija el primer paso; en el marco también se cambia con el escenario «Sin eventos en curso»." },

  { id: "13", rol: "visitante", hu: ["HU-08", "HU-10", "HU-12"], flujo: "buscar-sin-resultado",
    titulo: "Una ficha que no existe y reportar una novedad", plataforma: "web",
    resumen: "Qué pasa con un enlace de ficha roto y cómo reportar el problema.",
    steps: [
      { t: "goto", url: "../../../landing/index.html#/eventos/jja-2026/deportistas/no-existe", body: "Empezamos en el enlace roto de un deportista que no existe." },
      { t: "note", sel: ".lpx-nf", body: "La página dice qué no se encontró y ofrece un botón al listado." },
      { t: "click", sel: ".lpx-nf a.lp-cta", body: "«Ver todos los deportistas» lleva a la lista completa." },
      { t: "note", sel: ".lpx-filtros", body: "Aquí sí se puede buscar a la persona." },
      { t: "click", sel: ".lp-footer [data-support]", body: "«Reporta novedad» está en el pie de todas las páginas." },
      { t: "note", sel: "#lp-form", body: "Nombre, correo y «¿Qué pasó?» son obligatorios; la captura es opcional." },
      { t: "click", sel: "#lp-send", body: "Enviamos sin completar nada." },
      { t: "note", sel: "#lp-form .lp-field.is-bad", body: "El error aparece junto al campo y el foco va al primero." },
      { t: "click", sel: "#lp-support .lp-dlg__x", body: "Cerramos la ventana." }
    ], falta: "El recorrido no puede escribir en el formulario: el envío fallido, el límite de envíos y la confirmación con número de caso quedan sin mostrar." },

  { id: "14", rol: "visitante", hu: ["HU-12"], flujo: "buscar-sin-resultado",
    titulo: "Un evento que no existe", plataforma: "web",
    resumen: "Qué dice el sitio ante un enlace de evento roto y cómo vuelve a Eventos.",
    steps: [
      { t: "goto", url: "../../../landing/index.html#/eventos/no-existe", body: "Empezamos en el enlace de un evento que no existe." },
      { t: "note", sel: ".lp-void", body: "«No encontramos este evento», con una explicación breve." },
      { t: "click", sel: ".lp-void a.lp-cta", body: "«Volver a eventos» lleva al listado." },
      { t: "note", sel: "#lp-list-box", body: "El listado abre en En curso; si no hay, en Próximamente." }
    ], falta: "" },
  { id: "15", rol: "visitante", hu: ["HU-10", "HU-25"], flujo: "buscar-sin-resultado", plataforma: "web",
    titulo: "Reportar una novedad cuando el envío falla",
    resumen: "Qué ve el visitante si su reporte no sale: el botón pasa a «Reintentar» y lo escrito se conserva.",
    steps: [
      { t: "goto", body: "Empezamos en la portada." },
      { t: "click", sel: ".lp-footer [data-support]", body: "«Reporta novedad» está en el pie de todas las páginas." },
      { t: "note", sel: "#lp-form", body: "Nombre, correo y «¿Qué pasó?» son obligatorios; la captura es opcional." },
      { t: "note", sel: "#lp-send", body: "Al enviar, el botón dice «Enviando…» y no se puede pulsar otra vez. Si falla, pasa a «Reintentar» y el mensaje explica qué pasó, sin borrar lo escrito." },
      { t: "note", sel: "#lp-send", body: "Sin servidor, la demo simula los tres casos: el primer envío falla, el segundo dice «Has enviado demasiadas solicitudes» y el tercero confirma con número de caso." },
      { t: "click", sel: "#lp-support .lp-dlg__x", body: "Cerramos la ventana." }
    ], falta: "El recorrido no puede escribir en el formulario, así que el envío fallido, el límite y la confirmación se describen pero no se muestran." }
];
