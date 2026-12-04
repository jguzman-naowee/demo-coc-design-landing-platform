/* Generado por scripts/registrar.mjs: no editar a mano. */
window.DEMO = {
  "nombre": "Aplicativos Ciclo Olímpico",
  "titulo": "Ciclo Olímpico",
  "cliente": "Comité Olímpico Colombiano",
  "iniciales": "EC",
  "sdk": "stencil"
};
window.PROYECTOS = [
  {
    "id": "landing",
    "motor": 1,
    "nombre": "Landing",
    "fase": "Fase 1",
    "etiqueta": "COC",
    "descripcion": "Sitio público de eventos: calendario, resultados y medallería.",
    "roles": [],
    "capacidades": [],
    "apps": [
      {
        "id": "landing",
        "nombre": "Landing",
        "sdk": "original",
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
  }
];
