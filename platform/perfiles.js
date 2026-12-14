/* Perfiles de deporte (#/deportes/<deporte>) y de delegación (#/delegaciones/<ISO-2>) dentro de la plataforma.
   Todo sale de los eventos ya cargados (OLC.datosDe): lo que falta se dice, no se inventa. La etiqueta del deporte es provisional. */
(function () {
  'use strict';
  var OLC = window.OLC, P = window.COC_PRIO, PC = window.PlatClasif;
  if (!OLC) return;
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var norm = function (s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim(); };
  function whenDefined(tag, fn) { if (window.customElements) customElements.whenDefined(tag).then(fn); }
  function plural(n, s, p) { return n + ' ' + (n === 1 ? s : p); }
  function badge(txt, tema, tam) { return '<nwt-badge nwt-theme="' + tema + '" nwt-variant="quiet" nwt-size="' + (tam || 'medium') + '">' + esc(txt) + '</nwt-badge>'; }
  var TEMA_EST = { 'En curso': 'informative', 'Próximo': 'positive', 'Finalizado': 'neutral' };
  var POR_PAG = 10;

  /* El dato real trae la modalidad pegada al deporte («Ciclismo Ruta»): el perfil es del deporte base, con sus modalidades. */
  function baseDe(nombre) { return PC ? PC.partir(nombre).deporte : nombre; }
  function hrefDeporte(nombre) { return '#/deportes/' + encodeURIComponent(baseDe(nombre)); }
  function hrefDelegacion(iso) { return '#/delegaciones/' + encodeURIComponent(String(iso).toUpperCase()); }
  function hrefEvento(code, params) {
    var q = Object.keys(params || {}).filter(function (k) { return params[k]; }).map(function (k) { return k + '=' + encodeURIComponent(params[k]); }).join('&');
    return '#/eventos/' + encodeURIComponent(code) + (q ? '?' + q : '');
  }
  function esEquipo(nombre, pais) { var n = norm(nombre); return !n || n.indexOf('(') >= 0 || n === norm(pais) || n === 'colombia'; }

  var TODOS = null;
  function todos() {
    if (TODOS) return TODOS;
    TODOS = [];
    OLC.eventos().forEach(function (e) { var d = null; try { d = OLC.datosDe(e.code); } catch (err) { d = null; } if (d) TODOS.push({ e: e, d: d }); });
    return TODOS;
  }
  var medOf = function (m) { return m ? String(m).toLowerCase() : ''; };

  /* ---------- datos ---------- */
  function datosDeporte(clave) {
    var k = norm(clave), nombre = '', evs = [], dep = {}, med = { oro: 0, plata: 0, bronce: 0, total: 0 };
    todos().forEach(function (x) {
      var cods = {}, mods = [], cod1 = '';
      (x.d.deportes || []).forEach(function (s) { if (norm(baseDe(s.nombre)) === k) { cods[s.codigo] = 1; cod1 = cod1 || s.codigo; mods.push(s.nombre); if (!nombre) nombre = baseDe(s.nombre); } });
      if (!mods.length) return;
      var seen = {}, seenCo = {}, nP = 0, nCo = 0, ath = {};
      (x.d.pruebas || []).forEach(function (p) {
        if (!cods[p.deporte]) return;
        var kk = p.deporte + '|' + p.nombre + '|' + p.sexo;
        if (!seen[kk]) { seen[kk] = 1; nP++; }
        if (p.participa && !seenCo[kk]) { seenCo[kk] = 1; nCo++; }
        (p.colombianos || []).forEach(function (c) {
          if (esEquipo(c.deportista, 'Colombia')) return;
          ath[c.deportista] = 1;
          var a = dep[c.deportista] || (dep[c.deportista] = { nombre: c.deportista, eventos: {}, oro: 0, plata: 0, bronce: 0 });
          a.eventos[x.e.code] = x.e.inicio;
          var m = p.estado === 'Finalizado' ? medOf(c.medalla) : ''; if (m && a[m] != null) a[m]++;
        });
      });
      var mm = { oro: 0, plata: 0, bronce: 0, total: 0 };
      ((x.d.colombia && x.d.colombia.porDeporte) || []).forEach(function (r) { if (cods[r.deporte]) { mm.oro += r.oro; mm.plata += r.plata; mm.bronce += r.bronce; mm.total += r.total; } });
      med.oro += mm.oro; med.plata += mm.plata; med.bronce += mm.bronce; med.total += mm.total;
      evs.push({ e: x.e, cod: cod1, mods: mods, pruebas: nP, pruebasCo: nCo, atletas: Object.keys(ath).length, med: mm });
    });
    var atl = Object.keys(dep).map(function (n) { return dep[n]; }).sort(function (a, b) { return (b.oro - a.oro) || (b.plata - a.plata) || (b.bronce - a.bronce) || a.nombre.localeCompare(b.nombre, 'es'); });
    return { nombre: nombre || clave, hay: evs.length > 0, eventos: evs, atletas: atl, med: med };
  }

  function datosDelegacion(iso) {
    var ISO = String(iso).toUpperCase(), nombre = OLC.paisNombre(ISO) || ISO, evs = [], atl = {}, deps = {}, med = { oro: 0, plata: 0, bronce: 0, total: 0 };
    todos().forEach(function (x) {
      var fila = (x.d.medallero().filter(function (r) { return r.pais === ISO; })[0]) || null, bases = {}, ath = {};
      (x.d.pruebas || []).forEach(function (p) {
        var propia = false;
        (p.filas || []).forEach(function (f) {
          if (f.pais !== ISO || !f.deportista) return;
          propia = true;
          if (esEquipo(f.deportista, nombre)) return;
          ath[f.deportista] = 1;
          var a = atl[f.deportista] || (atl[f.deportista] = { nombre: f.deportista, deportes: {}, eventos: {} });
          a.deportes[baseDe(p.deporteNombre || p.deporte)] = 1; a.eventos[x.e.code] = x.e.inicio;
        });
        if (ISO === 'CO') (p.colombianos || []).forEach(function (c) {
          propia = true;
          if (esEquipo(c.deportista, nombre)) return;
          ath[c.deportista] = 1;
          var a = atl[c.deportista] || (atl[c.deportista] = { nombre: c.deportista, deportes: {}, eventos: {} });
          a.deportes[baseDe(p.deporteNombre || p.deporte)] = 1; a.eventos[x.e.code] = x.e.inicio;
        });
        if (propia) bases[baseDe(p.deporteNombre || p.deporte)] = 1;
      });
      if (!fila && !Object.keys(bases).length) return;
      Object.keys(bases).forEach(function (b) { deps[b] = deps[b] || { nombre: b, oro: 0, plata: 0, bronce: 0, total: 0 }; });
      (x.d.medallasDePais(ISO) || []).forEach(function (r) {
        var b = baseDe(r.deporteNombre), d = deps[b] || (deps[b] = { nombre: b, oro: 0, plata: 0, bronce: 0, total: 0 });
        d.oro += r.oro; d.plata += r.plata; d.bronce += r.bronce; d.total += r.total;
      });
      if (fila) { med.oro += fila.oro; med.plata += fila.plata; med.bronce += fila.bronce; med.total += fila.total; }
      evs.push({ e: x.e, fila: fila, deportes: Object.keys(bases).length, atletas: Object.keys(ath).length, paises: (x.d.paises || []).length });
    });
    var lista = Object.keys(atl).map(function (n) { return atl[n]; }).sort(function (a, b) { return a.nombre.localeCompare(b.nombre, 'es'); });
    var dl = Object.keys(deps).map(function (n) { return deps[n]; }).sort(function (a, b) { return (b.oro - a.oro) || (b.plata - a.plata) || (b.bronce - a.bronce) || a.nombre.localeCompare(b.nombre, 'es'); });
    return { iso: ISO, nombre: nombre, hay: evs.length > 0, eventos: evs, atletas: lista, deportes: dl, med: med };
  }

  /* ---------- piezas ---------- */
  function vacio(host, titulo, desc) {
    host.innerHTML = '<nwt-empty-state heading="' + esc(titulo) + '"' + (desc ? ' description="' + esc(desc) + '"' : '') + '></nwt-empty-state>';
    whenDefined('nwt-empty-state', function () { var v = host.querySelector('nwt-empty-state'); if (v) v.showAction = false; });
  }
  function medallasBadges(m) {
    return badge(plural(m.oro, 'oro', 'oros'), m.oro ? 'caution' : 'neutral') + badge(plural(m.plata, 'plata', 'platas'), 'neutral') + badge(plural(m.bronce, 'bronce', 'bronces'), 'neutral');
  }
  function num(n) { return '<span class="perf__n">' + n + '</span>'; }
  function lkDelegacion(iso, nombre) { return '<a class="perf-lk" href="' + esc(hrefDelegacion(iso)) + '">' + esc(nombre) + '</a>'; }
  function lkDeporte(nombre) { return '<a class="perf-lk" href="' + esc(hrefDeporte(nombre)) + '">' + esc(baseDe(nombre)) + '</a>'; }

  /* Tabla con paginación propia: cols = columnas de NwDatatable, fila(item) = celdas. */
  function tablaPaginada(host, items, cols, fila, label) {
    var pag = 1, pags = Math.max(1, Math.ceil(items.length / POR_PAG));
    host.innerHTML = '<div class="perf__tabla"></div><div class="perf__pag"><nwt-pagination nwt-size="small" hidden></nwt-pagination></div>';
    var cuerpo = host.querySelector('.perf__tabla'), np = host.querySelector('nwt-pagination');
    function pintar() {
      cuerpo.innerHTML = window.NwDatatable.html({ className: 'perf__dt', label: label, columns: cols, rows: items.slice((pag - 1) * POR_PAG, pag * POR_PAG).map(function (it) { return { cells: fila(it) }; }) });
      window.NwDatatable.mount(cuerpo);
      np.hidden = pags <= 1;
      whenDefined('nwt-pagination', function () { np.totalPages = pags; np.currentPage = pag; np.labelPage = 'Página'; np.labelOf = 'de'; });
    }
    whenDefined('nwt-pagination', function () { np.addEventListener('nwtChange', function (e) { var p = +e.detail || 1; if (p !== pag) { pag = p; pintar(); } }); });
    pintar();
  }
  function seccion(id, titulo, nota) {
    return '<section class="perf__sec" aria-labelledby="' + id + '"><h2 class="perf__t" id="' + id + '">' + esc(titulo) + '</h2>' + (nota ? '<p class="perf__mut">' + esc(nota) + '</p>' : '') + '<div class="perf__cuerpo" data-sec="' + id + '"></div></section>';
  }
  function marco(cfg, nombre, sub, chips, cuerpoHtml) {
    return '<div class="nws-page perf"><div class="perf__cab"><h1 id="' + esc(cfg.h1Id) + '" class="nwt-h5-font-bold" tabindex="-1">' + esc(nombre) + '</h1>' +
      '<p class="perf__mut">' + sub + '</p><div class="perf__chips">' + chips + '</div></div>' + cuerpoHtml + '</div>';
  }

  /* ---------- perfil de deporte ---------- */
  function montarDeporte(box, cfg) {
    var d = datosDeporte(cfg.clave), nombre = d.nombre, base = nombre;
    cfg.titulo(nombre);
    var conf = P && P.deportes[base] ? P.deportes[base] : null;
    var chips = (PC ? PC.etiquetaDeporte(base, 'medium') : '') + (conf && conf.olimpico ? badge('Olímpico', 'secondary') : '');
    var sub = d.hay ? 'Aparece en ' + plural(d.eventos.length, 'evento', 'eventos') + ' de la plataforma.' : 'Todavía no aparece en ningún evento de la plataforma.';
    var h = marco(cfg, nombre, esc(sub) + (chips ? ' <span class="perf__mut">La etiqueta es provisional.</span>' : ''), chips,
      seccion('perf-ev', 'Eventos donde aparece') + seccion('perf-med', 'Medallas de Colombia') + seccion('perf-at', 'Deportistas de Colombia', 'Los que figuran en las pruebas cargadas de cada evento.') +
      (PC && PC.ve && conf ? seccion('perf-cl', 'Clasificación del ciclo (muestra)') : ''));
    box.innerHTML = h;
    var q$ = function (id) { return box.querySelector('[data-sec="' + id + '"]'); };

    if (!d.hay) { vacio(q$('perf-ev'), 'Aún no hay más información', 'Cuando este deporte tenga un evento, aparecerá aquí.'); q$('perf-med').closest('section').remove(); q$('perf-at').closest('section').remove(); }
    else {
      var evs = d.eventos.slice().sort(function (a, b) { return a.e.inicio < b.e.inicio ? 1 : -1; });
      q$('perf-ev').innerHTML = window.NwDatatable.html({
        className: 'perf__dt', label: 'Eventos donde aparece ' + nombre,
        columns: [{ title: 'Evento', size: '2.6fr' }, { title: 'Estado', size: '1.2fr' }, { title: 'Modalidades', size: '2fr' }, { title: 'Pruebas', size: '1fr', align: 'end' }, { title: 'Con Colombia', size: '1fr', align: 'end' }, { title: 'Deportistas', size: '1fr', align: 'end' }],
        rows: evs.map(function (r) {
          return { cells: ['<a class="perf-lk" href="' + esc(hrefEvento(r.e.code, { tab: 'deportes', deporte: r.cod })) + '">' + esc(r.e.nombre) + '</a>', badge(r.e.estado, TEMA_EST[r.e.estado] || 'neutral', 'small'),
            esc(r.mods.join(' · ')), num(r.pruebas), num(r.pruebasCo), num(r.atletas)] };
        })
      });
      window.NwDatatable.mount(q$('perf-ev'));
      if (d.med.total) q$('perf-med').innerHTML = '<div class="perf__chips">' + medallasBadges(d.med) + badge(plural(d.med.total, 'medalla', 'medallas') + ' en total', 'informative') + '</div>';
      else vacio(q$('perf-med'), 'Aún no hay más información', 'Colombia no tiene medallas en este deporte en los eventos cargados.');
      if (d.atletas.length) {
        tablaPaginada(q$('perf-at'), d.atletas, [{ title: 'Deportista', size: '2.4fr' }, { title: 'Eventos', size: '1fr', align: 'end' }, { title: 'Medallas', size: '2fr' }], function (a) {
          var codes = Object.keys(a.eventos).sort(function (x, y) { return a.eventos[x] < a.eventos[y] ? 1 : -1; }), tot = a.oro + a.plata + a.bronce;
          return ['<a class="perf-lk" href="' + esc(hrefEvento(codes[0], { tab: 'calendario-resultados', deportista: a.nombre })) + '">' + esc(a.nombre) + '</a>', num(codes.length),
            tot ? medallasBadges(a) : '<span class="perf__mut">Sin medallas</span>'];
        }, 'Deportistas de Colombia en ' + nombre);
      } else vacio(q$('perf-at'), 'Aún no hay más información', 'Ningún evento cargado trae deportistas de Colombia en este deporte.');
    }
    if (conf && q$('perf-cl')) {
      var cats = P.categorias.map(function (c) { return badge(c.nombre + ' · ' + conf[c.id], c.id === 'prio' ? 'secondary' : 'informative'); }).join('');
      var mets = P.metodologos().filter(function (m) { return P.deportesDe(m).indexOf(base) >= 0; }).map(function (m) { return P.nombreMetodologo(m); });
      q$('perf-cl').innerHTML = '<div class="perf__chips">' + cats + '</div><p class="perf__mut">Metodólogos asignados: ' + (mets.length ? esc(mets.join(' · ')) : 'ninguno') + '. Conteos del consolidado del COC (4-dic-2026); muestra, no pasa a producción.</p>';
    }
  }

  /* ---------- perfil de delegación ---------- */
  function montarDelegacion(box, cfg) {
    var d = datosDelegacion(cfg.clave), nombre = d.nombre, b = OLC.bandera(d.iso, 40);
    cfg.titulo(nombre);
    var sub = d.hay ? 'Participa en ' + plural(d.eventos.length, 'evento', 'eventos') + ' de la plataforma.' : 'Todavía no aparece en ningún evento de la plataforma.';
    var chips = d.hay ? badge(d.iso, 'neutral') + badge(plural(d.deportes.length, 'deporte', 'deportes'), 'informative') + badge(plural(d.atletas.length, 'deportista', 'deportistas'), 'informative') + (d.med.total ? medallasBadges(d.med) : badge('Sin medallas', 'neutral')) : badge(d.iso, 'neutral');
    box.innerHTML = marco(cfg, nombre, esc(sub), chips,
      seccion('perf-ev', 'Eventos donde participa') + (d.hay ? seccion('perf-dep', 'Deportes') + seccion('perf-at', 'Deportistas', 'Los que figuran en los resultados cargados de cada evento.') : ''));
    var h1 = box.querySelector('h1');
    if (b && h1) h1.insertAdjacentHTML('afterbegin', '<img class="perf__flag" src="' + esc(b.src) + '" srcset="' + esc(b.srcset) + '" width="40" height="30" alt="" onerror="this.remove()"> ');
    var q$ = function (id) { return box.querySelector('[data-sec="' + id + '"]'); };
    if (!d.hay) { vacio(q$('perf-ev'), 'Aún no hay más información', 'Cuando esta delegación compita en un evento, aparecerá aquí.'); return; }

    var evs = d.eventos.slice().sort(function (a, c) { return a.e.inicio < c.e.inicio ? 1 : -1; });
    q$('perf-ev').innerHTML = window.NwDatatable.html({
      className: 'perf__dt', label: 'Eventos donde participa ' + nombre,
      columns: [{ title: 'Evento', size: '2.6fr' }, { title: 'Estado', size: '1.2fr' }, { title: 'Puesto', size: '1.2fr' }, { title: 'Medallas', size: '2fr' }, { title: 'Deportes', size: '1fr', align: 'end' }, { title: 'Deportistas', size: '1fr', align: 'end' }],
      rows: evs.map(function (r) {
        return { cells: ['<a class="perf-lk" href="' + esc(hrefEvento(r.e.code, { tab: r.e.estado === 'Próximo' ? 'inscripciones' : 'medalleria' })) + '">' + esc(r.e.nombre) + '</a>', badge(r.e.estado, TEMA_EST[r.e.estado] || 'neutral', 'small'),
          r.fila ? esc(r.fila.pos + '.º de ' + r.paises) : '<span class="perf__mut">Sin medallas</span>', r.fila ? medallasBadges(r.fila) : '<span class="perf__mut">—</span>', num(r.deportes), num(r.atletas)] };
      })
    });
    window.NwDatatable.mount(q$('perf-ev'));
    q$('perf-dep').innerHTML = window.NwDatatable.html({
      className: 'perf__dt', label: 'Deportes de ' + nombre,
      columns: [{ title: 'Deporte', size: '2.4fr' }, { title: 'Etiqueta', size: '1.4fr' }, { title: 'Medallas', size: '2fr' }],
      rows: d.deportes.map(function (x) { return { cells: [lkDeporte(x.nombre), PC ? PC.etiquetaDeporte(x.nombre) || '<span class="perf__mut">—</span>' : '', x.total ? medallasBadges(x) : '<span class="perf__mut">Sin medallas</span>'] }; })
    });
    window.NwDatatable.mount(q$('perf-dep'));
    if (!d.atletas.length) { vacio(q$('perf-at'), 'Aún no hay más información', 'Los resultados cargados no nombran deportistas de esta delegación.'); return; }
    tablaPaginada(q$('perf-at'), d.atletas, [{ title: 'Deportista', size: '2.4fr' }, { title: 'Deportes', size: '2.4fr' }, { title: 'Eventos', size: '1fr', align: 'end' }], function (a) {
      var codes = Object.keys(a.eventos).sort(function (x, y) { return a.eventos[x] < a.eventos[y] ? 1 : -1; });
      // Solo Colombia tiene Nominal y filtro por deportista en el evento; el resto se muestra sin enlace.
      return [d.iso === 'CO' ? '<a class="perf-lk" href="' + esc(hrefEvento(codes[0], { tab: 'calendario-resultados', deportista: a.nombre })) + '">' + esc(a.nombre) + '</a>' : esc(a.nombre),
        esc(Object.keys(a.deportes).sort().join(' · ')), num(codes.length)];
    }, 'Deportistas de ' + nombre);
  }

  function montar(box, cfg) {
    var c = { clave: cfg.clave, h1Id: cfg.h1Id, titulo: cfg.titulo };
    if (!window.NwDatatable) { box.innerHTML = '<div class="nws-page"><nwt-alert nwt-theme="negative">No se cargó el ayudante de tablas.</nwt-alert></div>'; return; }
    if (cfg.tipo === 'deporte') montarDeporte(box, c); else montarDelegacion(box, c);
    whenDefined('nwt-alert', function () { box.querySelectorAll('nwt-alert').forEach(function (x) { x.visible = true; }); });
  }

  window.Perfiles = { montar: montar, hrefDeporte: hrefDeporte, hrefDelegacion: hrefDelegacion, hrefEvento: hrefEvento };
})();
