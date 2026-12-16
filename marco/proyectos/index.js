/* Generado por scripts/registrar.mjs: no editar a mano. */
window.DEMO = {
  "nombre": "Aplicativos Ciclo Olímpico",
  "titulo": "Aplicativos Ciclo Olímpico",
  "cliente": "Comité Olímpico Colombiano",
  "iniciales": "EC",
  "sdk": "stencil",
  "icono": "../shared/assets/coc_logo.png"
};
window.PROYECTOS = [
  {
    "id": "landing",
    "motor": 1,
    "nombre": "Landing",
    "fase": "Fase 1",
    "etiqueta": "COC",
    "orden": 1,
    "descripcion": "Sitio público de eventos: calendario, resultados y medallería.",
    "roles": [
      {
        "id": "visitante",
        "etiqueta": "Visitante",
        "ini": "VI",
        "desc": "Consulta eventos, medallería y fichas sin iniciar sesión.",
        "puede": [
          "eventos",
          "calendario",
          "resultados",
          "medalleria",
          "fichas",
          "deportistas",
          "delegaciones",
          "datos",
          "reportar"
        ]
      }
    ],
    "capacidades": [
      {
        "id": "eventos",
        "etiqueta": "Ver los eventos del ciclo y en qué momento están",
        "grupo": "Eventos y calendario"
      },
      {
        "id": "calendario",
        "etiqueta": "Seguir el calendario y lo que se juega hoy",
        "grupo": "Eventos y calendario"
      },
      {
        "id": "resultados",
        "etiqueta": "Ver el resultado completo de una prueba",
        "grupo": "Eventos y calendario"
      },
      {
        "id": "medalleria",
        "etiqueta": "Ver la medallería por país, por deporte y por delegación",
        "grupo": "Medallería"
      },
      {
        "id": "fichas",
        "etiqueta": "Abrir fichas de deporte, prueba, ronda, escenario, sede y ciudad",
        "grupo": "Fichas y personas"
      },
      {
        "id": "deportistas",
        "etiqueta": "Buscar deportistas y ver su ficha",
        "grupo": "Fichas y personas"
      },
      {
        "id": "delegaciones",
        "etiqueta": "Ver las delegaciones y sus resultados",
        "grupo": "Fichas y personas"
      },
      {
        "id": "datos",
        "etiqueta": "Descargar boletines y datos oficiales",
        "grupo": "Datos y soporte"
      },
      {
        "id": "reportar",
        "etiqueta": "Reportar una novedad",
        "grupo": "Datos y soporte"
      },
      {
        "id": "internos",
        "etiqueta": "Ver priorización, asignaciones o evaluaciones del Comité",
        "grupo": "Datos y soporte"
      }
    ],
    "apps": [
      {
        "id": "landing",
        "nombre": "Landing",
        "sdk": "stencil",
        "escenarios": [
          {
            "valor": "",
            "etiqueta": "Habitual"
          },
          {
            "valor": "2026-10-05",
            "etiqueta": "Sin eventos en curso"
          }
        ],
        "pantallas": [
          {
            "id": "portada",
            "titulo": "Portada",
            "hash": "#/"
          },
          {
            "id": "evento-finalizado",
            "titulo": "Evento finalizado",
            "hash": "#/eventos/copa-coc-cali-2026"
          },
          {
            "id": "evento-en-curso",
            "titulo": "Evento en curso",
            "hash": "#/eventos/jja-2026"
          },
          {
            "id": "evento-proximo",
            "titulo": "Evento próximo",
            "hash": "#/eventos/intercolegiados-2026"
          }
        ],
        "web": {
          "inicio": "../../../landing/index.html#/",
          "diferencias": {
            "visitante": "Sitio público, sin sesión: consulta lo publicado y no ve la priorización, las asignaciones ni las evaluaciones del Comité, que viven en Plataforma."
          }
        },
        "casos": "casos/landing.js"
      }
    ],
    "docs": {
      "fases": [
        {
          "id": "f1",
          "nombre": "Fase 1",
          "actual": true,
          "pestanas": [
            {
              "id": "para",
              "etiqueta": "Para qué existe",
              "seccion": "para",
              "fuente": "docs/trabajos.json"
            },
            {
              "id": "historias",
              "etiqueta": "Historias",
              "seccion": "historias"
            },
            {
              "id": "superficie",
              "etiqueta": "Superficie",
              "seccion": "superficie"
            },
            {
              "id": "flujos",
              "etiqueta": "Flujos",
              "seccion": "flujos",
              "fuente": "docs/flujos.json"
            },
            {
              "id": "supuestos",
              "etiqueta": "Supuestos",
              "seccion": "anexos",
              "fuente": "docs/supuestos.json",
              "final": true
            }
          ]
        }
      ],
      "vistas": "docs/vistas.json",
      "historias": "docs/historias.json"
    },
    "cambios": {
      "pendiente": [],
      "versiones": [
        {
          "version": "1.0.0",
          "fecha": "2026-12-16",
          "cambios": [
            {
              "id": "CH-003",
              "tipo": "ajuste",
              "texto": "Todo nombre en resultados, podios, medallería y deportes lleva a su ficha",
              "fecha": "2026-12-07",
              "ver": "../../../landing/index.html#/eventos/suramericanos-sante-fe-2026?tab=medalleria",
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
              "ver": "../../../landing/index.html#/eventos/suramericanos-sante-fe-2026/deportistas/giraldo-montoya-juan-jose-co",
              "commits": [
                "494060b",
                "f35df87"
              ]
            },
            {
              "id": "CH-006",
              "tipo": "nuevo",
              "texto": "Cada deporte, prueba, ronda, deportista, delegación, escenario, sede y ciudad tiene su ficha, con migas de pan y listados",
              "detalle": "Las fichas se enlazan entre sí en los dos sentidos.",
              "fecha": "2026-12-07",
              "app": "landing",
              "ver": "../../../landing/index.html#/eventos/suramericanos-sante-fe-2026/deportistas/giraldo-montoya-juan-jose-co",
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
              "detalle": "Salen la tabla con estado y fecha por prueba, el filtro de género, el buscador de pruebas y el modal de móvil; el estado y las fechas viven en Calendario y resultados.",
              "fecha": "2026-12-15",
              "app": "landing",
              "ver": "../../../landing/index.html#/eventos/suramericanos-sante-fe-2026?tab=deportes",
              "doc": "cambios/CH-016-la-pestana-deportes-pasa-a-ser-una.md",
              "commits": [
                "e47e65b"
              ]
            },
            {
              "id": "CH-017",
              "tipo": "ajuste",
              "texto": "Todas las fichas comparten un encabezado nuevo: imagen según el tipo, título solo con el nombre, género, estado y «Nuestro país» como etiquetas, cifras clave en casillas y acciones a la derecha",
              "detalle": "La ronda se titula con su fase y nombra la prueba debajo; los listados de sedes, deportistas y delegaciones muestran el total como etiqueta; las migas ya no repiten el nombre y «Volver» solo aparece en móvil.",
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
          "version": "0.1.0",
          "fecha": "2026-12-04",
          "cambios": [
            {
              "id": "CH-001",
              "tipo": "nuevo",
              "texto": "Demo montada en el marco: portada, eventos y medallería pública",
              "fecha": "2026-12-04"
            },
            {
              "id": "CH-002",
              "tipo": "ajuste",
              "texto": "Imágenes oficiales de eventos y podio con banderas",
              "fecha": "2026-12-04"
            }
          ]
        }
      ],
      "repo": "https://github.com/jguzman-naowee/demo-coc-design-landing-platform"
    }
  },
  {
    "id": "plataforma",
    "motor": 1,
    "nombre": "Plataforma",
    "fase": "Fase 1",
    "etiqueta": "COC",
    "orden": 2,
    "descripcion": "Gestión de eventos, calendario, medallería y deportistas del Ciclo Olímpico.",
    "roles": [
      {
        "id": "comite",
        "etiqueta": "Comité Olímpico",
        "ini": "CO",
        "desc": "Consulta analítica, eventos, perfiles y medallería; asigna deportes a los metodólogos y sigue su avance.",
        "puede": [
          "dashboard",
          "eventos",
          "perfiles",
          "clasificacion-ver",
          "medalleria-ver",
          "asignaciones-ver",
          "asignaciones-editar",
          "seguimiento"
        ]
      },
      {
        "id": "admin",
        "etiqueta": "Admin",
        "ini": "AD",
        "desc": "Ve lo mismo que el Comité, registra medallas y consulta Asignaciones sin poder editarlas.",
        "puede": [
          "dashboard",
          "eventos",
          "perfiles",
          "clasificacion-ver",
          "medalleria-ver",
          "medalleria-registrar",
          "asignaciones-ver",
          "seguimiento"
        ]
      },
      {
        "id": "metodologo",
        "etiqueta": "Metodólogo",
        "ini": "ME",
        "desc": "Trabaja en su propia app: ve sus deportes asignados, califica, registra resultados y chequeos y marca la clasificación del ciclo.",
        "puede": [
          "clasificacion-ver",
          "mis-asignaciones",
          "eventos-calificar",
          "calificar",
          "registrar-resultado",
          "clasificacion-marcar",
          "trayectoria",
          "chequeo",
          "perfil-deportista",
          "notificaciones"
        ]
      }
    ],
    "apps": [
      {
        "id": "plataforma",
        "nombre": "Plataforma",
        "sdk": "stencil",
        "rolInicial": "comite",
        "almacen": "coc.",
        "escenarios": [
          {
            "valor": "",
            "etiqueta": "Habitual"
          },
          {
            "valor": "2026-10-05",
            "etiqueta": "Sin eventos en curso"
          }
        ],
        "pantallas": [
          {
            "id": "dashboard",
            "titulo": "Dashboard Ciclo Olímpico",
            "hash": "#/dashboards"
          },
          {
            "id": "eventos",
            "titulo": "Eventos",
            "hash": "#/eventos"
          },
          {
            "id": "evento-finalizado",
            "titulo": "Evento finalizado",
            "hash": "#/eventos/copa-coc-cali-2026"
          },
          {
            "id": "evento-en-curso",
            "titulo": "Evento en curso",
            "hash": "#/eventos/jja-2026"
          },
          {
            "id": "evento-proximo",
            "titulo": "Evento próximo",
            "hash": "#/eventos/intercolegiados-2026"
          },
          {
            "id": "medalleria",
            "titulo": "Medallería",
            "hash": "#/eventos/copa-coc-cali-2026?tab=medalleria"
          }
        ],
        "web": {
          "inicio": "../../../platform/index.html#/eventos",
          "roles": [
            "comite",
            "admin"
          ],
          "diferencias": {
            "comite": "Asigna deportes a metodólogos; consulta medallería y seguimiento.",
            "admin": "Registra medallas; ve Asignaciones solo en consulta."
          }
        },
        "casos": "casos/plataforma.js"
      },
      {
        "id": "metodologos",
        "nombre": "Metodólogos",
        "sdk": "stencil",
        "web": {
          "inicio": "../../../metodologos/web.html?sesion=1#/eventos",
          "roles": [
            "metodologo"
          ],
          "diferencias": {
            "metodologo": "Otra app: no ve dashboard, medallería, asignaciones de otros ni seguimiento. Solo sus deportes, para calificar y registrar."
          }
        },
        "mobile": {
          "inicio": "../../../metodologos/index.html?sesion=1#/eventos",
          "diferencias": {
            "metodologo": "Celular: entra con inicio de sesión y trae lo mismo que la web, salvo chequeos y editar o descargar el perfil."
          }
        },
        "rolInicial": "metodologo",
        "almacen": "naowee.",
        "pantallas": [
          {
            "id": "met-login",
            "titulo": "Inicio de sesión",
            "hash": "#/login",
            "query": {
              "sesion": "0"
            }
          },
          {
            "id": "met-eventos",
            "titulo": "Eventos",
            "hash": "#/eventos",
            "query": {
              "sesion": "1"
            }
          },
          {
            "id": "met-evento",
            "titulo": "Detalle de evento",
            "hash": "#/evento/e1",
            "query": {
              "sesion": "1"
            }
          },
          {
            "id": "met-deportista",
            "titulo": "Perfil del deportista",
            "hash": "#/deportista/d1",
            "query": {
              "sesion": "1"
            }
          },
          {
            "id": "met-perfil",
            "titulo": "Mi perfil",
            "hash": "#/perfil",
            "query": {
              "sesion": "1"
            }
          },
          {
            "id": "met-asignaciones",
            "titulo": "Mis asignaciones",
            "hash": "#/asignaciones",
            "query": {
              "sesion": "1"
            }
          },
          {
            "id": "met-notificaciones",
            "titulo": "Notificaciones",
            "hash": "#/notificaciones",
            "query": {
              "sesion": "1"
            }
          }
        ],
        "casos": "casos/metodologos.js"
      }
    ],
    "docs": {
      "fases": [
        {
          "id": "f1",
          "nombre": "Fase 1",
          "actual": true,
          "pestanas": [
            {
              "id": "para",
              "etiqueta": "Para qué existe",
              "seccion": "para",
              "fuente": "docs/trabajos.json"
            },
            {
              "id": "historias",
              "etiqueta": "Historias",
              "seccion": "historias"
            },
            {
              "id": "superficie",
              "etiqueta": "Superficie",
              "seccion": "superficie"
            },
            {
              "id": "flujos",
              "etiqueta": "Flujos · Comité y Admin",
              "seccion": "flujos",
              "fuente": "docs/flujos-comite-admin.json"
            },
            {
              "id": "flujos-metodologo",
              "etiqueta": "Flujos · Metodólogo",
              "seccion": "flujos",
              "fuente": "docs/flujos-metodologo.json"
            },
            {
              "id": "flujos-roles",
              "etiqueta": "Flujos · Entre roles",
              "seccion": "flujos",
              "fuente": "docs/flujos-roles.json"
            },
            {
              "id": "anexos",
              "etiqueta": "Anexos",
              "seccion": "anexos",
              "fuente": "docs/anexos.json"
            }
          ]
        }
      ],
      "vistas": "docs/vistas.json",
      "historias": "docs/historias.json"
    },
    "cambios": {
      "pendiente": [],
      "versiones": [
        {
          "version": "0.3.0",
          "fecha": "2026-12-16",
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
          "version": "0.2.0",
          "fecha": "2026-12-04",
          "cambios": [
            {
              "id": "CH-005",
              "tipo": "nuevo",
              "texto": "Rol Metodólogo: la web de Metodólogos (calificar deportistas) entra a la Plataforma como una app más",
              "fecha": "2026-12-04",
              "app": "metodologos"
            },
            {
              "id": "CH-006",
              "tipo": "nuevo",
              "texto": "Perfil web en dos cards (deportista | datos) con pestañas Calificar / Historial",
              "fecha": "2026-12-04",
              "app": "metodologos"
            },
            {
              "id": "CH-007",
              "tipo": "nuevo",
              "texto": "Estados de la web de Metodólogos (cargando, error, sin conexión, vacío) desde el panel",
              "fecha": "2026-12-04",
              "app": "metodologos"
            }
          ]
        },
        {
          "version": "0.1.0",
          "fecha": "2026-12-04",
          "cambios": [
            {
              "id": "CH-001",
              "tipo": "nuevo",
              "texto": "Demo montada en el marco: roles Comité y Admin, escenarios y pantallas",
              "fecha": "2026-12-04"
            },
            {
              "id": "CH-002",
              "tipo": "nuevo",
              "texto": "Medallería por deporte y país, con registro de medallas para Admin",
              "fecha": "2026-12-04"
            },
            {
              "id": "CH-003",
              "tipo": "nuevo",
              "texto": "Dashboard con selector de año inicial y final: carga, vacío y error",
              "fecha": "2026-12-04"
            },
            {
              "id": "CH-004",
              "tipo": "ajuste",
              "texto": "Imágenes oficiales de eventos y logo Colombia | Eventos en el menú",
              "fecha": "2026-12-04"
            }
          ]
        }
      ],
      "repo": "https://github.com/jguzman-naowee/demo-coc-design-landing-platform"
    },
    "capacidades": [
      {
        "id": "dashboard",
        "etiqueta": "Consultar el Dashboard Ciclo Olímpico",
        "grupo": "Analítica y eventos"
      },
      {
        "id": "eventos",
        "etiqueta": "Consultar eventos con todas sus pestañas (Información, Deportes, Nominal, Calendario y resultados, Boletines)",
        "grupo": "Analítica y eventos"
      },
      {
        "id": "perfiles",
        "etiqueta": "Abrir perfiles de deporte y de delegación",
        "grupo": "Analítica y eventos"
      },
      {
        "id": "clasificacion-ver",
        "etiqueta": "Ver la clasificación del ciclo (Priorizado o Estratégico) en listas y filtros",
        "grupo": "Analítica y eventos"
      },
      {
        "id": "medalleria-ver",
        "etiqueta": "Consultar la medallería del evento",
        "grupo": "Medallería"
      },
      {
        "id": "medalleria-registrar",
        "etiqueta": "Registrar medallas",
        "grupo": "Medallería"
      },
      {
        "id": "asignaciones-ver",
        "etiqueta": "Consultar qué deportes acompaña cada metodólogo",
        "grupo": "Gestión de metodólogos"
      },
      {
        "id": "asignaciones-editar",
        "etiqueta": "Asignar deportes a metodólogos, en general o por evento",
        "grupo": "Gestión de metodólogos"
      },
      {
        "id": "seguimiento",
        "etiqueta": "Ver el seguimiento de evaluaciones por metodólogo",
        "grupo": "Gestión de metodólogos"
      },
      {
        "id": "mis-asignaciones",
        "etiqueta": "Ver sus deportes asignados («Mis asignaciones» y filtro «Mis deportes»)",
        "grupo": "Trabajo del metodólogo",
        "aplica": [
          "metodologo"
        ]
      },
      {
        "id": "eventos-calificar",
        "etiqueta": "Ver los eventos y deportistas que le toca calificar",
        "grupo": "Trabajo del metodólogo",
        "aplica": [
          "metodologo"
        ]
      },
      {
        "id": "calificar",
        "etiqueta": "Calificar deportistas: individual, de conjunto y por integrante",
        "grupo": "Trabajo del metodólogo",
        "aplica": [
          "metodologo"
        ]
      },
      {
        "id": "registrar-resultado",
        "etiqueta": "Registrar resultados y marcadores de enfrentamientos",
        "grupo": "Trabajo del metodólogo",
        "aplica": [
          "metodologo"
        ]
      },
      {
        "id": "clasificacion-marcar",
        "etiqueta": "Marcar la clasificación del ciclo de un deportista",
        "grupo": "Trabajo del metodólogo",
        "aplica": [
          "metodologo"
        ]
      },
      {
        "id": "trayectoria",
        "etiqueta": "Ver progresión y trayectoria de los deportistas",
        "grupo": "Trabajo del metodólogo",
        "aplica": [
          "metodologo"
        ]
      },
      {
        "id": "chequeo",
        "etiqueta": "Crear chequeos o competencias no oficiales (solo web)",
        "grupo": "Trabajo del metodólogo",
        "aplica": [
          "metodologo"
        ]
      },
      {
        "id": "perfil-deportista",
        "etiqueta": "Editar y descargar el perfil del deportista (solo web)",
        "grupo": "Trabajo del metodólogo",
        "aplica": [
          "metodologo"
        ]
      },
      {
        "id": "notificaciones",
        "etiqueta": "Recibir avisos de sus deportistas",
        "grupo": "Trabajo del metodólogo",
        "aplica": [
          "metodologo"
        ]
      }
    ]
  },
  {
    "id": "metodologos-app",
    "motor": 1,
    "nombre": "Metodólogos · App",
    "fase": "Fase 1",
    "etiqueta": "COC",
    "orden": 3,
    "descripcion": "App móvil del metodólogo: eventos, deportistas y calificación.",
    "roles": [
      {
        "id": "metodologo",
        "etiqueta": "Metodólogo",
        "ini": "ME",
        "desc": "Ve sus deportes asignados, califica a sus deportistas, registra resultados y enfrentamientos y marca la clasificación del ciclo.",
        "puede": [
          "mis-asignaciones",
          "eventos",
          "calificar",
          "enfrentamientos",
          "notificaciones",
          "perfil-deportista",
          "progresion",
          "registrar-resultado",
          "clasificacion-marcar"
        ]
      }
    ],
    "capacidades": [
      {
        "id": "mis-asignaciones",
        "etiqueta": "Ver mis deportes asignados",
        "grupo": "Mi trabajo"
      },
      {
        "id": "eventos",
        "etiqueta": "Ver mis eventos y sus deportes",
        "grupo": "Mi trabajo"
      },
      {
        "id": "calificar",
        "etiqueta": "Calificar a deportistas y equipos",
        "grupo": "Mi trabajo"
      },
      {
        "id": "enfrentamientos",
        "etiqueta": "Registrar el marcador de un enfrentamiento",
        "grupo": "Mi trabajo"
      },
      {
        "id": "notificaciones",
        "etiqueta": "Recibir avisos de mis deportistas",
        "grupo": "Mi trabajo"
      },
      {
        "id": "perfil-deportista",
        "etiqueta": "Consultar perfil, trayectoria y evaluaciones",
        "grupo": "El deportista"
      },
      {
        "id": "progresion",
        "etiqueta": "Ver la progresión de marcas",
        "grupo": "El deportista"
      },
      {
        "id": "registrar-resultado",
        "etiqueta": "Registrar un resultado",
        "grupo": "El deportista"
      },
      {
        "id": "clasificacion-marcar",
        "etiqueta": "Marcar la clasificación del ciclo",
        "grupo": "El deportista"
      },
      {
        "id": "chequeo",
        "etiqueta": "Registrar chequeos y sus resultados no oficiales",
        "grupo": "Solo en la web",
        "aplica": []
      },
      {
        "id": "perfil-editar",
        "etiqueta": "Editar y descargar el perfil del deportista",
        "grupo": "Solo en la web",
        "aplica": []
      },
      {
        "id": "trayectoria-grupo",
        "etiqueta": "Abrir «Trayectoria» del grupo desde el menú",
        "grupo": "Solo en la web",
        "aplica": []
      }
    ],
    "apps": [
      {
        "id": "metodologos",
        "nombre": "Metodólogos",
        "sdk": "stencil",
        "mobile": {
          "inicio": "../../../metodologos/index.html",
          "diferencias": {
            "metodologo": "Celular: entra con inicio de sesión. No trae chequeos ni editar o descargar el perfil, y «Trayectoria» no tiene enlace; eso está en la web, dentro de Plataforma."
          }
        },
        "almacen": "naowee.",
        "pantallas": [
          {
            "id": "met-login",
            "titulo": "Inicio de sesión",
            "hash": "#/login",
            "query": {
              "sesion": "0"
            }
          },
          {
            "id": "met-eventos",
            "titulo": "Eventos",
            "hash": "#/eventos",
            "query": {
              "sesion": "1"
            }
          },
          {
            "id": "met-evento",
            "titulo": "Detalle de evento",
            "hash": "#/evento/e1",
            "query": {
              "sesion": "1"
            }
          },
          {
            "id": "met-deportista",
            "titulo": "Perfil del deportista",
            "hash": "#/deportista/d1",
            "query": {
              "sesion": "1"
            }
          },
          {
            "id": "met-perfil",
            "titulo": "Mi perfil",
            "hash": "#/perfil",
            "query": {
              "sesion": "1"
            }
          },
          {
            "id": "met-asignaciones",
            "titulo": "Mis asignaciones",
            "hash": "#/asignaciones",
            "query": {
              "sesion": "1"
            }
          },
          {
            "id": "met-notificaciones",
            "titulo": "Notificaciones",
            "hash": "#/notificaciones",
            "query": {
              "sesion": "1"
            }
          }
        ],
        "casos": "casos/metodologos.js"
      }
    ],
    "docs": {
      "fases": [
        {
          "id": "f1",
          "nombre": "Fase 1",
          "actual": true,
          "pestanas": [
            {
              "id": "para",
              "etiqueta": "Para qué existe",
              "seccion": "para",
              "fuente": "docs/trabajos.json"
            },
            {
              "id": "historias",
              "etiqueta": "Historias",
              "seccion": "historias"
            },
            {
              "id": "superficie",
              "etiqueta": "Superficie",
              "seccion": "superficie"
            },
            {
              "id": "flujos",
              "etiqueta": "Flujos",
              "seccion": "flujos",
              "fuente": "docs/flujos.json"
            },
            {
              "id": "anexos",
              "etiqueta": "Anexos",
              "seccion": "anexos",
              "fuente": "docs/anexos.json"
            }
          ]
        }
      ],
      "vistas": "docs/vistas.json",
      "historias": "docs/historias.json"
    },
    "cambios": {
      "pendiente": [],
      "versiones": [
        {
          "version": "0.2.0",
          "fecha": "2026-12-16",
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
        },
        {
          "version": "0.1.0",
          "fecha": "2026-12-04",
          "cambios": [
            {
              "id": "CH-001",
              "tipo": "nuevo",
              "texto": "Demo montada en el marco: app móvil de Metodólogos con 21 casos guiados",
              "fecha": "2026-12-04"
            },
            {
              "id": "CH-002",
              "tipo": "nuevo",
              "texto": "Calificar a cada integrante dentro de la prueba de conjunto; los integrantes heredan las pruebas del equipo",
              "fecha": "2026-12-04"
            },
            {
              "id": "CH-003",
              "tipo": "ajuste",
              "texto": "Pestañas del evento en dos líneas fijas, botón circular en la tarjeta del evento y etiqueta «Internacional»",
              "fecha": "2026-12-04"
            },
            {
              "id": "CH-004",
              "tipo": "nuevo",
              "texto": "La sesión se conserva hasta cerrar sesión",
              "fecha": "2026-12-04"
            }
          ]
        }
      ],
      "repo": "https://github.com/jguzman-naowee/demo-coc-design-landing-platform"
    }
  }
];
