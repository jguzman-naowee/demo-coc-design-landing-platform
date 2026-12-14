/* Chequeos y competencias no oficiales (web del metodólogo): #/chequeo/nuevo y #/chequeo/:id.
   Viven en COC_REG (shared/registros.js, localStorage) y salen en Eventos con la etiqueta «No oficial».
   Muestra, no pasa a prod: no entran a medallería ni al dashboard de la plataforma. */
(() => {
  "use strict";
  const esc = Ui.esc, R = () => window.COC_REG;
  const TIPOS = [{ label: "Chequeo", value: "chequeo" }, { label: "Competencia no oficial", value: "competencia" }];
  const TIPO_TXT = { chequeo: "Chequeo", competencia: "Competencia no oficial" };
  const UNIDADES = ["puntos", "segundos", "metros", "kilogramos", "tiempo (mm:ss)", "otra"];
  const ALCANCE = [{ id: "mis", label: "Mis deportes", value: "mis" }, { id: "todos", label: "Todos", value: "todos" }];
  const hoy = () => Data.hoyIso || "2026-08-09";
  const iso = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const deIso = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const lista = () => (R() ? R().chequeos() : []);
  const buscar = (id) => lista().find((c) => c.id === id) || null;

  /* Deportistas elegibles: individuales y integrantes de equipo de todos los eventos, sin repetir */
  const pool = () => {
    const vistos = new Map();
    Data.eventos.flatMap((e) => e.deportistas).forEach((d) => { if (d.tipo !== "Conjunto" && !vistos.has(d.id)) vistos.set(d.id, d); (d.miembros || []).forEach((m) => { if (!vistos.has(m.id)) vistos.set(m.id, m); }); });
    return [...vistos.values()];
  };
  const deportesDisponibles = (soloMis) => {
    const con = new Set(pool().map((d) => d.deporte));
    return [...con].filter((n) => !soloMis || Data.esMiDeporte(n)).sort((a, b) => a.localeCompare(b, "es"));
  };

  /* Estado de la tarjeta según la fecha frente al «hoy» de la demo */
  const estadoDe = (c) => (c.fecha < hoy() ? "finalizado" : c.fecha === hoy() ? "enCurso" : "proximo");
  window.Chequeos = {
    lista, abrirNuevo: () => abrirNuevo(),
    /* Contrato de shared/eventos para el listado de Eventos; el id lleva prefijo para no chocar con e1…e5 */
    comoEvento: (c) => window.EventosUnificados.evento({
      id: "chq-" + c.id, nombre: c.nombre, estado: estadoDe(c), inicio: c.fecha, fin: c.fecha, hoy: hoy(), lugar: c.lugar || null,
      internacional: false, ciclo: false, responsable: Data.usuario.name, href: "#/chequeo/" + encodeURIComponent(c.id), buscar: [c.nombre, c.lugar, c.deporte, TIPO_TXT[c.tipo]],
    }),
  };

  const cab = (titulo) => '<div class="chq-cab"><a class="backlink" href="#/eventos" data-act="volver" data-testid="chequeo-volver" aria-label="Volver a eventos">' + Ui.icon("m-chevron_left", { size: 32, color: "var(--orange-700)" }) + "</a>" +
    '<h1 class="t-h1" tabindex="-1">' + esc(titulo) + "</h1></div>";
  const avisoMuestra = () => Ui.alertaMute("informative", "Muestra, no pasa a producción. Los chequeos y competencias no oficiales no entran a medallería ni al dashboard.", "chequeo-aviso").replace('nwt-variant="mute"', 'nwt-variant="quiet"');
  const volver = (root) => Ui.on(root, "click", "[data-act=volver]", (e) => { e.preventDefault(); Router.back("/eventos"); });
  const confirmarTrasNavegar = (titulo, msg) => { const mostrar = () => { window.removeEventListener("hashchange", mostrar); setTimeout(() => Ui.toast(msg, "success", 6000, titulo), 30); }; window.addEventListener("hashchange", mostrar); };

  /* ── Nuevo chequeo ──
     El formulario sirve en dos sitios: como pop up desde el botón de Eventos (web) y como página en #/chequeo/nuevo (enlace directo y app móvil). */
  const cuerpoNuevo = () =>
          '<p class="chq-lead">Registra un chequeo o una competencia no oficial con tus deportistas. Aparecerá en Eventos con la etiqueta «No oficial».</p>' + avisoMuestra() +
          '<form class="chq-form" novalidate data-testid="chequeo-form">' +
            '<div data-slot="resumen"></div>' +
            '<h2 class="chq-sec">Datos del chequeo</h2>' +
            '<nwt-radio-group class="chq-f" nwt-direction="horizontal" label="Tipo" data-f="tipo" data-testid="chequeo-tipo"></nwt-radio-group>' +
            '<div class="chq-par"><nwt-text-field class="chq-f" label="Nombre" required nwt-size="large" placeholder="Ej. Chequeo de gimnasia, semana 3" data-f="nombre" data-testid="chequeo-nombre"></nwt-text-field>' +
            '<nwt-date-field class="chq-f" label="Fecha" required data-f="fecha" data-testid="chequeo-fecha"></nwt-date-field></div>' +
            '<div class="chq-alcance"><nwt-tag-group nwt-size="medium" aria-label="Deportes a mostrar" data-testid="chequeo-alcance"></nwt-tag-group></div>' +
            '<div class="chq-par"><nwt-select class="chq-f" label="Deporte" required nwt-size="large" data-f="deporte" data-testid="chequeo-deporte"></nwt-select>' +
            '<nwt-text-field class="chq-f" label="Lugar" nwt-size="large" placeholder="Ej. Coliseo Cubierto" data-f="lugar" data-testid="chequeo-lugar"></nwt-text-field></div>' +
            '<section class="chq-deps" aria-labelledby="chq-deps-t"><div class="chq-deps-cab"><h2 class="chq-sec" id="chq-deps-t">Deportistas</h2><nwt-button nwt-variant="quiet" nwt-size="small" data-act="todos" data-testid="chequeo-elegir-todos">Elegir todos</nwt-button></div>' +
              '<div data-slot="deps" data-testid="chequeo-deportistas"></div></section>' +
            '<h2 class="chq-sec">Notas</h2>' +
            '<nwt-text-area class="chq-f" label="Observaciones" rows="3" nwt-size="large" data-f="observaciones" data-testid="chequeo-observaciones"></nwt-text-area>' +
            '<div class="chq-acciones"><nwt-button nwt-variant="mute" data-act="cancelar" data-testid="chequeo-cancelar">Cancelar</nwt-button><nwt-button data-act="guardar" data-testid="chequeo-guardar">Guardar chequeo</nwt-button></div>' +
          "</form>";
  const montarNuevo = (root, op) => {
      const s = { tipo: "chequeo", nombre: "", fecha: deIso(hoy()), deporte: null, ids: new Set(), lugar: "", observaciones: "" };
      let soloMis = !!Data.alcance.mis, intento = false;
      const $ = (f) => root.querySelector('[data-f="' + f + '"]'), slot = (n) => root.querySelector('[data-slot="' + n + '"]');
      const alcance = root.querySelector(".chq-alcance nwt-tag-group");
      Ui.on(root, "click", "[data-act=cancelar]", () => op.cancelar());

      const ponerError = (el, malo, txt) => { el.error = !!malo; el.message = malo ? { description: txt } : undefined; };
      const validar = () => {
        const falta = { nombre: !s.nombre.trim(), fecha: !s.fecha, deporte: !s.deporte, deps: !s.ids.size };
        ponerError($("nombre"), intento && falta.nombre, "Escribe un nombre."); ponerError($("fecha"), intento && falta.fecha, "Elige la fecha."); ponerError($("deporte"), intento && falta.deporte, "Elige un deporte.");
        slot("resumen").innerHTML = intento && Object.values(falta).some(Boolean) ? Ui.alertaMute("negative", "Revisa los campos obligatorios" + (falta.deps && s.deporte ? ": elige al menos un deportista." : "."), "chequeo-error") : "";
        return !Object.values(falta).some(Boolean);
      };

      const pintarDeps = () => {
        const cont = slot("deps"), dd = pool().filter((d) => d.deporte === s.deporte);
        root.querySelector("[data-act=todos]").hidden = !dd.length;
        if (!s.deporte) { cont.innerHTML = '<p class="co-nota">Elige un deporte para ver a sus deportistas.</p>'; return; }
        cont.innerHTML = '<ul class="chq-lista">' + dd.map((d) => '<li class="chq-dep"><nwt-checkbox nwt-size="medium" data-id="' + esc(d.id) + '"' + (s.ids.has(d.id) ? " checked" : "") + ' data-testid="chequeo-dep-' + esc(d.id) + '">' +
          '<span class="chq-dep-t"><span>' + esc(d.nombre) + '</span><small>' + esc([d.categoria, d.colegio].filter(Boolean).join(" · ")) + "</small></span></nwt-checkbox>" + Ui.clasificacion(d) + "</li>").join("") + "</ul>";
        cont.querySelectorAll("nwt-checkbox").forEach((c) => c.addEventListener("nwtChange", (e) => { if (e.detail) s.ids.add(c.dataset.id); else s.ids.delete(c.dataset.id); if (intento) validar(); }));
      };
      const pintarDeportes = () => {
        const ops = deportesDisponibles(soloMis), sel = $("deporte");
        if (s.deporte && !ops.includes(s.deporte)) { s.deporte = null; s.ids.clear(); }
        Ui.cuando("nwt-select", () => { sel.options = ops.map((n) => ({ key: n, label: n, value: n })); sel.value = s.deporte; });
        pintarDeps();
      };

      Ui.cuando("nwt-radio-group", () => { const r = $("tipo"); r.options = TIPOS; r.value = s.tipo; r.addEventListener("nwtChange", (e) => { if (e.detail) s.tipo = e.detail; }); });
      [["nombre", "nombre"], ["lugar", "lugar"]].forEach(([f, k]) => Ui.cuando("nwt-text-field", () => { const el = $(f); el.value = s[k]; el.addEventListener("nwtChange", (e) => { s[k] = String(e.detail == null ? "" : e.detail); if (intento) validar(); }); }));
      Ui.cuando("nwt-text-area", () => { const el = $("observaciones"); el.addEventListener("nwtChange", (e) => { s.observaciones = String(e.detail || ""); }); });
      Ui.cuando("nwt-date-field", () => { const el = $("fecha"); el.value = s.fecha; el.addEventListener("nwtChange", (e) => { s.fecha = e.detail || null; if (intento) validar(); }); });
      Ui.cuando("nwt-select", () => $("deporte").addEventListener("nwtChange", (e) => { if (e.detail === s.deporte) return; s.deporte = e.detail || null; s.ids.clear(); pintarDeps(); if (intento) validar(); }));
      Ui.cuando("nwt-tag-group", () => { alcance.items = ALCANCE; alcance.value = soloMis ? "mis" : "todos"; });
      new MutationObserver(() => alcance.querySelectorAll(".nwt-tag-group__tag").forEach((b, i) => b.setAttribute("data-testid", "chequeo-alcance-" + ALCANCE[i].id))).observe(alcance, { childList: true, subtree: true });
      alcance.addEventListener("nwtChange", (e) => { if (e.detail && (e.detail === "mis") !== soloMis) { soloMis = e.detail === "mis"; Data.alcance.mis = soloMis; pintarDeportes(); } });
      Ui.on(root, "click", "[data-act=todos]", () => { pool().filter((d) => d.deporte === s.deporte).forEach((d) => s.ids.add(d.id)); pintarDeps(); if (intento) validar(); });

      Ui.on(root, "click", "[data-act=guardar]", () => {
        intento = true;
        if (!validar()) return;
        const c = R().agregarChequeo({ nombre: s.nombre.trim(), tipo: s.tipo, fecha: iso(s.fecha), deporte: s.deporte, deportistas: [...s.ids], lugar: s.lugar.trim(), observaciones: s.observaciones.trim(), metodologo: Data.usuario.name });
        op.guardado(c);
      });
      pintarDeportes();
  };
  const guardadoNuevo = (c) => { confirmarTrasNavegar("Chequeo registrado", "«" + c.nombre + "» quedó en Eventos como no oficial. No entra a medallería ni al dashboard."); Router.go("/eventos"); };
  Router.add("/chequeo/nuevo", {
    render() {
      return Ui.page({
        nav: "eventos", testid: "pantalla-chequeo-nuevo", scroll: true,
        body: '<div class="chq">' + cab("Nuevo chequeo") + cuerpoNuevo() + "</div>",
      });
    },
    mount(root) {
      volver(root);
      montarNuevo(root, { cancelar: () => Router.back("/eventos"), guardado: guardadoNuevo });
    },
  });
  /* Pop up (NwtModal en web, hoja en móvil): al guardar se cierra y el listado de Eventos se repinta con el chequeo nuevo */
  const abrirNuevo = () => Ui.openSheet({
    title: "Nuevo chequeo",
    body: '<div class="chq chq-modal">' + cuerpoNuevo() + "</div>",
    onMount(el, close) {
      montarNuevo(el, { cancelar: close, guardado: (c) => { close(); Router.refresh(); setTimeout(() => Ui.toast("«" + c.nombre + "» quedó en Eventos como no oficial. No entra a medallería ni al dashboard.", "success", 6000, "Chequeo registrado"), 60); } });
    },
  });

  /* ── Detalle de un chequeo ── */
  const fila = (m) => '<li class="chq-res" data-testid="chequeo-resultado-' + esc(m.id) + '"><span class="chq-res-t"><b>' + esc(m.depNombre || m.dep) + "</b><small>" + esc(m.prueba || "Sin prueba") + "</small></span>" +
    '<span class="chq-res-m">' + esc(m.marca) + (m.unidad && m.unidad !== "otra" ? " <small>" + esc(m.unidad) + "</small>" : "") + "</span>" + (m.nota ? '<p class="co-ev-txt">' + esc(m.nota) + "</p>" : "") + "</li>";

  Router.add("/chequeo/:id", {
    render(params) {
      const c = buscar(params.id);
      if (!c) return Ui.page({ nav: "eventos", testid: "pantalla-chequeo", body: '<div class="chq">' + cab("Chequeo") + Ui.empty("No encontramos este chequeo", { icon: "m-search_off" }) + "</div>" });
      const deps = c.deportistas.map((id) => Data.deportistaById(id)).filter(Boolean);
      return Ui.page({
        nav: "eventos", testid: "pantalla-chequeo", scroll: true,
        body: '<div class="chq">' + cab(c.nombre) +
          '<div class="chq-tags"><nwt-badge nwt-theme="caution" nwt-variant="quiet" nwt-size="medium" data-testid="chequeo-no-oficial">No oficial</nwt-badge><nwt-badge nwt-theme="neutral" nwt-variant="quiet" nwt-size="medium">' + esc(TIPO_TXT[c.tipo] || "Chequeo") + "</nwt-badge></div>" +
          '<p class="chq-lead" data-testid="chequeo-datos">' + esc([Data.fechaLarga(c.fecha), c.deporte, c.lugar].filter(Boolean).join(" · ")) + "</p>" +
          (c.observaciones ? '<p class="co-ev-txt" data-testid="chequeo-obs">' + esc(c.observaciones) + "</p>" : "") + avisoMuestra() +
          '<nwt-card class="co-card"><h2 slot="header" class="co-tit">Deportistas (' + deps.length + ")</h2>" +
            (deps.length ? '<ul class="chq-lista" data-testid="chequeo-deportistas">' + deps.map((d) => '<li class="chq-dep"><a class="chq-dep-t" href="#/deportista/' + esc(d.id) + '" data-testid="chequeo-deportista-' + esc(d.id) + '"><span>' + esc(d.nombre) + "</span><small>" + esc([d.deporte, d.categoria].filter(Boolean).join(" · ")) + "</small></a>" + Ui.clasificacion(d) + "</li>").join("") + "</ul>" : '<p class="co-nota">Este chequeo no tiene deportistas.</p>') + "</nwt-card>" +
          '<nwt-card class="co-card" data-testid="chequeo-registrar"><h2 slot="header" class="co-tit">Registrar resultado</h2>' +
            '<div class="chq-form"><div data-slot="resumen"></div>' +
              '<nwt-select class="chq-f" label="Deportista" required nwt-size="large" data-f="dep" data-testid="chequeo-res-deportista"></nwt-select>' +
              '<nwt-text-field class="chq-f" label="Prueba" nwt-size="large" data-f="prueba" data-testid="chequeo-res-prueba"></nwt-text-field>' +
              '<div class="chq-par"><nwt-text-field class="chq-f" label="Marca" required nwt-size="large" data-f="marca" data-testid="chequeo-res-marca"></nwt-text-field>' +
              '<nwt-select class="chq-f" label="Unidad" nwt-size="large" data-f="unidad" data-testid="chequeo-res-unidad"></nwt-select></div>' +
              '<nwt-text-field class="chq-f" label="Nota (opcional)" nwt-size="large" data-f="nota" data-testid="chequeo-res-nota"></nwt-text-field>' +
              '<div class="chq-acciones"><nwt-button data-act="registrar" data-testid="chequeo-res-guardar"' + (deps.length ? "" : " disabled") + ">Registrar resultado</nwt-button></div></div></nwt-card>" +
          '<nwt-card class="co-card"><h2 slot="header" class="co-tit">Resultados registrados</h2><div data-slot="resultados" data-testid="chequeo-resultados" aria-live="polite"></div></nwt-card></div>',
      });
    },
    mount(root, params) {
      const c = buscar(params.id); volver(root);
      if (!c) return null;
      const deps = c.deportistas.map((id) => Data.deportistaById(id)).filter(Boolean);
      const f = { dep: deps[0] ? deps[0].id : null, prueba: "", marca: "", unidad: UNIDADES[0], nota: "" };
      const $ = (k) => root.querySelector('[data-f="' + k + '"]'), slot = (n) => root.querySelector('[data-slot="' + n + '"]');
      const pruebaDe = (id) => { const d = Data.deportistaById(id); return d && d.pruebas[0] ? d.pruebas[0].nombre : ""; };
      f.prueba = pruebaDe(f.dep);
      let intento = false;
      const pintarRes = () => {
        const ms = R().marcas().filter((m) => m.evento === c.id);
        slot("resultados").innerHTML = ms.length ? '<ul class="chq-lista-res">' + ms.map(fila).join("") + "</ul>" + '<p class="co-nota">Guardado como resultado no oficial: la plataforma lo lee, pero no entra a medallería.</p>' : '<p class="co-nota">Aún no hay resultados registrados.</p>';
      };
      const validar = () => {
        const mal = { dep: !f.dep, marca: !f.marca.trim() };
        $("dep").error = intento && mal.dep; $("marca").error = intento && mal.marca; $("marca").message = intento && mal.marca ? { description: "Escribe la marca." } : undefined;
        return !mal.dep && !mal.marca;
      };
      Ui.cuando("nwt-select", () => {
        const sd = $("dep"), su = $("unidad");
        sd.options = deps.map((d) => ({ key: d.id, label: d.nombre, value: d.id })); sd.value = f.dep;
        su.options = UNIDADES.map((u) => ({ key: u, label: u, value: u })); su.value = f.unidad;
        sd.addEventListener("nwtChange", (e) => { if (!e.detail || e.detail === f.dep) return; f.dep = e.detail; f.prueba = pruebaDe(f.dep); $("prueba").value = f.prueba; validar(); });
        su.addEventListener("nwtChange", (e) => { if (e.detail) f.unidad = e.detail; });
      });
      Ui.cuando("nwt-text-field", () => ["prueba", "marca", "nota"].forEach((k) => { const el = $(k); el.value = f[k]; el.addEventListener("nwtChange", (e) => { f[k] = String(e.detail == null ? "" : e.detail); if (intento) validar(); }); }));
      Ui.on(root, "click", "[data-act=registrar]", () => {
        intento = true; if (!validar()) return;
        const d = Data.deportistaById(f.dep);
        /* tipo y origen son los que la plataforma filtra; depNombre y deporte evitan cruzar ids para mostrarlo */
        R().agregarMarca({ dep: f.dep, depNombre: d ? d.nombre : "", deporte: c.deporte, prueba: f.prueba.trim(), marca: f.marca.trim(), unidad: f.unidad, tipo: "no-oficial", nota: f.nota.trim(), evento: c.id, eventoNombre: c.nombre, fecha: c.fecha, origen: "chequeo" });
        Ui.toast("Resultado de " + (d ? d.nombre : "deportista") + " registrado en «" + c.nombre + "». Es no oficial.", "success", 5000, "Resultado registrado");
        f.marca = ""; f.nota = ""; intento = false; $("marca").value = ""; $("nota").value = ""; validar(); pintarRes();
      });
      pintarRes();
    },
  });
})();
