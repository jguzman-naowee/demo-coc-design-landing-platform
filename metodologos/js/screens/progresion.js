/* Pestaña «Progresión» del perfil del deportista (app y web): selector de prueba, gráfica de línea con puntos clicables y tabla.
   Compara contra su mejor marca y el promedio de la prueba, o contra otro deportista. MUESTRA, NO PASA A PROD (ver Marcas).
   Progresion.panel(d) → HTML; Progresion.montar(panel, d) → limpieza. */
(() => {
  "use strict";
  const esc = Ui.esc, M = () => window.Marcas;
  const REFS = [{ id: "ninguna", label: "Sin líneas de referencia" }, { id: "mejor", label: "Su mejor marca" }, { id: "promedio", label: "Promedio de la prueba" }, { id: "ambas", label: "Mejor marca y promedio" }];
  const estado = {}; /* por deportista: se conserva al cambiar de pestaña */
  const COL = { a: "var(--naotech-primary-color-700)", b: "var(--naotech-informative-color-700)", mejor: "var(--naotech-positive-color-700)", prom: "var(--naotech-neutral-color-600)" };
  const titulo = (t) => '<h2 class="t-subtitle" style="color:var(--negro)">' + esc(t) + "</h2>";

  function panel(d) {
    if (!M().aplica(d)) {
      return titulo("Progresión") + '<nwt-empty-state class="pg-vacio" data-testid="progresion-vacio" heading="Sin progresión por marca" description="La progresión se calcula por deportista y solo en pruebas con marca numérica (atletismo, natación, ciclismo y gimnasia). Los equipos, sus integrantes y los deportes sin marca no la tienen."></nwt-empty-state>';
    }
    return titulo("Progresión") + '<p class="t-body pf-intro">Evolución de las marcas por prueba. Toca un punto para ver el evento y la fecha.</p>' +
      '<div class="pg-filtros" data-testid="progresion-filtros"><nwt-select class="pg-prueba" nwt-size="medium" data-testid="progresion-prueba"></nwt-select>' +
      '<nwt-select class="pg-refs" nwt-size="medium" data-testid="progresion-referencias"></nwt-select>' +
      '<nwt-select class="pg-otro" nwt-size="medium" data-testid="progresion-otro"></nwt-select></div>' +
      '<div class="pg-grafica" data-testid="progresion-grafica"></div>' +
      '<div class="pg-tabla" data-testid="progresion-tabla"></div>' +
      '<p class="co-nota pg-muestra" data-testid="progresion-muestra">Marcas de muestra: no pasan a producción. Las que se registran desde «Registrar resultado» y los chequeos se suman aquí.</p>';
  }

  function montar(root, d) {
    if (!M().aplica(d)) return () => {};
    const Mk = M(), pruebas = () => Mk.pruebasDe(d);
    const st = estado[d.id] = Object.assign({ prueba: pruebas()[0], refs: "ambas", otro: "ninguno" }, estado[d.id]);
    if (!pruebas().includes(st.prueba)) st.prueba = pruebas()[0];
    const selP = root.querySelector(".pg-prueba"), selR = root.querySelector(".pg-refs"), selO = root.querySelector(".pg-otro");
    let graf = null;

    const opcionesOtro = () => [{ key: "ninguno", label: "Sin comparar", value: "ninguno" }].concat(Mk.pares(st.prueba, d.id).map((p) => ({ key: p.id, label: p.nombre + (p.muestra ? " (muestra)" : ""), value: p.id })));
    function opciones() {
      selP.label = "Prueba"; selP.options = pruebas().map((p) => ({ key: p, label: p, value: p })); selP.value = st.prueba;
      selR.label = "Líneas de referencia"; selR.options = REFS.map((r) => ({ key: r.id, label: r.label, value: r.id })); selR.value = st.refs;
      selO.label = "Comparar con otro deportista"; selO.options = opcionesOtro();
      if (!selO.options.some((o) => o.value === st.otro)) st.otro = "ninguno";
      selO.value = st.otro;
    }

    function dibujar() {
      const e = Mk.espec(st.prueba), propia = Mk.serie(d.id, st.prueba), series = [{ id: d.id, nombre: d.nombre, color: COL.a, puntos: propia }];
      if (st.otro !== "ninguno") series.push({ id: st.otro, nombre: Mk.nombreDe(st.otro), color: COL.b, puntos: Mk.serie(st.otro, st.prueba) });
      const refs = [];
      if (st.refs === "mejor" || st.refs === "ambas") refs.push({ nombre: "Su mejor marca", valor: Mk.mejor(propia, e), color: COL.mejor });
      if (st.refs === "promedio" || st.refs === "ambas") refs.push({ nombre: "Promedio de la prueba", valor: Mk.promedio(st.prueba), color: COL.prom });
      if (graf) graf.destroy();
      graf = Grafica.montar(root.querySelector(".pg-grafica"), { series, refs, esp: e, etiqueta: "Progresión de " + d.nombre + " en " + st.prueba });
      tabla(propia, e);
    }

    function tabla(serie, e) {
      const cont = root.querySelector(".pg-tabla");
      const cols = [{ title: "Evento", size: "1.8fr" }, { title: "Fecha", size: "5.2rem" }, { title: "Marca", size: "4.2rem" }, { title: "Tipo", size: "4.8rem" }];
      const orden = serie.slice().sort((a, b) => b.t - a.t);
      /* App: una tarjeta por marca (el nombre del evento va completo); web: la tabla */
      if (!(document.documentElement.classList.contains("web") && matchMedia("(min-width:900px)").matches)) {
        cont.innerHTML = orden.length
          ? '<ul class="pg-marcas" data-testid="progresion-tabla-datos" aria-label="' + esc("Marcas de " + d.nombre + " en " + st.prueba) + '">' + orden.map((p) =>
              '<li class="pg-marca"><div class="pg-marca-cab"><span class="pg-marca-ev">' + esc(p.evento) + '</span><b class="pg-marca-val">' + esc(Mk.fmt(p.valor, e)) + "</b></div>" +
              '<div class="pg-marca-pie"><span class="pg-marca-fecha">' + esc(Data.fechaCorta(p.fecha)) + '</span><nwt-badge nwt-theme="' + (p.tipo === "oficial" ? "positive" : "caution") + '" nwt-variant="quiet" nwt-size="small">' + (p.tipo === "oficial" ? "Oficial" : "No oficial") + "</nwt-badge></div></li>").join("") + "</ul>"
          : '<p class="co-nota">Aún no hay marcas en esta prueba.</p>';
        return;
      }
      const filas = orden.map((p) => ({ cells: [esc(p.evento), esc(Data.fechaCorta(p.fecha)), "<b>" + esc(Mk.fmt(p.valor, e)) + "</b>", p.tipo === "oficial" ? "Oficial" : "No oficial"] }));
      cont.innerHTML = NwDatatable.html({ columns: cols, rows: filas, label: "Marcas de " + d.nombre + " en " + st.prueba, testid: "progresion-tabla-datos", empty: '<p class="co-nota">Aún no hay marcas en esta prueba.</p>' });
      NwDatatable.mount(cont);
    }

    Ui.cuando("nwt-select", opciones);
    selP.addEventListener("nwtChange", (ev) => { if (ev.detail && ev.detail !== st.prueba) { st.prueba = ev.detail; st.otro = "ninguno"; selO.options = opcionesOtro(); selO.value = "ninguno"; dibujar(); } });
    selR.addEventListener("nwtChange", (ev) => { if (ev.detail && ev.detail !== st.refs) { st.refs = ev.detail; dibujar(); } });
    selO.addEventListener("nwtChange", (ev) => { if (ev.detail && ev.detail !== st.otro) { st.otro = ev.detail; dibujar(); } });
    /* Una marca nueva (Registrar resultado o un chequeo) repinta; puede traer una prueba que aún no estaba en la lista */
    const alRegistro = () => { opciones(); dibujar(); };
    document.addEventListener("coc-reg-cambio", alRegistro);
    dibujar();
    return () => { document.removeEventListener("coc-reg-cambio", alRegistro); if (graf) graf.destroy(); };
  }

  /* Deja elegida la prueba que se acaba de registrar */
  const elegirPrueba = (d, prueba) => { estado[d.id] = Object.assign(estado[d.id] || { refs: "ambas", otro: "ninguno" }, { prueba, otro: "ninguno" }); };
  window.Progresion = { panel, montar, elegirPrueba, COL, titulo };
})();
