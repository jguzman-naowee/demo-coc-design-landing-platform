/* Asignaciones (rol Comité): qué deportes acompaña cada metodólogo, en general o para un evento. Es MUESTRA en localStorage. */
(function () {
  'use strict';
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  function whenDefined(tag, fn) { if (window.customElements) customElements.whenDefined(tag).then(fn); }
  // Por evento: { [codigoEvento]: { [codigoMetodologo]: [deportes] } }. Un evento sin entrada hereda la general;
  // al primer cambio se copia la general completa y desde ahí se edita aparte.
  var K_EV = 'coc:prio:asig-evento:v1', K_HIST = 'coc:prio:asig-historial:v1', MAX_HIST = 50, VER_HIST = 10;
  function leer(k, base) { try { return JSON.parse(localStorage.getItem(k)) || base; } catch (e) { return base; } }
  function guardar(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento: el cambio vive solo en pantalla */ } }
  function copia(o) { return JSON.parse(JSON.stringify(o)); }
  function badge(txt, tema) { return '<nwt-badge nwt-theme="' + tema + '" nwt-variant="quiet" nwt-size="small">' + esc(txt) + '</nwt-badge>'; }
  function plural(n, s, p) { return n + ' ' + (n === 1 ? s : p); }
  function cuando(iso) {
    var d = new Date(iso);
    return isNaN(d) ? '' : d.toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: 'numeric' }) + ' · ' + d.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' });
  }

  function montar(box, cfg) {
    var P = window.COC_PRIO;
    if (!P) { box.innerHTML = '<div class="nws-page"><h1 id="' + esc(cfg.h1Id) + '" tabindex="-1">Asignaciones</h1><nwt-alert nwt-theme="negative">No se cargó la priorización del COC.</nwt-alert></div>'; return; }
    var METS = P.metodologos(), DEPS = Object.keys(P.deportes).sort(function (a, b) { return a.localeCompare(b); });
    var EVENTOS = window.OLC ? OLC.eventos() : [];
    var ui = montar.ui = montar.ui || { alc: 'general', ev: (EVENTOS.filter(function (e) { return e.estado !== 'Finalizado'; })[0] || EVENTOS[0] || {}).code || '' };

    function eventoActual() { return EVENTOS.filter(function (e) { return e.code === ui.ev; })[0] || null; }
    function heredada() { return ui.alc === 'evento' && !leer(K_EV, {})[ui.ev]; }
    function asignacion() { return ui.alc === 'general' ? P.asignaciones() : (leer(K_EV, {})[ui.ev] || P.asignaciones()); }

    function cambiar(met, dep, on) {
      var lista;
      if (ui.alc === 'general') {
        lista = P.deportesDe(met).filter(function (d) { return d !== dep; }); if (on) lista.push(dep);
        P.asignar(met, lista.sort());
      } else {
        var todo = leer(K_EV, {}), a = todo[ui.ev] || copia(P.asignaciones());
        lista = (a[met] || []).filter(function (d) { return d !== dep; }); if (on) lista.push(dep);
        a[met] = lista.sort(); todo[ui.ev] = a; guardar(K_EV, todo);
      }
      var ev = eventoActual(), h = leer(K_HIST, []);
      h.unshift({ quien: cfg.usuario, cuando: new Date().toISOString(), met: met, dep: dep, on: on, alc: ui.alc, ev: ui.alc === 'evento' && ev ? ev.nombre : '' });
      guardar(K_HIST, h.slice(0, MAX_HIST));
    }

    box.innerHTML = '<div class="nws-page asg">' +
      '<div class="asg__cab"><h1 id="' + esc(cfg.h1Id) + '" class="nwt-h5-font-bold" tabindex="-1">Asignaciones</h1>' +
      '<p class="asg__lead">Define qué deportes acompaña cada metodólogo, en general o para un evento puntual. ' + (cfg.soloLectura ? 'Tu rol solo consulta: los cambios los hace el Comité.' : 'Los cambios se guardan al marcar.') + '</p>' +
      '<p class="asg__nota">Muestra: se guarda en este navegador y no pasa a producción.</p></div>' +
      '<div class="asg__ctrl"><nwt-tag-group class="asg__alc" nwt-size="medium" aria-label="Alcance de la asignación"></nwt-tag-group>' +
      '<nwt-select class="asg__ev" nwt-size="medium" hidden></nwt-select></div>' +
      '<div class="asg__aviso"></div>' +
      '<div class="asg__cuerpo"><section class="asg__matriz" aria-labelledby="asg-mt"><h2 class="asg__t" id="asg-mt">Deportes por metodólogo</h2><div class="asg__tabla"></div></section>' +
      '<section class="asg__resumen" aria-labelledby="asg-rs"><h2 class="asg__t" id="asg-rs">Resumen por metodólogo</h2><div class="asg__res"></div></section></div>' +
      '<section class="asg__hist" aria-labelledby="asg-hs"><h2 class="asg__t" id="asg-hs">Historial de cambios</h2><div class="asg__hlist"></div></section>' +
      '<p class="nws-sr" role="status" aria-live="polite" id="asg-live"></p></div>';
    var q$ = function (s) { return box.querySelector(s); };

    function cobertura(a, dep) {
      var n = METS.filter(function (m) { return (a[m] || []).indexOf(dep) >= 0; }).length;
      return n ? badge(plural(n, 'metodólogo', 'metodólogos'), 'neutral') : badge('Sin metodólogo', 'caution');
    }
    function pintarMatriz() {
      var a = asignacion();
      q$('.asg__tabla').innerHTML = window.NwDatatable.html({
        className: 'asg__dt', label: 'Deportes asignados a cada metodólogo',
        columns: [{ title: 'Deporte', size: '2fr' }].concat(METS.map(function (m) { return { title: P.nombreMetodologo(m), size: '1fr', align: 'center' }; }), [{ title: 'Cobertura', size: '1.3fr' }]),
        rows: DEPS.map(function (d) {
          return { cells: ['<span class="asg__dep">' + (window.Perfiles ? '<a class="perf-lk" href="' + esc(window.Perfiles.hrefDeporte(d)) + '">' + esc(d) + '</a>' : esc(d)) + (P.esOlimpico(d) ? ' ' + badge('Olímpico', 'secondary') : '') + (window.PlatClasif ? window.PlatClasif.etiquetaDeporte(d) : '') + '</span>'].concat(METS.map(function (m) {
            var on = (a[m] || []).indexOf(d) >= 0;
            return '<nwt-checkbox nwt-size="medium" data-met="' + esc(m) + '" data-dep="' + esc(d) + '"' + (on ? ' checked' : '') + (cfg.soloLectura ? ' disabled' : '') + ' aria-label="Asignar ' + esc(d) + ' a ' + esc(P.nombreMetodologo(m)) + '"></nwt-checkbox>';
          }), ['<span data-cob="' + esc(d) + '">' + cobertura(a, d) + '</span>']) };
        })
      });
      window.NwDatatable.mount(q$('.asg__tabla'));
    }
    function pintarAviso() {
      var ev = eventoActual(), av = q$('.asg__aviso');
      if (ui.alc !== 'evento' || !ev) { av.innerHTML = ''; return; }
      av.innerHTML = heredada()
        ? '<nwt-alert nwt-theme="informative">' + esc(ev.nombre) + ' usa la asignación general.' + (cfg.soloLectura ? '' : ' Al marcar o desmarcar, el evento queda con una asignación propia.') + '</nwt-alert>'
        : '<div class="asg__propia"><nwt-alert nwt-theme="positive">' + esc(ev.nombre) + ' tiene una asignación propia.</nwt-alert>' + (cfg.soloLectura ? '' : '<nwt-button class="asg__reset" nwt-variant="quiet" nwt-size="small">Volver a la asignación general</nwt-button>') + '</div>';
      whenDefined('nwt-alert', function () { av.querySelectorAll('nwt-alert').forEach(function (x) { x.visible = true; }); });
      var r = av.querySelector('.asg__reset');
      if (r) r.addEventListener('click', function () {
        var todo = leer(K_EV, {}); delete todo[ui.ev]; guardar(K_EV, todo);
        var h = leer(K_HIST, []); h.unshift({ quien: cfg.usuario, cuando: new Date().toISOString(), reset: true, alc: 'evento', ev: ev.nombre }); guardar(K_HIST, h.slice(0, MAX_HIST));
        todo_(); q$('#asg-live').textContent = ev.nombre + ' vuelve a usar la asignación general.';
      });
    }
    function pintarResumen() {
      var a = asignacion();
      q$('.asg__res').innerHTML = '<ul class="asg__mets">' + METS.map(function (m) {
        var ds = (a[m] || []).slice().sort(function (x, y) { return x.localeCompare(y); });
        return '<li class="asg__met"><div class="asg__met-h"><b>' + esc(P.nombreMetodologo(m)) + '</b><span class="asg__mut">' + esc(m) + '</span>' + badge(plural(ds.length, 'deporte', 'deportes'), ds.length ? 'informative' : 'caution') + '</div>' +
          '<p class="asg__met-d">' + (ds.length ? ds.map(esc).join(' · ') : '<span class="asg__mut">Sin deportes asignados</span>') + '</p></li>';
      }).join('') + '</ul>';
    }
    function pintarHistorial() {
      var h = leer(K_HIST, []), hl = q$('.asg__hlist');
      if (!h.length) {
        hl.innerHTML = '<nwt-empty-state heading="Aún no hay cambios" description="Cada asignación que marques o quites quedará aquí con quién y cuándo."></nwt-empty-state>';
        whenDefined('nwt-empty-state', function () { var v = hl.querySelector('nwt-empty-state'); if (v) v.showAction = false; });
        return;
      }
      hl.innerHTML = window.NwDatatable.html({
        className: 'asg__hdt', label: 'Historial de cambios de asignación',
        columns: [{ title: 'Cuándo', size: '1.4fr' }, { title: 'Quién', size: '1.6fr' }, { title: 'Cambio', size: '2.6fr' }, { title: 'Alcance', size: '1.8fr' }],
        rows: h.slice(0, VER_HIST).map(function (x) {
          var txt = x.reset ? 'Volvió a la asignación general' : (x.on ? 'Asignó ' : 'Quitó ') + x.dep + (x.on ? ' a ' : ' de ') + P.nombreMetodologo(x.met);
          return { cells: [esc(cuando(x.cuando)), esc(x.quien), esc(txt), x.alc === 'evento' ? esc('Evento · ' + x.ev) : 'General'] };
        })
      }) + (h.length > VER_HIST ? '<p class="asg__mut">Se muestran los ' + VER_HIST + ' cambios más recientes de ' + h.length + '.</p>' : '');
      window.NwDatatable.mount(hl);
    }
    function todo_() { pintarAviso(); pintarMatriz(); pintarResumen(); pintarHistorial(); }

    // Al marcar solo se repintan aviso, cobertura, resumen e historial: la matriz no se rehace y el foco no salta.
    q$('.asg__tabla').addEventListener('nwtChange', function (e) {
      var cb = e.target.closest && e.target.closest('nwt-checkbox[data-met]'); if (!cb) return;
      var met = cb.getAttribute('data-met'), dep = cb.getAttribute('data-dep'), on = !!e.detail;
      cambiar(met, dep, on);
      var a = asignacion(), cob = [].filter.call(box.querySelectorAll('[data-cob]'), function (x) { return x.getAttribute('data-cob') === dep; })[0];
      if (cob) cob.innerHTML = cobertura(a, dep);
      pintarAviso(); pintarResumen(); pintarHistorial();
      q$('#asg-live').textContent = (on ? 'Asignado ' : 'Quitado ') + dep + (on ? ' a ' : ' de ') + P.nombreMetodologo(met) + '.';
    });
    whenDefined('nwt-tag-group', function () {
      var t = q$('.asg__alc');
      t.items = [{ id: 'general', label: 'General', value: 'general' }, { id: 'evento', label: 'Por evento', value: 'evento' }]; t.value = ui.alc;
      t.addEventListener('nwtChange', function (e) { if (e.detail && e.detail !== ui.alc) { ui.alc = e.detail; q$('.asg__ev').hidden = ui.alc !== 'evento'; todo_(); } });
    });
    whenDefined('nwt-select', function () {
      var s = q$('.asg__ev');
      s.label = 'Evento'; s.hidden = ui.alc !== 'evento';
      s.options = EVENTOS.map(function (e) { return { key: e.code, label: e.nombre + ' · ' + e.estado, value: e.code }; }); s.value = ui.ev;
      s.addEventListener('nwtChange', function (e) { if (e.detail && e.detail !== ui.ev) { ui.ev = e.detail; todo_(); } });
    });
    todo_();
  }

  /* Lectura para otras vistas (seguimiento): la asignación vigente de un evento, con la misma herencia de arriba. */
  function deEvento(codigo) { return copia(leer(K_EV, {})[codigo] || (window.COC_PRIO ? COC_PRIO.asignaciones() : {})); }
  window.Asignaciones = { montar: montar, deEvento: deEvento };
})();
