window.CASOS = [
  { id: "1", hu: ["HU-01"], titulo: "Portada y eventos del ciclo", plataforma: "web",
    steps: [
      { t: "goto", body: "Empezamos en la portada pública." },
      { t: "note", sel: "#lp-events-box", body: "Eventos agrupados por estado." },
      { t: "click", sel: "#lp-events-box a", body: "Abrimos un evento." }
    ], falta: "" },
  { id: "2", hu: ["HU-02"], titulo: "Medallería de un evento finalizado", plataforma: "web",
    steps: [
      { t: "goto", url: "../../../landing/index.html#/eventos/copa-coc-cali-2026?tab=medalleria", body: "Medallería pública del evento." },
      { t: "note", sel: ".lp-md", body: "Solo consulta: sin registro de medallas." }
    ], falta: "" }
  ,{ id: "3", hu: ["HU-03"], titulo: "Del medallero al deportista", plataforma: "web",
    steps: [
      { t: "goto", url: "../../../landing/index.html#/eventos/suramericanos-sante-fe-2026?tab=medalleria", body: "Medallería de Santa Fe 2026." },
      { t: "note", sel: ".lp-mrow a", body: "Cada país del medallero es un enlace a su delegación." },
      { t: "goto", url: "../../../landing/index.html#/eventos/suramericanos-sante-fe-2026/delegaciones/pais-co", body: "Ficha de la delegación: medallas por deporte, destacados y deportistas." },
      { t: "goto", url: "../../../landing/index.html#/eventos/suramericanos-sante-fe-2026/deportistas/giraldo-montoya-juan-jose-co", body: "Ficha del deportista: sus rondas con puesto, marca y medalla." },
      { t: "goto", url: "../../../landing/index.html#/eventos/suramericanos-sante-fe-2026/pruebas/nat-100m-pecho-m", body: "Cada ronda lleva a su prueba, y la prueba a sus medallistas." }
    ], falta: "Identificador de deportista, foto, edad y club (pedido a dev n.º 1). Medallero por país parcial: 8 de 14 jornadas (n.º 6)." },
  { id: "4", hu: ["HU-04"], titulo: "¿Dónde se juega? De la ronda a la ciudad", plataforma: "web",
    steps: [
      { t: "goto", url: "../../../landing/index.html#/eventos/jja-2026?tab=calendario-resultados", body: "Calendario de un evento en curso." },
      { t: "note", sel: ".lp-sub a", body: "La ronda y el escenario de cada prueba son enlaces." },
      { t: "goto", url: "../../../landing/index.html#/eventos/jja-2026/sedes", body: "Sedes del evento con sus escenarios." },
      { t: "goto", url: "../../../landing/index.html#/ciudades/barranquilla", body: "La ciudad reúne los eventos y las sedes que alberga." }
    ], falta: "Catálogo de sedes con escenarios, dirección y coordenadas (pedido a dev n.º 3); la ciudad como entidad (n.º 7)." },
  { id: "5", hu: ["HU-03"], titulo: "Lo que falta del dato: supuestos a la vista", plataforma: "web",
    steps: [
      { t: "goto", url: "../../../landing/index.html#/eventos/suramericanos-sante-fe-2026/deportistas/giraldo-montoya-juan-jose-co", body: "Cada dato inventado lleva una marca «Supuesto» con lo que falta y el pedido a dev." },
      { t: "goto", url: "../../../landing/index.html#/eventos/suramericanos-sante-fe-2026/deportistas/giraldo-montoya-juan-jose-co?supuestos=0", body: "Con «?supuestos=0» las marcas se ocultan para presentar limpio." }
    ], falta: "Los 7 pedidos a dev están en shared/explorador/supuestos.js." }
];
