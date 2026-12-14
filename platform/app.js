/* Shell de la plataforma (Naowee Suite): router hash, listado, detalle y ctx de las tabs. */
(function () {
  'use strict';
  var OLC = window.OLC, EU = window.EventosUnificados;
  var $main = document.getElementById('nws-main');

  var TABS = [
    { id: 'informacion', label: 'Información' },
    { id: 'deportes', label: 'Deportes' },
    { id: 'inscripciones', label: 'Nominal' },
    { id: 'calendario-resultados', label: 'Calendario y resultados' },
    { id: 'medalleria', label: 'Medallería' },
    { id: 'boletines', label: 'Boletines técnicos' }
  ];
  var PARAMS = ['sexo', 'colombia', 'dia', 'deporte', 'q', 'tab', 'prueba', 'modal', 'deportista'];
  /* Menú del MF real (src/config/menu.ts); las rutas son hash del prototipo. */
  var MENU = [
    { id: 'olympic-cycle-dashboard', label: 'Dashboard Ciclo Olímpico', route: '#/dashboards', icon: 'view-columns', section: 'ANALÍTICA' },
    // Sin enlaces vacíos: solo se listan secciones con contenido (DC-151)
    { id: 'events', label: 'Eventos', route: '#/eventos', icon: 'calendar', section: 'EVENTOS' },
    // Comité asigna; Admin solo consulta (ADMIN_EDITA lo abre si lo piden). Rol: MED_ROLES, del marco con ?rol=.
    { id: 'assignments', label: 'Asignaciones', route: '#/asignaciones', icon: 'avatar', section: 'METODÓLOGOS', roles: ['comite', 'admin'] },
    // Seguimiento de las evaluaciones de los metodólogos: consulta para Comité y Admin.
    { id: 'tracking', label: 'Seguimiento', route: '#/seguimiento', icon: 'view-list', section: 'METODÓLOGOS', roles: ['comite', 'admin'] },
    // DC-194: sin contenido en la demo, se ven pero no se pueden abrir.
    { id: 'citizens', label: 'Ciudadanía', route: '#/users/citizens', icon: 'user', section: 'GESTIÓN', perfiles: ['gestor'], disabled: true },
    { id: 'bodies', label: 'Organismos', route: '#/users/bodies', icon: 'categories', perfiles: ['gestor'], disabled: true }
  ];
  /* Perfiles de la demo: el Gestor Comité ve el dashboard y los eventos, no Ciudadanía ni Organismos. Cambia con ?perfil=comite o gestor y se recuerda. */
  var PERFILES = { gestor: { nombre: 'Laura Marcela Ortiz', rol: 'Gestor de eventos' }, comite: { nombre: 'Paulo Restrepo', rol: 'Gestor Comité' } };
  var PERFIL = (function () {
    var q = (location.search.match(/[?&]perfil=(\w+)/) || [])[1], k = q;
    try { if (q && PERFILES[q]) localStorage.setItem('coc.perfil', q); else k = localStorage.getItem('coc.perfil'); } catch (e) { /* sin almacenamiento: queda el perfil por defecto */ }
    return PERFILES[k] ? k : 'gestor';
  })();
  window.COC_PERFIL = PERFIL;
  var EMPTY = { '/users/citizens': 'Ciudadanía', '/users/bodies': 'Organismos', '/analytics/dashboards': 'Dashboards', '/analytics/reports': 'Reportes', '/management': 'Gestión deportiva', '/users': 'Gestión de usuarios' };
  var YO = PERFILES[PERFIL].nombre; // usuario de la demo: «Mis eventos» = eventos que gestiona
  var ROL = (window.MED_ROLES || {}).rol || 'comite';
  var ADMIN_EDITA = false;

  /* ---------- utilidades ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function icon(name, cls) {
    return '<span class="nwt-icon ' + (cls || '') + '" aria-hidden="true"><i class="naotech-icon-' + name + '"></i></span>';
  }
  /* Estado del evento → clave del mapa único de shared/eventos (Próximo verde, En curso azul, Finalizado gris). */
  var DE_OLC = { 'En curso': 'enCurso', 'Próximo': 'proximo', 'Finalizado': 'finalizado' };
  function badge(texto, tema, extra) {
    return '<span class="nwt-badge nwt-badge--vignette nws-badge ' + (extra || '') + '" nwt-variant="quiet" nwt-theme="' + tema +
      '"><span class="nwt-badge__content"><span class="nwt-badge__label">' + esc(texto) + '</span></span></span>';
  }
  function badgeEstado(est, sinPunto) {
    var b = badge(est, (EU.ESTADOS[DE_OLC[est]] || {}).tema || 'neutral', sinPunto ? 'nws-badge--nodot' : '');
    return sinPunto ? b.replace(' nwt-badge--vignette', '') : b;
  }
  function dif(a, b) { return Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 86400000); }
  function ciudad(lugar) { return String(lugar || '').split(',')[0]; }
  function alcanceTxt(e) { var n = e.paises; return 'Internacional' + (n > 0 ? ' · ' + n + (n === 1 ? ' país' : ' países') : ''); }
  function iniciales(n) { return String(n).split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase(); }
  function whenDefined(tag, fn) { if (window.customElements) customElements.whenDefined(tag).then(fn); }

  /* ---------- hash ---------- */
  function parseHash() {
    var h = location.hash.replace(/^#/, '') || '/eventos';
    var q = h.indexOf('?');
    var path = q < 0 ? h : h.slice(0, q);
    var params = {};
    if (q >= 0) {
      h.slice(q + 1).split('&').forEach(function (kv) {
        if (!kv) return;
        var i = kv.indexOf('=');
        var k = decodeURIComponent(i < 0 ? kv : kv.slice(0, i));
        var v = i < 0 ? '' : decodeURIComponent(kv.slice(i + 1).replace(/\+/g, ' '));
        if (PARAMS.indexOf(k) >= 0 && v !== '') params[k] = v;
      });
    }
    var m = path.match(/^\/eventos\/([^/]+)\/?$/);
    var s = path.replace(/\/$/, '');
    if (s === '/dashboards') return { view: 'dashboard', code: s, params: params };
    if (s === '/asignaciones') return { view: 'asignaciones', code: s, params: params };
    if (s === '/seguimiento') return { view: 'seguimiento', code: s, params: params };
    // Perfiles (platform/perfiles.js): #/deportes/<deporte> y #/delegaciones/<ISO-2>; sin el módulo (roles.html) caen al listado.
    var pf = window.Perfiles && s.match(/^\/(deportes|delegaciones)\/([^/]+)$/);
    if (pf) return { view: pf[1] === 'deportes' ? 'deporte' : 'delegacion', code: s, clave: decodeURIComponent(pf[2]), params: params };
    if (EMPTY[s] && !(PERFIL === 'comite' && /^\/users\/(citizens|bodies)$/.test(s))) return { view: 'vacia', code: s, params: params };
    return { view: m ? 'detalle' : 'listado', code: m ? decodeURIComponent(m[1]) : null, params: params };
  }
  function buildHash(code, params) {
    var base = code ? '#/eventos/' + encodeURIComponent(code) : '#/eventos';
    var parts = [];
    PARAMS.forEach(function (k) {
      if (params[k] != null && params[k] !== '') parts.push(k + '=' + encodeURIComponent(params[k]));
    });
    return base + (parts.length ? '?' + parts.join('&') : '');
  }
  function merge(params, patch) {
    var o = {};
    Object.keys(params).forEach(function (k) { o[k] = params[k]; });
    Object.keys(patch || {}).forEach(function (k) {
      if (patch[k] == null || patch[k] === '') delete o[k]; else o[k] = patch[k];
    });
    return o;
  }

  /* ---------- foco: se conserva al re-renderizar una tab ---------- */
  function pathOf(root, el) {
    var p = [];
    while (el && el !== root) { var par = el.parentNode; if (!par) return null; p.unshift(Array.prototype.indexOf.call(par.children, el)); el = par; }
    return el === root ? p : null;
  }
  function resolve(root, p) {
    var el = root;
    for (var i = 0; i < p.length; i++) { el = el && el.children[p[i]]; }
    return el;
  }

  /* ---------- estado del shell ---------- */
  var state = { code: null, view: null };
  var listUi = { alcance: PERFIL === 'comite' ? 'all' : 'mine' }; // lo completa y lo conserva shared/eventos
  var tabUi = {}; // ctx.ui por evento: sobrevive a los re-render

  /* ---------- shell unificado (shared/shell): nwt-sidebar + nwt-toolbar; sin campana en Plataforma ---------- */
  var shell = window.ShellUnificado.montar({
    side: document.getElementById('nws-sidebar'), head: document.getElementById('nws-head'),
    marca: { logo: '../shared/assets/coc_logo.png', nombre: 'Eventos', href: '#/eventos', label: 'Colombia Comité Olímpico · Eventos, ir al inicio' },
    usuario: { nombre: PERFILES[PERFIL].nombre, rol: PERFILES[PERFIL].rol },
    // DC-184: cerrar sesión vuelve al inicio de la demo (el listado de eventos), con la vista limpia.
    onLogout: function () {
      state.view = null; state.code = null; listUi.pagina = 1; tabUi = {};
      if (location.hash === '#/eventos') render(); else location.hash = '#/eventos';
    },
    onMenu: function (m) {
      if (!m.route || m.disabled) return;
      // Entrar por el menú siempre lleva a la primera página: vista nueva, scroll arriba y paginación en 1 (DC-147)
      state.view = null; state.code = null; listUi.pagina = 1;
      if (m.route === location.hash) render(); else location.hash = m.route;
    }
  });
  function setTop(partes) {
    // El volver lleva al último nivel con enlace del breadcrumb (DC-181).
    var padre = partes.filter(function (p) { return p.href; }).pop();
    shell.setVolver(padre ? { href: padre.href, label: 'Volver a ' + padre.t.toLowerCase() } : null);
    shell.setBreadcrumbs(partes.map(function (p) { return p.href ? { label: p.t, route: p.href } : { label: p.t, active: true }; }));
  }
  function menuActivo(route) {
    if (route.view === 'asignaciones') return 'assignments';
    if (route.view === 'seguimiento') return 'tracking';
    if (route.view === 'deporte' || route.view === 'delegacion') return 'events';
    return route.view === 'dashboard' ? 'olympic-cycle-dashboard' : route.view === 'vacia' ? (MENU.filter(function (m) { return m.route === '#' + route.code; })[0] || {}).id : 'events';
  }
  function syncMenu(route) {
    var act = menuActivo(route);
    // roles.html comparte este app.js sin cargar asignaciones.js: sin el módulo no se ofrece la entrada.
    shell.setMenus(MENU.filter(function (m) { return (!m.perfiles || m.perfiles.indexOf(PERFIL) >= 0) && (!m.roles || m.roles.indexOf(ROL) >= 0) && (m.id !== 'assignments' || window.Asignaciones) && (m.id !== 'tracking' || window.Seguimiento); }).map(function (m) { return Object.assign({}, m, { active: m.id === act }); }));
  }

  /* ---------- vistas del menú sin pantalla propia ---------- */
  function renderSimple(route) {
    var vacia = route.view === 'vacia';
    var titulo = vacia ? EMPTY[route.code] : 'Dashboard Ciclo Olímpico';
    setTop([{ t: titulo }]);
    if (!vacia) {
      /* Mockup del dashboard general (platform/dashboards/dashboard-general.html), incrustado sin su propio sidebar. */
      $main.innerHTML = '<h1 id="nws-h1" class="nws-sr" tabindex="-1">' + esc(titulo) + '</h1>' +
        '<iframe class="nws-dashframe" src="dashboards/dashboard-general.html?embed=1" title="Dashboard general del Ciclo Olímpico (mockup)"></iframe>';
      document.title = titulo + ' · Naowee Suite';
      return;
    }
    $main.innerHTML = '<div class="nws-page"><h1 id="nws-h1" class="nwt-h5-font-bold" tabindex="-1">' + esc(titulo) + '</h1>' +
      (vacia ? '<div class="nws-empty nws-empty--page"><b>' + esc(titulo) + '</b><span class="nws-muted">No incluido en este prototipo</span></div>'
        : '<div class="nws-reserved" role="img" aria-label="Espacio reservado para el Dashboard Ciclo Olímpico"><b>Dashboard Ciclo Olímpico</b><span>Se redefine en otro frente</span></div>') + '</div>';
    document.title = titulo + ' · Naowee Suite';
  }

  /* ---------- asignaciones de deportes a metodólogos (platform/asignaciones.js) ---------- */
  function renderAsignaciones() {
    setTop([{ t: 'Asignaciones' }]);
    document.title = 'Asignaciones · Naowee Suite';
    if ((ROL === 'comite' || ROL === 'admin') && window.Asignaciones) { window.Asignaciones.montar($main, { usuario: YO, h1Id: 'nws-h1', soloLectura: ROL === 'admin' && !ADMIN_EDITA }); return; }
    $main.innerHTML = '<div class="nws-page"><h1 id="nws-h1" class="nwt-h5-font-bold" tabindex="-1">Asignaciones</h1>' +
      (window.Asignaciones ? '<nwt-empty-state heading="Esta sección es del Comité Olímpico" description="Tu rol no asigna deportes a metodólogos."></nwt-empty-state>'
        : '<nwt-empty-state heading="Asignaciones no está disponible en esta vista" description="Ábrela desde la plataforma."></nwt-empty-state>') + '</div>';
    whenDefined('nwt-empty-state', function () { var v = $main.querySelector('nwt-empty-state'); if (v) v.showAction = false; });
  }

  /* ---------- seguimiento de evaluaciones de los metodólogos (platform/seguimiento.js), solo lectura ---------- */
  function renderSeguimiento() {
    setTop([{ t: 'Seguimiento' }]);
    document.title = 'Seguimiento · Naowee Suite';
    if (window.Seguimiento) { window.Seguimiento.montar($main, { h1Id: 'nws-h1' }); return; }
    $main.innerHTML = '<div class="nws-page"><h1 id="nws-h1" class="nwt-h5-font-bold" tabindex="-1">Seguimiento</h1><nwt-empty-state heading="Seguimiento no está disponible en esta vista" description="Ábrelo desde la plataforma."></nwt-empty-state></div>';
    whenDefined('nwt-empty-state', function () { var v = $main.querySelector('nwt-empty-state'); if (v) v.showAction = false; });
  }

  /* ---------- perfiles de deporte y de delegación (platform/perfiles.js) ---------- */
  function renderPerfil(route) {
    // Vuelve al evento desde el que se llegó; si se entró directo, al listado.
    var desde = state.desde, base = [{ t: 'Eventos', href: '#/eventos' }].concat(desde ? [{ t: desde.t, href: desde.href }] : []);
    window.Perfiles.montar($main, {
      tipo: route.view, clave: route.clave, h1Id: 'nws-h1', desde: desde,
      titulo: function (nombre) { setTop(base.concat([{ t: nombre }])); document.title = nombre + ' · Naowee Suite'; }
    });
  }

  /* ---------- listado: el mismo de Metodólogos (shared/eventos); aquí solo datos, textos y permisos ---------- */
  function eventosUnificados() {
    return OLC.eventos().map(function (e) {
      var est = DE_OLC[e.estado], href = '#/eventos/' + encodeURIComponent(e.code);
      return EU.evento({
        id: e.code, nombre: e.nombre, estado: est, olimpico: window.PlatClasif ? window.PlatClasif.eventoOlimpico(e.code).si : null, inicio: e.inicio, fin: e.fin, hoy: OLC.HOY, lugar: ciudad(e.lugar),
        internacional: e.alcance === 'INTERNACIONAL', ciclo: e.ciclo, responsable: e.gestor.nombre, href: href,
        extra: est === 'finalizado' ? { label: 'Ver medallería', href: href + '?tab=medalleria' } : null,
        buscar: [e.nombre, e.lugar, e.organismo, alcanceTxt(e)].concat(e.sedes || [])
      });
    });
  }

  function renderListado() {
    state.desde = null;
    setTop([{ t: 'Eventos' }]);
    // nws-q: el caso del marco de Plataforma resalta el buscador por ese id.
    EU.montar($main, {
      eventos: eventosUnificados(), usuario: YO, titulo: 'Eventos', lead: 'Consulta los eventos a los que tienes acceso.',
      h1Id: 'nws-h1', buscarId: 'nws-q', buscarEn: 'Buscar evento, lugar u organismo',
      permisos: { verTodos: true, calendario: true, olimpico: window.PlatClasif ? { regla: window.PlatClasif.reglaOlimpico } : null }, ui: listUi
    });
  }

  /* ---------- detalle ---------- */
  // DC-112: fila etiqueta | valor de la lista de datos (dt/dd); `extra` es el badge junto al valor.
  function dataRow(ic, lbl, val, extra) {
    return '<div class="nws-event-detail__row"><dt class="nws-event-detail__label">' + icon(ic) + lbl + '</dt>' +
      '<dd class="nws-event-detail__value"><span class="nwt-smalltext-font-bold">' + esc(val) + '</span>' + (extra || '') + '</dd></div>';
  }

  function varianteFoto(code) {
    var n = 0; code = String(code || ''); for (var i = 0; i < code.length; i++) n += code.charCodeAt(i);
    return ['', ' nws-ph--b', ' nws-ph--c'][n % 3];
  }

  /* La descripción del fixture trae una nota técnica entre paréntesis: no es texto de usuario. */
  function limpiarDesc(t) { return String(t || '').replace(/\s*\(descripción derivada[^)]*\)/i, ''); }
  /* DC-114: mismo contador del landing (texto + chip con la cifra); el aria-label lleva la frase completa. */
  function contadorHtml(e, est) {
    var w, c, l;
    if (est === 'Próximo') { var d = dif(OLC.HOY, e.inicio); w = d === 1 ? 'Día que falta' : 'Días que faltan'; c = d; l = d === 1 ? '1 día que falta' : d + ' días que faltan'; }
    else if (est === 'En curso') { var a = dif(e.inicio, OLC.HOY) + 1, t = dif(e.inicio, e.fin) + 1; w = 'Día'; c = a + '/' + t; l = 'Día ' + a + ' de ' + t; }
    else return '';
    return '<span class="nws-event-detail__ctd" role="group" aria-label="' + l + '"><span class="nws-event-detail__ctd-w" aria-hidden="true">' + w + '</span><span class="nws-event-detail__ctd-n" aria-hidden="true">' + c + '</span></span>';
  }
  /* DC-107: el hero va entre el Volver y la barra de pestañas, una sola vez para todas las pestañas. */
  /* Imágenes oficiales por evento (compartidas con la landing); sin imagen oficial queda el degradado de marca. */
  var HERO_IMG = { 'suramericanos-sante-fe-2026': 'hero-santafe', 'centroamericanos-sd-2026': 'hero-centroamericanos', 'intercolegiados-2026': 'hero-intercolegiados', 'copa-coc-cali-2026': 'hero-copa-cali' };
  var HERO_CREDITO = { 'copa-coc-cali-2026': 'Foto: Gersonparra11 · CC BY-SA 3.0 · Wikimedia Commons' };
  function heroHtml(data) {
    var e = data.evento, est = data.estado, img = HERO_IMG[e.code];
    return '<header class="nws-event-detail__head nws-ph' + varianteFoto(e.code || data.code || e.nombre) + '" aria-label="Encabezado del evento">' + (img ? '<img class="nws-event-detail__img" src="../landing/assets/hero/' + img + '.webp" alt="" decoding="async">' : '') + '<div class="nws-event-detail__veil"></div>' + (HERO_CREDITO[e.code] ? '<span class="nws-event-detail__credit">' + esc(HERO_CREDITO[e.code]) + '</span>' : '') +
      '<div class="nws-event-detail__hero-in">' +
      '<div class="nws-event-detail__titlebox"><div class="nws-event-detail__badges">' + (e.ciclo ? '<span class="nws-event-detail__cycle">Ciclo Olímpico</span>' : '') +
      '</div>' +
      '<h2 class="nws-event-detail__name">' + esc(e.nombre) + '</h2>' +
      (e.descripcion ? '<p class="nws-event-detail__lead">' + esc(limpiarDesc(e.descripcion)) + '</p>' : '') + '<div class="nws-event-detail__badges">' + contadorHtml(e, est) + '</div></div></div></header>';
  }
  /* Primera pestaña de todo evento: datos clave, sedes y gestor. */
  function informacionHtml(data) {
    var e = data.evento, est = data.estado;
    var h = '<div class="nws-event-detail__card"><dl class="nws-event-detail__list">' +
      dataRow('real-estate', 'Organismo', e.organismo) + dataRow('home', 'Alcance', alcanceTxt(e)) +
      dataRow('calendar', 'Fecha de inicio', OLC.fechaCorta(e.inicio)) + dataRow('calendar', 'Fecha final', OLC.fechaCorta(e.fin), badgeEstado(est, true)) +
      dataRow('gps-pin', 'Lugar', e.lugar);
    if (e.sedes && e.sedes.length) {
      h += '<div class="nws-event-detail__row nws-event-detail__row--full"><dt class="nws-event-detail__label">' + icon('gps-pin-filled') + 'Sedes<span class="nws-event-detail__venues-count">' + e.sedes.length + '</span></dt>' +
        '<dd class="nws-event-detail__value"><ul class="nws-event-detail__venues-list" aria-label="Sedes del evento">' + e.sedes.map(function (s) { return '<li class="nws-event-detail__venue nwt-smalltext-font-regular">' + esc(s) + '</li>'; }).join('') + '</ul></dd></div>';
    }
    h += '<div class="nws-event-detail__row nws-event-detail__row--full"><dt class="nws-event-detail__label">' + icon('user') + 'Gestor asignado</dt>' +
      '<dd class="nws-event-detail__value"><div class="nws-event-detail__manager"><span class="nws-avatar" aria-hidden="true">' + esc(iniciales(e.gestor.nombre)) + '</span>' +
      '<div class="nws-event-detail__manager-meta"><span class="nwt-smalltext-font-bold">' + esc(e.gestor.nombre) + '</span><small class="nwt-caption-font-regular">' + esc(e.gestor.rol) + '</small></div></div></dd></div></dl></div>';
    return h;
  }

  function renderDetalle(route) {
    var data;
    try { data = OLC.datosDe(route.code); } catch (err) { data = null; }
    if (!data || !data.evento) {
      setTop([{ t: 'Eventos', href: '#/eventos' }, { t: 'Evento no encontrado' }]);
      $main.innerHTML = '<div class="nws-page nws-event-detail"><div class="nws-empty nws-empty--page"><h1 class="nwt-h5-font-bold" id="nws-h1" tabindex="-1">No encontramos este evento</h1>' +
        '<p class="nwt-smalltext-font-regular nws-muted">El código «' + esc(route.code) + '» no corresponde a ningún evento.</p><a class="nws-btn" href="#/eventos">Volver a eventos</a></div></div>';
      return;
    }
    setTop([{ t: 'Eventos', href: '#/eventos' }, { t: data.evento.nombre }]);
    $main.innerHTML = '<div class="nws-page nws-event-detail">' +
      '<h1 class="nws-sr" id="nws-h1" tabindex="-1">' + esc(data.evento.nombre) + '</h1>' + heroHtml(data) +
      '<div class="nws-event-detail-tabs"><div class="nws-tabnav__sent" aria-hidden="true"></div>' +
      '<nav class="nws-tabnav" aria-label="Secciones del evento"><div class="nws-tabnav__row">' +
      '<div class="nws-event-detail-tabs__strip" id="nws-tabstrip"></div></div></nav>' +
      '<div class="nws-event-detail-tabs__panel" id="nws-panel" role="tabpanel" aria-label="Contenido de la sección"></div></div></div>';
    state.data = data;
    var strip = document.getElementById('nws-tabstrip');
    strip.innerHTML = '<nwt-tabs auto-width></nwt-tabs>';
    state.tabsEl = strip.firstChild;
    whenDefined('nwt-tabs', function () {
      state.tabsEl.items = visibleTabs(data).map(function (t) { return { id: t.id, label: t.label, value: t.id }; });
      state.tabsEl.value = currentTab(route);
      state.tabsEl.addEventListener('nwtChange', function (e) {
        var r = parseHash();
        if (e.detail !== currentTab(r)) location.hash = buildHash(r.code, merge(r.params, { tab: e.detail, modal: '', deportista: '' })); // deportista= es un salto puntual, no un filtro que viaje entre pestañas
      });
    });
    state.data = data;
    renderPanel(route);
    wireTabnav();
  }


  /* Barra de pestañas pegada: el centinela avisa cuándo el head la alcanza y entonces se marca is-stuck (sombra). */
  var tabnavIO = null, headRO = null, tabnavSync = null;
  function wireTabnav() {
    if (tabnavIO) { tabnavIO.disconnect(); tabnavIO = null; }
    var nav = document.querySelector('.nws-tabnav'), sent = document.querySelector('.nws-tabnav__sent'), hd = document.querySelector('.nws-head');
    if (!nav || !sent || !hd || !window.IntersectionObserver) return;
    var h = hd.getBoundingClientRect().height;
    document.documentElement.style.setProperty('--nws-hh', h + 'px');
    tabnavIO = new IntersectionObserver(function (en) {
      var e = en[en.length - 1];
      nav.classList.toggle('is-stuck', !e.isIntersecting && e.boundingClientRect.top < (e.rootBounds ? e.rootBounds.top : h));
    }, { rootMargin: '-' + Math.ceil(h) + 'px 0px 0px 0px', threshold: [0, 1] });
    tabnavIO.observe(sent);
    if (!tabnavSync) {
      /* Un salto de scroll que pasa de largo el centinela no dispara el observer: este listener lo cubre. */
      tabnavSync = function () {
        var n = document.querySelector('.nws-tabnav'), s = document.querySelector('.nws-tabnav__sent'), d = document.querySelector('.nws-head');
        if (n && s && d) n.classList.toggle('is-stuck', s.getBoundingClientRect().top < d.getBoundingClientRect().height);
      };
      window.addEventListener('scroll', tabnavSync, { passive: true });
    }
    if (!headRO && window.ResizeObserver) {
      headRO = new ResizeObserver(function () { if (document.querySelector('.nws-tabnav')) wireTabnav(); });
      headRO.observe(hd);
    }
  }

  /* Pestañas visibles: Medallería solo si el evento ya empezó (Deportistas se quitó de la barra). */
  function visibleTabs(data) {
    var ev = data && data.evento, est = ev ? OLC.estado(ev) : null, clave = ev ? pestanaClave(ev) : null;
    var vis = TABS.filter(function (t) {
      if (!data) return true;
      if (t.id === 'boletines') return OLC.boletines(data).length > 0;
      if (t.id === 'medalleria') return est !== 'Próximo';
      return true;
    }).map(function (t) {
      return t.id === 'calendario-resultados' ? { id: t.id, label: etiquetaCalendario(ev) } : t;
    });
    /* Información va primero y abre por defecto; el resto sigue el orden de la revisión COC según el estado (21 y 22). La clave solo se marca. */
    var ORD = { 'Finalizado': ['informacion', 'medalleria', 'deportes', 'inscripciones', 'calendario-resultados', 'boletines'], 'En curso': ['informacion', 'calendario-resultados', 'deportes', 'inscripciones', 'medalleria', 'boletines'] }[est];
    if (ORD && data) vis.sort(function (a, b) { return ORD.indexOf(a.id) - ORD.indexOf(b.id); });
    return vis.map(function (t) { return t.id === clave ? Object.assign({}, t, { clave: true }) : t; });
  }
  /* Qué sección importa según el momento del evento: pasó, está pasando o viene. */
  function pestanaClave(ev) {
    var est = OLC.estado(ev);
    return est === 'Finalizado' ? 'medalleria' : est === 'En curso' ? 'calendario-resultados' : 'inscripciones';
  }
  /* DC-043: un evento Próximo aún no tiene resultados, así que la pestaña solo dice «Calendario». */
  function etiquetaCalendario(ev) {
    return ev && OLC.estado(ev) === 'Próximo' ? 'Calendario' : 'Calendario y resultados';
  }
  /* El tab= explícito manda; si no existe o está oculto (medallería en Próximo) abre Información. */
  function currentTab(route) {
    var vis = visibleTabs(state.data), t = route.params.tab;
    if (vis.some(function (x) { return x.id === t; })) return t;
    return vis[0].id;
  }

  function renderPanel(route) {
    var panel = document.getElementById('nws-panel');
    var tab = currentTab(route);
    var data = state.data;
    var tabsRoot = panel;
    var before = document.activeElement && panel.contains(document.activeElement) ? pathOf(panel, document.activeElement) : null;
    var beforeTab = state.lastTab;
    state.lastTab = tab;
    var ui = (tabUi[route.code] = tabUi[route.code] || {});
    state.desde = { t: data.evento.nombre, href: location.hash }; // los perfiles vuelven a la pestaña donde estabas
    var ctx = {
      audience: 'platform', data: tab === 'deportes' || tab === 'calendario-resultados' ? OLC.soloColombia(data) : data, event: data.evento, params: route.params, ui: ui,
      go: function (patch) {
        var r = parseHash();
        var next = buildHash(r.code, merge(r.params, patch));
        if (next === location.hash) { renderPanel(parseHash()); } else { location.hash = next; }
      },
      href: function (patch) { var r = parseHash(); return buildHash(r.code, merge(r.params, patch)); }
    };
    panel.classList.toggle('is-info', tab === 'informacion');
    panel.setAttribute('aria-label', (visibleTabs(data).filter(function (t) { return t.id === tab; })[0] || {}).label);
    if (tab === 'informacion') {
      panel.innerHTML = informacionHtml(data);
    } else if (window.Tabs && window.Tabs[tab] && typeof window.Tabs[tab].render === 'function') {
      try { window.Tabs[tab].render(panel, ctx); } catch (err) {
        console.error('Tab «' + tab + '»', err);
        panel.innerHTML = '<div class="nws-reserved"><b>No se pudo mostrar esta sección</b><span>Intenta recargar la página.</span></div>';
      }
    } else if (tab === 'inscripciones') {
      panel.innerHTML = '<div class="nws-reserved"><b>Nominal</b></div>';
    } else {
      panel.innerHTML = '<div class="nws-reserved"><b>Sección en construcción</b><span>Esta sección aún no está disponible.</span></div>';
    }
    if (before && beforeTab === tab) {
      var el = resolve(tabsRoot, before);
      if (el && el.focus) el.focus({ preventScroll: true });
    }
  }

  /* DC-047: al cambiar de pestaña con las tabs pegadas, el scroll queda en el inicio del contenido (bajo head + tabnav). */
  function alInicioDelContenido() {
    var panel = document.getElementById('nws-panel'), hd = document.querySelector('.nws-head'), nav = document.querySelector('.nws-tabnav');
    if (!panel || !hd || !nav) return;
    var meta = panel.getBoundingClientRect().top + window.pageYOffset - hd.offsetHeight - nav.offsetHeight;
    if (window.pageYOffset > meta) window.scrollTo(0, Math.max(0, meta));
  }

  /* ---------- router ---------- */
  function render() {
    var route = parseHash();
    syncMenu(route);
    var sameDetail = route.view === 'detalle' && state.view === 'detalle' && state.code === route.code && document.getElementById('nws-panel');
    if (sameDetail) {
      var cambioTab = state.lastTab !== currentTab(route);
      if (state.tabsEl && state.tabsEl.value !== currentTab(route)) state.tabsEl.value = currentTab(route);
      renderPanel(route);
      if (cambioTab) alInicioDelContenido();
      return;
    }
    var cambioVista = !(state.view === route.view && state.code === route.code);
    state.view = route.view; state.code = route.code; state.lastTab = null;
    if (route.view === 'detalle') renderDetalle(route); else if (route.view === 'listado') renderListado(); else if (route.view === 'asignaciones') renderAsignaciones(); else if (route.view === 'seguimiento') renderSeguimiento(); else if (route.view === 'deporte' || route.view === 'delegacion') renderPerfil(route); else renderSimple(route);
    if (cambioVista) {
      window.scrollTo(0, 0);
      var h1 = document.getElementById('nws-h1');
      if (h1 && state.focusReady) h1.focus({ preventScroll: true });
    }
    state.focusReady = true;
    if (route.view === 'dashboard' || route.view === 'vacia' || route.view === 'asignaciones' || route.view === 'seguimiento' || route.view === 'deporte' || route.view === 'delegacion') return;
    document.title = (route.view === 'detalle' && state.data && state.data.evento ? state.data.evento.nombre : 'Eventos') + ' · Naowee Suite';
  }

  window.addEventListener('hashchange', render);
  render();
})();
