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
    "roles": [],
    "capacidades": [],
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
          "inicio": "../../../landing/index.html#/"
        },
        "casos": "casos/landing.js"
      }
    ],
    "docs": {
      "fases": [],
      "historias": "docs/historias.json"
    },
    "cambios": {
      "pendiente": [],
      "versiones": [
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
        "desc": "Consulta eventos, resultados y medallería."
      },
      {
        "id": "admin",
        "etiqueta": "Admin",
        "ini": "AD",
        "desc": "Además registra medallas."
      },
      {
        "id": "metodologo",
        "etiqueta": "Metodólogo",
        "ini": "ME",
        "desc": "Califica a los deportistas de un evento."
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
            "admin": "Registra medallas en Medallería."
          }
        },
        "casos": "casos/plataforma.js"
      },
      {
        "id": "metodologos",
        "nombre": "Metodólogos",
        "sdk": "stencil",
        "web": {
          "inicio": "../../../metodologos/web.html",
          "roles": [
            "metodologo"
          ],
          "diferencias": {
            "metodologo": "Ve solo eventos y deportistas para calificar."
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
              "id": "prd-web",
              "etiqueta": "PRD web Metodólogos",
              "url": "../../../metodologos/docs/web-prd-calificacion-individual-conjunto.html"
            }
          ]
        }
      ],
      "historias": "docs/historias.json"
    },
    "cambios": {
      "pendiente": [],
      "versiones": [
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
    }
  },
  {
    "id": "metodologos-app",
    "motor": 1,
    "nombre": "Metodólogos · App",
    "fase": "Fase 1",
    "etiqueta": "COC",
    "orden": 3,
    "descripcion": "App móvil del metodólogo: eventos, deportistas y calificación.",
    "roles": [],
    "capacidades": [],
    "apps": [
      {
        "id": "metodologos",
        "nombre": "Metodólogos",
        "sdk": "stencil",
        "mobile": {
          "inicio": "../../../metodologos/index.html"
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
      "fases": [],
      "historias": "docs/historias.json"
    },
    "cambios": {
      "pendiente": [],
      "versiones": [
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
