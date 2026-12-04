window.CASOS = [
  { id: "1", hu: ["HU-01"], titulo: "Abrir un evento desde el listado", plataforma: "web",
    steps: [
      { t: "goto", body: "Empezamos en el listado de eventos." },
      { t: "note", sel: "#nws-q", body: "Se puede buscar por nombre." },
      { t: "click", sel: "a.ec-main", body: "Abrimos el primer evento." }
    ], falta: "" },
  { id: "2", hu: ["HU-02"], titulo: "Medallería como Comité", plataforma: "web",
    steps: [
      { t: "goto", url: "../../../platform/index.html#/eventos/copa-coc-cali-2026?tab=medalleria", body: "Medallería del evento finalizado." },
      { t: "note", sel: ".nwtab-md-card", body: "El medallero se consulta, no se edita." },
      { t: "click", sel: "[data-md-more]", body: "Mostramos todos los deportes con medalla." }
    ], falta: "Elegir el rol Comité en «Ver como». Contrato de datos sin confirmar con backend." },
  { id: "3", hu: ["HU-03"], titulo: "Registrar medallas como Admin", plataforma: "web",
    steps: [
      { t: "goto", url: "../../../platform/index.html#/eventos/copa-coc-cali-2026?tab=medalleria", body: "Medallería del evento finalizado." },
      { t: "click", sel: "#md-registrar", body: "El Admin abre el registro de medallas." },
      { t: "note", sel: "#cap-ronda", body: "Filtra por ronda para asignar medallas." }
    ], falta: "Elegir el rol Admin en «Ver como». Las medallas no persisten." }
];
