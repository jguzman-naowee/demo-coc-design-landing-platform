/* Seguimiento (Comité y Admin, solo lectura): cumplimiento de las evaluaciones cualitativas de los metodólogos.
   MUESTRA, no pasa a prod: las evaluaciones de la app viven en memoria, así que las cifras salen de una función
   determinista sobre las asignaciones vigentes (general o por evento) y los eventos ya iniciados. */
(function () {
  'use strict';
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  function whenDefined(tag, fn) { if (window.customElements) customElements.whenDefined(tag).then(fn); }
  function plural(n, s, p) { return n + ' ' + (n === 1 ? s : p); }
  function badge(txt, tema, tam) { return '<nwt-badge nwt-theme="' + tema + '" nwt-variant="quiet" nwt-size="' + (tam || 'small') + '">' + esc(txt) + '</nwt-badge>'; }
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function dia(iso, n) { var d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); }
  var POR_PAG = 10, SESION = 'RTELLEZ'; /* SESION: el metodólogo de la app de muestra (metodologos/js/data-asignaciones.js) */
  var TEMA_EST = { 'En curso': 'informative', 'Finalizado': 'neutral' };

  /* Lo registrado desde la app (COC_REG, origen 'app') por evento · metodólogo · deporte base. Sin metodólogo en el registro
     se atribuye al de la demo; sin deporte se infiere de la prueba si es única en el evento. */
  function registradas() {
    var R = window.COC_REG, PC = window.PlatClasif, OLC = window.OLC, out = {}, pruebaDep = {};
    if (!R) return out;
    var base = function (n) { return PC ? PC.partir(n).deporte : n; };
    function deDe(cod, deporte, prueba) {
      if (deporte) return base(deporte);
      if (!pruebaDep[cod]) { var m = pruebaDep[cod] = {}, d = OLC.datosDe(cod); ((d && d.pruebas) || []).forEach(function (p) { var k = String(p.nombre).toLowerCase(), b = base(p.deporteNombre || p.deporte); m[k] = m[k] == null || m[k] === b ? b : ''; }); }
      return pruebaDep[cod][String(prueba || '').toLowerCase()] || '';
    }
    function sumar(cod, met, dep) { if (!cod || !dep) return; var k = cod + '|' + (met || SESION) + '|' + dep; out[k] = (out[k] || 0) + 1; }
    R.marcas().forEach(function (m) { if (m.origen === 'app' || m.origen === 'web') { var c = m.eventoCodigo || m.evento; sumar(c, m.metodologo || m.met, deDe(c, m.deporte, m.prueba)); } });
    R.enfrentamientos().forEach(function (e) { if (e.origen === 'app' || e.origen === 'web') { var c = e.eventoCodigo || e.evento; sumar(c, e.metodologo || e.met, deDe(c, e.deporte, '')); } });
    return out;
  }

  /* Una fila = un metodólogo en un deporte de un evento ya iniciado: asignadas, hechas y pendientes. */
  function calcular() {
    var P = window.COC_PRIO, PC = window.PlatClasif, out = [], OLC = window.OLC, reg = registradas();
    OLC.eventos().filter(function (e) { return e.estado !== 'Próximo'; }).forEach(function (e) {
      var asig = window.Asignaciones ? window.Asignaciones.deEvento(e.code) : P.asignaciones(), d = OLC.datosDe(e.code), bases = {};
      ((d && d.deportes) || []).forEach(function (x) { bases[PC ? PC.partir(x.nombre).deporte : x.nombre] = 1; });
      Object.keys(asig).sort().forEach(function (met) {
        (asig[met] || []).slice().sort(function (a, b) { return a.localeCompare(b, 'es'); }).forEach(function (dep) {
          if (!bases[dep]) return;
          var h = hash(e.code + '|' + met + '|' + dep), n = 4 + (h % 9), ratio = e.estado === 'Finalizado' ? 0.7 + ((h >>> 5) % 31) / 100 : 0.15 + ((h >>> 5) % 56) / 100;
          var app = reg[e.code + '|' + met + '|' + dep] || 0, hechas = Math.min(n, Math.round(n * ratio)) + app, tope = e.estado === 'Finalizado' ? e.fin : OLC.HOY, ult = dia(tope, -((h >>> 9) % 4));
          n = Math.max(n, hechas); // lo registrado desde la app nunca deja pendientes en negativo
          out.push({ cod: e.code, evento: e.nombre, estado: e.estado, inicio: e.inicio, met: met, dep: dep, asig: n, hechas: hechas, app: app, pend: n - hechas, ult: hechas && ult < e.inicio ? e.inicio : (hechas ? ult : '') });
        });
      });
    });
    return out;
  }

  function montar(box, cfg) {
    var P = window.COC_PRIO, OLC = window.OLC;
    if (!P || !OLC) { box.innerHTML = '<div class="nws-page"><h1 id="' + esc(cfg.h1Id) + '" tabindex="-1">Seguimiento</h1><nwt-alert nwt-theme="negative">No se cargó la priorización del COC.</nwt-alert></div>'; return; }
    var FILAS = calcular(), EVS = [];
    FILAS.forEach(function (f) { if (!EVS.some(function (e) { return e.cod === f.cod; })) EVS.push({ cod: f.cod, nombre: f.evento, estado: f.estado }); });
    var ui = montar.ui = montar.ui || { ev: '', dep: '', pag: 1 };
    if (ui.ev && !EVS.some(function (e) { return e.cod === ui.ev; })) ui.ev = '';

    box.innerHTML = '<div class="nws-page seg">' +
      '<div class="seg__cab"><h1 id="' + esc(cfg.h1Id) + '" class="nwt-h5-font-bold" tabindex="-1">Seguimiento de evaluaciones</h1>' +
      '<p class="seg__lead">Revisa cuántas evaluaciones cualitativas tiene asignadas cada metodólogo, cuántas ya hizo y cuántas le faltan. Es una vista de consulta.</p>' +
      '<p class="seg__nota">Muestra: las cifras son de demostración y no pasan a producción. Lo registrado desde la app se suma a «hechas».</p></div>' +
      '<div class="seg__ctrl"><nwt-select class="seg__ev" nwt-size="medium"></nwt-select><nwt-select class="seg__dep" nwt-size="medium"></nwt-select></div>' +
      '<div class="seg__tot" role="status" aria-live="polite"></div>' +
      '<section aria-labelledby="seg-r"><h2 class="seg__t" id="seg-r">Por metodólogo</h2><div class="seg__res"></div></section>' +
      '<section aria-labelledby="seg-d"><h2 class="seg__t" id="seg-d">Detalle por evento y deporte</h2><div class="seg__det"></div><div class="seg__pag"><nwt-pagination nwt-size="small" hidden></nwt-pagination></div></section></div>';
    var q$ = function (s) { return box.querySelector(s); };

    function filtradas() { return FILAS.filter(function (f) { return (!ui.ev || f.cod === ui.ev) && (!ui.dep || f.dep === ui.dep); }); }
    function deportesDelFiltro() {
      var v = {}; FILAS.forEach(function (f) { if (!ui.ev || f.cod === ui.ev) v[f.dep] = 1; });
      return Object.keys(v).sort(function (a, b) { return a.localeCompare(b, 'es'); });
    }
    function pct(h, a) { return a ? Math.round(h / a * 100) : 0; }
    function suma(rows) { var t = { asig: 0, hechas: 0, pend: 0 }; rows.forEach(function (r) { t.asig += r.asig; t.hechas += r.hechas; t.pend += r.pend; }); return t; }
    function num(n) { return '<span class="seg__n">' + n + '</span>'; }
    function barra(p) { return '<span class="seg__cum"><nwt-progress-bar value="' + p + '" nwt-size="small" nwt-theme="' + (p >= 80 ? 'positive' : p >= 50 ? 'informative' : 'caution') + '"></nwt-progress-bar><b>' + p + ' %</b></span>'; }

    function pintarTotales(rows) {
      var t = suma(rows), mets = {}; rows.forEach(function (r) { mets[r.met] = 1; });
      var nm = Object.keys(mets).length, av = pct(t.hechas, t.asig), tema = av >= 80 ? 'positive' : av >= 50 ? 'informative' : 'caution';
      var kpi = function (icono, theme, label, val, hint) { return '<nwt-stat-card class="seg__k" icon="' + icono + '" nwt-theme="' + theme + '" label="' + esc(label) + '" value="' + esc(val) + '" hint="' + esc(hint) + '"></nwt-stat-card>'; };
      q$('.seg__tot').innerHTML = rows.length
        ? kpi('user', 'neutral', 'Metodólogos', nm, 'con asignaciones') +
          kpi('view-list', 'informative', 'Asignadas', t.asig, 'evaluaciones') +
          kpi('positive', 'positive', 'Hechas', t.hechas, 'ya registradas') +
          kpi('history', 'caution', 'Pendientes', t.pend, 'por hacer') +
          kpi('arrow-right-up', tema, 'Avance', av + ' %', t.hechas + ' de ' + t.asig + ' hechas')
        : '';
    }
    function pintarResumen(rows) {
      var res = q$('.seg__res'), porMet = {};
      rows.forEach(function (r) { (porMet[r.met] = porMet[r.met] || []).push(r); });
      var mets = Object.keys(porMet).sort(function (a, b) { return suma(porMet[b]).pend - suma(porMet[a]).pend || a.localeCompare(b); });
      if (!mets.length) {
        res.innerHTML = '<nwt-empty-state heading="Sin evaluaciones con estos filtros" description="Cambia el evento o el deporte. Solo hay seguimiento en eventos en curso o finalizados."></nwt-empty-state>';
        whenDefined('nwt-empty-state', function () { var v = res.querySelector('nwt-empty-state'); if (v) v.showAction = false; });
        return;
      }
      res.innerHTML = window.NwDatatable.html({
        className: 'seg__dt', label: 'Cumplimiento de evaluaciones por metodólogo',
        columns: [{ title: 'Metodólogo', size: '2fr' }, { title: 'Asignadas', size: '1fr', align: 'end' }, { title: 'Hechas', size: '1fr', align: 'end' }, { title: 'Pendientes', size: '1fr', align: 'end' }, { title: 'Cumplimiento', size: '2fr' }, { title: 'Última evaluación', size: '1.4fr' }],
        rows: mets.map(function (m) {
          var rs = porMet[m], t = suma(rs), ult = rs.reduce(function (a, r) { return r.ult > a ? r.ult : a; }, '');
          return { cells: ['<span class="seg__met"><b>' + esc(P.nombreMetodologo(m)) + '</b><span class="seg__mut">' + esc(m) + '</span>' + (m === SESION ? badge('Metodólogo de la demo', 'secondary') : '') + '</span>',
            num(t.asig), num(t.hechas), num(t.pend), barra(pct(t.hechas, t.asig)), ult ? esc(OLC.fechaCorta(ult)) : '<span class="seg__mut">Sin evaluaciones</span>'] };
        })
      });
      window.NwDatatable.mount(res);
    }
    function pintarDetalle(rows) {
      var det = q$('.seg__det'), pag = q$('.seg__pag nwt-pagination');
      var orden = rows.slice().sort(function (a, b) { return (a.estado === b.estado ? 0 : a.estado === 'En curso' ? -1 : 1) || a.evento.localeCompare(b.evento, 'es') || a.dep.localeCompare(b.dep, 'es') || a.met.localeCompare(b.met); });
      var pags = Math.max(1, Math.ceil(orden.length / POR_PAG)); if (ui.pag > pags) ui.pag = pags;
      if (!orden.length) { det.innerHTML = ''; pag.hidden = true; return; }
      det.innerHTML = window.NwDatatable.html({
        className: 'seg__dt', label: 'Evaluaciones por evento, deporte y metodólogo',
        columns: [{ title: 'Evento', size: '3.4fr' }, { title: 'Deporte', size: '3.6fr' }, { title: 'Metodólogo', size: '1.5fr' }, { title: 'Asignadas', size: '.7fr', align: 'end' }, { title: 'Hechas', size: '.6fr', align: 'end' }, { title: 'Pendientes', size: '.8fr', align: 'end' }],
        rows: orden.slice((ui.pag - 1) * POR_PAG, ui.pag * POR_PAG).map(function (r) {
          return { cells: ['<span class="seg__met"><nwt-tooltip class="seg__tip" content="' + esc(r.evento) + '"><span class="seg__ev-n">' + esc(r.evento) + '</span></nwt-tooltip>' + badge(r.estado, TEMA_EST[r.estado] || 'neutral') + '</span>', '<span class="perf-dep"><span>' + esc(r.dep) + '</span>' + (window.PlatClasif ? PlatClasif.etiquetaDeporte(r.dep) : '') + '</span>', esc(P.nombreMetodologo(r.met)), num(r.asig), num(r.hechas) + (r.app ? ' <small class="seg__mut">(' + r.app + ' desde la app)</small>' : ''), num(r.pend)] };
        })
      });
      window.NwDatatable.mount(det);
      pag.hidden = pags <= 1;
      whenDefined('nwt-pagination', function () { pag.totalPages = pags; pag.currentPage = ui.pag; pag.labelPage = 'Página'; pag.labelOf = 'de'; });
    }
    /* Al cambiar un filtro las tarjetas suben con un retardo escalonado y las cifras cuentan desde el valor anterior hasta el nuevo. */
    var prevKpi = null;
    function animarTotales(intento) {
      var vs = [].slice.call(q$('.seg__tot').querySelectorAll('.nwt-stat-card__value'));
      /* las tarjetas del SDK pintan su valor al hidratarse: se espera a que existan */
      if (!vs.length && q$('.seg__tot').children.length && (intento || 0) < 30) { requestAnimationFrame(function () { animarTotales((intento || 0) + 1); }); return; }
      if (!vs.length) return;
      var nuevo = vs.map(function (v) { return parseInt(v.textContent, 10) || 0; });
      var sufijos = vs.map(function (v) { return /%/.test(v.textContent) ? ' %' : ''; });
      var quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prevKpi && !quieto) {
        var t0 = performance.now(), DUR = 600, antes = prevKpi;
        (function paso(ahora) {
          var k = Math.min(1, (ahora - t0) / DUR), e = 1 - Math.pow(1 - k, 3);
          vs.forEach(function (v, i) { var ini = antes[i] || 0; v.textContent = Math.round(ini + (nuevo[i] - ini) * e) + sufijos[i]; });
          if (k < 1) requestAnimationFrame(paso);
        })(t0);
      }
      prevKpi = nuevo;
    }
    function pintar() { var rows = filtradas(); pintarTotales(rows); animarTotales(); pintarResumen(rows); pintarDetalle(rows); }

    function opciones(todos, arr) { return [{ key: '', label: todos, value: '' }].concat(arr.map(function (x) { return { key: x.v, label: x.l, value: x.v }; })); }
    function syncDeporte() {
      var deps = deportesDelFiltro(); if (ui.dep && deps.indexOf(ui.dep) < 0) ui.dep = '';
      whenDefined('nwt-select', function () { var s = q$('.seg__dep'); s.label = 'Deporte'; s.options = opciones('Todos los deportes', deps.map(function (d) { return { v: d, l: d }; })); s.value = ui.dep; });
    }
    whenDefined('nwt-select', function () {
      var s = q$('.seg__ev'); s.label = 'Evento'; s.options = opciones('Todos los eventos', EVS.map(function (e) { return { v: e.cod, l: e.nombre + ' · ' + e.estado }; })); s.value = ui.ev;
      s.addEventListener('nwtChange', function (e) { var v = e.detail || ''; if (v !== ui.ev) { ui.ev = v; ui.pag = 1; syncDeporte(); pintar(); } });
      q$('.seg__dep').addEventListener('nwtChange', function (e) { var v = e.detail || ''; if (v !== ui.dep) { ui.dep = v; ui.pag = 1; pintar(); } });
    });
    whenDefined('nwt-pagination', function () { q$('.seg__pag nwt-pagination').addEventListener('nwtChange', function (e) { var p = +e.detail || 1; if (p !== ui.pag) { ui.pag = p; pintarDetalle(filtradas()); } }); });
    syncDeporte(); pintar();
    // Si se registra algo desde la app en otra pestaña, las cifras se rehacen solas.
    montar.vivo = function () { if (!box.isConnected) return; FILAS = calcular(); pintar(); };
  }
  window.addEventListener('storage', function (e) { if (e.key && e.key.indexOf('coc:reg:') === 0 && montar.vivo) montar.vivo(); });

  window.Seguimiento = { montar: montar, calcular: calcular };
})();
