/* «Registrar resultado» del perfil del deportista: hoja inferior en la app y modal en la web (web.js cambia Ui.openSheet).
   Primera versión de MUESTRA: la real la define el módulo de digitación de EV Slide (análisis de Danna).
   Guarda con COC_REG.agregarMarca y la marca aparece en Progresión. Registrar.abrir(d, ctx) */
(() => {
  "use strict";
  const esc = Ui.esc, M = () => window.Marcas;
  const PISTA = { s: "12,84", m: "4,62", pts: "11,80", min: "24,50" };
  const UNIDAD = { s: "segundos", m: "metros", pts: "puntos", min: "minutos" };

  const cuerpo = (evNombre) => '<form class="rg" novalidate data-testid="registrar-form" onsubmit="return false">' +
    '<p class="rg-ctx" data-testid="registrar-contexto">' + (evNombre ? "Se guarda en <b>" + esc(evNombre) + "</b>" : "Se guarda sin evento") + " · " + esc(Data.fechaLarga(M().hoyIso())) + "</p>" +
    '<nwt-select class="rg-prueba" nwt-size="medium" data-testid="registrar-prueba"></nwt-select>' +
    '<nwt-text-field class="rg-marca" nwt-size="medium" type="text" data-testid="registrar-marca"></nwt-text-field>' +
    '<nwt-radio-group class="rg-tipo" label="Tipo de resultado" data-testid="registrar-tipo"></nwt-radio-group>' +
    '<nwt-text-field class="rg-pos" nwt-size="medium" type="number" label="Posición (opcional)" placeholder="1" data-testid="registrar-posicion"></nwt-text-field>' +
    '<nwt-text-area class="rg-nota" nwt-size="medium" rows="3" label="Nota (opcional)" placeholder="Condiciones, viento, observaciones" data-testid="registrar-nota"></nwt-text-area>' +
    '<p class="rg-err" role="alert" data-testid="registrar-error" hidden></p>' +
    '<div class="rg-acc"><nwt-button nwt-variant="quiet" data-act="cancelar" data-testid="registrar-cancelar">Cancelar</nwt-button>' +
    '<nwt-button data-act="guardar" data-testid="registrar-guardar">Guardar resultado</nwt-button></div>' +
    '<p class="co-nota">Versión de muestra: se guarda solo en este navegador y no pasa a producción.</p></form>';

  function abrir(d, ctx) {
    const Mk = M(), pruebas = Mk.pruebasDe(d); if (!pruebas.length) return null;
    const q = (Router.current && Router.current.query) || {}, ev = Data.evento(q.evento) || Data.eventoDeDeportista(d.id);
    const inicial = (ctx && ctx.prueba && pruebas.includes(ctx.prueba)) ? ctx.prueba : pruebas[0];
    return Ui.openSheet({
      title: "Registrar resultado",
      body: cuerpo(ev ? ev.nombre : ""),
      onMount(el, cerrar) {
        const $ = (s) => el.querySelector(s), selP = $(".rg-prueba"), marca = $(".rg-marca"), tipo = $(".rg-tipo"), pos = $(".rg-pos"), nota = $(".rg-nota"), err = $(".rg-err");
        let prueba = inicial;
        const etiqueta = () => { const e = Mk.espec(prueba); marca.setAttribute("label", "Marca (" + UNIDAD[e.unidad] + ")"); marca.setAttribute("placeholder", PISTA[e.unidad] || ""); };
        etiqueta();
        Ui.cuando("nwt-select", () => { selP.label = "Prueba"; selP.options = pruebas.map((p) => ({ key: p, label: p, value: p })); selP.value = prueba; });
        Ui.cuando("nwt-radio-group", () => { tipo.options = [{ label: "Oficial", value: "oficial" }, { label: "No oficial", value: "no-oficial" }]; tipo.value = "oficial"; });
        selP.addEventListener("nwtChange", (e) => { if (e.detail && pruebas.includes(e.detail)) { prueba = e.detail; etiqueta(); } });
        const fallo = (t) => { err.textContent = t; err.hidden = false; marca.setAttribute("error", ""); marca.focus && marca.focus(); };
        const guardar = () => {
          const e = Mk.espec(prueba), v = Mk.num(marca.value);
          if (!(v > 0)) return fallo("Escribe la marca en " + UNIDAD[e.unidad] + " (por ejemplo " + PISTA[e.unidad] + ").");
          err.hidden = true; marca.removeAttribute("error");
          const p = parseInt(pos.value, 10);
          /* Se elige la prueba antes de guardar: el aviso de cambio repinta Progresión con ella */
          Progresion.elegirPrueba(d, prueba);
          COC_REG.agregarMarca({ dep: d.id, deportista: d.nombre, deporte: d.deporte || "", metodologo: (window.Data && Data.metodologoCodigo) || "RTELLEZ", prueba, marca: v, unidad: e.unidad, tipo: tipo.value === "no-oficial" ? "no-oficial" : "oficial", pos: p > 0 ? p : null, nota: (nota.value || "").trim(), evento: ev ? ev.id : "", fecha: Mk.hoyIso(), origen: document.documentElement.classList.contains("web") ? "web" : "app" });
          Ui.toast(Mk.fmt(v, e) + " en " + prueba + " de " + d.nombre + ". Ya aparece en su progresión.", "success", 4500, "Resultado registrado");
          cerrar();
          if (ctx && ctx.alGuardar) ctx.alGuardar(prueba);
        };
        el.querySelector("[data-act=guardar]").addEventListener("click", guardar);
        el.querySelector("[data-act=cancelar]").addEventListener("click", cerrar);
        marca.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); guardar(); } });
      },
    });
  }
  window.Registrar = { abrir };
})();
