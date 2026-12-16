/* Landing · pestaña «Deportes»: acordeón donde el deporte es protagonista; estado y fechas viven en Calendario. Usa window.LPT. */
(function () {
  'use strict';
  window.Tabs = window.Tabs || {};
  window.Tabs['deportes'] = {
    render: function (el, ctx) {
      var L = window.LPT;
      if (!L) { el.innerHTML = '<p class="lp-empty">Sección en construcción.</p>'; return; }
      var OLC = window.OLC, esc = L.esc, data = ctx.data, pr = ctx.params;
      var ui = ctx.ui.dep = ctx.ui.dep || { qd: '', idx: {} };
      ui.idx = ui.idx || {};

      /* Una prueba = nombre + género; sus fases se cuentan, no se listan (se indexa una vez por evento). */
      var ix = ui.idx[data.evento.code] || (ui.idx[data.evento.code] = (function () {
        var mapa = {}, porDep = {}, fases = {}, sedes = {};
        data.pruebas.forEach(function (p) {
          var k = p.deporte + '|' + p.nombre + '|' + p.sexo, g = mapa[k];
          if (!g) { g = mapa[k] = { deporte: p.deporte, nombre: p.nombre, sexo: p.sexo, sexoNombre: p.sexoNombre, fases: 0, vivo: false, pend: null, ult: '' }; (porDep[p.deporte] = porDep[p.deporte] || []).push(g); }
          g.fases++; fases[p.deporte] = (fases[p.deporte] || 0) + 1;
          if (p.estado === 'En vivo' && p.fecha === OLC.HOY) g.vivo = true;
          if (p.estado !== 'Finalizado' && (!g.pend || p.fecha < g.pend)) g.pend = p.fecha;
          if (p.fecha >= g.ult) g.ult = p.fecha;
          var e = window.LPX && window.LPX.escDe ? window.LPX.escDe(p) : null, sn = e ? e.nombre : p.escenario;
          if (sn) { var s = sedes[p.deporte] = sedes[p.deporte] || []; if (s.indexOf(sn) < 0) s.push(sn); }
        });
        return { porDep: porDep, fases: fases, sedes: sedes };
      })());

      var nPruebas = function (n) { return n + (n === 1 ? ' prueba' : ' pruebas'); }; /* DC-192 */
      var nFases = function (n) { return n + (n === 1 ? ' fase' : ' fases'); };
      var sexosDe = function (lista) {
        return ['F', 'M', 'X'].filter(function (k) { return lista.some(function (g) { return g.sexo === k; }); });
      };
      var nombreSexo = function (lista, k) { return (lista.filter(function (g) { return g.sexo === k; })[0] || {}).sexoNombre || k; };
      var unir = function (xs) { return xs.length < 2 ? xs.join('') : xs.slice(0, -1).join(', ') + ' y ' + xs[xs.length - 1]; };

      var qd = L.norm(ui.qd.trim());
      var lista = data.deportes.filter(function (d) { return !qd || L.norm(d.nombre).indexOf(qd) >= 0; });
      /* Un solo deporte abierto a la vez; vive en la URL (deporte=) para que el enlace lo conserve. */
      var abierto = data.deportes.some(function (d) { return d.codigo === pr.deporte; }) ? pr.deporte : '';
      var ico = function (d) { return '<svg class="lp-i lp-i-s" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
      var ICO_CAL = ico('<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>');
      var ICO_FICHA = ico('<circle cx="12" cy="12" r="8"/><path d="M12 11v5M12 8h.01"/>');
      var chev = function (arriba) { return '<svg class="lp-ac-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="' + (arriba ? 'M6 15l6-6 6 6' : 'M6 9l6 6 6-6') + '"/></svg>'; };

      var h = '<div class="lp-tab lp-dep"><div class="lp-search lp-ac-q"><span aria-hidden="true">' + L.svg('search') + '</span><input type="search" id="lp-qd" placeholder="Buscar deporte" aria-label="Buscar deporte" value="' + esc(ui.qd) + '"></div>';
      if (!lista.length) h += '<p class="lp-dp-none">Ningún deporte coincide.</p>';
      else h += '<ul class="lp-ac">';
      lista.forEach(function (d) {
        var gs = (ix.porDep[d.codigo] || []).slice(), open = d.codigo === abierto, sx = sexosDe(gs);
        var generos = unir(sx.map(function (k) { return nombreSexo(gs, k); }));
        var nf = ix.fases[d.codigo] || 0, sedes = ix.sedes[d.codigo] || [];
        var meta = open
          ? [nPruebas(gs.length)].concat(nf > gs.length ? [nFases(nf)] : [], sedes.length === 1 ? [esc(sedes[0])] : sedes.length > 1 ? [sedes.length + ' sedes'] : []).join(' · ')
          : nPruebas(gs.length) + (generos ? ' · ' + esc(generos) : '');
        var bid = 'lp-ac-' + esc(d.codigo);
        h += '<li class="lp-ac-it"' + (open ? ' data-open' : '') + '><h3 class="lp-ac-h"><button type="button" class="lp-ac-hd" data-tg="' + esc(d.codigo) + '" aria-expanded="' + open + '"' + (open ? ' aria-controls="' + bid + '"' : '') + '>' +
          '<span class="lp-ac-ic">' + L.sportIcon(d.codigo) + '</span><span class="lp-ac-t"><span class="lp-ac-nm">' + esc(d.nombre) + '</span><span class="lp-ac-mt">' + meta + '</span></span>' + chev(open) + '</button></h3>';
        if (open) {
          gs.sort(function (a, b) { return a.nombre.localeCompare(b.nombre, 'es', { numeric: true }); });
          var depHref = window.LPX && window.LPX.depHref ? window.LPX.depHref(d.codigo) : '';
          h += '<div class="lp-ac-bd" id="' + bid + '"><div class="lp-ac-acc">' +
            '<a class="lp-ac-btn" href="' + esc(ctx.href({ tab: 'calendario-resultados', deporte: d.codigo, sexo: '', dia: '', prueba: '', modal: '' })) + '">' + ICO_CAL + 'Calendario y resultados</a>' +
            (depHref ? '<a class="lp-ac-btn" href="' + esc(depHref) + '">' + ICO_FICHA + 'Ficha del deporte</a>' : '') + '</div><div class="lp-ac-cols">';
          sx.forEach(function (k) {
            var del = gs.filter(function (g) { return g.sexo === k; });
            h += '<div class="lp-ac-col"><h4 class="lp-ac-gn">' + esc(nombreSexo(gs, k)) + '</h4><ul class="lp-ac-pl">';
            del.forEach(function (g) {
              /* Toda la fila va a un solo destino: la ficha de la prueba, o el calendario si no hay ficha. */
              var ir = (window.LPX && window.LPX.pruebaHref && window.LPX.pruebaHref(g.deporte, g.nombre, g.sexo)) || ctx.href({ tab: 'calendario-resultados', dia: g.pend || g.ult, deporte: g.deporte, sexo: g.sexo, prueba: '', modal: '' });
              h += '<li><a class="lp-ac-pr" href="' + esc(ir) + '"><span class="lp-ac-pn">' + esc(g.nombre) + '</span>' + (g.fases > 1 ? '<span class="lp-ac-fs">' + nFases(g.fases) + '</span>' : '') + L.svg('right', 'lp-i-s lp-ac-go') + '</a></li>';
            });
            h += '</ul></div>';
          });
          h += '</div></div>';
        }
        h += '</li>';
      });
      if (lista.length) h += '</ul>';
      el.innerHTML = h + '</div>';

      /* eventos */
      var q = el.querySelector('#lp-qd');
      q.addEventListener('input', function (e) {
        ui.qd = e.target.value; var pos = e.target.selectionStart;
        window.Tabs['deportes'].render(el, ctx);
        var i = el.querySelector('#lp-qd'); i.focus(); try { i.setSelectionRange(pos, pos); } catch (err) {}
      });
      el.querySelectorAll('[data-tg]').forEach(function (b) {
        b.addEventListener('click', function () {
          var c = b.getAttribute('data-tg');
          ui.foc = '[data-tg="' + c + '"]'; ui.centrar = c !== abierto;
          history.replaceState(history.state, '', ctx.href({ deporte: c === abierto ? '' : c, sexo: '', modal: '' }));
          ctx.go({});
        });
      });
      if (ui.foc) {
        var fo = el.querySelector(ui.foc), cen = ui.centrar; ui.foc = ''; ui.centrar = false;
        if (fo) { fo.focus({ preventScroll: cen }); if (cen) { var it = fo.closest('.lp-ac-it'); requestAnimationFrame(function () { centrar(it); }); } } /* tras el scrollTo del router */
      }
      /* DC-252: el deporte abierto se centra en lo visible bajo las barras pegadas; si no cabe, arranca arriba. */
      function centrar(it) {
        if (!it) return;
        var cs = getComputedStyle(document.documentElement), arriba = (parseFloat(cs.getPropertyValue('--lp-hh')) || 0) + (parseFloat(cs.getPropertyValue('--lp-nav-h')) || 0);
        var r = it.getBoundingClientRect(), libre = window.innerHeight - arriba, holgura = r.height < libre ? (libre - r.height) / 2 : 16;
        var suave = !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
        window.scrollTo({ top: Math.max(0, window.scrollY + r.top - arriba - holgura), behavior: suave ? 'smooth' : 'auto' });
      }
    }
  };
})();
