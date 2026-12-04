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
];
