/* Listado de eventos unificado (mockup aprobado en .design/eventos-unificado): Plataforma y Metodólogos usan
   el mismo contrato de tarjeta, filtros y vistas; cada demo solo aporta datos normalizados, textos y permisos. */
(function () {
  'use strict';
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var norm = function (s) { return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); };
  var slug = function (k) { return k.replace(/[A-Z]/g, function (c) { return '-' + c.toLowerCase(); }); };

  /* Un solo mapa estado → {label, tema}: Próximo verde, En curso azul, Finalizado gris. */
  var ESTADOS = {
    enCurso: { label: 'En curso', grupo: 'En curso', filtro: 'En curso', tema: 'informative' },
    proximo: { label: 'Próximo', grupo: 'Próximos', filtro: 'Próximos', tema: 'positive' },
    finalizado: { label: 'Finalizado', grupo: 'Finalizados', filtro: 'Finalizados', tema: 'neutral' }
  };
  var ORDEN = ['enCurso', 'proximo', 'finalizado'];
  var MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  // Las dos demos viven un nivel bajo la raíz; la portada sale de una sola fuente (la landing) o es la genérica.
  var HERO = '../landing/assets/hero/';
  var PORTADA = {
    'suramericanos-sante-fe-2026': 'hero-santafe', 'centroamericanos-sd-2026': 'hero-centroamericanos', 'intercolegiados-2026': 'hero-intercolegiados', 'copa-coc-cali-2026': 'hero-copa-cali',
    e2: 'hero-intercolegiados', e4: 'hero-jsj2026', e5: 'hero-joj2026'
  };

  function dia(iso) { var d = new Date(iso + 'T12:00:00'); return { d: d.getDate(), m: MESES[d.getMonth()], y: d.getFullYear() }; }
  function rango(ini, fin) {
    var a = dia(ini), b = dia(fin);
    return a.y === b.y ? a.d + ' ' + a.m + ' – ' + b.d + ' ' + b.m + ' ' + b.y : a.d + ' ' + a.m + ' ' + a.y + ' – ' + b.d + ' ' + b.m + ' ' + b.y;
  }
  function dif(a, b) { return Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 86400000); }
  // Si estado y fechas se contradicen en la fuente no se inventa: TBD.
  function tiempo(est, ini, fin, hoy) {
    var f = dia(fin), n = dif(hoy, ini), d = dif(ini, hoy) + 1, t = dif(ini, fin) + 1;
    if (est === 'finalizado') return hoy > fin ? 'Finalizó el ' + f.d + ' ' + f.m : 'TBD';
    if (est === 'proximo') return n > 0 ? (n === 1 ? 'Falta 1 día' : 'Faltan ' + n + ' días') : 'TBD';
    return d >= 1 && d <= t ? 'Día ' + d + ' de ' + t : 'TBD';
  }
  function evento(o) {
    return {
      id: o.id, nombre: o.nombre, estado: o.estado, inicio: o.inicio, fin: o.fin, hoy: o.hoy,
      fecha: rango(o.inicio, o.fin), tiempo: tiempo(o.estado, o.inicio, o.fin, o.hoy), lugar: o.lugar,
      alcance: o.internacional ? 'Internacional' : 'Nacional', ciclo: !!o.ciclo, responsable: o.responsable || null,
      olimpico: o.olimpico == null ? null : !!o.olimpico,
      imagen: HERO + (PORTADA[o.id] || 'hero-default') + '.webp', href: o.href, aviso: o.aviso || null, extra: o.extra || null,
      buscar: o.buscar || [o.nombre, o.lugar]
    };
  }
  function ordenar(arr) {
    return arr.sort(function (a, b) {
      if (a.estado !== b.estado) return ORDEN.indexOf(a.estado) - ORDEN.indexOf(b.estado);
      return a.estado === 'finalizado' ? (a.inicio < b.inicio ? 1 : -1) : (a.inicio < b.inicio ? -1 : 1);
    });
  }
  function whenDefined(tag, fn) { if (window.customElements) customElements.whenDefined(tag).then(fn); }

  /* ---------- piezas ---------- */
  function badge(txt, tema) { return '<nwt-badge nwt-theme="' + tema + '" nwt-variant="quiet" nwt-size="medium">' + esc(txt) + '</nwt-badge>'; }
  // Contrato único: alcance · Ciclo Olímpico (si aplica) · estado; la diferencia sale solo del dato.
  function etiquetas(e) {
    return badge(e.alcance, 'neutral') + (e.ciclo ? badge('Ciclo Olímpico', 'secondary') : '') + badge(ESTADOS[e.estado].label, ESTADOS[e.estado].tema);
  }
  function dato(icono, txt) { return '<li><nwt-icon value="' + icono + '"></nwt-icon><span>' + esc(txt) + '</span></li>'; }
  function tarjeta(e) {
    return '<article class="eu-ev eu-ev--' + e.estado + '"><nwt-card nwt-variant="quiet" nwt-size="large">' +
      '<div slot="header" class="eu-ev__media"><img class="eu-ev__img" src="' + esc(e.imagen) + '" alt="" loading="lazy">' +
        (e.aviso ? '<nwt-badge class="eu-ev__aviso" nwt-theme="caution" nwt-variant="loud" nwt-size="medium" icon="caution">' + esc(e.aviso) + '</nwt-badge>' : '') + '</div>' +
      '<div class="eu-ev__tags">' + etiquetas(e) + '</div>' +
      // ec-main y evento-card-<id>: los casos del marco (Plataforma y Metodólogos) pulsan este enlace.
      '<h3 class="eu-ev__titulo"><a class="eu-ev__link ec-main" href="' + esc(e.href) + '" data-testid="evento-card-' + esc(e.id) + '">' + esc(e.nombre) + '</a></h3>' +
      '<div slot="footer" class="eu-ev__pie"><ul class="eu-ev__datos">' + dato('calendar', e.fecha) + dato('gps-pin', e.lugar || 'TBD') + dato('dispatch-time', e.tiempo) + '</ul>' +
        (e.extra ? '<nwt-button class="eu-ev__extra" href="' + esc(e.extra.href) + '" nwt-variant="quiet" nwt-size="small" icon-end="chevron-right">' + esc(e.extra.label) + '</nwt-button>' : '') +
        '<span class="eu-ev__ir" aria-hidden="true"><nwt-icon value="chevron-right"></nwt-icon></span></div>' +
      '</nwt-card></article>';
  }
  // Vista lista con el ayudante compartido (shared/datatable.js): la fila navega y cierra con chevron.
  // ec-main también en el nombre, así el caso «a.ec-main» del marco funciona en ambas vistas.
  var CAB = [{ title: 'Evento', size: '3.5fr' }, { title: 'Estado', size: '1.25fr' }, { title: 'Fechas', size: '1.5fr' }, { title: 'Lugar', size: '1.5fr' }, { title: 'Alcance', size: '1fr' }];
  function tabla(arr) {
    return window.NwDatatable.html({
      className: 'eu-tabla', label: 'Lista de eventos', columns: CAB,
      rows: arr.map(function (e) {
        return { href: e.href, cells: ['<div class="eu-tabla__evento"><img class="eu-tabla__img" src="' + esc(e.imagen) + '" alt="" width="160" height="80" loading="lazy"><a class="eu-tabla__nombre ec-main" href="' + esc(e.href) + '">' + esc(e.nombre) + '</a></div>', badge(ESTADOS[e.estado].label, ESTADOS[e.estado].tema), esc(e.fecha), esc(e.lugar || '—'), badge(e.alcance, 'neutral')] };
      })
    });
  }

  /* ---------- pantalla ---------- */
  // cfg: { eventos, usuario, titulo, lead, h1Id, buscarId, buscarEn, permisos: {verTodos, calendario}, ui }.
  // `ui` lo guarda quien llama: así alcance, filtros y vista sobreviven a que la pantalla se vuelva a pintar.
  function montar(box, cfg) {
    var EVENTOS = ordenar(cfg.eventos.slice()), PAGE_SIZE = 12, permisos = cfg.permisos || {};
    var ui = cfg.ui || {};
    if (!ui.alcance) ui.alcance = permisos.verTodos ? 'mine' : 'all';
    ['estado', 'q', 'pagina', 'vista', 'olim'].forEach(function (k, i) { if (ui[k] == null) ui[k] = ['todos', '', 1, 'tarjetas', ''][i]; });
    // Opt-in (permisos.olimpico = {regla}): solo la plataforma lo pide; Metodólogos no lo ve.
    var conOlim = !!permisos.olimpico;

    box.innerHTML = '<div class="eu-page">' +
      '<h1 class="eu-page__title"' + (cfg.h1Id ? ' id="' + esc(cfg.h1Id) + '"' : '') + ' tabindex="-1">' + esc(cfg.titulo || 'Eventos') + '</h1>' +
      '<p class="eu-page__lead">' + esc(cfg.lead || '') + '</p>' +
      '<nwt-tabs class="eu-alcance" auto-width hidden></nwt-tabs>' +
      '<div class="eu-filtros">' +
        '<nwt-searchbox class="eu-buscar"' + (cfg.buscarId ? ' id="' + esc(cfg.buscarId) + '"' : '') + ' nwt-size="large" data-testid="eventos-buscar"></nwt-searchbox>' +
        '<div class="eu-filtros__der">' +
          (conOlim ? '<nwt-tag-group class="eu-olim" nwt-size="medium" aria-label="Filtrar por evento olímpico" data-testid="eventos-filtro-olimpico"></nwt-tag-group>' : '') +
          '<nwt-tag-group class="eu-estado" nwt-size="medium" aria-label="Filtrar por estado" data-testid="eventos-filtro-estado"></nwt-tag-group>' +
          '<nwt-icon-button-group class="eu-vista" nwt-size="medium" aria-label="Vista"></nwt-icon-button-group>' +
        '</div></div>' +
      (conOlim && permisos.olimpico.regla ? '<p class="eu-page__regla">' + esc(permisos.olimpico.regla) + '</p>' : '') +
      '<p class="eu-page__count" role="status" aria-live="polite"></p>' +
      '<div class="eu-resultados" data-testid="eventos-lista"></div>' +
      '<div class="eu-paginas"><nwt-pagination nwt-size="small" hidden></nwt-pagination></div></div>';
    var q$ = function (s) { return box.querySelector(s); };
    var $olim = q$('.eu-olim'), $tabs = q$('.eu-alcance'), $buscar = q$('.eu-buscar'), $estado = q$('.eu-estado'), $vista = q$('.eu-vista');
    var $cuenta = q$('.eu-page__count'), $res = q$('.eu-resultados'), $pag = q$('nwt-pagination');

    function filtrados(sinEstado) {
      var q = norm(ui.q.trim());
      return EVENTOS.filter(function (e) {
        if (ui.alcance === 'mine' && e.responsable !== cfg.usuario) return false;
        if (conOlim && ui.olim && e.olimpico !== (ui.olim === 'si')) return false;
        if (!sinEstado && ui.estado !== 'todos' && e.estado !== ui.estado) return false;
        return !q || e.buscar.some(function (s) { return norm(s).indexOf(q) >= 0; });
      });
    }
    // Solo los estados que tienen eventos; con uno solo, el filtro no se muestra.
    var itemsEstado = [];
    function syncEstado() {
      var hay = {}; filtrados(true).forEach(function (e) { hay[e.estado] = 1; });
      var items = [{ id: 'todos', label: 'Todos', value: 'todos' }].concat(ORDEN.filter(function (k) { return hay[k]; }).map(function (k) { return { id: k, label: ESTADOS[k].filtro, value: k }; }));
      if (items.length <= 2) items = [];
      if (ui.estado !== 'todos' && !items.some(function (i) { return i.value === ui.estado; })) ui.estado = 'todos';
      itemsEstado = items;
      $estado.hidden = !items.length;
      if (items.length) whenDefined('nwt-tag-group', function () { $estado.items = items; $estado.value = ui.estado; });
    }
    // estado-opcion-<estado>: el caso «Filtrar por estado» pulsa la opción; Stencil recrea los botones al cambiar items.
    new MutationObserver(function () {
      $estado.querySelectorAll('.nwt-tag-group__tag').forEach(function (b, i) {
        var it = itemsEstado[i], tid = it && 'estado-opcion-' + slug(it.value);
        if (tid && b.getAttribute('data-testid') !== tid) b.setAttribute('data-testid', tid);
      });
    }).observe($estado, { childList: true, subtree: true });

    whenDefined('nwt-tabs', function () {
      if (!permisos.verTodos) return;
      $tabs.hidden = false;
      $tabs.items = [{ id: 'mine', label: 'Mis eventos', value: 'mine' }, { id: 'all', label: 'Todos los eventos', value: 'all' }];
      $tabs.value = ui.alcance;
      $tabs.addEventListener('nwtChange', function (e) { ui.alcance = e.detail; ui.pagina = 1; syncEstado(); pintar(); });
    });
    whenDefined('nwt-searchbox', function () {
      $buscar.placeholder = cfg.buscarEn;
      $buscar.value = ui.q;
      // nwt-searchbox no expone aria-label y su «label» es visible: se nombra el input tras hidratar.
      $buscar.componentOnReady().then(function () { var i = $buscar.querySelector('input'); if (i) i.setAttribute('aria-label', cfg.buscarEn); });
      $buscar.addEventListener('nwtChange', function (e) { ui.q = typeof e.detail === 'string' ? e.detail : ''; ui.pagina = 1; syncEstado(); pintar(); });
    });
    if (conOlim) whenDefined('nwt-tag-group', function () {
      $olim.items = [{ id: 'todos', label: 'Todos', value: 'todos' }, { id: 'si', label: 'Olímpico', value: 'si' }, { id: 'no', label: 'No olímpico', value: 'no' }];
      $olim.value = ui.olim || 'todos';
      $olim.addEventListener('nwtChange', function (e) { var v = e.detail === 'todos' ? '' : e.detail; if (v !== ui.olim) { ui.olim = v; ui.pagina = 1; syncEstado(); pintar(); } });
    });
    whenDefined('nwt-tag-group', function () {
      $estado.addEventListener('nwtChange', function (e) { ui.estado = e.detail; ui.pagina = 1; pintar(); });
    });
    whenDefined('nwt-icon-button-group', function () {
      $vista.items = [{ value: 'tarjetas', icon: 'view-grid', ariaLabel: 'Vista de tarjetas' }, { value: 'lista', icon: 'view-list', ariaLabel: 'Vista de lista' }]
        .concat(permisos.calendario ? [{ value: 'calendario', icon: 'calendar', ariaLabel: 'Vista de calendario' }] : []);
      $vista.value = ui.vista;
      $vista.addEventListener('nwtChange', function (e) { ui.vista = e.detail && e.detail.value ? e.detail.value : e.detail; $vista.value = ui.vista; pintar(); });
    });
    whenDefined('nwt-pagination', function () {
      $pag.addEventListener('nwtChange', function (e) { ui.pagina = +e.detail || 1; pintar(); });
    });

    function bloque(arr) { return ui.vista === 'lista' ? tabla(arr) : '<div class="eu-grid">' + arr.map(tarjeta).join('') + '</div>'; }
    function pintar() {
      var evs = filtrados();
      $cuenta.textContent = evs.length + (evs.length === 1 ? ' evento' : ' eventos');
      if (!evs.length) {
        $pag.hidden = true;
        var hayFiltro = ui.q || ui.estado !== 'todos' || ui.olim;
        $res.innerHTML = '<nwt-empty-state class="eu-vacio" heading="' + (hayFiltro ? 'No hay eventos con estos criterios' : 'Aún no tienes eventos asignados.') + '"' + (hayFiltro ? ' description="Prueba con otro estado o filtro, o borra la búsqueda."' : '') + '></nwt-empty-state>';
        whenDefined('nwt-empty-state', function () { var v = $res.querySelector('nwt-empty-state'); if (v) v.showAction = false; });
        return;
      }
      if (ui.vista === 'calendario') {
        $pag.hidden = true;
        $res.innerHTML = '<nwt-scheduler class="eu-calendario" week-starts-on="1" clickable></nwt-scheduler>';
        whenDefined('nwt-scheduler', function () {
          var s = $res.querySelector('nwt-scheduler'), hoy = new Date(evs[0].hoy + 'T12:00:00');
          if (!s) return;
          Object.assign(s, {
            today: hoy, month: hoy.getMonth(), year: hoy.getFullYear(), events: evs,
            getStart: function (e) { return new Date(e.inicio + 'T00:00:00'); }, getEnd: function (e) { return new Date(e.fin + 'T23:59:00'); },
            getLabel: function (e) { return e.nombre; }, getEventId: function (e) { return e.id; }, getTheme: function (e) { return ESTADOS[e.estado].tema; },
            getEmoji: function (e) { return e.imagen ? '\u00a0' : ''; }
          });
          // DC-189: el scheduler solo pinta texto en el hueco del emoji; la miniatura 32×16 se pone encima y se repone al re-render.
          var img = {};
          evs.forEach(function (e) { if (e.imagen) img[e.nombre] = e.imagen; });
          var miniaturas = function () {
            s.querySelectorAll('.nwt-scheduler__event-emoji').forEach(function (sp) {
              var u = img[(sp.parentNode && sp.parentNode.getAttribute('title')) || ''];
              if (u && sp.dataset.mini !== u) { sp.dataset.mini = u; sp.classList.add('eu-cal__mini'); sp.style.backgroundImage = 'url("' + u.replace(/"/g, '%22') + '")'; }
            });
          };
          new MutationObserver(miniaturas).observe(s, { childList: true, subtree: true });
          miniaturas();
          // Como el calendario anterior de Plataforma: la barra del evento abre su detalle.
          s.addEventListener('nwtEvent', function (ev) { if (ev.detail && ev.detail.href) location.href = ev.detail.href; });
        });
        return;
      }
      var paginas = Math.max(1, Math.ceil(evs.length / PAGE_SIZE));
      if (ui.pagina > paginas) ui.pagina = paginas;
      var corte = evs.slice((ui.pagina - 1) * PAGE_SIZE, ui.pagina * PAGE_SIZE), h = '';
      if (ui.estado === 'todos' && ui.vista === 'tarjetas') {
        ORDEN.forEach(function (k) {
          var grupo = corte.filter(function (e) { return e.estado === k; });
          if (!grupo.length) return;
          var total = evs.filter(function (e) { return e.estado === k; }).length, gid = (cfg.buscarId || 'eu') + '-g-' + k;
          h += '<section class="eu-grupo" aria-labelledby="' + gid + '"><h2 class="eu-grupo__t" id="' + gid + '">' + ESTADOS[k].grupo +
            '<nwt-badge nwt-theme="neutral" nwt-variant="quiet" nwt-size="small">' + total + '</nwt-badge></h2>' + bloque(grupo) + '</section>';
        });
      } else h = bloque(corte);
      $res.innerHTML = h;
      if (ui.vista === 'lista') window.NwDatatable.mount($res);
      // La paginación solo aparece con más de una página.
      $pag.hidden = paginas <= 1;
      whenDefined('nwt-pagination', function () { $pag.totalPages = paginas; $pag.currentPage = ui.pagina; });
    }
    syncEstado();
    pintar();
  }

  window.EventosUnificados = { ESTADOS: ESTADOS, ORDEN: ORDEN, evento: evento, ordenar: ordenar, rango: rango, tiempo: tiempo, montar: montar };
})();
