/* Tablero «Trayectoria» (#/trayectoria, menú web del metodólogo): tendencia de un grupo de deportistas en una prueba y detalle por deportista.
   Filtros: evento, deporte, modalidad y prueba. Por defecto, «Mis deportes» (Data.misDeportes) con opción «Todos».
   MUESTRA, NO PASA A PROD: las marcas salen de Marcas (muestra determinista + lo registrado en COC_REG). Reusa Grafica de Progresión. */
(() => {
  "use strict";
  const esc = Ui.esc, M = () => window.Marcas, TODOS = "__todos";
  const ALCANCES = [{ id: "mis", label: "Mis deportes", value: "mis" }, { id: "todos", label: "Todos", value: "todos" }];
  const esWeb = () => document.documentElement.classList.contains("web") && matchMedia("(min-width:900px)").matches;
  const f = { alcance: null, evento: TODOS, deporte: TODOS, modalidad: TODOS, prueba: null }; /* se conserva al volver mientras dure la sesión */
  const uniq = (xs) => [...new Set(xs.filter(Boolean))];
  const opc = (xs, todos) => (todos ? [{ key: TODOS, label: todos, value: TODOS }] : []).concat(xs.map((x) => ({ key: x.value, label: x.label, value: x.value })));
  const delEvento = (d, id) => d.pruebas.some((p) => (p.eventoId || "e1") === id);

  /* Cada filtro se calcula sobre lo que dejan los anteriores; si el valor elegido ya no existe vuelve a «todos» */
  function calcular() {
    const mk = M(), mias = Data.misDeportes();
    if (f.alcance == null) f.alcance = Data.alcance && Data.alcance.mis && mias.length ? "mis" : "todos";
    let lista = mk.universo().filter(mk.aplica);
    if (f.alcance === "mis") lista = lista.filter((d) => Data.esMiDeporte(d.deporte));
    const eventos = Data.eventos.filter((e) => lista.some((d) => delEvento(d, e.id)));
    if (f.evento !== TODOS && !eventos.some((e) => e.id === f.evento)) f.evento = TODOS;
    if (f.evento !== TODOS) lista = lista.filter((d) => delEvento(d, f.evento));
    const deportes = uniq(lista.map((d) => d.deporte));
    if (f.deporte !== TODOS && !deportes.includes(f.deporte)) f.deporte = TODOS;
    if (f.deporte !== TODOS) lista = lista.filter((d) => d.deporte === f.deporte);
    const modalidades = uniq(lista.map((d) => d.modalidad));
    if (f.modalidad !== TODOS && !modalidades.includes(f.modalidad)) f.modalidad = TODOS;
    if (f.modalidad !== TODOS) lista = lista.filter((d) => d.modalidad === f.modalidad);
    const pruebas = uniq(lista.flatMap((d) => mk.pruebasDe(d)));
    if (!pruebas.includes(f.prueba)) f.prueba = pruebas[0] || null;
    const grupo = f.prueba ? lista.filter((d) => mk.pruebasDe(d).includes(f.prueba)) : [];
    return { eventos, deportes, modalidades, pruebas, grupo };
  }

  const linea = (d, p, e) => {
    const s = M().serie(d.id, p).filter((x) => x.tipo === "oficial"), mj = M().mejor(s, e), ult = s[s.length - 1], pri = s[0];
    /* Variación primera → última oficial; en tiempos bajar es mejorar */
    const pct = pri && ult && s.length > 1 ? ((e.menorMejor ? pri.valor - ult.valor : ult.valor - pri.valor) / pri.valor) * 100 : null;
    return { ult, mj, pct };
  };
  const variacion = (pct) => (pct == null ? "—" : (pct >= 0 ? "Mejora " : "Baja ") + Math.abs(pct).toFixed(1).replace(".", ",") + " %");

  Router.add("/trayectoria", {
    render() {
      const volver = esWeb() ? "" : '<a class="backlink" href="#/eventos" data-act="volver" data-testid="trayectoria-volver" aria-label="Volver">' + Ui.icon("m-chevron_left", { size: 32, color: "var(--orange-700)" }) + "</a>";
      return Ui.page({
        nav: null, testid: "pantalla-trayectoria", scroll: true,
        body: '<div class="asg tr" data-testid="trayectoria">' + '<div class="asg-cab">' + volver + '<h1 class="t-h1">Trayectoria</h1></div>' +
          '<p class="asg-lead">Cómo evolucionan las marcas de tus deportistas, por prueba. Elige el grupo con los filtros.</p>' +
          '<nwt-tag-group class="asg-vista" nwt-size="medium" aria-label="Alcance" data-testid="trayectoria-alcance"></nwt-tag-group>' +
          '<div class="tr-filtros" data-testid="trayectoria-filtros"><nwt-select class="tr-evento" nwt-size="medium" data-testid="trayectoria-evento"></nwt-select>' +
          '<nwt-select class="tr-deporte" nwt-size="medium" data-testid="trayectoria-deporte"></nwt-select><nwt-select class="tr-modalidad" nwt-size="medium" data-testid="trayectoria-modalidad"></nwt-select>' +
          '<nwt-select class="tr-prueba" nwt-size="medium" data-testid="trayectoria-prueba"></nwt-select></div>' +
          '<section class="tr-bloque"><h2 class="co-tit">Tendencia del grupo</h2><div class="tr-resumen co-nota" data-testid="trayectoria-resumen"></div><div class="pg-grafica" data-testid="trayectoria-grafica"></div></section>' +
          '<section class="tr-bloque"><h2 class="co-tit">Detalle por deportista</h2><div class="tr-tabla" data-testid="trayectoria-tabla"></div></section>' +
          '<p class="co-nota pg-muestra" data-testid="trayectoria-muestra">Marcas de muestra: no pasan a producción. Solo cuentan las oficiales; los equipos y los deportes sin marca numérica no aparecen.</p></div>',
      });
    },
    mount(root) {
      const tg = root.querySelector(".asg-vista"), selE = root.querySelector(".tr-evento"), selD = root.querySelector(".tr-deporte"), selM = root.querySelector(".tr-modalidad"), selP = root.querySelector(".tr-prueba");
      let graf = null, listo = false;

      function pintar(rehacerOpciones) {
        const c = calcular(), mk = M();
        if (rehacerOpciones && listo) {
          selE.options = opc(c.eventos.map((e) => ({ value: e.id, label: e.nombre })), "Todos los eventos"); selE.value = f.evento;
          selD.options = opc(c.deportes.map((x) => ({ value: x, label: x })), "Todos los deportes"); selD.value = f.deporte;
          selM.options = opc(c.modalidades.map((x) => ({ value: x, label: x })), "Todas las modalidades"); selM.value = f.modalidad;
          selP.options = opc(c.pruebas.map((x) => ({ value: x, label: x })), null); if (f.prueba) selP.value = f.prueba;
        }
        if (graf) { graf.destroy(); graf = null; }
        const gEl = root.querySelector(".pg-grafica"), tEl = root.querySelector(".tr-tabla"), res = root.querySelector(".tr-resumen");
        if (!f.prueba || !c.grupo.length) {
          res.textContent = ""; gEl.innerHTML = '<p class="gr-vacio" data-testid="trayectoria-vacio">No hay deportistas con marcas para estos filtros.</p>'; tEl.innerHTML = ""; return;
        }
        const e = mk.espec(f.prueba), t = mk.tendencia(c.grupo.map((d) => d.id), f.prueba), n = c.grupo.length;
        res.textContent = f.prueba + " · " + n + (n === 1 ? " deportista" : " deportistas");
        const extra = (p) => (p.n === 1 ? "1 deportista" : p.n + " deportistas");
        graf = Grafica.montar(gEl, { series: [
          { id: "prom", nombre: "Promedio del grupo", color: Progresion.COL.a, puntos: t.promedio.map((p) => Object.assign({}, p, { extra: extra(p) })) },
          { id: "top", nombre: "Mejor del grupo", color: Progresion.COL.mejor, puntos: t.mejor.map((p) => Object.assign({}, p, { extra: extra(p) })) },
        ], esp: e, etiqueta: "Tendencia del grupo en " + f.prueba });
        const q = f.evento !== TODOS ? "?evento=" + encodeURIComponent(f.evento) : "";
        const cols = [{ title: "Deportista", size: "1.6fr" }, { title: "Deporte", size: "1.2fr" }, { title: "Última marca", size: "1fr" }, { title: "Mejor marca", size: "1fr" }, { title: "Variación", size: "1fr" }];
        const filas = c.grupo.map((d) => { const l = linea(d, f.prueba, e);
          return { cells: ['<a href="#/deportista/' + esc(encodeURIComponent(d.id)) + q + '" data-testid="trayectoria-ir-' + esc(d.id) + '"><b>' + esc(d.nombre) + "</b></a>", esc(d.deporte + (d.modalidad ? " · " + d.modalidad : "")),
            l.ult ? esc(mk.fmt(l.ult.valor, e)) : "—", l.mj != null ? esc(mk.fmt(l.mj, e)) : "—", esc(variacion(l.pct))], href: "#/deportista/" + encodeURIComponent(d.id) + q }; });
        tEl.innerHTML = NwDatatable.html({ columns: cols, rows: filas, label: "Marcas por deportista en " + f.prueba, testid: "trayectoria-tabla-datos" });
        NwDatatable.mount(tEl);
      }

      Ui.cuando("nwt-tag-group", () => { tg.items = ALCANCES; calcular(); tg.value = f.alcance; });
      tg.addEventListener("nwtChange", (ev) => { if (ev.detail && ev.detail !== f.alcance) { f.alcance = ev.detail; pintar(true); } });
      const alCambiar = (clave) => (ev) => { if (ev.detail && ev.detail !== f[clave]) { f[clave] = ev.detail; pintar(true); } };
      selE.addEventListener("nwtChange", alCambiar("evento")); selD.addEventListener("nwtChange", alCambiar("deporte"));
      selM.addEventListener("nwtChange", alCambiar("modalidad")); selP.addEventListener("nwtChange", alCambiar("prueba"));
      Ui.cuando("nwt-select", () => { [selE, selD, selM, selP].forEach((s, i) => { s.label = ["Evento", "Deporte", "Modalidad", "Prueba"][i]; }); listo = true; pintar(true); });
      const alRegistro = () => pintar(true);
      document.addEventListener("coc-reg-cambio", alRegistro);
      Ui.on(root, "click", "[data-act=volver]", (e) => { e.preventDefault(); Router.back("/eventos"); });
      pintar(false);
      return () => { document.removeEventListener("coc-reg-cambio", alRegistro); if (graf) graf.destroy(); };
    },
  });
})();
