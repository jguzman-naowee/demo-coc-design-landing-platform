/* Casos del ciclo olímpico (HU 1.4 y 7.x) solo para el marco: no se carga en index.html ni en web.html.
   Los lee scripts/generar-casos-marco.cjs. «plataformas» dice dónde existe la función; stepsWeb sustituye a steps en la web.
   El runner solo pulsa y resalta: lo que pide teclear o elegir en una lista va como nota y se declara en «falta». */
(() => {
  "use strict";
  const q = (id) => '[data-testid="' + id + '"]';
  const nota = (id, body) => ({ t: "note", sel: q(id), body });
  const clic = (id, body) => ({ t: "click", sel: q(id), body });
  const ir = (u, body) => ({ t: "goto", url: u, body });
  const INI = "Empezamos en el inicio, con la sesión ya iniciada.";
  const EV = (p) => [ir(p + ".html?sesion=1#/eventos", INI), clic("evento-card-e1", "Abrimos el evento en curso.")];
  /* En la web la lista de deportistas es una tabla y el perfil se abre desde su fila */
  const PERFIL_M = (d, nom) => EV("index").concat(clic("deportista-tile-" + d, "Abrimos a " + nom + "."));
  const PERFIL_W = (d, nom) => EV("web").concat(clic("deportista-fila-" + d, "Abrimos a " + nom + "."));
  const SIN_ESCRIBIR = "El caso no puede escribir ni elegir en listas; ";

  const asignaciones = (entrada) => entrada.concat([
    nota("asignaciones-lista", "Una tarjeta por deporte asignado, con Priorizados, Estratégicos e «Inscritos en tus eventos»."),
    nota("asignacion-gimnasia", "Cada tarjeta trae los conteos del consolidado de priorización del Comité."),
    clic("asignaciones-vista-historial", "Pasamos al «Historial»."),
    nota("asignaciones-historial", "El consolidado del 4 dic. 2026 y, si cambió, «Asignación actualizada por el Comité» sin inventar la fecha."),
  ]);

  const conjuntoMis = (p) => EV(p).concat([
    nota("evento-alcance", "Sobre la lista hay dos opciones: «Mis deportes» y «Todos»."),
    clic("evento-alcance-mis", "Elegimos «Mis deportes»."),
    nota(p === "web" ? "evento-tabla" : "evento-lista", "Quedan solo los deportistas de los deportes que el Comité asignó al metodólogo."),
    clic("evento-tab-conjunto", "Pasamos a «Deportes de conjunto»."),
    nota("evento-mis-vacio", "Ninguno de sus deportes tiene equipos aquí: un solo aviso lo explica y ofrece «Ver todos»; Enfrentamientos no lo repite."),
    clic("evento-alcance-todos", "Volvemos a «Todos»."),
    clic("evento-ver-asignaciones", "El enlace «Mis deportes asignados» lleva a Mis asignaciones."),
    nota("pantalla-asignaciones", "Llegamos a Mis asignaciones."),
  ]);

  const clasif = (perfil, lista, filtro) => perfil.concat([
    nota("perfil-clasificacion", "Bloque «Clasificación del ciclo olímpico»: aquí se marca al deportista como priorizado o estratégico."),
    nota("perfil-clasificacion-select", "Al elegir una categoría se guarda al instante y avisa «Clasificación guardada»."),
    nota("perfil-clasificacion-def", "Debajo sale la definición de la categoría, o «Sin clasificar» con la invitación a elegir."),
    clic("perfil-volver", "Volvemos al evento."),
  ], filtro, [nota(lista, "La etiqueta de clasificación (y «Olímpico» si el deporte lo es) aparece junto al nombre en la lista.")]);

  const datos = (perfil) => perfil.concat([
    nota("perfil-datos-generales", "Los datos generales: Identificación, Contacto, Documentos e Información complementaria."),
    nota("perfil-dg-documentos", "Cada documento tiene su estado: Entregado, Pendiente o Vencido."),
  ]);

  const trayectoria = (perfil) => perfil.concat([
    nota("perfil-trayectoria", "«Trayectoria deportiva»: los eventos del ciclo en línea de tiempo, del más antiguo al más reciente."),
    nota("perfil-trayectoria-linea", "Cada punto trae deporte, modalidad, prueba y «Sin resultado registrado»: la trayectoria no inventa resultados."),
    clic("perfil-trayectoria-ir-evaluaciones", "El botón baja hasta las evaluaciones."),
    nota("perfil-evals-linea", "«Evaluaciones»: de la más reciente a la más antigua."),
    { t: "click", sel: '[data-testid^="perfil-evals-ver-"]', body: "«Ver evaluación» abre la primera en solo lectura." },
    nota("pantalla-evaluacion", "La evaluación se abre sin poder editarse."),
  ]);

  const progresion = (perfil, p) => perfil.concat([
    clic("perfil-tab-progresion", "Abrimos la pestaña «Progresión»."),
    nota("progresion-prueba", "Se elige la prueba de la que se quiere ver la evolución."),
    nota("progresion-grafica", "Gráfica de línea: las marcas oficiales en trazo sólido y las no oficiales punteadas."),
    nota("progresion-referencias", "Las líneas de referencia (su mejor marca, el promedio) y la comparación con otro deportista redibujan la gráfica."),
    nota("progresion-tabla-datos", "El listado de marcas con evento, fecha, valor y tipo."),
    ir(p + ".html?sesion=1#/deportista/d5?evento=e1", "Ahora, el perfil de Mariana López, de tenis de mesa."),
    clic("perfil-tab-progresion", "Abrimos su pestaña «Progresión»."),
    nota("progresion-vacio", "Un deporte sin marca numérica dice «Sin progresión por marca»."),
  ]);

  const registrar = (perfil) => perfil.concat([
    clic("perfil-registrar-resultado", "Pulsamos «Registrar resultado»."),
    nota("registrar-form", "Se abre el formulario con la prueba, la marca, el tipo de resultado, la posición y una nota."),
    clic("registrar-guardar", "Guardamos con la marca vacía."),
    nota("registrar-error", "El campo marca se pone en error y explica en qué unidad escribirla."),
    clic("registrar-cancelar", "Cancelamos."),
  ]);

  const marcador = (p) => EV(p).concat([
    clic("evento-tab-conjunto", "Pasamos a «Deportes de conjunto»."),
    nota("evento-enfrentamientos", "La sección Enfrentamientos muestra cada cruce como «equipo vs equipo», pendiente o registrado."),
    clic("enfrentamiento-abrir-enf-e1-c1", "Pulsamos «Registrar marcador» del primer cruce."),
    nota("enfrentamiento-form", "Dos marcadores y el ganador (o empate); el ganador sugerido sale del marcador."),
    clic("enfrentamiento-guardar", "Guardamos sin llenar nada."),
    nota("enfrentamiento-error", "Pide los dos marcadores y el ganador; con un ganador que no coincide con el marcador también se rechaza."),
    clic("enfrentamiento-cancelar", "Cancelamos."),
    ir(p + ".html?sesion=1#/evento/e5", "Ahora, el evento programado de Dakar."),
    clic("evento-tab-conjunto", "Pasamos a «Deportes de conjunto»."),
    nota("enfrentamientos-bloqueado", "Mientras el evento no inicia, el registro queda bloqueado y el botón del cruce está inactivo."),
  ]);

  window.CASOS_CICLO = [
    { id: "1.4", titulo: "Aviso de actualización obligatoria", plataformas: ["mobile", "web"],
      falta: "Sin ?tienda=1 no sale el botón «Actualizar» y ese caso no se recorre aquí; en la demo nada enlaza a la pantalla, solo se abre por enlace directo.",
      steps: [
        ir("index.html?sesion=1#/actualizar?tienda=1", "La app real detecta una versión obligatoria y muestra esta pantalla, sin barra ni salida."),
        nota("actualizar-titulo", "«Nueva versión disponible»."),
        nota("actualizar-texto", "Pide actualizar la aplicación."),
        clic("actualizar-boton", "Con enlace a la tienda aparece «Actualizar»."),
        nota("snackbar", "La demo avisa que en la app real se abre la tienda.")
      ],
      stepsWeb: [
        ir("web.html?sesion=1#/actualizar?tienda=1", "La web abre la pantalla de actualización a sangre, sin menú lateral."),
        nota("actualizar-titulo", "«Nueva versión disponible»."),
        nota("actualizar-texto", "Pide actualizar la aplicación."),
        clic("actualizar-boton", "Con enlace a la tienda aparece «Actualizar»."),
        nota("snackbar", "La demo avisa que en la app real se abre la tienda.")
      ] },
    { id: "7.1", titulo: "Mis asignaciones", plataformas: ["mobile", "web"],
      falta: "Solo lectura: asignar es del Comité, desde Plataforma. No se recorre el estado «Aún no tienes deportes asignados».",
      steps: asignaciones([
        ir("index.html?sesion=1#/eventos", INI),
        clic("nav-perfil", "Abrimos «Mi perfil»."),
        clic("perfil-mis-asignaciones", "En el móvil las asignaciones se abren desde aquí.")
      ]),
      stepsWeb: asignaciones([
        ir("web.html?sesion=1#/eventos", INI),
        clic("web-nav-asignaciones", "En la web «Mis asignaciones» está en el menú lateral.")
      ]) },
    { id: "7.2", titulo: "Mis deportes dentro de un evento", plataformas: ["mobile", "web"],
      falta: "Solo se recorre el evento en curso, donde ningún deporte de conjunto es del metodólogo; el aviso de «ninguno de mis deportes tiene deportistas» en la lista individual no se muestra.",
      steps: conjuntoMis("index"), stepsWeb: conjuntoMis("web") },
    { id: "7.3", titulo: "Clasificar al deportista en el ciclo", plataformas: ["mobile", "web"],
      falta: SIN_ESCRIBIR + "la categoría se elige en la lista del perfil y la etiqueta resultante no se muestra aquí. Los equipos no se clasifican; sí sus integrantes.",
      steps: clasif(PERFIL_M("d4", "Laura Restrepo"), "evento-lista", [
        clic("evento-filtro", "Abrimos el filtro de deportistas."),
        nota("filtro-clasificacion", "La clasificación también sirve de filtro."),
        clic("filtro-aplicar", "Aplicamos sin elegir categoría.")
      ]),
      stepsWeb: clasif(PERFIL_W("d4", "Laura Restrepo"), "evento-tabla", [
        nota("evento-tabla-clasificacion", "En la tabla, el desplegable «Clasificación» filtra por categoría.")
      ]) },
    { id: "7.4", titulo: "Datos generales del deportista", plataformas: ["mobile", "web"],
      falta: "Datos y foto de muestra, no pasan a producción. Los perfiles de equipo no los traen; salud y consentimientos quedan fuera (pendiente de PMO).",
      steps: datos(PERFIL_M("d4", "Laura Restrepo")), stepsWeb: datos(PERFIL_W("d4", "Laura Restrepo")) },
    { id: "7.5", titulo: "Editar y descargar el perfil", plataformas: ["web"],
      falta: SIN_ESCRIBIR + "«Guardar» conserva los valores de siempre. La app móvil no muestra estos botones.",
      steps: [],
      stepsWeb: PERFIL_W("d4", "Laura Restrepo").concat([
        clic("perfil-editar", "Pulsamos «Editar»."),
        nota("perfil-editar-form", "Un pop up con identificación, contacto e información complementaria."),
        clic("perfil-editar-guardar", "Guardamos."),
        nota("snackbar", "Avisa «Perfil actualizado» y el perfil muestra los datos."),
        clic("perfil-descargar", "Pulsamos «Descargar perfil»."),
        nota("snackbar", "Se baja un Excel con identificación, contacto, documentos e información complementaria.")
      ]) },
    { id: "7.6", titulo: "Trayectoria y evaluaciones del deportista", plataformas: ["mobile", "web"],
      falta: "No se recorren los textos vacíos «Aún no participa en eventos del ciclo.» ni «Aún no tiene evaluaciones registradas.».",
      steps: trayectoria(PERFIL_M("d1", "Javier Manríquez")), stepsWeb: trayectoria(PERFIL_W("d1", "Javier Manríquez")) },
    { id: "7.7", titulo: "Progresión de marcas del deportista", plataformas: ["mobile", "web"],
      falta: SIN_ESCRIBIR + "la prueba, las referencias y la comparación con otro deportista se cambian a mano. La pestaña no existe para equipos ni integrantes.",
      steps: progresion(PERFIL_M("d1", "Javier Manríquez"), "index"),
      stepsWeb: progresion(PERFIL_W("d1", "Javier Manríquez"), "web") },
    { id: "7.8", titulo: "Registrar un resultado", plataformas: ["mobile", "web"],
      falta: SIN_ESCRIBIR + "no se guarda una marca válida ni se ve en Progresión. Primera versión de muestra: la real la define el módulo de digitación.",
      steps: registrar(PERFIL_M("d1", "Javier Manríquez")), stepsWeb: registrar(PERFIL_W("d1", "Javier Manríquez")) },
    { id: "7.9", titulo: "Trayectoria de mi grupo de deportistas", plataformas: ["web"],
      falta: SIN_ESCRIBIR + "los filtros de evento, deporte, modalidad y prueba no se recorren. Solo web: en el móvil la ruta existe pero nada la enlaza.",
      steps: [],
      stepsWeb: [
        ir("web.html?sesion=1#/eventos", INI),
        clic("web-nav-trayectoria", "«Trayectoria» está en el menú lateral."),
        nota("trayectoria-alcance", "El grupo se elige entre «Mis deportes» y «Todos»."),
        nota("trayectoria-filtros", "Evento, deporte, modalidad y prueba: cada filtro se recalcula con lo que dejan los anteriores."),
        nota("trayectoria-grafica", "La tendencia del grupo: promedio y mejor marca."),
        nota("trayectoria-tabla-datos", "Por deportista: última marca, mejor marca y variación («Mejora» o «Baja»)."),
        { t: "click", sel: '[data-testid^="trayectoria-ir-"]', body: "Abrimos el perfil del primer deportista de la tabla." },
        nota("perfil-nombre", "Llegamos a su perfil.")
      ] },
    { id: "7.10", titulo: "Registrar un chequeo no oficial", plataformas: ["web"],
      falta: SIN_ESCRIBIR + "no se guarda un chequeo completo ni se ve su etiqueta «No oficial». Solo web: la app móvil no carga esta función.",
      steps: [],
      stepsWeb: [
        ir("web.html?sesion=1#/eventos", INI),
        clic("eventos-nuevo-chequeo", "Pulsamos «Nuevo chequeo»."),
        nota("chequeo-form", "Un pop up con tipo, nombre, fecha, deporte, lugar, deportistas y observaciones."),
        clic("chequeo-guardar", "Guardamos sin llenar nada."),
        nota("chequeo-error", "Los campos obligatorios marcan error y aparece «Revisa los campos obligatorios»."),
        clic("chequeo-cancelar", "Cancelamos.")
      ] },
    { id: "7.11", titulo: "Resultados no oficiales en un chequeo", plataformas: ["web"],
      falta: SIN_ESCRIBIR + "hace falta un chequeo ya creado (7.10 no puede crearlo aquí); sin él el primer clic no encuentra la tarjeta. Solo web.",
      steps: [],
      stepsWeb: [
        ir("web.html?sesion=1#/eventos", INI),
        { t: "click", sel: 'a[href^="#/chequeo/"]', body: "Abrimos un chequeo del listado." },
        nota("chequeo-datos", "Sus datos: fecha, deporte y lugar."),
        nota("chequeo-deportistas", "Los deportistas del chequeo."),
        nota("chequeo-registrar", "«Registrar resultado»: deportista, prueba, marca, unidad y nota."),
        clic("chequeo-res-guardar", "Registramos con la marca vacía."),
        nota("chequeo-res-marca", "La marca marca error: «Escribe la marca.»"),
        nota("chequeo-resultados", "Lo que se registra queda como resultado no oficial y alimenta la progresión, punteado.")
      ] },
    { id: "7.12", titulo: "Marcador de un enfrentamiento", plataformas: ["mobile", "web"],
      falta: SIN_ESCRIBIR + "no se ve un cruce ya registrado con su «Ganador» ni «Empate». Los cruces son de muestra.",
      steps: marcador("index"), stepsWeb: marcador("web") },
    { id: "7.13", titulo: "Estados de la web: cargando, error y vacío", plataformas: ["web"],
      falta: "Los modos Cargando, Error, Sin conexión y Vacío los elige el selector de estados del marco; un caso no puede cambiarlos. Aquí solo se ve el esqueleto breve de la carga normal.",
      steps: [],
      stepsWeb: [
        ir("web.html?sesion=1#/eventos", "Cada pantalla de la web muestra un esqueleto de carga antes de los datos. " + INI),
        nota("eventos-lista", "Pasado el esqueleto, los eventos."),
        clic("evento-card-e1", "Abrimos el evento: también pasa por su esqueleto."),
        nota("evento-nombre", "En Error o Sin conexión el mensaje trae «Reintentar»; en Vacío, el aviso de que aún no hay datos.")
      ] },
    /* La web no tiene login (como Plataforma): el caso lo dice y remite al celular */
    { id: "1.1", titulo: "La web entra sin iniciar sesión", plataformas: ["web"],
      falta: "El inicio de sesión con correo y contraseña solo existe en el celular; se recorre en el proyecto Metodólogos · App.",
      steps: [
        ir("web.html#/eventos", "Abrimos la web del metodólogo."),
        nota("eventos-scroll", "Entra directo a Eventos, sin splash ni inicio de sesión, igual que Plataforma y Landing."),
        nota("web-cerrar-sesion", "«Cerrar sesión» vuelve a Eventos: en la web no hay pantalla de login a la cual volver.")
      ] },
    /* En el celular estas funciones no existen: el caso muestra dónde faltarían */
    { id: "7.5", titulo: "Editar y descargar el perfil: solo en la web", plataformas: ["mobile"],
      falta: "El celular no trae «Editar perfil» ni «Descargar perfil»; se recorren en Plataforma (Metodólogo · Web).",
      steps: PERFIL_M("d4", "Laura Restrepo").concat([
        nota("perfil-datos-generales", "En el celular los datos generales se consultan, pero no se editan ni se descargan.")
      ]) },
    { id: "7.10", titulo: "Chequeos no oficiales: solo en la web", plataformas: ["mobile"],
      falta: "El celular no carga los chequeos; «Nuevo chequeo» se recorre en Plataforma (Metodólogo · Web).",
      steps: [ir("index.html?sesion=1#/eventos", INI), nota("eventos-lista", "El listado del celular no tiene «Nuevo chequeo»: los chequeos y competencias no oficiales se crean en la web.")] },
    { id: "7.11", titulo: "Resultados de un chequeo: solo en la web", plataformas: ["mobile"],
      falta: "Sin chequeos en el celular no hay dónde registrar sus marcas; se recorre en Plataforma (Metodólogo · Web).",
      steps: [ir("index.html?sesion=1#/eventos", INI), nota("eventos-lista", "Aquí solo salen los eventos oficiales; los chequeos y sus marcas no oficiales viven en la web.")] },
    { id: "7.13", titulo: "Estados de carga y error: propuesta de la web", plataformas: ["mobile"],
      falta: "Los estados Cargando, Error, Sin conexión y Vacío son una propuesta solo para la web; se recorren en Plataforma.",
      steps: [ir("index.html?sesion=1#/eventos", INI), nota("eventos-lista", "El celular conserva el comportamiento de la app real; la propuesta de estados es de la web.")] }
    ,
    /* En el celular la ruta existe pero nada la enlaza: se entra por dirección */
    { id: "7.9", titulo: "Trayectoria de mi grupo en el celular", plataformas: ["mobile"],
      falta: "Ninguna pantalla del celular enlaza a «Trayectoria» (pendiente de decidir); el caso entra por la dirección. Los filtros son listas y el caso no puede elegir en ellas.",
      steps: [
        ir("index.html?sesion=1#/trayectoria", "Entramos directo al tablero «Trayectoria»."),
        nota("trayectoria-alcance", "«Mis deportes | Todos» decide si veo solo mi grupo o a todos."),
        nota("trayectoria-filtros", "Evento, Deporte, Modalidad y Prueba se ajustan entre sí."),
        nota("trayectoria-grafica", "«Tendencia del grupo»: el promedio y el mejor del grupo, solo con marcas oficiales."),
        nota("trayectoria-tabla-datos", "«Detalle por deportista»: última marca, mejor marca y si mejora o baja.")
      ] }
  ];
})();
