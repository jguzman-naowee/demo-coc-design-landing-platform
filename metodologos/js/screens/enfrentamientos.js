/* Enfrentamientos de deportes de conjunto (sección del detalle de evento, pestaña «Deportes de conjunto»).
   El modelo de la demo no trae cruces: se generan de muestra, deterministas por evento y equipo (no pasa a prod).
   Lo que se registra va a COC_REG (shared/registros.js), que la plataforma lee. */
(() => {
  "use strict";
  const esc = Ui.esc, R = () => window.COC_REG;
  const RIVALES = ["Liceo Nacional", "Colegio Los Alpes", "Gimnasio del Pacífico", "Colegio Santa Clara", "Instituto Andino", "Colegio San Jorge"];
  const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) | 0, 7);
  const enWeb = () => document.documentElement.classList.contains("web");

  /* Cruces de muestra: un partido por equipo del evento, contra un rival que depende solo de (evento, equipo) */
  const generados = (ev) => ev.deportistas.filter((d) => d.tipo === "Conjunto").map((t) => {
    const libres = RIVALES.filter((r) => r !== t.colegio);
    return {
      id: "enf-" + ev.id + "-" + t.id, evento: ev.id, eventoNombre: ev.nombre, deporte: t.deporte, fase: t.pruebas[0] ? t.pruebas[0].nombre : "", equipoId: t.id,
      a: t.colegio || t.nombre, b: libres[Math.abs(hash(ev.id + t.id)) % libres.length], registrado: false,
    };
  });
  /* Un registro guardado reemplaza al de muestra con el mismo id; los guardados sin muestra (otros orígenes) se suman */
  const items = (ev) => {
    const guardados = R() ? R().enfrentamientos(ev.id) : [], base = generados(ev);
    const fusion = base.map((g) => { const s = guardados.find((x) => x.id === g.id); return s ? Object.assign({}, g, s, { registrado: true }) : g; });
    return fusion.concat(guardados.filter((s) => !base.some((g) => g.id === s.id)).map((s) => Object.assign({}, s, { registrado: true })));
  };
  const visibles = (ev) => items(ev).filter((e) => !Data.alcance.mis || Data.esMiDeporte(e.deporte));
  const ganoTxt = (e) => (e.ganador === "empate" ? "Empate" : e.ganador === "a" ? "Ganó " + e.a : e.ganador === "b" ? "Ganó " + e.b : "");

  /* Marcador tipo tablero: equipo | vs | equipo, con el puntaje bajo cada nombre; el ganador va marcado y el perdedor baja de tono */
  const lado = (e, nombre, pts, l) => {
    const reg = e.registrado, gana = reg && e.ganador === l, pierde = reg && e.ganador !== l && e.ganador !== "empate";
    return '<div class="enf-eq' + (gana ? " gana" : pierde ? " pierde" : "") + '">' +
      (reg ? (gana ? '<nwt-badge class="enf-gano" nwt-theme="positive" nwt-variant="quiet" nwt-size="small">Ganador</nwt-badge>' : '<nwt-badge class="enf-gano enf-gano-vacio" nwt-theme="neutral" nwt-variant="quiet" nwt-size="small" aria-hidden="true">Ganador</nwt-badge>') : "") +
      '<span class="enf-eq-n">' + esc(nombre) + "</span>" + (reg ? '<b class="enf-pts">' + esc(pts) + "</b>" : "") + "</div>";
  };
  const tablero = (e) => '<div class="enf-tablero" role="group" aria-label="' + (e.registrado ? "Marcador" : "Cruce") + '"' + (e.registrado ? ' data-testid="enfrentamiento-marcador-' + esc(e.id) + '"' : "") + ">" +
    lado(e, e.a, e.marcadorA, "a") + '<span class="enf-vs" aria-label="contra">vs</span>' + lado(e, e.b, e.marcadorB, "b") + "</div>" +
    (e.registrado && e.ganador === "empate" ? '<small class="enf-empate">Empate</small>' : "");
  const fila = (e, bloqueado) => '<li class="enf-item' + (e.registrado ? " reg" : "") + '" data-testid="enfrentamiento-' + esc(e.id) + '">' +
    '<div class="enf-cab-fila"><small class="enf-sub">' + esc([e.deporte, e.fase].filter(Boolean).join(" · ")) + "</small>" +
      (e.registrado ? '<nwt-badge nwt-theme="positive" nwt-variant="quiet" nwt-size="medium">Registrado</nwt-badge>' : '<nwt-badge nwt-theme="neutral" nwt-variant="quiet" nwt-size="medium">Pendiente</nwt-badge>') + "</div>" +
    tablero(e) +
    '<nwt-button class="enf-btn" nwt-variant="' + (e.registrado ? "quiet" : "loud") + '" nwt-size="small" data-act="enf-abrir" data-id="' + esc(e.id) + '" data-testid="enfrentamiento-abrir-' + esc(e.id) + '"' + (bloqueado ? " disabled" : "") + ">" + (e.registrado ? "Editar marcador" : "Registrar marcador") + "</nwt-button></li>";

  /* Formulario de marcador y ganador en una hoja (modal en web) */
  function abrirFormulario(ev, e, alGuardar) {
    const s = { a: e.registrado ? e.marcadorA : null, b: e.registrado ? e.marcadorB : null, ganador: e.registrado ? e.ganador : null, tocado: e.registrado };
    const sugerido = () => (s.a == null || s.b == null ? null : s.a > s.b ? "a" : s.a < s.b ? "b" : "empate");
    Ui.openSheet({
      title: "Registrar marcador",
      body: '<div class="enf-form" data-testid="enfrentamiento-form"><p class="enf-form-t"><b>' + esc(e.a) + "</b> vs <b>" + esc(e.b) + '</b></p><div data-slot="err"></div>' +
        '<div class="enf-par"><nwt-text-field type="number" input-mode="numeric" label="' + esc(e.a) + '" required nwt-size="large" data-f="a" data-testid="enfrentamiento-marcador-a"></nwt-text-field>' +
        '<nwt-text-field type="number" input-mode="numeric" label="' + esc(e.b) + '" required nwt-size="large" data-f="b" data-testid="enfrentamiento-marcador-b"></nwt-text-field></div>' +
        '<nwt-radio-group label="Ganador" nwt-direction="vertical" data-f="ganador" data-testid="enfrentamiento-ganador"></nwt-radio-group>' +
        '<p class="co-nota">Se guarda en la plataforma COC como registro de ' + (enWeb() ? "la web" : "la app") + ".</p>" +
        '<div class="enf-acciones"><nwt-button nwt-variant="quiet" data-act="cancelar" data-testid="enfrentamiento-cancelar">Cancelar</nwt-button><nwt-button data-act="guardar" data-testid="enfrentamiento-guardar">Guardar</nwt-button></div></div>',
      onMount(el, close) {
        const $ = (k) => el.querySelector('[data-f="' + k + '"]'), err = el.querySelector('[data-slot="err"]');
        const num = (v) => (v === "" || v == null || !Number.isInteger(Number(v)) || Number(v) < 0 ? null : Number(v));
        Ui.cuando("nwt-text-field", () => ["a", "b"].forEach((k) => {
          const f = $(k); if (s[k] != null) f.value = s[k];
          f.addEventListener("nwtChange", (x) => { s[k] = num(x.detail); if (!s.tocado && sugerido()) { s.ganador = sugerido(); $("ganador").value = s.ganador; } });
        }));
        Ui.cuando("nwt-radio-group", () => {
          const g = $("ganador");
          g.options = [{ label: e.a, value: "a" }, { label: e.b, value: "b" }, { label: "Empate", value: "empate" }]; g.value = s.ganador;
          g.addEventListener("nwtChange", (x) => { if (x.detail) { s.ganador = x.detail; s.tocado = true; } });
        });
        el.querySelector("[data-act=cancelar]").addEventListener("click", close);
        el.querySelector("[data-act=guardar]").addEventListener("click", () => {
          const falta = s.a == null || s.b == null || !s.ganador, choca = !falta && sugerido() !== s.ganador;
          $("a").error = s.a == null; $("b").error = s.b == null;
          if (falta || choca) { err.innerHTML = Ui.alertaMute("negative", falta ? "Escribe los dos marcadores (enteros desde 0) y elige el ganador." : "El ganador no coincide con el marcador.", "enfrentamiento-error"); return; }
          R().guardarEnfrentamiento({ id: e.id, evento: ev.id, eventoNombre: ev.nombre, deporte: e.deporte, fase: e.fase, equipoId: e.equipoId || null, a: e.a, b: e.b, marcadorA: s.a, marcadorB: s.b, ganador: s.ganador, ganadorNombre: ganoTxt({ a: e.a, b: e.b, ganador: s.ganador }).replace(/^Ganó /, ""), origen: enWeb() ? "web" : "app", metodologo: Data.usuario.name });
          close(); alGuardar(e);
        });
      },
    });
  }

  /* Pinta la sección en `box`. Idempotente: no repinta si el evento y el alcance son los mismos (el detalle llama a esto al teclear en la búsqueda). */
  function pintar(box, ev, forzar) {
    const key = ev.id + "|" + !!Data.alcance.mis;
    if (!forzar && box.dataset.k === key) return;
    box.dataset.k = key;
    const lista = visibles(ev), bloqueado = ev.estado === "programado";
    box.innerHTML = '<div class="enf-cab-sec"><h2 class="t-h2 enf-h2">Enfrentamientos</h2>' + Ui.chip("info", String(lista.length)) + "</div>" +
      '<p class="enf-nota">Cruces de muestra para la demo (no pasan a producción). Lo que registres queda en la plataforma COC.</p>' +
      (bloqueado ? '<p class="enf-nota enf-bloq" data-testid="enfrentamientos-bloqueado">El evento aún no inicia: los marcadores se registran cuando empiece.</p>' : "") +
      (lista.length ? '<ul class="enf-lista" data-testid="enfrentamientos-lista" aria-live="polite">' + lista.map((e) => fila(e, bloqueado)).join("") + "</ul>"
        : Data.alcance.mis && items(ev).length
          ? '<nwt-empty-state data-act="ver-todos" data-testid="enfrentamientos-mis-vacio" heading="Ninguno de tus deportes asignados tiene enfrentamientos aquí" description="Tus deportes: ' + esc(Data.misDeportes().join(", ") || "sin asignar") + '." action-label="Ver todos los deportes"></nwt-empty-state>'
          : '<nwt-empty-state data-testid="enfrentamientos-vacio" heading="Este evento no tiene deportes de conjunto"></nwt-empty-state>');
    box.querySelectorAll("[data-act=enf-abrir]").forEach((b) => b.addEventListener("click", () => {
      const e = items(ev).find((x) => x.id === b.dataset.id);
      if (e) abrirFormulario(ev, e, (g) => {
        pintar(box, ev, true);
        Ui.toast("«" + g.a + " vs " + g.b + "» quedó registrado en la plataforma COC.", "success", 5000, "Marcador registrado");
      });
    }));
  }

  /* Vacío solo por «Mis deportes»: con «Todos» sí habría cruces. El detalle lo usa para no repetir el aviso de «sin deportistas». */
  const vacioPorAlcance = (ev) => !!(Data.alcance.mis && items(ev).length && !visibles(ev).length);

  /* El evento no trae deportes de conjunto: no hay cruces que mostrar */
  const sinConjunto = (ev) => !items(ev).length;

  window.Enfrentamientos = { pintar, vacioPorAlcance, sinConjunto };
})();
