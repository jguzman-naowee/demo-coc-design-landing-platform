/* Mis asignaciones (#/asignaciones, 7.1): deportes del ciclo olímpico asignados al metodólogo de la sesión (COC_PRIO).
   Solo lectura: asignar es del Comité, desde Plataforma. En web se entra por el menú lateral; en el móvil, desde «Mi perfil». */
(() => {
  "use strict";
  const esc = Ui.esc;
  const VISTAS = [{ id: "asignados", label: "Deportes asignados", value: "asignados" }, { id: "historial", label: "Historial", value: "historial" }];
  const esWeb = () => document.documentElement.classList.contains("web") && matchMedia("(min-width:900px)").matches;
  let vista = "asignados"; /* se conserva al volver a la pantalla mientras dure la sesión */

  const P = () => window.COC_PRIO;
  /* Base del consolidado (4-dic-2026) para el código del metodólogo; la asignación vigente puede haberla cambiado el Comité */
  const delConsolidado = () => Object.keys(P().deportes).filter((n) => P().deportes[n].metodologos.includes(Data.metodologoCodigo));
  const enMisEventos = (n) => new Set(Data.eventos.flatMap((e) => e.deportistas).filter((d) => Data.norm(d.deporte) === Data.norm(n)).map((d) => d.id)).size;

  function tarjeta(n) {
    const c = P().deportes[n] || {}, k = (txt, v) => '<div class="asg-dato"><dt>' + esc(txt) + "</dt><dd>" + (v == null ? "TBD" : v) + "</dd></div>";
    return '<nwt-card class="co-card asg-dep" data-testid="asignacion-' + esc(Data.norm(n).replace(/[^a-z0-9]+/g, "-")) + '">' +
      '<div slot="header" class="asg-dep-cab">' + Ui.icon(Data.deporteIcono(n), { size: 24, color: "var(--naotech-app-color-700)" }) + '<h2 class="co-tit">' + esc(n) + "</h2>" + Ui.clasificacion({ deporte: n }) + "</div>" +
      '<dl class="asg-datos">' + k("Priorizados", c.prio) + k("Estratégicos · Mundial", c.mundial) + k("Estratégicos · Mayores", c.mayores) + k("Estratégicos · Juvenil", c.juvenil) + k("Inscritos en tus eventos", enMisEventos(n)) + "</dl></nwt-card>";
  }

  function panelAsignados() {
    const mios = Data.misDeportes();
    if (!mios.length) return '<nwt-empty-state data-testid="asignaciones-vacio" heading="Aún no tienes deportes asignados" description="El Comité asigna los deportes del ciclo desde la plataforma."></nwt-empty-state>';
    return '<p class="co-nota">Conteos del consolidado de priorización del Comité. ' + mios.length + (mios.length === 1 ? " deporte asignado." : " deportes asignados.") + "</p>" +
      '<div class="asg-lista" data-testid="asignaciones-lista">' + mios.map(tarjeta).join("") + "</div>";
  }

  /* Historial: solo lo que hay registrado. La reasignación no guarda fecha todavía: se dice, no se inventa. */
  const itemsHistorial = () => {
    const base = delConsolidado(), hoy = Data.misDeportes(), igual = base.length === hoy.length && base.every((x) => hoy.includes(x));
    return (igual ? [] : [{ title: "Asignación actualizada por el Comité", nwtTheme: "informative", subtitle: "Fecha no registrada · " + (hoy.join(", ") || "Sin deportes") }])
      .concat({ title: "Consolidado de priorización del COC", subtitle: "4 dic. 2026 · " + (base.join(", ") || "Sin deportes") });
  };
  const panelHistorial = () => '<p class="co-nota">Solo lectura. Los cambios de asignación los hace el Comité desde la plataforma.</p>' +
    '<nwt-timeline class="co-linea" data-testid="asignaciones-historial"></nwt-timeline>';

  Router.add("/asignaciones", {
    render() {
      const volver = esWeb() ? "" : '<a class="backlink" href="#/perfil" data-act="volver" data-testid="asignaciones-volver" aria-label="Volver">' + Ui.icon("m-chevron_left", { size: 32, color: "var(--orange-700)" }) + "</a>";
      return Ui.page({
        nav: "perfil", testid: "pantalla-asignaciones", scroll: true,
        body: '<div class="asg">' + '<div class="asg-cab">' + volver + '<h1 class="t-h1">Mis asignaciones</h1></div>' +
          '<p class="asg-lead">Deportes del ciclo olímpico que el Comité te asignó. Código en el consolidado: <b>' + esc(Data.metodologoCodigo) + "</b>.</p>" +
          '<nwt-tag-group class="asg-vista" nwt-size="medium" aria-label="Vista" data-testid="asignaciones-vista"></nwt-tag-group>' +
          '<div class="asg-panel" data-panel></div></div>',
      });
    },
    mount(root) {
      const panel = root.querySelector("[data-panel]"), tg = root.querySelector(".asg-vista");
      const pintar = () => {
        panel.innerHTML = vista === "historial" ? panelHistorial() : panelAsignados();
        const linea = panel.querySelector(".co-linea"); if (linea) Ui.cuando("nwt-timeline", () => { linea.items = itemsHistorial(); });
      };
      Ui.cuando("nwt-tag-group", () => { tg.items = VISTAS; tg.value = vista; });
      new MutationObserver(() => tg.querySelectorAll(".nwt-tag-group__tag").forEach((b, i) => b.setAttribute("data-testid", "asignaciones-vista-" + VISTAS[i].id))).observe(tg, { childList: true, subtree: true });
      tg.addEventListener("nwtChange", (e) => { if (e.detail && e.detail !== vista) { vista = e.detail; pintar(); } });
      Ui.on(root, "click", "[data-act=volver]", (e) => { e.preventDefault(); Router.back("/perfil"); });
      pintar();
    },
  });
})();
