/* Generado por metodologos/scripts/generar-casos-marco.cjs (casos.js + casos-web.js); los pasos «aviso» pasan a ?aviso= en el goto. */
window.CASOS = [
  {
    "id": "1.2",
    "plataforma": "web",
    "titulo": "Filtrar eventos por estado",
    "falta": "La búsqueda por texto no se puede escribir desde un caso; funciona al teclear en la app.",
    "steps": [
      {
        "t": "goto",
        "url": "../../../metodologos/web.html?sesion=1#/eventos",
        "body": "Empezamos en el inicio, con la sesión ya iniciada."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"eventos-filtro-estado\"]",
        "body": "El filtro «Estado» está a la vista, junto al buscador."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"estado-opcion-finalizado\"]",
        "body": "Elegimos «Finalizado»."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"eventos-lista\"]",
        "body": "Solo quedan los eventos finalizados, con su aviso de plazo de edición."
      }
    ],
    "rol": "metodologo",
    "hu": [
      "1.2"
    ],
    "resumen": "Buscar mis eventos por nombre y filtrarlos por estado.",
    "flujo": "metodologo-mi-dia"
  },
  {
    "id": "1.3",
    "plataforma": "web",
    "titulo": "Abrir «Conoce más»",
    "falta": "«Visítanos» abre la landing en la app real; aquí solo avisa.",
    "steps": [
      {
        "t": "goto",
        "url": "../../../metodologos/web.html?sesion=1#/eventos",
        "body": "Empezamos en el inicio, con la sesión ya iniciada."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"appbar-menu\"]",
        "body": "Pulsamos el menú."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"conoce-mas-visitanos\"]",
        "body": "El panel «Conoce más» entra por la derecha."
      }
    ],
    "rol": "metodologo",
    "hu": [
      "1.3"
    ],
    "resumen": "Abrir el menú «Conoce más» de la barra superior.",
    "flujo": "metodologo-mi-dia"
  },
  {
    "id": "2.1",
    "plataforma": "web",
    "titulo": "Abrir un evento y filtrar deportistas",
    "falta": "La búsqueda por nombre no se puede escribir desde un caso; el filtro por deporte tampoco se recorre aquí.",
    "steps": [
      {
        "t": "goto",
        "url": "../../../metodologos/web.html?sesion=1#/eventos",
        "body": "Empezamos en el inicio, con la sesión ya iniciada."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-card-e1\"]",
        "body": "Abrimos el evento en curso."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"evento-deportes-calificar\"]",
        "body": "Arriba, una fila resume los deportes que el metodólogo debe calificar en este evento: cuántos son y cuáles."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"evento-tabla\"]",
        "body": "Esta es la tabla de deportistas inscritos."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-tabla-estado\"]",
        "body": "Abrimos el filtro «Estado» de la tabla."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-tabla-op-calificado\"]",
        "body": "Elegimos «Calificado»: el filtro se aplica al instante."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"evento-contador\"]",
        "body": "El contador muestra cuántos deportistas quedan."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"evento-tabla\"]",
        "body": "Solo quedan los deportistas ya calificados."
      }
    ],
    "rol": "metodologo",
    "hu": [
      "2.1"
    ],
    "resumen": "Abrir un evento y filtrar a sus deportistas por deporte, estado, género o clasificación.",
    "flujo": "metodologo-mi-dia"
  },
  {
    "id": "2.2",
    "plataforma": "web",
    "titulo": "Limpiar los filtros de deportistas",
    "falta": "La lista desplegable de deporte no se recorre aquí.",
    "steps": [
      {
        "t": "goto",
        "url": "../../../metodologos/web.html?sesion=1#/eventos",
        "body": "Empezamos en el inicio, con la sesión ya iniciada."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-card-e1\"]",
        "body": "Abrimos el evento en curso."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-tabla-estado\"]",
        "body": "Abrimos el filtro «Estado»."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-tabla-op-sincalificacion\"]",
        "body": "Elegimos «Sin calificación»."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"evento-tabla\"]",
        "body": "La tabla se reduce a los deportistas pendientes de calificar."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-tabla-estado\"]",
        "body": "Volvemos a abrir el filtro: el estado elegido sigue marcado."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-tabla-op-todos\"]",
        "body": "«Todos» quita el filtro."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"evento-tabla\"]",
        "body": "La tabla vuelve a mostrar todos los deportistas."
      }
    ],
    "rol": "metodologo",
    "hu": [
      "2.2"
    ],
    "resumen": "Quitar todos los filtros de una vez.",
    "flujo": "metodologo-mi-dia"
  },
  {
    "id": "2.3",
    "plataforma": "web",
    "titulo": "Deportes individuales y de conjunto",
    "falta": "La búsqueda por nombre no se puede escribir desde un caso.",
    "steps": [
      {
        "t": "goto",
        "url": "../../../metodologos/web.html?sesion=1#/eventos",
        "body": "Empezamos en el inicio, con la sesión ya iniciada."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-card-e1\"]",
        "body": "Abrimos el evento en curso."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"evento-tabs\"]",
        "body": "El evento separa los deportes en dos pestañas."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"evento-tabla\"]",
        "body": "«Deportes individuales»: una fila por deportista."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-tab-conjunto\"]",
        "body": "Pasamos a «Deportes de conjunto»."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"evento-tabla\"]",
        "body": "Aquí cada fila es un equipo."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-tab-individuales\"]",
        "body": "Volvemos a los individuales."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"evento-tabla\"]",
        "body": "Se listan de nuevo los deportistas."
      }
    ],
    "rol": "metodologo",
    "hu": [
      "2.3"
    ],
    "resumen": "Ver por separado los deportes individuales y los de conjunto.",
    "flujo": "metodologo-mi-dia"
  },
  {
    "id": "2.4",
    "plataforma": "web",
    "titulo": "Ver los deportes a calificar",
    "falta": "La ventana es informativa: no se puede filtrar ni elegir un deporte desde ahí.",
    "steps": [
      {
        "t": "goto",
        "url": "../../../metodologos/web.html?sesion=1#/eventos",
        "body": "Empezamos en el inicio, con la sesión ya iniciada."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-card-e1\"]",
        "body": "Abrimos el evento en curso."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-deportes-calificar\"]",
        "body": "Pulsamos la fila de deportes a calificar."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"deportes-sheet-lista\"]",
        "body": "Se abre la ventana con todos los deportes asignados."
      }
    ],
    "rol": "metodologo",
    "hu": [
      "2.4"
    ],
    "resumen": "Ver cuáles deportes tengo para calificar en un evento.",
    "flujo": "metodologo-mi-dia"
  },
  {
    "id": "2.5",
    "plataforma": "web",
    "titulo": "Ver mis atletas en un evento programado",
    "falta": "Solo se recorre el evento programado de Dakar; los datos de atletas y equipos son de muestra.",
    "steps": [
      {
        "t": "goto",
        "url": "../../../metodologos/web.html?sesion=1#/eventos",
        "body": "Caso: al metodólogo le salían 0 atletas en un evento programado aunque tuviera boxeo, lucha y esgrima asignados. Ahora los ve. Empezamos en el inicio, con la sesión iniciada."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"evento-card-e5\"]",
        "body": "Los Juegos Olímpicos de la Juventud Dakar 2026 están «Programado»: el evento aún no empieza."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-card-e5\"]",
        "body": "Abrimos el evento programado."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"evento-deportes-calificar\"]",
        "body": "Una sola fila resume los 5 deportes asignados al metodólogo: boxeo, lucha, esgrima, baloncesto y rugby."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"evento-tabla\"]",
        "body": "Y la lista con sus 6 atletas asignados, aunque el evento esté programado."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"deportista-fila-d6\"]",
        "body": "Abrimos a uno de ellos."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"perfil-tabs\"]",
        "body": "Se ve su perfil, con «Datos», «Pruebas» e «Historial»."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"perfil-tab-calificar\"]",
        "body": "Abrimos la pestaña «Calificar»."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"perfil-bloqueado-0\"]",
        "body": "Pero la prueba no se puede calificar todavía: en vez de «Iniciar calificación» dice «No se puede calificar» y el motivo, «El evento aún no inicia»."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"perfil-volver\"]",
        "body": "Volvemos al evento."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-tab-conjunto\"]",
        "body": "Pasamos a los deportes de conjunto del evento programado."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"evento-tabla\"]",
        "body": "También se ven los equipos asignados: baloncesto 3x3 y rugby 7."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"deportista-fila-c4\"]",
        "body": "Abrimos la selección de Baloncesto 3x3."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"perfil-tab-calificar\"]",
        "body": "Abrimos la pestaña «Calificar»."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"perfil-bloqueado-equipo\"]",
        "body": "El equipo tampoco se puede calificar todavía: en vez de «Calificar en conjunto» dice «El evento aún no inicia»."
      }
    ],
    "rol": "metodologo",
    "hu": [
      "2.5"
    ],
    "resumen": "Ver a mis atletas y equipos en un evento que aún no empieza.",
    "flujo": "metodologo-mi-dia"
  },
  {
    "id": "3.1",
    "plataforma": "web",
    "titulo": "Abrir el perfil de un deportista",
    "falta": "Solo se muestra una deportista con la prueba sin calificar; el perfil con pruebas calificadas está en 4.3.",
    "steps": [
      {
        "t": "goto",
        "url": "../../../metodologos/web.html?sesion=1#/eventos",
        "body": "Empezamos en el inicio, con la sesión ya iniciada."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-card-e1\"]",
        "body": "Abrimos el evento en curso."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"deportista-fila-d2\"]",
        "body": "Abrimos a Valentina Ríos."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"perfil-nombre\"]",
        "body": "«Perfil del deportista»."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"perfil-info\"]",
        "body": "Su información deportiva y su estado."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"perfil-tab-calificar\"]",
        "body": "Abrimos la pestaña «Calificar»."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"perfil-prueba-0\"]",
        "body": "Cada prueba tiene su tarjeta con «Iniciar calificación»."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"perfil-volver\"]",
        "body": "Volvemos al evento."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"evento-tabla\"]",
        "body": "De vuelta en la lista de deportistas."
      }
    ],
    "rol": "metodologo",
    "hu": [
      "3.1"
    ],
    "resumen": "Abrir el perfil de un deportista.",
    "flujo": "metodologo-calificar-deportista"
  },
  {
    "id": "3.2",
    "plataforma": "web",
    "titulo": "Perfil del deporte e integrante del equipo",
    "falta": "No se recorren el equipo ya calificado ni un equipo sin integrantes.",
    "steps": [
      {
        "t": "goto",
        "url": "../../../metodologos/web.html?sesion=1#/eventos",
        "body": "Empezamos en el inicio, con la sesión ya iniciada."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-card-e1\"]",
        "body": "Abrimos el evento en curso."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-tab-conjunto\"]",
        "body": "Vamos a los deportes de conjunto."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"deportista-fila-c1\"]",
        "body": "Abrimos la selección de Baloncesto."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"perfil-nombre\"]",
        "body": "«Perfil del deporte»: la calificación es del equipo."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"perfil-tab-calificar\"]",
        "body": "Abrimos la pestaña «Calificar»."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"perfil-calificar-conjunto\"]",
        "body": "Primero, la «Evaluación del equipo»: una sola para todo el equipo."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"perfil-integrantes-nota\"]",
        "body": "Debajo, las «Evaluaciones individuales»: se elige a quién calificar, de a uno y en cualquier orden."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"perfil-integrante-c1-m1\"]",
        "body": "Abrimos a una integrante."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"perfil-tab-calificar\"]",
        "body": "Abrimos la pestaña «Calificar»."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"perfil-aviso-miembro\"]",
        "body": "Tiene dos evaluaciones en la prueba, la suya y la del equipo, y son independientes."
      }
    ],
    "rol": "metodologo",
    "hu": [
      "3.2"
    ],
    "resumen": "Abrir un equipo y a cada uno de sus integrantes.",
    "flujo": "metodologo-calificar-equipo"
  },
  {
    "id": "3.3",
    "plataforma": "web",
    "titulo": "Descarga de historial del atleta",
    "falta": "El Excel se arma en el navegador con datos de muestra; en la app real lo pediría al servicio. La muestra tiene un solo deportista con evaluaciones en varios eventos (Javier Manríquez).",
    "steps": [
      {
        "t": "goto",
        "url": "../../../metodologos/web.html?sesion=1#/eventos",
        "body": "Historia: como metodólogo quiero ver y descargar todas las evaluaciones cualitativas que se le han hecho a un deportista a lo largo de los eventos del ciclo. Empezamos en el inicio, con la sesión iniciada."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-card-e1\"]",
        "body": "Abrimos el evento en curso."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"deportista-fila-d1\"]",
        "body": "Abrimos a Javier Manríquez."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"perfil-tabs\"]",
        "body": "El perfil tiene tres pestañas: «Datos», «Pruebas» (lo pendiente de este evento) e «Historial»."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"perfil-tab-historial\"]",
        "body": "Abrimos el «Historial»."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"perfil-historial-lista\"]",
        "body": "Están todas las evaluaciones completadas, de todos los eventos del ciclo, agrupadas por evento y sea cual sea su estado."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"perfil-descargar-historial\"]",
        "body": "Pulsamos «Descargar historial»: se genera un Excel con una fila por evaluación (evento, prueba, fecha, evaluador, plazo y los aspectos técnico, táctico y físico, conclusiones y recomendaciones)."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"snackbar\"]",
        "body": "El navegador descarga el archivo y la app lo confirma con un aviso abajo."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"perfil-ver-4\"]",
        "body": "Abrimos una evaluación de un evento finalizado, cuyo plazo de edición ya terminó."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"evaluacion-aviso-plazo\"]",
        "body": "El formulario queda en solo lectura y lo explica: el plazo de edición terminó."
      }
    ],
    "rol": "metodologo",
    "hu": [
      "3.3"
    ],
    "resumen": "Ver y descargar todas las evaluaciones cualitativas que se le han hecho a un deportista.",
    "flujo": "metodologo-calificar-deportista"
  },
  {
    "id": "3.4",
    "plataforma": "web",
    "titulo": "Descarga de historial del atleta: deporte de conjunto",
    "falta": "La evaluación del equipo se ve desde el integrante pero se edita en el perfil del deporte, mientras el plazo siga abierto. Las individuales sí se editan desde el integrante.",
    "steps": [
      {
        "t": "goto",
        "url": "../../../metodologos/web.html?sesion=1#/eventos",
        "body": "Mismo historial, ahora en un deporte de conjunto. Empezamos en el inicio, con la sesión iniciada."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-card-e1\"]",
        "body": "Abrimos el evento en curso."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-tab-conjunto\"]",
        "body": "Vamos a los deportes de conjunto."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"deportista-fila-c2\"]",
        "body": "Abrimos la selección de Voleibol."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"perfil-tab-calificar\"]",
        "body": "Abrimos la pestaña «Calificar»."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"perfil-integrante-c2-m1\"]",
        "body": "Abrimos a una integrante."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"perfil-tab-calificar\"]",
        "body": "Abrimos la pestaña «Calificar»."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"perfil-aviso-miembro\"]",
        "body": "Tiene su propia evaluación y la del equipo, independientes."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"perfil-tab-historial\"]",
        "body": "Abrimos el «Historial»."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"perfil-historial-lista\"]",
        "body": "Dos secciones: sus evaluaciones individuales y, aparte, la del equipo en su evento."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"perfil-ver-0\"]",
        "body": "Desde aquí solo se puede ver la evaluación."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"evaluacion-banner-solo-lectura\"]",
        "body": "El formulario queda en solo lectura."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evaluacion-continuar\"]",
        "body": "Pulsamos «Continuar»."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evaluacion-continuar\"]",
        "body": "Pulsamos «Continuar»."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evaluacion-volver-perfil\"]",
        "body": "Volvemos al perfil del integrante."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"perfil-tab-historial\"]",
        "body": "Abrimos la pestaña «Historial»."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"perfil-descargar-historial\"]",
        "body": "«Descargar historial» baja el Excel de la integrante, con sus evaluaciones y la del equipo como fila aparte. El equipo no tiene descarga propia."
      }
    ],
    "rol": "metodologo",
    "hu": [
      "3.4"
    ],
    "resumen": "Descargar el historial de un integrante de un equipo.",
    "flujo": "metodologo-calificar-equipo"
  },
  {
    "id": "4.1",
    "plataforma": "web",
    "titulo": "Calificar una prueba individual: errores de validación",
    "falta": "El marco solo pulsa: no se puede escribir en los campos, así que no se llega a «Confirmar envío» ni a que la prueba quede «Calificado». En la app se escribe y se confirma.",
    "steps": [
      {
        "t": "goto",
        "url": "../../../metodologos/web.html?sesion=1#/eventos",
        "body": "Empezamos en el inicio, con la sesión ya iniciada."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-card-e1\"]",
        "body": "Abrimos el evento en curso."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"deportista-fila-d2\"]",
        "body": "Abrimos a Valentina Ríos."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"perfil-tab-calificar\"]",
        "body": "Abrimos la pestaña «Calificar»."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"perfil-iniciar-0\"]",
        "body": "«Iniciar calificación» de la prueba 50m libre."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"evaluacion-seccion-1\"]",
        "body": "Los datos del deportista vienen precargados y bloqueados."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"evaluacion-seccion-2\"]",
        "body": "Los campos de evaluación están vacíos."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evaluacion-continuar\"]",
        "body": "Pulsamos «Continuar» sin llenar nada."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"evaluacion-campo-athletesCount\"]",
        "body": "Cada campo obligatorio marca su error."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"snackbar\"]",
        "body": "Y aparece el aviso para revisar los campos."
      }
    ],
    "rol": "metodologo",
    "hu": [
      "4.1"
    ],
    "resumen": "Calificar una prueba individual con la evaluación técnico-metodológica.",
    "flujo": "metodologo-calificar-deportista"
  },
  {
    "id": "4.2",
    "plataforma": "web",
    "titulo": "Calificar un deporte de conjunto",
    "falta": "Tampoco se puede escribir: queda sin recorrer el llenado y la confirmación.",
    "steps": [
      {
        "t": "goto",
        "url": "../../../metodologos/web.html?sesion=1#/eventos",
        "body": "Empezamos en el inicio, con la sesión ya iniciada."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-card-e1\"]",
        "body": "Abrimos el evento en curso."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-tab-conjunto\"]",
        "body": "Vamos a los deportes de conjunto."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"deportista-fila-c1\"]",
        "body": "Abrimos la selección de Baloncesto."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"perfil-tab-calificar\"]",
        "body": "Abrimos la pestaña «Calificar»."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"perfil-calificar-conjunto\"]",
        "body": "Pulsamos «Calificar en conjunto»."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"evaluacion-campo-delegacion\"]",
        "body": "El formulario del equipo muestra la delegación o institución."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evaluacion-continuar\"]",
        "body": "Pulsamos «Continuar» sin llenar nada."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"snackbar\"]",
        "body": "Los mismos campos obligatorios marcan error."
      }
    ],
    "rol": "metodologo",
    "hu": [
      "4.2"
    ],
    "resumen": "Calificar a un equipo en una sola evaluación.",
    "flujo": "metodologo-calificar-equipo"
  },
  {
    "id": "4.4",
    "plataforma": "web",
    "titulo": "Calificar a un integrante del equipo",
    "falta": "Tampoco se puede escribir: queda sin recorrer el llenado y la confirmación. El back aún no soporta la evaluación por integrante; la demo la simula en memoria.",
    "steps": [
      {
        "t": "goto",
        "url": "../../../metodologos/web.html?sesion=1#/eventos",
        "body": "Empezamos en el inicio, con la sesión ya iniciada."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-card-e1\"]",
        "body": "Abrimos el evento en curso."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-tab-conjunto\"]",
        "body": "Vamos a los deportes de conjunto."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"deportista-fila-c1\"]",
        "body": "Abrimos la selección de Baloncesto."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"perfil-tab-calificar\"]",
        "body": "Abrimos la pestaña «Calificar»."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"perfil-fila-c1-m1\"]",
        "body": "En «Evaluaciones individuales» cada integrante tiene su estado y su acción, sin depender de la evaluación del equipo."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"perfil-integrante-calificar-c1-m1\"]",
        "body": "Pulsamos «Iniciar calificación» en Sofía Vargas."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"evaluacion-campo-equipo\"]",
        "body": "Es el mismo formulario; en la identificación aparece además el equipo."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evaluacion-continuar\"]",
        "body": "Pulsamos «Continuar» sin llenar nada."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"snackbar\"]",
        "body": "Los mismos campos obligatorios marcan error."
      }
    ],
    "rol": "metodologo",
    "hu": [
      "4.4"
    ],
    "resumen": "Calificar a cada integrante aparte de la evaluación del equipo.",
    "flujo": "metodologo-calificar-equipo"
  },
  {
    "id": "4.3",
    "plataforma": "web",
    "titulo": "Ver una evaluación en solo lectura",
    "falta": "La edición dentro del plazo no se recorre: ninguna prueba de los datos fijos es editable.",
    "steps": [
      {
        "t": "goto",
        "url": "../../../metodologos/web.html?sesion=1#/eventos",
        "body": "Empezamos en el inicio, con la sesión ya iniciada."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-card-e1\"]",
        "body": "Abrimos el evento en curso."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"deportista-fila-d1\"]",
        "body": "Abrimos a Javier Manríquez."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"perfil-tab-historial\"]",
        "body": "Las evaluaciones completadas están en la pestaña «Historial»."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"perfil-prueba-0\"]",
        "body": "Su prueba «100m planos» ya está calificada."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"perfil-ver-0\"]",
        "body": "Pulsamos el ojo para ver la evaluación."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"evaluacion-banner-solo-lectura\"]",
        "body": "El formulario queda en solo lectura."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evaluacion-continuar\"]",
        "body": "Pulsamos «Continuar»."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evaluacion-continuar\"]",
        "body": "Pulsamos «Continuar»."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evaluacion-volver-perfil\"]",
        "body": "«Volver al perfil»."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"perfil-tabs\"]",
        "body": "De vuelta en el perfil del deportista."
      }
    ],
    "rol": "metodologo",
    "hu": [
      "4.3"
    ],
    "resumen": "Abrir una evaluación ya enviada.",
    "flujo": "metodologo-calificar-deportista"
  },
  {
    "id": "5.1",
    "plataforma": "web",
    "titulo": "Mi perfil y cerrar sesión",
    "falta": "En web no hay pantalla de inicio de sesión: cerrar sesión solo devuelve al inicio.",
    "steps": [
      {
        "t": "goto",
        "url": "../../../metodologos/web.html?sesion=1#/eventos",
        "body": "Empezamos en el inicio, con la sesión ya iniciada."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"web-usuario\"]",
        "body": "Abrimos el menú del usuario."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"web-menu-perfil\"]",
        "body": "Entramos a «Perfil»."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"perfil-info-personal\"]",
        "body": "Nombre, rol y correo del metodólogo."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"web-cerrar-sesion\"]",
        "body": "Cerramos la sesión desde el pie del menú."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"eventos-lista\"]",
        "body": "Como en Plataforma, cerrar sesión vuelve al inicio: el listado de eventos."
      }
    ],
    "rol": "metodologo",
    "hu": [
      "5.1"
    ],
    "resumen": "Ver mis datos y cerrar sesión.",
    "flujo": "metodologo-mi-dia"
  },
  {
    "id": "6.1",
    "plataforma": "web",
    "titulo": "Aviso: tu deportista va a competir",
    "falta": "Los avisos son simulados: no hay notificaciones push reales ni reloj del evento.",
    "steps": [
      {
        "t": "goto",
        "url": "../../../metodologos/web.html?sesion=1&aviso=compite&d=d2&idx=0#/eventos",
        "body": "Alerta automática. Faltan 30 minutos para la prueba de una deportista que tiene asignada."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"web-campana\"]",
        "body": "30 minutos antes llega el aviso: «Valentina Ríos compite pronto». Recuerda calificarla cuando termine."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"web-campana-insignia\"]",
        "body": "La campana de la cabecera muestra la insignia con los avisos pendientes."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"web-campana\"]",
        "body": "Abrimos la bandeja de notificaciones."
      },
      {
        "t": "note",
        "sel": "[data-testid^=\"web-aviso-w\"]",
        "body": "Ahí está el aviso nuevo, arriba y con el relleno claro de «sin leer»."
      },
      {
        "t": "click",
        "sel": "[data-testid^=\"web-aviso-w\"]",
        "body": "Al tocar el aviso se abre el perfil de la deportista."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"perfil-tab-calificar\"]",
        "body": "Abrimos la pestaña «Calificar»."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"perfil-prueba-0\"]",
        "body": "Ahí está su prueba, lista para calificar cuando termine."
      }
    ],
    "rol": "metodologo",
    "hu": [
      "6.1"
    ],
    "resumen": "Recibir un aviso 30 minutos antes de que compita un deportista mío.",
    "flujo": "metodologo-avisos"
  },
  {
    "id": "6.2",
    "plataforma": "web",
    "titulo": "Aviso: tu deportista terminó su prueba",
    "falta": "Los avisos son simulados: no hay notificaciones push reales ni reloj del evento; en la app real llegarían cuando termina la prueba.",
    "steps": [
      {
        "t": "goto",
        "url": "../../../metodologos/web.html?sesion=1&aviso=termino&d=d2&idx=0#/eventos",
        "body": "Alerta automática. La prueba de su deportista acaba de terminar y aún no la ha calificado."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"web-campana\"]",
        "body": "Cuando termina llega el aviso: «Valentina Ríos terminó su prueba». Pide calificarla para que quede en el historial."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"web-campana-insignia\"]",
        "body": "La campana de la cabecera muestra la insignia con los avisos pendientes."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"web-campana\"]",
        "body": "Abrimos la bandeja de notificaciones."
      },
      {
        "t": "note",
        "sel": "[data-testid^=\"web-aviso-w\"]",
        "body": "Ahí está el aviso nuevo, arriba y con el relleno claro de «sin leer»."
      },
      {
        "t": "click",
        "sel": "[data-testid^=\"web-aviso-w\"]",
        "body": "Al tocarlo se abre el perfil de la deportista."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"perfil-tab-calificar\"]",
        "body": "Abrimos la pestaña «Calificar»."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"perfil-iniciar-0\"]",
        "body": "Desde ahí inicia el formulario de la prueba que terminó."
      }
    ],
    "rol": "metodologo",
    "hu": [
      "6.2"
    ],
    "resumen": "Recibir un aviso cuando termina la prueba de un deportista mío sin calificar.",
    "flujo": "metodologo-avisos"
  },
  {
    "id": "6.3",
    "plataforma": "web",
    "titulo": "Aviso al gestor del comité: evaluación recibida",
    "falta": "El gestor trabaja en la plataforma web, que vive en el proyecto Plataforma de esta demo, no en esta app: el aviso solo informa y al tocarlo se explica eso.",
    "steps": [
      {
        "t": "goto",
        "url": "../../../metodologos/web.html?sesion=1&aviso=recibida&d=d2&idx=0#/eventos",
        "body": "Alerta automática para otro actor: el gestor del comité. Un metodólogo acaba de registrar una evaluación en la plataforma."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"web-campana\"]",
        "body": "Al registrarse la evaluación llega el aviso: «Nueva evaluación recibida», con quién la calificó, a qué deportista y en qué evento."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"web-campana-insignia\"]",
        "body": "La campana de la cabecera muestra la insignia con los avisos pendientes."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"web-campana\"]",
        "body": "Abrimos la bandeja de notificaciones."
      },
      {
        "t": "note",
        "sel": "[data-testid^=\"web-aviso-w\"]",
        "body": "Ahí está el aviso nuevo, arriba y con el relleno claro de «sin leer»."
      },
      {
        "t": "click",
        "sel": "[data-testid^=\"web-aviso-w\"]",
        "body": "Al tocarlo, en la plataforma web se abriría la evaluación recibida."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"snackbar\"]",
        "body": "En la demo solo avisa que ese paso se hace en la plataforma web."
      }
    ],
    "rol": "metodologo",
    "hu": [
      "6.3"
    ],
    "resumen": "Que el gestor del comité reciba un aviso cuando registro una evaluación.",
    "flujo": "metodologo-avisos"
  },
  {
    "id": "6.4",
    "plataforma": "web",
    "titulo": "Bandeja de notificaciones",
    "falta": "Solo es la bandeja: no hay preferencias para elegir cuándo avisar ni silenciar por evento. Los avisos son de muestra y el estado de lectura se pierde al recargar.",
    "steps": [
      {
        "t": "goto",
        "url": "../../../metodologos/web.html?sesion=1#/eventos",
        "body": "Los avisos automáticos también quedan guardados dentro de la app. Empezamos en el inicio, con la sesión iniciada."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"web-campana\"]",
        "body": "La campana de la cabecera cuenta los avisos que aún no se han leído."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"web-campana\"]",
        "body": "Abrimos la bandeja de notificaciones."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"web-avisos\"]",
        "body": "Dos pestañas: «Recientes», con la cantidad de avisos nuevos, y «Todas», con el total. En «Recientes» están los de hoy: los nuevos llevan un punto y fondo suave, con deportista, prueba y evento."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"web-avisos-tab-todas\"]",
        "body": "Abrimos «Todas»: los de hoy y los de días anteriores, ya leídos."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"web-avisos-tab-recientes\"]",
        "body": "Volvemos a «Recientes»."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"web-aviso-n2\"]",
        "body": "Tocamos «Valentina Ríos compite pronto»: lleva al perfil de la deportista."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"perfil-tab-calificar\"]",
        "body": "Abrimos la pestaña «Calificar»."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"perfil-prueba-0\"]",
        "body": "Ahí está su prueba, lista para calificar."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"web-campana-insignia\"]",
        "body": "Y el aviso quedó leído: la campana cuenta uno menos."
      }
    ],
    "rol": "metodologo",
    "hu": [
      "6.4"
    ],
    "resumen": "Ver en la app los avisos que ya me llegaron.",
    "flujo": "metodologo-avisos"
  },
  {
    "id": "1.4",
    "plataforma": "web",
    "titulo": "Aviso de actualización obligatoria",
    "falta": "Sin ?tienda=1 no sale el botón «Actualizar» y ese caso no se recorre aquí; en la demo nada enlaza a la pantalla, solo se abre por enlace directo.",
    "steps": [
      {
        "t": "goto",
        "url": "../../../metodologos/web.html?sesion=1#/actualizar?tienda=1",
        "body": "La web abre la pantalla de actualización a sangre, sin menú lateral."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"actualizar-titulo\"]",
        "body": "«Nueva versión disponible»."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"actualizar-texto\"]",
        "body": "Pide actualizar la aplicación."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"actualizar-boton\"]",
        "body": "Con enlace a la tienda aparece «Actualizar»."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"snackbar\"]",
        "body": "La demo avisa que en la app real se abre la tienda."
      }
    ],
    "rol": "metodologo",
    "hu": [
      "1.4"
    ],
    "resumen": "Saber que hay una versión nueva de la app y que debo actualizarla.",
    "flujo": "metodologo-mi-dia"
  },
  {
    "id": "7.1",
    "plataforma": "web",
    "titulo": "Mis asignaciones",
    "falta": "Solo lectura: asignar es del Comité, desde Plataforma. No se recorre el estado «Aún no tienes deportes asignados».",
    "steps": [
      {
        "t": "goto",
        "url": "../../../metodologos/web.html?sesion=1#/eventos",
        "body": "Empezamos en el inicio, con la sesión ya iniciada."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"web-nav-asignaciones\"]",
        "body": "En la web «Mis asignaciones» está en el menú lateral."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"asignaciones-lista\"]",
        "body": "Una tarjeta por deporte asignado, con Priorizados, Estratégicos e «Inscritos en tus eventos»."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"asignacion-gimnasia\"]",
        "body": "Cada tarjeta trae los conteos del consolidado de priorización del Comité."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"asignaciones-vista-historial\"]",
        "body": "Pasamos al «Historial»."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"asignaciones-historial\"]",
        "body": "El consolidado del 4 dic. 2026 y, si cambió, «Asignación actualizada por el Comité» sin inventar la fecha."
      }
    ],
    "rol": "metodologo",
    "hu": [
      "7.1"
    ],
    "resumen": "Ver los deportes del ciclo olímpico que el Comité me asignó.",
    "flujo": "metodologo-mi-dia"
  },
  {
    "id": "7.2",
    "plataforma": "web",
    "titulo": "Mis deportes dentro de un evento",
    "falta": "Solo se recorre el evento en curso, donde ningún deporte de conjunto es del metodólogo; el aviso de «ninguno de mis deportes tiene deportistas» en la lista individual no se muestra.",
    "steps": [
      {
        "t": "goto",
        "url": "../../../metodologos/web.html?sesion=1#/eventos",
        "body": "Empezamos en el inicio, con la sesión ya iniciada."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-card-e1\"]",
        "body": "Abrimos el evento en curso."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"evento-alcance\"]",
        "body": "Sobre la lista hay dos opciones: «Mis deportes» y «Todos»."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-alcance-mis\"]",
        "body": "Elegimos «Mis deportes»."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"evento-tabla\"]",
        "body": "Quedan solo los deportistas de los deportes que el Comité asignó al metodólogo."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-tab-conjunto\"]",
        "body": "Pasamos a «Deportes de conjunto»."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"evento-mis-vacio\"]",
        "body": "Ninguno de sus deportes tiene equipos aquí: un solo aviso lo explica y ofrece «Ver todos»; Enfrentamientos no lo repite."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-alcance-todos\"]",
        "body": "Volvemos a «Todos»."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-ver-asignaciones\"]",
        "body": "El enlace «Mis deportes asignados» lleva a Mis asignaciones."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"pantalla-asignaciones\"]",
        "body": "Llegamos a Mis asignaciones."
      }
    ],
    "rol": "metodologo",
    "hu": [
      "7.2"
    ],
    "resumen": "Alternar entre «Mis deportes» y «Todos» en el detalle de un evento.",
    "flujo": "metodologo-mi-dia"
  },
  {
    "id": "7.3",
    "plataforma": "web",
    "titulo": "Clasificar al deportista en el ciclo",
    "falta": "El caso no puede escribir ni elegir en listas; la categoría se elige en la lista del perfil y la etiqueta resultante no se muestra aquí. Los equipos no se clasifican; sí sus integrantes.",
    "steps": [
      {
        "t": "goto",
        "url": "../../../metodologos/web.html?sesion=1#/eventos",
        "body": "Empezamos en el inicio, con la sesión ya iniciada."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-card-e1\"]",
        "body": "Abrimos el evento en curso."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"deportista-fila-d4\"]",
        "body": "Abrimos a Laura Restrepo."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"perfil-clasificacion\"]",
        "body": "Bloque «Clasificación del ciclo olímpico»: aquí se marca al deportista como priorizado o estratégico."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"perfil-clasificacion-select\"]",
        "body": "Al elegir una categoría se guarda al instante y avisa «Clasificación guardada»."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"perfil-clasificacion-def\"]",
        "body": "Debajo sale la definición de la categoría, o «Sin clasificar» con la invitación a elegir."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"perfil-volver\"]",
        "body": "Volvemos al evento."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"evento-tabla-clasificacion\"]",
        "body": "En la tabla, el desplegable «Clasificación» filtra por categoría."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"evento-tabla\"]",
        "body": "La etiqueta de clasificación (y «Olímpico» si el deporte lo es) aparece junto al nombre en la lista."
      }
    ],
    "rol": "metodologo",
    "hu": [
      "7.3"
    ],
    "resumen": "Marcar al deportista como priorizado o estratégico según los criterios del Comité.",
    "flujo": "metodologo-seguir-deportista"
  },
  {
    "id": "7.4",
    "plataforma": "web",
    "titulo": "Datos generales del deportista",
    "falta": "Datos y foto de muestra, no pasan a producción. Los perfiles de equipo no los traen; salud y consentimientos quedan fuera (pendiente de PMO).",
    "steps": [
      {
        "t": "goto",
        "url": "../../../metodologos/web.html?sesion=1#/eventos",
        "body": "Empezamos en el inicio, con la sesión ya iniciada."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-card-e1\"]",
        "body": "Abrimos el evento en curso."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"deportista-fila-d4\"]",
        "body": "Abrimos a Laura Restrepo."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"perfil-datos-generales\"]",
        "body": "Los datos generales: Identificación, Contacto, Documentos e Información complementaria."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"perfil-dg-documentos\"]",
        "body": "Cada documento tiene su estado: Entregado, Pendiente o Vencido."
      }
    ],
    "rol": "metodologo",
    "hu": [
      "7.4"
    ],
    "resumen": "Ver la identificación, el contacto, los documentos y la información complementaria de un deportista.",
    "flujo": "metodologo-seguir-deportista"
  },
  {
    "id": "7.5",
    "plataforma": "web",
    "titulo": "Editar y descargar el perfil",
    "falta": "El caso no puede escribir ni elegir en listas; «Guardar» conserva los valores de siempre. La app móvil no muestra estos botones.",
    "steps": [
      {
        "t": "goto",
        "url": "../../../metodologos/web.html?sesion=1#/eventos",
        "body": "Empezamos en el inicio, con la sesión ya iniciada."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-card-e1\"]",
        "body": "Abrimos el evento en curso."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"deportista-fila-d4\"]",
        "body": "Abrimos a Laura Restrepo."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"perfil-editar\"]",
        "body": "Pulsamos «Editar»."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"perfil-editar-form\"]",
        "body": "Un pop up con identificación, contacto e información complementaria."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"perfil-editar-guardar\"]",
        "body": "Guardamos."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"snackbar\"]",
        "body": "Avisa «Perfil actualizado» y el perfil muestra los datos."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"perfil-descargar\"]",
        "body": "Pulsamos «Descargar perfil»."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"snackbar\"]",
        "body": "Se baja un Excel con identificación, contacto, documentos e información complementaria."
      }
    ],
    "rol": "metodologo",
    "hu": [
      "7.5"
    ],
    "resumen": "Corregir los datos generales de un deportista y bajar su ficha en Excel.",
    "flujo": "metodologo-seguir-deportista"
  },
  {
    "id": "7.6",
    "plataforma": "web",
    "titulo": "Trayectoria y evaluaciones del deportista",
    "falta": "No se recorren los textos vacíos «Aún no participa en eventos del ciclo.» ni «Aún no tiene evaluaciones registradas.».",
    "steps": [
      {
        "t": "goto",
        "url": "../../../metodologos/web.html?sesion=1#/eventos",
        "body": "Empezamos en el inicio, con la sesión ya iniciada."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-card-e1\"]",
        "body": "Abrimos el evento en curso."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"deportista-fila-d1\"]",
        "body": "Abrimos a Javier Manríquez."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"perfil-trayectoria\"]",
        "body": "«Trayectoria deportiva»: los eventos del ciclo en línea de tiempo, del más antiguo al más reciente."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"perfil-trayectoria-linea\"]",
        "body": "Cada punto trae deporte, modalidad, prueba y «Sin resultado registrado»: la trayectoria no inventa resultados."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"perfil-trayectoria-ir-evaluaciones\"]",
        "body": "El botón baja hasta las evaluaciones."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"perfil-evals-linea\"]",
        "body": "«Evaluaciones»: de la más reciente a la más antigua."
      },
      {
        "t": "click",
        "sel": "[data-testid^=\"perfil-evals-ver-\"]",
        "body": "«Ver evaluación» abre la primera en solo lectura."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"pantalla-evaluacion\"]",
        "body": "La evaluación se abre sin poder editarse."
      }
    ],
    "rol": "metodologo",
    "hu": [
      "7.6"
    ],
    "resumen": "Ver en el perfil el recorrido del deportista por los eventos del ciclo y sus evaluaciones.",
    "flujo": "metodologo-seguir-deportista"
  },
  {
    "id": "7.7",
    "plataforma": "web",
    "titulo": "Progresión de marcas del deportista",
    "falta": "El caso no puede escribir ni elegir en listas; la prueba, las referencias y la comparación con otro deportista se cambian a mano. La pestaña no existe para equipos ni integrantes.",
    "steps": [
      {
        "t": "goto",
        "url": "../../../metodologos/web.html?sesion=1#/eventos",
        "body": "Empezamos en el inicio, con la sesión ya iniciada."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-card-e1\"]",
        "body": "Abrimos el evento en curso."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"deportista-fila-d1\"]",
        "body": "Abrimos a Javier Manríquez."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"perfil-tab-progresion\"]",
        "body": "Abrimos la pestaña «Progresión»."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"progresion-prueba\"]",
        "body": "Se elige la prueba de la que se quiere ver la evolución."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"progresion-grafica\"]",
        "body": "Gráfica de línea: las marcas oficiales en trazo sólido y las no oficiales punteadas."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"progresion-referencias\"]",
        "body": "Las líneas de referencia (su mejor marca, el promedio) y la comparación con otro deportista redibujan la gráfica."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"progresion-tabla-datos\"]",
        "body": "El listado de marcas con evento, fecha, valor y tipo."
      },
      {
        "t": "goto",
        "url": "../../../metodologos/web.html?sesion=1#/deportista/d5?evento=e1",
        "body": "Ahora, el perfil de Mariana López, de tenis de mesa."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"perfil-tab-progresion\"]",
        "body": "Abrimos su pestaña «Progresión»."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"progresion-vacio\"]",
        "body": "Un deporte sin marca numérica dice «Sin progresión por marca»."
      }
    ],
    "rol": "metodologo",
    "hu": [
      "7.7"
    ],
    "resumen": "Ver cómo evolucionan las marcas de un deportista en una prueba, contra su mejor marca, el promedio o otro deportista.",
    "flujo": "metodologo-seguir-deportista"
  },
  {
    "id": "7.8",
    "plataforma": "web",
    "titulo": "Registrar un resultado",
    "falta": "El caso no puede escribir ni elegir en listas; no se guarda una marca válida ni se ve en Progresión. Primera versión de muestra: la real la define el módulo de digitación.",
    "steps": [
      {
        "t": "goto",
        "url": "../../../metodologos/web.html?sesion=1#/eventos",
        "body": "Empezamos en el inicio, con la sesión ya iniciada."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-card-e1\"]",
        "body": "Abrimos el evento en curso."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"deportista-fila-d1\"]",
        "body": "Abrimos a Javier Manríquez."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"perfil-registrar-resultado\"]",
        "body": "Pulsamos «Registrar resultado»."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"registrar-form\"]",
        "body": "Se abre el formulario con la prueba, la marca, el tipo de resultado, la posición y una nota."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"registrar-guardar\"]",
        "body": "Guardamos con la marca vacía."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"registrar-error\"]",
        "body": "El campo marca se pone en error y explica en qué unidad escribirla."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"registrar-cancelar\"]",
        "body": "Cancelamos."
      }
    ],
    "rol": "metodologo",
    "hu": [
      "7.8"
    ],
    "resumen": "Registrar la marca de un deportista en una prueba.",
    "flujo": "metodologo-seguir-deportista"
  },
  {
    "id": "7.9",
    "plataforma": "web",
    "titulo": "Trayectoria de mi grupo de deportistas",
    "falta": "El caso no puede escribir ni elegir en listas; los filtros de evento, deporte, modalidad y prueba no se recorren. Solo web: en el móvil la ruta existe pero nada la enlaza.",
    "steps": [
      {
        "t": "goto",
        "url": "../../../metodologos/web.html?sesion=1#/eventos",
        "body": "Empezamos en el inicio, con la sesión ya iniciada."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"web-nav-trayectoria\"]",
        "body": "«Trayectoria» está en el menú lateral."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"trayectoria-alcance\"]",
        "body": "El grupo se elige entre «Mis deportes» y «Todos»."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"trayectoria-filtros\"]",
        "body": "Evento, deporte, modalidad y prueba: cada filtro se recalcula con lo que dejan los anteriores."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"trayectoria-grafica\"]",
        "body": "La tendencia del grupo: promedio y mejor marca."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"trayectoria-tabla-datos\"]",
        "body": "Por deportista: última marca, mejor marca y variación («Mejora» o «Baja»)."
      },
      {
        "t": "click",
        "sel": "[data-testid^=\"trayectoria-ir-\"]",
        "body": "Abrimos el perfil del primer deportista de la tabla."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"perfil-nombre\"]",
        "body": "Llegamos a su perfil."
      }
    ],
    "rol": "metodologo",
    "hu": [
      "7.9"
    ],
    "resumen": "Ver la tendencia de marcas de mi grupo por evento, deporte, modalidad y prueba.",
    "flujo": "metodologo-seguir-deportista"
  },
  {
    "id": "7.10",
    "plataforma": "web",
    "titulo": "Registrar un chequeo no oficial",
    "falta": "El caso no puede escribir ni elegir en listas; no se guarda un chequeo completo ni se ve su etiqueta «No oficial». Solo web: la app móvil no carga esta función.",
    "steps": [
      {
        "t": "goto",
        "url": "../../../metodologos/web.html?sesion=1#/eventos",
        "body": "Empezamos en el inicio, con la sesión ya iniciada."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"eventos-nuevo-chequeo\"]",
        "body": "Pulsamos «Nuevo chequeo»."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"chequeo-form\"]",
        "body": "Un pop up con tipo, nombre, fecha, deporte, lugar, deportistas y observaciones."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"chequeo-guardar\"]",
        "body": "Guardamos sin llenar nada."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"chequeo-error\"]",
        "body": "Los campos obligatorios marcan error y aparece «Revisa los campos obligatorios»."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"chequeo-cancelar\"]",
        "body": "Cancelamos."
      }
    ],
    "rol": "metodologo",
    "hu": [
      "7.10"
    ],
    "resumen": "Registrar un chequeo o una competencia no oficial con mis deportistas.",
    "flujo": "metodologo-fuera-calendario"
  },
  {
    "id": "7.11",
    "plataforma": "web",
    "titulo": "Resultados no oficiales en un chequeo",
    "falta": "El caso no puede escribir ni elegir en listas; hace falta un chequeo ya creado (7.10 no puede crearlo aquí); sin él el primer clic no encuentra la tarjeta. Solo web.",
    "steps": [
      {
        "t": "goto",
        "url": "../../../metodologos/web.html?sesion=1#/eventos",
        "body": "Empezamos en el inicio, con la sesión ya iniciada."
      },
      {
        "t": "click",
        "sel": "a[href^=\"#/chequeo/\"]",
        "body": "Abrimos un chequeo del listado."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"chequeo-datos\"]",
        "body": "Sus datos: fecha, deporte y lugar."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"chequeo-deportistas\"]",
        "body": "Los deportistas del chequeo."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"chequeo-registrar\"]",
        "body": "«Registrar resultado»: deportista, prueba, marca, unidad y nota."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"chequeo-res-guardar\"]",
        "body": "Registramos con la marca vacía."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"chequeo-res-marca\"]",
        "body": "La marca marca error: «Escribe la marca.»"
      },
      {
        "t": "note",
        "sel": "[data-testid=\"chequeo-resultados\"]",
        "body": "Lo que se registra queda como resultado no oficial y alimenta la progresión, punteado."
      }
    ],
    "rol": "metodologo",
    "hu": [
      "7.11"
    ],
    "resumen": "Registrar la marca de un deportista dentro de un chequeo.",
    "flujo": "metodologo-fuera-calendario"
  },
  {
    "id": "7.12",
    "plataforma": "web",
    "titulo": "Marcador de un enfrentamiento",
    "falta": "El caso no puede escribir ni elegir en listas; no se ve un cruce ya registrado con su «Ganador» ni «Empate». Los cruces son de muestra.",
    "steps": [
      {
        "t": "goto",
        "url": "../../../metodologos/web.html?sesion=1#/eventos",
        "body": "Empezamos en el inicio, con la sesión ya iniciada."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-card-e1\"]",
        "body": "Abrimos el evento en curso."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-tab-conjunto\"]",
        "body": "Pasamos a «Deportes de conjunto»."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"evento-enfrentamientos\"]",
        "body": "La sección Enfrentamientos muestra cada cruce como «equipo vs equipo», pendiente o registrado."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"enfrentamiento-abrir-enf-e1-c1\"]",
        "body": "Pulsamos «Registrar marcador» del primer cruce."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"enfrentamiento-form\"]",
        "body": "Dos marcadores y el ganador (o empate); el ganador sugerido sale del marcador."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"enfrentamiento-guardar\"]",
        "body": "Guardamos sin llenar nada."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"enfrentamiento-error\"]",
        "body": "Pide los dos marcadores y el ganador; con un ganador que no coincide con el marcador también se rechaza."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"enfrentamiento-cancelar\"]",
        "body": "Cancelamos."
      },
      {
        "t": "goto",
        "url": "../../../metodologos/web.html?sesion=1#/evento/e5",
        "body": "Ahora, el evento programado de Dakar."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-tab-conjunto\"]",
        "body": "Pasamos a «Deportes de conjunto»."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"enfrentamientos-bloqueado\"]",
        "body": "Mientras el evento no inicia, el registro queda bloqueado y el botón del cruce está inactivo."
      }
    ],
    "rol": "metodologo",
    "hu": [
      "7.12"
    ],
    "resumen": "Registrar el marcador y el ganador de un enfrentamiento de un deporte de conjunto.",
    "flujo": "metodologo-fuera-calendario"
  },
  {
    "id": "7.13",
    "plataforma": "web",
    "titulo": "Estados de la web: cargando, error y vacío",
    "falta": "Los modos Cargando, Error, Sin conexión y Vacío los elige el selector de estados del marco; un caso no puede cambiarlos. Aquí solo se ve el esqueleto breve de la carga normal.",
    "steps": [
      {
        "t": "goto",
        "url": "../../../metodologos/web.html?sesion=1#/eventos",
        "body": "Cada pantalla de la web muestra un esqueleto de carga antes de los datos. Empezamos en el inicio, con la sesión ya iniciada."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"eventos-lista\"]",
        "body": "Pasado el esqueleto, los eventos."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"evento-card-e1\"]",
        "body": "Abrimos el evento: también pasa por su esqueleto."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"evento-nombre\"]",
        "body": "En Error o Sin conexión el mensaje trae «Reintentar»; en Vacío, el aviso de que aún no hay datos."
      }
    ],
    "rol": "metodologo",
    "hu": [
      "7.13"
    ],
    "resumen": "Ver cómo responde la web cuando carga, falla, no hay conexión o no hay datos.",
    "flujo": "metodologo-mi-dia"
  },
  {
    "id": "1.1",
    "plataforma": "web",
    "titulo": "La web entra sin iniciar sesión",
    "falta": "El inicio de sesión con correo y contraseña solo existe en el celular; se recorre en el proyecto Metodólogos · App.",
    "steps": [
      {
        "t": "goto",
        "url": "../../../metodologos/web.html#/eventos",
        "body": "Abrimos la web del metodólogo."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"eventos-scroll\"]",
        "body": "Entra directo a Eventos, sin splash ni inicio de sesión, igual que Plataforma y Landing."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"web-cerrar-sesion\"]",
        "body": "«Cerrar sesión» vuelve a Eventos: en la web no hay pantalla de login a la cual volver."
      }
    ],
    "rol": "metodologo",
    "hu": [
      "1.1"
    ],
    "resumen": "Entrar a la app con mi cuenta.",
    "flujo": "metodologo-mi-dia"
  }
];
