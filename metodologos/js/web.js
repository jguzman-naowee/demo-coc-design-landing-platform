/* Capa web (web.html): la MISMA app del metodólogo en escritorio. No duplica pantallas ni datos: web.css las reacomoda y este archivo arma
     · el shell unificado con Plataforma (shared/shell): <nwt-sidebar> + barra <nwt-toolbar> con campana y usuario, drawer bajo 1024 px
     · NwtModal en lugar de las hojas inferiores (Ui.openSheet), solo en escritorio (≥ 900 px, el corte de las pantallas) */
(() => {
  "use strict";
  const MARCO = /[?&]marco=1(&|$)/.test(location.search); /* dentro del marco el panel de casos es el suyo (regla 25) */
  const SIN_MENU = ["/login", "/celular", "/actualizar"]; /* pantallas a sangre: sin menú lateral */
  const ESCRITORIO = "(min-width: 900px)";
  const NAV = [
    { id: "eventos", route: "#/eventos", label: "Eventos", icon: "calendar", section: "Evaluación" },
    { id: "asignaciones", route: "#/asignaciones", label: "Mis asignaciones", icon: "categories" },
    { id: "trayectoria", route: "#/trayectoria", label: "Trayectoria", icon: "history" },
    { id: "perfil", route: "#/perfil", label: "Perfil", icon: "user", section: "Mi cuenta" },
  ];
  const esc = Ui.esc, root = document.documentElement;
  const u = Data.usuario || {};

  /* Barras fijas del formulario: sombra solo cuando el contenido de verdad pasa por detrás (DC-069) */
  const sombras = () => {
    const sc = document.querySelector("[data-testid=evaluacion-scroll]"); if (!sc) return;
    const hayArriba = sc.scrollTop > 0, hayAbajo = sc.scrollTop + sc.clientHeight < sc.scrollHeight - 1;
    sc.querySelectorAll(".efw-steps").forEach((n) => n.classList.toggle("con-sombra", hayArriba));
    sc.querySelectorAll(".efw-foot").forEach((n) => n.classList.toggle("con-sombra", hayAbajo));
  };
  document.addEventListener("scroll", (e) => { if (e.target.matches && e.target.matches("[data-testid=evaluacion-scroll]")) sombras(); }, true);
  addEventListener("resize", sombras);
  if (document.getElementById("app")) new MutationObserver(() => requestAnimationFrame(sombras)).observe(document.getElementById("app"), { childList: true, subtree: true });

  const rutaActual = () => (location.hash.replace(/^#/, "").split("?")[0] || "/");
  /* Sección del menú que corresponde a la ruta: el detalle de un evento, el deportista y la evaluación cuelgan de «Eventos» */
  const seccion = (p) => (p === "/perfil" ? "perfil" : p === "/asignaciones" ? "asignaciones" : p === "/trayectoria" ? "trayectoria" : p === "/notificaciones" ? null : "eventos");

  /* Shell: se crea UNA vez; recrear el nwt-sidebar reiniciaría su colapso (persist-key) y sus listeners */
  const side = document.createElement("nwt-sidebar");
  side.id = "wside"; side.className = "wside"; side.setAttribute("data-testid", "web-menu");
  side.setAttribute("mode", "responsive"); side.setAttribute("persist-key", "met:web:sidebar:colapsado"); side.setAttribute("logout-label", "Cerrar sesión");
  const top = document.createElement("header"); top.className = "wtop"; top.setAttribute("data-testid", "web-encabezado");
  document.body.appendChild(side); document.body.appendChild(top);
  Ui.registerIcon("nwt-casos", '<svg viewBox="0 0 24 24"><path d="M4 6.5h16M4 12h16M4 17.5h16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>');
  Ui.registerIcon("nwt-celular", '<svg viewBox="0 0 24 24"><rect x="7" y="2.5" width="10" height="19" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><rect x="10.5" y="18" width="3" height="1.6" rx=".8" fill="currentColor"/></svg>');
  const acciones =
    (MARCO ? "" : '<button type="button" class="wtop-movil wtop-casos" data-act="casos" aria-expanded="false" aria-controls="wc-panel" data-testid="web-casos">' + Ui.icon("nwt-casos", { size: 20, color: "currentColor" }) + "<span>Casos</span></button>") +
    (window.self === window.top ? '<a class="wtop-movil" href="index.html" data-testid="web-ver-movil">' + Ui.icon("nwt-celular", { size: 20, color: "currentColor" }) + "<span>Ver demo móvil</span></a>" : ""); /* dentro del marco web se cambia de experiencia desde el panel de inicio */
  const shell = ShellUnificado.montar({
    side, head: top,
    marca: { logo: "../shared/assets/coc_logo.png", nombre: "Metodólogos", href: "#/eventos", label: "Ir a Eventos", testid: "web-logo" },
    usuario: { nombre: u.name || "Metodólogo", rol: u.rol || "Metodólogo", testid: "web-usuario", opciones: [{ href: "#/perfil", label: "Perfil", icon: "user", testid: "web-menu-perfil" }] },
    campana: { act: "web-avisos", testid: "web-campana", insigniaTestid: "web-campana-insignia" },
    accionesHtml: acciones,
    onMenu: (m) => { if (m.route) Router.go(m.route.replace(/^#/, "")); },
    onLogout: () => { avisos(false); Router.go("/eventos"); }, /* como Plataforma: no hay login, vuelve al inicio */
    testids: { colapsar: "web-colapsar", logout: "web-cerrar-sesion", nav: (m) => "web-nav-" + m.id },
  });
  /* El panel de avisos es propio (el SDK no trae bandeja de notificaciones): va bajo la campana del shell */
  top.querySelector(".su-campana").insertAdjacentHTML("beforeend", '<div class="wtop-avisos" role="dialog" aria-label="Notificaciones" data-testid="web-avisos" hidden></div>');

  /* Miga de la barra superior, como en Plataforma: la sección y, si la hay, la entidad abierta (solo con datos que ya existen) */
  const miga = (p) => {
    const seg = p.split("/"), q = new URLSearchParams(location.hash.split("?")[1] || ""), eventos = { label: "Eventos", route: "#/eventos" };
    if (p === "/perfil" || p === "/notificaciones") return [{ label: p === "/perfil" ? "Perfil" : "Notificaciones", active: true }];
    if (p === "/asignaciones") return [{ label: "Mis asignaciones", active: true }];
    if (p === "/trayectoria") return [{ label: "Trayectoria", active: true }];
    if (seg[1] === "evento") { const ev = Data.evento(decodeURIComponent(seg[2] || "")); return [eventos, { label: ev ? ev.nombre : "Evento", active: true }]; }
    const ev = Data.evento(q.get("evento") || ""), base = ev ? [eventos, { label: ev.nombre, route: "#/evento/" + encodeURIComponent(ev.id) }] : [eventos];
    if (seg[1] === "deportista") { const d = Data.deportista(decodeURIComponent(seg[2] || "")); return base.concat({ label: d ? d.nombre : "Deportista", active: true }); }
    if (/^evaluacion/.test(seg[1] || "")) return base.concat({ label: "Evaluación", active: true });
    return [{ label: "Eventos", active: true }];
  };

  const pintar = () => {
    const p = rutaActual(), visible = Session.isLoggedIn && !SIN_MENU.includes(p), act = seccion(p);
    root.classList.toggle("con-menu", visible);
    shell.visible(visible);
    if (!visible) { avisos(false); return; }
    shell.setMenus(NAV.map((m) => Object.assign({}, m, { active: m.id === act })));
    shell.setBreadcrumbs(miga(p));
    shell.insignia(Alertas.sinLeer());
  };

  /* Notificaciones en web: panel bajo la campana (mismo origen de datos que la bandeja móvil, Alertas) */
  const panelAvisos = () => top.querySelector(".wtop-avisos");
  /* Pestañas como en la app: «Recientes» (avisos de hoy) y «Todas». Cada aviso se puede borrar. */
  let tabAvisos = "recientes";
  const pintarAvisos = () => {
    const p = panelAvisos(); if (!p) return;
    const b = Alertas.bandeja(), sin = Alertas.sinLeer(), rec = b.filter((n) => n.grupo === "hoy");
    const items = tabAvisos === "recientes" ? rec : b, nRec = rec.filter((n) => !n.leida).length;
    const tab = (k, t, n, cls) => '<button type="button" role="tab" class="wav-tab' + (tabAvisos === k ? " on" : "") + '" aria-selected="' + (tabAvisos === k) + '" data-act="web-avisos-tab" data-tab="' + k + '" data-testid="web-avisos-tab-' + k + '">' + t + (n ? '<span class="wav-cnt ' + cls + '">' + n + "</span>" : "") + "</button>";
    p.innerHTML = '<div class="wav-head"><h2>Notificaciones</h2><button type="button" class="wav-todas" data-act="web-avisos-todas" data-testid="web-avisos-todas"' + (sin ? "" : " disabled") + ">Marcar como leídas</button></div>" +
      '<div class="wav-tabs" role="tablist">' + tab("recientes", "Recientes", nRec, "rec") + tab("todas", "Todas", b.length, "tod") + "</div>" +
      '<div class="wav-lista">' + (items.length ? items.map((n) =>
        '<div class="wav-row"><button type="button" class="wav-item' + (n.leida ? "" : " nueva") + '" data-id="' + esc(n.id) + '" data-testid="web-aviso-' + esc(n.id) + '"><span class="wav-punto" aria-hidden="true"></span><span class="wav-txt"><b>' + esc(n.tituloTxt) + "</b><span>" + esc(n.mensajeTxt) + "</span><small>" + esc(n.cuando) + "</small></span></button>" +
        '<button type="button" class="wav-del" data-act="web-aviso-borrar" data-id="' + esc(n.id) + '" data-testid="web-aviso-borrar-' + esc(n.id) + '" aria-label="Eliminar notificación" title="Eliminar">' + Ui.icon("papelera", { size: 20, color: "currentColor" }) + "</button></div>").join("")
        : '<p class="wav-vacio">' + (tabAvisos === "recientes" ? "No tienes avisos nuevos." : "No tienes notificaciones.") + "</p>") + "</div>";
  };
  function avisos(abrir) {
    const p = panelAvisos(), c = shell.campanaBoton(); if (!p) return;
    if (abrir) pintarAvisos();
    p.hidden = !abrir; if (c) c.setAttribute("aria-expanded", String(abrir));
  }
  document.addEventListener("click", (e) => {
    const t = e.target;
    if (t.closest("[data-act=web-avisos]")) { const p = panelAvisos(); avisos(p.hidden); }
    else if (t.closest("[data-act=web-avisos-tab]")) { tabAvisos = t.closest("[data-act=web-avisos-tab]").dataset.tab; pintarAvisos(); }
    else if (t.closest("[data-act=web-aviso-borrar]")) {
      const btn = t.closest("[data-act=web-aviso-borrar]"), fila = btn.closest(".wav-row"), id = btn.dataset.id;
      const listo = () => { Alertas.eliminar(id); Ui.actualizarCampana(); pintarAvisos(); };
      /* Salida: la fila se desliza a la derecha y se desvanece, y luego el resto sube al colapsar su altura (≈220 ms) */
      if (!fila || matchMedia("(prefers-reduced-motion: reduce)").matches || fila.dataset.saliendo) return listo();
      fila.dataset.saliendo = "1"; btn.disabled = true;
      const h = fila.offsetHeight, ease = "cubic-bezier(.23,1,.32,1)";
      fila.style.overflow = "hidden";
      fila.animate([{ opacity: 1, transform: "translateX(0)", height: h + "px" }, { opacity: 0, transform: "translateX(24px)", height: h + "px", offset: .55 }, { opacity: 0, transform: "translateX(24px)", height: "0px" }], { duration: 240, easing: ease, fill: "forwards" }).onfinish = listo;
    }
    else if (t.closest("[data-act=web-avisos-todas]")) { Alertas.marcarTodas(); Ui.actualizarCampana(); pintarAvisos(); }
    else if (t.closest(".wav-item")) { const id = t.closest(".wav-item").dataset.id, n = Alertas.bandeja().find((x) => x.id === id); Alertas.marcarLeida(id); Ui.actualizarCampana(); avisos(false); if (n && n.destino) Router.go(n.destino); else if (n) Ui.toast("En la plataforma web se abre la evaluación recibida.", "info", 0, "Solo en la plataforma web"); }
    else if (!t.closest(".wtop-avisos")) avisos(false);
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") avisos(false); });

  /* La insignia se actualiza sola: Ui.actualizarCampana() corre al leer avisos; aquí se refleja el mismo conteo en la campana del shell */
  const baseCampana = Ui.actualizarCampana;
  Ui.actualizarCampana = () => { baseCampana(); shell.insignia(Alertas.sinLeer()); const pa = panelAvisos(); if (pa && !pa.hidden) pintarAvisos(); };

  /* NwtModal en lugar de la hoja inferior (showModalBottomSheet) — solo en escritorio. Mismo contrato que Ui.openSheet:
     {title, body, onMount(el, close), onClose} → {el, close}; el cuerpo queda en .sheet-pad como en la hoja. */
  const hojaMovil = Ui.openSheet;
  let modal = null;
  const cerrarModal = () => { if (modal) modal.close(); };
  Ui.openSheet = (o) => {
    if (!matchMedia(ESCRITORIO).matches) return hojaMovil(o);
    Ui.closeLayer(); cerrarModal();
    const previo = document.activeElement;
    const el = Ui.html('<div class="nwt-modal" role="dialog" aria-modal="true" aria-label="' + esc(o.title) + '" data-testid="web-modal" tabindex="-1">' +
      '<div class="nwt-modal__content"><div class="nwt-modal__header"><div class="nwt-modal__header__description"><span class="wside-titulo">' + esc(o.title) + "</span></div>" +
        '<button type="button" class="nwt-modal__close" data-testid="sheet-cerrar" aria-label="Cerrar">' + Ui.icon("m-close", { size: 24, color: "currentColor" }) + "</button></div>" +
        '<div class="nwt-modal__component"><div class="sheet-pad">' + (o.body || "") + "</div></div></div>" +
      '<div class="nwt-modal__backdrop" data-testid="sheet-scrim"></div></div>');
    document.body.appendChild(el);
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("nwt-modal--visible")));
    let hecho = false;
    const onKey = (e) => { if (e.key === "Escape") api.close(); };
    const api = {
      el,
      close() {
        if (hecho) return; hecho = true; modal = null;
        document.removeEventListener("keydown", onKey);
        el.classList.remove("nwt-modal--visible");
        setTimeout(() => el.remove(), matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 200);
        if (previo && previo.focus && document.contains(previo)) previo.focus();
        if (o.onClose) o.onClose();
      },
    };
    modal = api;
    el.querySelector(".nwt-modal__close").addEventListener("click", api.close);
    el.querySelector(".nwt-modal__backdrop").addEventListener("click", api.close);
    document.addEventListener("keydown", onKey);
    if (o.onMount) o.onMount(el, api.close);
    el.focus({ preventScroll: true });
    return api;
  };
  const cerrarCapa = Ui.closeLayer;
  Ui.closeLayer = () => { cerrarModal(); cerrarCapa(); };

  window.addEventListener("hashchange", () => { cerrarModal(); pintar(); });
  new MutationObserver(() => { if (root.classList.contains("con-menu") !== (Session.isLoggedIn && !SIN_MENU.includes(rutaActual()))) pintar(); }).observe(document.getElementById("app"), { childList: true });
  pintar();
})();
