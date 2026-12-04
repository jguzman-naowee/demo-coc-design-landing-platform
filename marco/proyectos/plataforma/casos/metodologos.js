/* Generado por metodologos/scripts/generar-casos-marco.cjs (casos.js + casos-web.js); los pasos «aviso» pasan a ?aviso= en el goto. */
window.CASOS = [
  {
    "id": "1.1",
    "plataforma": "web",
    "titulo": "Iniciar sesión",
    "falta": "El inicio de sesión real pasa por Keycloak y valida correo y contraseña; aquí «Iniciar sesión» entra con un usuario fijo sin pedir datos. «Recuperar» y los textos legales solo avisan.",
    "steps": [
      {
        "t": "goto",
        "body": "La plataforma abre directo en el inicio de sesión (en web no hay splash).",
        "url": "../../../metodologos/web.html?sesion=0"
      },
      {
        "t": "note",
        "sel": "[data-testid=\"login-form\"]",
        "body": "Correo y contraseña de la cuenta del Comité Olímpico Colombiano; en la demo no hace falta escribir nada."
      },
      {
        "t": "click",
        "sel": "[data-testid=\"login-ingresar\"]",
        "body": "Pulsamos «Iniciar sesión»: entra con la sesión de mentira."
      },
      {
        "t": "note",
        "sel": "[data-testid=\"eventos-lista\"]",
        "body": "Llegamos a los eventos asignados."
      }
    ]
  },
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
        "t": "click",
        "sel": "[data-testid=\"eventos-filtro-estado\"]",
        "body": "Abrimos el filtro «Estado»."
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
  },
  {
    "id": "5.1",
    "plataforma": "web",
    "titulo": "Mi perfil y cerrar sesión",
    "falta": "Cerrar sesión aquí solo limpia la sesión en memoria; el login real pasa por Keycloak.",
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
        "sel": "[data-testid=\"login-form\"]",
        "body": "Volvemos al inicio de sesión, ya sin splash."
      }
    ]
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
    ]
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
    ]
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
    ]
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
    ]
  }
];
