/* Fichas del explorador (landing): una vista por entidad, todas enlazadas entre sí. Plan: .claude/plans/total-navigation.
   Los datos salen de window.OLCX (shared/explorador); aquí solo se pinta. Sin build, sin dependencias. */
(function () {
  'use strict';
  var OLC = window.OLC, X = window.OLCX;
  var LPX = window.LPX = { code: null };
  var LPT = function () { return window.LPT; };
  var PAG = 50;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function idx(code) { return X.de(code || LPX.code); }
  function href(tipo, id, code) { return X.href[tipo](code || LPX.code, id); }
  function a(h, html, cls) { return '<a class="lpx' + (cls ? ' ' + cls : '') + '" href="' + esc(h) + '">' + html + '</a>'; }
  function plural(n, s, p) { return n + ' ' + (n === 1 ? s : p); }
  function nf(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }


  /* ── Enlaces que usan las pestañas (cada nombre pintado lleva a su ficha) ── */
  LPX.nom = function (nombre, iso, pn) {
    var x = idx(), L = LPT();
    if (!x) return L.nom(nombre);
    var refs = x.refs(nombre, iso, pn);
    if (!refs.length) return L.nom(nombre);
    if (refs[0].tipo === 'delegacion') return a(href('delegacion', refs[0].id), L.nom(nombre));
    return refs.map(function (r) { return a(href('deportista', r.id), esc(r.nombre)); }).join(' / ');
  };
  LPX.del = function (iso, nombre) {
    var x = idx(), id = iso ? 'pais-' + String(iso).toLowerCase() : '';
    return x && id && x.delegacion(id) ? a(href('delegacion', id), esc(nombre)) : esc(nombre);
  };
  LPX.dep = function (cod, nombre) { var x = idx(); return x && x.deporte(cod) ? a(href('deporte', cod), esc(nombre)) : esc(nombre); };
  LPX.pruebaId = function (deporte, nombre, sexo) { return X.slug(deporte + ' ' + nombre + ' ' + sexo); };
  LPX.prueba = function (deporte, nombre, sexo, html) {
    var x = idx(), id = LPX.pruebaId(deporte, nombre, sexo);
    return x && x.prueba(id) ? a(href('prueba', id), html == null ? esc(nombre) : html) : (html == null ? esc(nombre) : html);
  };
  LPX.pruebaHref = function (deporte, nombre, sexo) { var x = idx(), id = LPX.pruebaId(deporte, nombre, sexo); return x && x.prueba(id) ? href('prueba', id) : ''; };
  LPX.depHref = function (cod) { var x = idx(); return x && x.deporte(cod) ? href('deporte', cod) : ''; };
  LPX.ronda = function (rondaId, html) { var x = idx(); return x && x.ronda(rondaId) ? a(href('ronda', rondaId), html) : html; };
  /* Escenario de una ronda: solo si el índice lo conoce y no es el ilustrativo del evento real (no se muestra en las pestañas). */
  LPX.escDe = function (p) {
    var x = idx(); if (!x || x.real) return null;
    var r = x.ronda(p.id), e = r && r.escenario && x.escenario(r.escenario);
    return e || null;
  };
  LPX.escHtml = function (p, enlace) {
    var e = LPX.escDe(p); if (!e) return '';
    return enlace ? a(href('escenario', e.id), esc(e.nombre)) : esc(e.nombre);
  };
  /* Escenarios de un deporte en el evento (muestra: los del índice; real: no se muestran en las pestañas). */
  LPX.escDeporte = function (cod, normal) {
    var x = idx(); if (!x || x.real) return normal;
    var d = x.deporte(cod);
    return d && d.escenarios.length ? d.escenarios.map(function (id) { return x.escenario(id).nombre; }).join(' · ') : normal;
  };
  /* DC-208: misma línea que escDeporte, con cada nombre enlazado a su ficha de escenario o sede. */
  LPX.escDeporteH = function (cod, normal) {
    var x = idx(); if (!x) return esc(normal);
    var d = !x.real && x.deporte(cod);
    if (d && d.escenarios.length) return d.escenarios.map(function (id) { return a(href('escenario', id), esc(x.escenario(id).nombre)); }).join(' · ');
    var s = x.sedes().filter(function (s) { return s.nombre === normal; })[0];
    return s ? a(href('sede', s.id), esc(normal)) : esc(normal);
  };
  LPX.ciudad = function (lugar) {
    var c = String(lugar || '').split(',')[0].trim(), id = X.slug(c);
    return X.ciudad(id) ? a(X.href.ciudad(id), esc(lugar)) : esc(lugar);
  };
  LPX.sedes = function (code) {
    var x = idx(code); if (!x) return '';
    return x.sedes().map(function (s) { return '<li class="lp-chip">' + a(href('sede', s.id, code), esc(s.nombre)) + '</li>'; }).join('');
  };

  /* ── Piezas de página ── */
  var MED = { Oro: 'gold', Plata: 'silver', Bronce: 'bronze' };
  function medalla(m, px) { return m && MED[m] ? OLC.medalla(MED[m], 'none', px || 22) + '<span class="lp-sr">' + m + '</span>' : ''; }
  function flagDel(d) {
    if (d.tipo === 'pais') return LPT().flag(d.pais, d.nombre);
    return '<span class="lpx-ini" aria-hidden="true">' + esc(d.nombre.slice(0, 2).toUpperCase()) + '</span>';
  }
  function delLink(d) { return a(href('delegacion', d.id), flagDel(d) + '<span>' + esc(d.nombre) + '</span>', 'lpx-del'); }
  function depLink(d) { return a(href('deporte', d.id), '<span class="lpx-dic">' + LPT().sportIcon(d.id) + '</span><span>' + esc(d.nombre) + '</span>', 'lpx-dep'); }
  function chips(items) { return items.length ? '<ul class="lpx-chips">' + items.map(function (h) { return '<li>' + h + '</li>'; }).join('') + '</ul>' : ''; }
  /* Iconos de línea para lugares y acciones (el set de LPT no los trae). */
  function ico(d) { return '<svg class="lp-i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; }
  var ICO = {
    pin: ico('<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>'),
    edificio: ico('<path d="M3 21h18M5 21V8l7-4 7 4v13M9 21v-6h6v6"/>'),
    cal: ico('<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>'),
    lista: ico('<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>')
  };
  function accion(h, txt, icono) { return '<a class="lpx-act" href="' + esc(h) + '">' + (icono || '') + '<span>' + esc(txt) + '</span></a>'; }
  function chip(t) { return '<span class="lpx-chip">' + esc(t) + '</span>'; }
  function calHref(x, q) {
    return '#/eventos/' + encodeURIComponent(x.code) + '?tab=calendario-resultados' + Object.keys(q).filter(function (k) { return q[k]; }).map(function (k) { return '&' + k + '=' + encodeURIComponent(q[k]); }).join('');
  }
  function rango(fechas) {
    var f = fechas.filter(Boolean).sort(), u = f.filter(function (v, i) { return f.indexOf(v) === i; });
    return !u.length ? 'Por confirmar' : u.length === 1 ? OLC.fechaLarga(u[0]) : OLC.fechaCorta(u[0]) + ' – ' + OLC.fechaCorta(u[u.length - 1]);
  }
  var secN = 0;
  function sec(titulo, cuerpo, extra) {
    var id = 'lpx-s' + (++secN);
    return '<section class="lpx-sec" aria-labelledby="' + id + '"><div class="lpx-sec__h"><h2 id="' + id + '">' + esc(titulo) + '</h2>' + (extra || '') + '</div>' + cuerpo + '</section>';
  }
  /* Enlaces al evento: medallería (solo si ya hay medallas) y calendario; `prueba` abre esa ronda. */
  function medLink(x, txt) {
    return x.data.medallero().length ? '<a class="lpx-all" href="#/eventos/' + encodeURIComponent(x.code) + '?tab=medalleria">' + esc(txt || 'Ver la medallería del evento') + '</a>' : '';
  }
  function calLink(x, rondaIds, txt) {
    var col = {}; window.OLC.soloColombia(x.data).pruebas.forEach(function (p) { col[p.id] = 1; });
    var ids = rondaIds ? rondaIds.filter(function (id) { return col[id]; }) : [];
    if (rondaIds && !ids.length) return '';
    return '<a class="lpx-all" href="#/eventos/' + encodeURIComponent(x.code) + '?tab=calendario-resultados' + (ids.length ? '&prueba=' + encodeURIComponent(ids[0]) : '') + '">' + esc(txt || 'Ver en Calendario y resultados') + '</a>';
  }
  /* Encabezado único de ficha (mockup aprobado 15-dic): imagen por familia, tipo, nombre, etiquetas, acciones y casillas. */
  function cab(o) {
    return '<div class="lpx-top"><header class="lpx-head">' + (o.vis ? '<div class="lpx-vis lpx-vis--' + (o.forma || 'sq') + '">' + o.vis + '</div>' : '') +
      '<div class="lpx-hd"><p class="lpx-kind">' + esc(o.kind) + '</p><h1 class="lpx-t" id="lpx-h" tabindex="-1">' + o.titulo + '</h1>' +
      (o.sub ? '<p class="lpx-sub">' + o.sub + '</p>' : '') + (o.tags && o.tags.length ? '<div class="lpx-tags">' + o.tags.join('') + '</div>' : '') + '</div>' +
      (o.acts && o.acts.length ? '<div class="lpx-acts">' + o.acts.join('') + '</div>' : '') + '</header>' + datos(o.datos) + '</div>';
  }
  /* Casillas con rótulo: [rótulo, valor, grande, pista]; las grandes son las cifras de Protagonistas y Ciudad. */
  function datos(xs) {
    return xs && xs.length ? '<dl class="lpx-facts">' + xs.map(function (f) { return '<div class="lpx-fact' + (f[2] ? ' lpx-fact--big' : '') + '"><dt>' + esc(f[0]) + '</dt><dd>' + f[1] + '</dd>' + (f[3] ? '<p class="lpx-hint">' + esc(f[3]) + '</p>' : '') + '</div>'; }).join('') + '</dl>' : '';
  }
  /* El nombre de la ronda suele repetir prueba y sexo («Femenino Motos Carrera 1»): solo queda lo que añade. */
  function rondaCorta(nombre, p) {
    var r = String(nombre || '');
    [p.nombre, p.sexoNombre].forEach(function (t) { if (t) r = r.replace(new RegExp(String(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'ig'), ' '); });
    return r.replace(/\s+/g, ' ').replace(/^[\s·\-–:]+|[\s·\-–:]+$/g, '');
  }
  /* Listados: sin imagen ni rótulo, el total como etiqueta; en pestaña el hero ya nombra el evento (h2). */
  function cabLista(titulo, total, h1) {
    return '<header class="lpx-head lpx-head--lista">' + (h1 ? '<h1 class="lpx-t" id="lpx-h" tabindex="-1">' : '<h2 class="lpx-t">') + esc(titulo) + (h1 ? '</h1>' : '</h2>') + chip(total) + '</header>';
  }
  function vacio(t, d, accion) {
    return '<nwt-empty-state heading="' + esc(t) + '"' + (d ? ' description="' + esc(d) + '"' : '') + '></nwt-empty-state>' + (accion || '');
  }
  function estado(est) { return LPT().estadoBadge(est, true); }
  function estadoAgregado(rondas) { return rondas.length && rondas.every(function (r) { return r.estado === 'Finalizado'; }) ? 'Finalizado' : 'Programado'; }
  function fechaHora(r) { return OLC.fechaCorta(r.fecha) + (r.hora ? ' · ' + r.hora : ''); }
  function horaTxt(r) { return r.hora || (idx().real ? 'Por confirmar' : '—'); }
  function iniciales(n) { var p = String(n).split(' ').filter(Boolean); return ((p[0] || '?')[0] + (p[1] ? p[1][0] : '')).toUpperCase(); }

  /* ── Tablas (nwt-datatable vía NwDatatable) con «Mostrar más» ── */
  var tablas = {};
  function tabla(key, cfg) {
    tablas[key] = { cfg: cfg, n: cfg.n || PAG, filtro: null };
    return '<div class="lpx-tbl" data-tbl="' + key + '"></div>';
  }
  function pintarTabla(el, key) {
    var t = tablas[key]; if (!t) return;
    var c = t.cfg, rows = t.filtro ? c.rows.filter(t.filtro) : c.rows, vis = rows.slice(0, t.n), resto = rows.length - vis.length;
    var h = window.NwDatatable.html({ columns: c.cols, rows: vis, label: c.label, empty: c.vacio || '' });
    if (resto > 0) h += '<button type="button" class="lpx-mas" data-mas>Mostrar ' + Math.min(PAG, resto) + ' más <span class="lpx-mas__n">(' + nf(resto) + ' restantes)</span></button>';
    el.innerHTML = h;
    var b = el.querySelector('[data-mas]');
    if (b) b.addEventListener('click', function () { t.n += PAG; pintarTabla(el, key); var f = el.querySelectorAll('nwt-datatable-record'); if (f[t.n - PAG]) { var l = f[t.n - PAG].querySelector('a'); if (l) l.focus({ preventScroll: true }); } });
    window.NwDatatable.mount(el);
  }

  /* ── Vistas ── */
  var V = {};
  function sexoCmp(a, b) { var o = LPT().ordSexo; return (o[a.sexo] - o[b.sexo]) || a.nombre.localeCompare(b.nombre, 'es'); }
  function noEncontrada(titulo, texto, ruta, etiqueta) {
    return { title: titulo, crumb: [['Eventos', '#/eventos']], body: '<div class="lpx-nf">' + vacio(titulo, texto) + '<a class="lp-cta" href="' + esc(ruta || '#/eventos') + '">' + esc(etiqueta || 'Volver a eventos') + '</a></div>' };
  }
  function migas(x, extra) {
    var c = [['Eventos', '#/eventos'], [x.evento.nombre, '#/eventos/' + encodeURIComponent(x.code)]];
    return c.concat(extra || []);
  }

  /* Deporte */
  V.deportes = function (x, r) {
    if (!r.id) return { redirect: '#/eventos/' + encodeURIComponent(x.code) + '?tab=deportes' };
    var d = x.deporte(r.id);
    if (!d) return noEncontrada('Deporte no encontrado', 'No encontramos este deporte en ' + x.evento.nombre + '.', '#/eventos/' + encodeURIComponent(x.code) + '?tab=deportes', 'Ver los deportes del evento');
    var pruebas = d.pruebas.map(x.prueba).sort(sexoCmp), rondas = [];
    pruebas.forEach(function (p) { p.rondas.forEach(function (id) { rondas.push(x.ronda(id)); }); });
    var med = x.data.medallero(d.id), co = med.filter(function (m) { return m.pais === 'CO'; })[0];
    var esc2 = d.escenarios.map(function (id) { var e = x.escenario(id); return a(href('escenario', id), esc(e.nombre)); });
    var rows = pruebas.map(function (p) {
      var rs = p.rondas.map(x.ronda), es = p.escenarios.map(function (id) { return a(href('escenario', id), esc(x.escenario(id).nombre)); }).join(' · ');
      return { cells: [a(href('prueba', p.id), esc(p.nombre)) + ' ' + LPT().sexoTag(p.sexo, p.sexoNombre), String(rs.length), estado(estadoAgregado(rs)), es], href: href('prueba', p.id) };
    });
    var sexos = LPT().ordSexo, gen = pruebas.filter(function (p, i) { return pruebas.map(function (q) { return q.sexo; }).indexOf(p.sexo) === i; }).sort(function (u, v) { return sexos[u.sexo] - sexos[v.sexo]; });
    var body = cab({ kind: 'Deporte', titulo: esc(d.nombre), forma: 'sq', vis: LPT().sportIcon(d.id),
      tags: gen.map(function (p) { return LPT().sexoTag(p.sexo, p.sexoNombre); }),
      acts: [accion(calHref(x, { deporte: d.id }), 'Calendario y resultados', ICO.cal)],
      datos: [['Pruebas', String(pruebas.length), 1], ['Rondas', String(rondas.length), 1, rondas.filter(function (q) { return q.estado === 'Finalizado'; }).length + ' finalizadas'], ['Delegaciones', String(d.delegaciones.length), 1], ['Medallas de Colombia', String(co ? co.total : 0), 1]]
        .concat(esc2.length ? [[esc2.length === 1 ? 'Escenario' : 'Escenarios', esc2.length === 1 ? esc2[0] : String(esc2.length)]] : []) }) +
      sec('Pruebas', tabla('pruebas', { label: 'Pruebas de ' + d.nombre, cols: [{ title: 'Prueba', size: '3fr' }, { title: 'Rondas', size: '1fr', align: 'end' }, { title: 'Estado', size: '1.4fr' }, { title: 'Escenario', size: '2fr' }], rows: rows, vacio: vacio('Sin pruebas', 'Este deporte aún no tiene pruebas.') }), '');
    if (med.length) {
      body += sec('Medallero del deporte', tabla('med', { label: 'Medallero de ' + d.nombre, n: 10, cols: [{ title: 'Pos.', size: '.6fr' }, { title: 'Delegación', size: '3fr' }, { title: 'Oro', size: '1fr', align: 'end' }, { title: 'Plata', size: '1fr', align: 'end' }, { title: 'Bronce', size: '1fr', align: 'end' }, { title: 'Total', size: '1fr', align: 'end' }],
        rows: med.map(function (m) { var dl = x.delegacion('pais-' + m.pais.toLowerCase()); return { cells: [String(m.pos), dl ? delLink(dl) : esc(m.paisNombre), String(m.oro), String(m.plata), String(m.bronce), String(m.total)] }; }) }), medLink(x));
    }
    var deps = d.deportistas.map(x.deportista);
    body += sec('Deportistas', tabla('deps', { label: 'Deportistas de ' + d.nombre, n: 12, cols: [{ title: 'Deportista', size: '3fr' }, { title: 'Delegación', size: '2fr' }],
      rows: deps.map(function (p) { var dl = p.delegacion && x.delegacion(p.delegacion); return { cells: [a(href('deportista', p.id), esc(p.nombre)), dl ? delLink(dl) : '—'], href: href('deportista', p.id) }; }), vacio: vacio('Sin deportistas', '') }),
      deps.length > 12 ? '<a class="lpx-all" href="' + esc(X.href.deportistas(x.code, { deporte: d.id })) + '">Ver los ' + nf(deps.length) + ' deportistas</a>' : '');
    return { title: d.nombre, crumb: migas(x, [['Deportes', '#/eventos/' + encodeURIComponent(x.code) + '?tab=deportes'], [d.nombre]]), body: body };
  };

  /* Prueba (agrupa rondas) */
  V.pruebas = function (x, r) {
    var p = x.prueba(r.id);
    if (!p) return noEncontrada('Prueba no encontrada', 'No encontramos esta prueba en ' + x.evento.nombre + '.', '#/eventos/' + encodeURIComponent(x.code) + '?tab=deportes', 'Ver los deportes del evento');
    if (r.sub) return V.ronda(x, r, p);
    var d = x.deporte(p.deporte), rs = p.rondas.map(x.ronda), conMedalla = [];
    rs.forEach(function (q) { q.participantes.forEach(function (pp) { if (pp.medalla) conMedalla.push({ q: q, pp: pp }); }); });
    var orden = { Oro: 1, Plata: 2, Bronce: 3 };
    conMedalla.sort(function (m, n) { return orden[m.pp.medalla] - orden[n.pp.medalla]; });
    var rows = rs.map(function (q) {
      var e = q.escenario && x.escenario(q.escenario);
      return { cells: [a(href('ronda', q.id), esc(q.ronda)), esc(OLC.fechaCorta(q.fecha)), esc(horaTxt(q)), e ? a(href('escenario', e.id), esc(e.nombre)) : '—', estado(q.estado)], href: href('ronda', q.id) };
    });
    var escs = rs.map(function (q) { return q.escenario; }).filter(function (v, i, all) { return v && all.indexOf(v) === i; });
    var body = cab({ kind: 'Prueba', titulo: esc(p.nombre), forma: 'ou', vis: LPT().sportIcon(d.id),
      tags: [LPT().sexoTag(p.sexo, p.sexoNombre), LPT().estadoBadge(estadoAgregado(rs))],
      acts: [accion(calHref(x, { deporte: d.id, sexo: p.sexo }), 'Calendario y resultados', ICO.cal)],
      datos: [['Deporte', depLink(d)], ['Rondas', String(rs.length)], ['Fecha', esc(rango(rs.map(function (q) { return q.fecha; })))],
        ['Escenario', escs.length === 1 ? a(href('escenario', escs[0]), esc(x.escenario(escs[0]).nombre)) : escs.length ? escs.length + ' escenarios' : 'Por confirmar']] }) +
      sec('Medallistas', conMedalla.length ? tabla('medallistas', { label: 'Medallistas de ' + p.nombre, cols: [{ title: 'Medalla', size: '80px' }, { title: 'Participante', size: '3fr' }, { title: 'Marca', size: '1.4fr' }, { title: 'Ronda', size: '1.6fr' }],
        rows: conMedalla.map(function (m) { return { cells: [medalla(m.pp.medalla, 32), refHtml(x, m.pp), esc(m.pp.marca || '—'), a(href('ronda', m.q.id), esc(m.q.ronda))] }; }) })
        : vacio(rs.every(function (q) { return q.estado !== 'Finalizado'; }) ? 'Aún no hay resultados' : 'Sin medallas en esta prueba', rs.every(function (q) { return q.estado !== 'Finalizado'; }) ? 'Se compite el ' + OLC.fechaLarga(rs[0].fecha) + '.' : 'Ninguna de las rondas disputadas entrega medalla.')) +
      sec('Rondas', tabla('rondas', { label: 'Rondas de ' + p.nombre, cols: [{ title: 'Ronda', size: '2fr' }, { title: 'Fecha', size: '1.2fr' }, { title: 'Hora', size: '1fr' }, { title: 'Escenario', size: '2fr' }, { title: 'Estado', size: '1.4fr' }], rows: rows }), calLink(x, p.rondas));
    return { title: p.nombre + ' ' + p.sexoNombre, crumb: migas(x, [['Deportes', '#/eventos/' + encodeURIComponent(x.code) + '?tab=deportes'], [d.nombre, href('deporte', d.id)], [p.nombre + ' · ' + p.sexoNombre]]), body: body };
  };

  /* Un participante del índice (deportista o delegación) como enlace con bandera */
  function refHtml(x, pp) {
    if (pp.tipo === 'delegacion') { var d = x.delegacion(pp.id); return d ? delLink(d) : '—'; }
    var p = x.deportista(pp.id); if (!p) return '—';
    var dl = p.delegacion && x.delegacion(p.delegacion);
    return '<span class="lpx-who">' + (dl ? flagDel(dl) : '') + a(href('deportista', p.id), esc(p.nombre)) + '</span>';
  }

  /* Ronda o partido */
  V.ronda = function (x, r, p) {
    var q = x.ronda(r.sub);
    if (!q || q.prueba !== p.id) return noEncontrada('Ronda no encontrada', 'No encontramos esta ronda.', href('prueba', p.id), 'Volver a la prueba');
    var raw = null, ps = x.data.pruebas; for (var i = 0; i < ps.length; i++) if (ps[i].id === q.id) { raw = ps[i]; break; }
    var d = x.deporte(q.deporte), e = q.escenario && x.escenario(q.escenario);
    var corta = rondaCorta(q.ronda, p);
    var dat = [['Fecha', esc(OLC.fechaLarga(q.fecha))], ['Hora', q.hora ? esc(q.hora) : 'Por confirmar'], ['Escenario', e ? a(href('escenario', e.id), esc(e.nombre)) : 'Por confirmar'], ['Deporte', depLink(d)]];
    var cuerpo = '', co = function (f) { return f.pais === 'CO'; };
    if (raw && raw.tipo === 'match' && raw.match) {
      var m = raw.match;
      cuerpo = tabla('partido', { label: 'Enfrentamiento', cols: [{ title: 'Participante', size: '3fr' }, { title: 'Resultado', size: '1.4fr' }, { title: 'Marcador', size: '1.2fr' }],
        rows: ['a', 'b'].map(function (k) {
          var s = m[k], res = m.ganador ? (m.ganador === k ? 'Ganó' : 'Perdió') : '—';
          var nom = s.nombre === 'BYE' ? '<span class="lpx-bye" aria-label="Descanso (BYE)">BYE</span>' : '<span class="lpx-who">' + LPT().flag(s.pais, s.paisNombre) + LPX.nom(s.nombre, s.pais, s.paisNombre) + '</span>';
          return { cells: [nom, res, esc(m.marcador || '—')], className: s.pais === 'CO' ? 'lpx-co' : '' };
        }) });
    } else if (raw && raw.filas.length) {
      var conMarca = raw.filas.some(function (f) { return f.marca != null; });
      cuerpo = tabla('filas', { label: 'Resultado de ' + raw.nombre, n: 100, cols: [{ title: 'Puesto', size: '.8fr' }, { title: 'Participante', size: '3fr' }].concat(conMarca ? [{ title: 'Marca', size: '1.4fr' }] : []).concat([{ title: 'Medalla', size: '.8fr' }]),
        rows: raw.filas.map(function (f) {
          var cells = [LPT().pos(f.puesto, f.premia !== false), '<span class="lpx-who">' + LPT().flag(f.pais, f.paisNombre) + LPX.nom(f.deportista, f.pais, f.paisNombre) + '</span>'];
          if (conMarca) cells.push(esc(f.marca == null ? '—' : f.marca));
          cells.push(f.premia !== false ? medalla(f.medalla) : '');
          return { cells: cells, className: co(f) ? 'lpx-co' : '' };
        }) });
    } else if (q.participantes.length) {
      cuerpo = tabla('prog', { label: 'Participantes', cols: [{ title: 'Participante', size: '1fr' }], rows: q.participantes.map(function (pp) { return { cells: [refHtml(x, pp)] }; }) });
    } else {
      cuerpo = vacio(q.estado === 'Finalizado' ? 'Sin resultados disponibles' : 'Aún no hay resultados', q.estado === 'Finalizado' ? 'El servicio no devolvió resultados para esta ronda.' : 'Se compite el ' + OLC.fechaLarga(q.fecha) + '.');
    }
    var otras = p.rondas.filter(function (id) { return id !== q.id; }).map(function (id) { var o = x.ronda(id); return a(href('ronda', id), esc(o.ronda) + ' · ' + esc(OLC.fechaCorta(o.fecha))); });
    /* El título es la fase; la prueba baja a subtítulo y el género y el estado a etiquetas. */
    var body = cab({ kind: 'Ronda', titulo: esc(corta || 'Ronda del ' + OLC.fechaCorta(q.fecha)), sub: 'de ' + a(href('prueba', p.id), esc(p.nombre)), forma: 'ou', vis: LPT().sportIcon(d.id),
      tags: [LPT().sexoTag(p.sexo, p.sexoNombre), LPT().estadoBadge(q.estado)],
      acts: [accion(calHref(x, { dia: q.fecha, deporte: d.id, sexo: p.sexo }), 'Calendario y resultados', ICO.cal)], datos: dat }) +
      sec('Resultado', cuerpo, calLink(x, [q.id])) + (otras.length ? sec('Otras rondas de esta prueba', chips(otras)) : '');
    return { title: p.nombre + (corta ? ' · ' + corta : ''), crumb: migas(x, [['Deportes', '#/eventos/' + encodeURIComponent(x.code) + '?tab=deportes'], [d.nombre, href('deporte', d.id)], [p.nombre + ' · ' + p.sexoNombre, href('prueba', p.id)], [corta || 'Ronda del ' + OLC.fechaCorta(q.fecha)]]), body: body };
  };

  /* Deportista */
  V.deportistas = function (x, r) {
    if (!r.id) return { redirect: X.href.deportistas(x.code, r.params) };
    var p = x.deportista(r.id);
    if (!p) return noEncontrada('Deportista no encontrado', 'No encontramos a este deportista en ' + x.evento.nombre + '.', X.href.deportistas(x.code), 'Ver todos los deportistas');
    var dl = p.delegacion && x.delegacion(p.delegacion);
    var deps = p.deportes.map(x.deporte).filter(Boolean);
    var fin = p.participaciones.filter(function (q) { return q.estado === 'Finalizado'; }), prog = p.participaciones.filter(function (q) { return q.estado !== 'Finalizado'; });
    var medTxt = p.medallas.total ? p.medallas.oro + ' oro · ' + p.medallas.plata + ' plata · ' + p.medallas.bronce + ' bronce' : 'Sin medallas';
    var fila = function (q) {
      var pr = x.prueba(q.prueba), ro = x.ronda(q.ronda);
      return { cells: [esc(OLC.fechaCorta(q.fecha)), a(href('prueba', q.prueba), esc(pr.nombre)) + ' ' + LPT().sexoTag(pr.sexo, pr.sexoNombre), a(href('ronda', q.ronda), esc(ro.ronda)), q.puesto ? q.puesto + '.º' : (q.resultado || '—'), esc(q.marca || '—'), medalla(q.medalla)], href: href('ronda', q.ronda) };
    };
    var cols = [{ title: 'Fecha', size: '1fr' }, { title: 'Prueba', size: '3fr' }, { title: 'Ronda', size: '1.6fr' }, { title: 'Puesto', size: '.9fr' }, { title: 'Marca', size: '1.2fr' }, { title: 'Medalla', size: '.9fr' }];
    var ordenF = function (u, v) { return u.fecha.localeCompare(v.fecha); };
    var body = cab({ kind: 'Deportista', titulo: esc(p.nombre), forma: 'av', vis: '<nwt-avatar nwt-size="large" nwt-color="blue">' + esc(iniciales(p.nombre)) + '</nwt-avatar>',
      tags: p.medallas.total ? [chip('Medallista')] : [],
      datos: [['Medallas', String(p.medallas.total), 1, p.medallas.total ? medTxt : ''], ['Mejor puesto', p.mejorPuesto ? p.mejorPuesto + '.º' : '—', 1], ['Rondas disputadas', String(fin.length), 1], ['Por competir', String(prog.length), 1],
        ['Delegación', dl ? delLink(dl) : 'No registrada'], ['Deportes', deps.length ? deps.map(depLink).join(' ') : '—']] }) +
      sec('Resultados', fin.length ? tabla('res', { label: 'Resultados de ' + p.nombre, cols: cols, rows: fin.sort(ordenF).map(fila) }) : vacio('Aún sin resultados', 'Esta persona todavía no ha disputado rondas finalizadas.'), calLink(x)) +
      (prog.length ? sec('Por competir', tabla('prog', { label: 'Próximas rondas de ' + p.nombre, cols: cols, rows: prog.sort(ordenF).map(fila) })) : '');
    return { title: p.nombre, crumb: migas(x, [['Deportistas', X.href.deportistas(x.code)], [p.nombre]]), body: body };
  };

  /* Listado de deportistas: filtros en memoria (no tocan el hash, así no se pierde el foco al escribir). */
  function listaDeportistas(x, r) {
    var deps = x.deportes().sort(function (u, v) { return u.nombre.localeCompare(v.nombre, 'es'); }), dels = x.delegaciones();
    var pre = { dep: r.params.deporte || '', del: r.params.delegacion || '', q: '' };
    var todos = x.deportistas().map(function (p) {
      var dl = p.delegacion && x.delegacion(p.delegacion);
      return { p: p, dl: dl, cells: [a(href('deportista', p.id), esc(p.nombre)), dl ? delLink(dl) : '—', p.deportes.map(function (c) { var d = x.deporte(c); return d ? esc(d.nombre) : ''; }).join(', ')], href: href('deportista', p.id), q: X.slug(p.nombre) };
    });
    var opt = function (lista, val, vacioTxt, f) { return '<option value="">' + vacioTxt + '</option>' + lista.map(function (o) { return '<option value="' + esc(o.id) + '"' + (o.id === val ? ' selected' : '') + '>' + esc(o.nombre) + '</option>'; }).join(''); };
    var body = cabLista('Deportistas', plural(nf(todos.length), 'deportista', 'deportistas')) +
      '<div class="lpx-filtros"><div class="lp-fld"><label for="lpx-q">Buscar deportista</label><input id="lpx-q" type="search" class="lpx-in" placeholder="Nombre o apellido" autocomplete="off"></div>' +
      '<div class="lp-fld"><label for="lpx-fd">Deporte</label><div class="lp-sel"><select id="lpx-fd">' + opt(deps, pre.dep, 'Todos los deportes') + '</select>' + LPT().svg('chev') + '</div></div>' +
      '<div class="lp-fld"><label for="lpx-fl">Delegación</label><div class="lp-sel"><select id="lpx-fl">' + opt(dels, pre.del, 'Todas las delegaciones') + '</select>' + LPT().svg('chev') + '</div></div></div>' +
      '<p class="lpx-cnt" id="lpx-cnt" role="status" aria-live="polite"></p>' +
      tabla('lista', { label: 'Deportistas', cols: [{ title: 'Deportista', size: '3fr' }, { title: 'Delegación', size: '2fr' }, { title: 'Deportes', size: '3fr' }], rows: todos, vacio: vacio('Ningún deportista coincide', 'Prueba con otro nombre, deporte o delegación.') });
    return { title: 'Deportistas', crumb: migas(x, [['Deportistas']]), body: body, after: function (el) {
      var t = tablas.lista, q = el.querySelector('#lpx-q'), fd = el.querySelector('#lpx-fd'), fl = el.querySelector('#lpx-fl'), cnt = el.querySelector('#lpx-cnt'), cont = el.querySelector('[data-tbl="lista"]');
      function aplicar() {
        var s = X.slug(q.value.trim()), nq = q.value.trim() ? s : '';
        t.filtro = function (f) { return (!nq || f.q.indexOf(nq) >= 0) && (!fd.value || f.p.deportes.indexOf(fd.value) >= 0) && (!fl.value || f.p.delegacion === fl.value); };
        t.n = PAG; pintarTabla(cont, 'lista');
        var n = todos.filter(t.filtro).length; cnt.textContent = plural(nf(n), 'deportista', 'deportistas') + (n === todos.length ? '' : ' con estos filtros');
      }
      [q, fd, fl].forEach(function (c) { c.addEventListener(c === q ? 'input' : 'change', aplicar); });
      aplicar();
    } };
  }

  /* Delegación */
  function banderaGrande(d) {
    if (d.tipo !== 'pais') return '<span class="lpx-ini lpx-ini--l" aria-hidden="true">' + esc(d.nombre.slice(0, 2).toUpperCase()) + '</span>';
    var b = OLC.bandera(d.pais, 160);
    return b ? '<img class="lpx-flag" src="' + esc(b.src) + '" srcset="' + esc(b.srcset) + '" width="144" height="96" alt="" onerror="this.remove()">' : '';
  }
  /* Países que el evento declara (data.paises) pero aún sin resultados: no entran al índice, tienen ficha mínima. */
  function delSinIndice(x) {
    return (x.data.paises || []).filter(function (p) { return !x.delegacion('pais-' + p.pais.toLowerCase()); })
      .map(function (p) { return { id: 'pais-' + p.pais.toLowerCase(), nombre: p.paisNombre, tipo: 'pais', pais: p.pais }; });
  }
  function delMinima(x, d) {
    var evs = OLC.eventos().filter(function (e) { var y = X.de(e.code); return y && (y.data.paises || []).some(function (p) { return p.pais === d.pais; }); });
    var body = cab({ kind: 'Delegación · País', titulo: esc(d.nombre), forma: 'flag', vis: banderaGrande(d), tags: [chip('Sin resultados todavía')],
      datos: [['Puesto', '—', 1], ['Medallas', '0', 1], ['Eventos', String(evs.length), 1]] }) +
      sec('Eventos donde aparece', chips(evs.map(function (e) { return a('#/eventos/' + encodeURIComponent(e.code), esc(e.nombre)); }))) +
      sec('Información', vacio('Aún no hay más información', ''));
    return { title: d.nombre, crumb: migas(x, [['Delegaciones', X.href.delegaciones(x.code)], [d.nombre]]), body: body };
  }
  V.delegaciones = function (x, r) {
    if (!r.id) return { redirect: X.href.delegaciones(x.code) };
    var d = x.delegacion(r.id);
    if (!d) {
      var sin = delSinIndice(x).filter(function (q) { return q.id === r.id; })[0];
      if (sin) return delMinima(x, sin);
    }
    if (!d) return noEncontrada('Delegación no encontrada', 'No encontramos esta delegación en ' + x.evento.nombre + '.', X.href.delegaciones(x.code), 'Ver todas las delegaciones');
    var TIPO = { pais: 'País', municipio: 'Municipio', departamento: 'Departamento', independiente: 'Independiente' };
    var porDep = d.tipo === 'pais' ? x.data.medallasDePais(d.pais) : [];
    var destacadas = [];
    d.deportistas.forEach(function (id) { var p = x.deportista(id); p.participaciones.forEach(function (q) { if (q.medalla) destacadas.push({ p: p, q: q }); }); });
    var orden = { Oro: 1, Plata: 2, Bronce: 3 };
    destacadas.sort(function (u, v) { return orden[u.q.medalla] - orden[v.q.medalla] || u.q.fecha.localeCompare(v.q.fecha); });
    var deps = d.deportistas.map(x.deportista);
    var bandera = banderaGrande(d);
    var body = cab({ kind: 'Delegación · ' + TIPO[d.tipo], titulo: esc(d.nombre), forma: 'flag', vis: bandera,
      tags: (d.pais === 'CO' ? ['<span class="lp-mtg">Nuestro país</span>'] : []).concat(d.pos ? [] : [chip('Sin medallas todavía')]),
      acts: [accion(X.href.deportistas(x.code, { delegacion: d.id }), 'Deportistas', ICO.lista)],
      datos: [['Puesto', d.pos ? d.pos + '.º' : '—', 1], ['Oro', String(d.medallas.oro), 1], ['Plata', String(d.medallas.plata), 1], ['Bronce', String(d.medallas.bronce), 1], ['Deportistas', nf(deps.length), 1]] }) +
      sec('Medallas por deporte', porDep.length ? tabla('pordep', { label: 'Medallas de ' + d.nombre + ' por deporte', cols: [{ title: 'Deporte', size: '3fr' }, { title: 'Oro', size: '1fr', align: 'end' }, { title: 'Plata', size: '1fr', align: 'end' }, { title: 'Bronce', size: '1fr', align: 'end' }, { title: 'Total', size: '1fr', align: 'end' }],
        rows: porDep.map(function (m) { var dp = x.deporte(m.deporte); return { cells: [dp ? depLink(dp) : esc(m.deporteNombre), String(m.oro), String(m.plata), String(m.bronce), String(m.total)] }; }) }) : vacio('Sin medallas por deporte', 'Esta delegación aún no tiene medallas.'), medLink(x)) +
      (destacadas.length ? sec('Resultados destacados', tabla('dest', { label: 'Medallistas de ' + d.nombre, n: 12, cols: [{ title: 'Medalla', size: '1fr' }, { title: 'Deportista', size: '2.4fr' }, { title: 'Prueba', size: '3fr' }, { title: 'Ronda', size: '1.6fr' }],
        rows: destacadas.map(function (m) { var pr = x.prueba(m.q.prueba); return { cells: [medalla(m.q.medalla), a(href('deportista', m.p.id), esc(m.p.nombre)), a(href('prueba', pr.id), esc(pr.nombre)) + ' ' + LPT().sexoTag(pr.sexo, pr.sexoNombre), a(href('ronda', m.q.ronda), esc(x.ronda(m.q.ronda).ronda))] }; }) })) : '') +
      sec('Deportistas', tabla('deps', { label: 'Deportistas de ' + d.nombre, n: 12, cols: [{ title: 'Deportista', size: '3fr' }, { title: 'Deportes', size: '3fr' }],
        rows: deps.map(function (p) { return { cells: [a(href('deportista', p.id), esc(p.nombre)), p.deportes.map(function (c) { var dp = x.deporte(c); return dp ? esc(dp.nombre) : ''; }).join(', ')], href: href('deportista', p.id) }; }), vacio: vacio('Sin deportistas', '') }),
        deps.length > 12 ? '<a class="lpx-all" href="' + esc(X.href.deportistas(x.code, { delegacion: d.id })) + '">Ver los ' + nf(deps.length) + ' deportistas</a>' : '');
    return { title: d.nombre, crumb: migas(x, [['Delegaciones', X.href.delegaciones(x.code)], [d.nombre]]), body: body };
  };
  function listaDelegaciones(x) {
    var rows = x.delegaciones().map(function (d) {
      return { cells: [d.pos ? String(d.pos) : '—', delLink(d), String(d.medallas.oro), String(d.medallas.plata), String(d.medallas.bronce), String(d.medallas.total), nf(d.deportistas.length)], href: href('delegacion', d.id) };
    }).concat(delSinIndice(x).map(function (d) { return { cells: ['—', delLink(d), '—', '—', '—', '—', '—'], href: href('delegacion', d.id) }; }));
    var body = cabLista('Delegaciones', plural(rows.length, 'delegación', 'delegaciones')) +
      tabla('dels', { label: 'Delegaciones', n: 100, cols: [{ title: 'Pos.', size: '.6fr' }, { title: 'Delegación', size: '3fr' }, { title: 'Oro', size: '1fr', align: 'end' }, { title: 'Plata', size: '1fr', align: 'end' }, { title: 'Bronce', size: '1fr', align: 'end' }, { title: 'Total', size: '1fr', align: 'end' }, { title: 'Deportistas', size: '1.4fr', align: 'end' }], rows: rows });
    return { title: 'Delegaciones', crumb: migas(x, [['Delegaciones']]), body: body };
  }

  /* Pestañas «Delegaciones» y «Deportistas» del evento (DC-004): mismo listado, pintado en #lp-panel. */
  function pestana(lista) {
    return { render: function (el, ctx) {
      var x = idx(ctx.event.code); if (!x) { el.innerHTML = ''; return; }
      tablas = {}; secN = 0;
      var v = lista(x, { params: ctx.params || {} });
      el.innerHTML = '<div class="lp-tab lpx-tab">' + v.body + '</div>';
      el.querySelectorAll('[data-tbl]').forEach(function (t) { pintarTabla(t, t.getAttribute('data-tbl')); });
      if (v.after) v.after(el);
    } };
  }
  window.Tabs = window.Tabs || {};
  window.Tabs['delegaciones'] = pestana(function (x) { return listaDelegaciones(x); });
  window.Tabs['deportistas'] = pestana(listaDeportistas);

  /* Escenario */
  V.escenarios = function (x, r) {
    var e = x.escenario(r.id);
    if (!e) return noEncontrada('Escenario no encontrado', 'No encontramos este escenario en ' + x.evento.nombre + '.', X.href.sede ? '#/eventos/' + encodeURIComponent(x.code) + '/sedes' : '#/eventos', 'Ver las sedes del evento');
    var s = x.sede(e.sede), rs = e.rondas.map(x.ronda).sort(function (u, v) { return (u.fecha + (u.hora || '')).localeCompare(v.fecha + (v.hora || '')) || u.id.localeCompare(v.id); });
    var deps = e.deportes.map(x.deporte).filter(Boolean).sort(function (u, v) { return u.nombre.localeCompare(v.nombre, 'es'); });
    var rows = rs.map(function (q) {
      var p = x.prueba(q.prueba);
      return { cells: [esc(OLC.fechaCorta(q.fecha)), esc(horaTxt(q)), a(href('prueba', p.id), esc(p.nombre)) + ' ' + LPT().sexoTag(p.sexo, p.sexoNombre), a(href('ronda', q.id), esc(q.ronda)), estado(q.estado)], href: href('ronda', q.id) };
    });
    var body = cab({ kind: 'Escenario', titulo: esc(e.nombre), forma: 'pin', vis: ICO.edificio,
      datos: (s && s.nombre !== e.nombre ? [['Sede', a(href('sede', s.id), esc(s.nombre))]] : []).concat([['Rondas', nf(rs.length)], ['Días con competencia', String(e.dias.length)], ['Deportes', String(deps.length)]]) }) +
      sec('Programa', tabla('prog', { label: 'Programa de ' + e.nombre, cols: [{ title: 'Fecha', size: '1fr' }, { title: 'Hora', size: '1fr' }, { title: 'Prueba', size: '3fr' }, { title: 'Ronda', size: '1.6fr' }, { title: 'Estado', size: '1.4fr' }], rows: rows })) +
      sec('Deportes en este escenario', chips(deps.map(function (d) { return depLink(d); })));
    return { title: e.nombre, crumb: migas(x, [['Sedes', '#/eventos/' + encodeURIComponent(x.code) + '/sedes']].concat(s && s.nombre !== e.nombre ? [[s.nombre, href('sede', s.id)]] : []).concat([[e.nombre]])), body: body };
  };

  /* Sede */
  V.sedes = function (x, r) {
    if (!r.id) return listaSedes(x);
    var s = x.sede(r.id);
    if (!s) return noEncontrada('Sede no encontrada', 'No encontramos esta sede en ' + x.evento.nombre + '.', '#/eventos/' + encodeURIComponent(x.code) + '/sedes', 'Ver las sedes del evento');
    var es = s.escenarios.map(x.escenario), deps = s.deportes.map(x.deporte).filter(Boolean).sort(function (u, v) { return u.nombre.localeCompare(v.nombre, 'es'); });
    var c = X.ciudad(x.ciudad);
    var body = cab({ kind: 'Sede', titulo: esc(s.nombre), forma: 'pin', vis: ICO.pin,
      datos: [['Ciudad', c ? a(X.href.ciudad(c.id), esc(c.nombre)) : 'Por confirmar'], ['Escenarios', String(es.length)], ['Deportes', String(deps.length)], ['Rondas', nf(es.reduce(function (n, e) { return n + e.rondas.length; }, 0))], ['Ubicación', 'Por confirmar']] }) +
      sec('Escenarios', tabla('esc', { label: 'Escenarios de ' + s.nombre, cols: [{ title: 'Escenario', size: '3fr' }, { title: 'Rondas', size: '1fr', align: 'end' }, { title: 'Días', size: '1fr', align: 'end' }], rows: es.map(function (e) { return { cells: [a(href('escenario', e.id), esc(e.nombre)), nf(e.rondas.length), String(e.dias.length)], href: href('escenario', e.id) }; }) })) +
      sec('Deportes', chips(deps.map(depLink)));
    return { title: s.nombre, crumb: migas(x, [['Sedes', '#/eventos/' + encodeURIComponent(x.code) + '/sedes'], [s.nombre]]), body: body };
  };
  function listaSedes(x) {
    var rows = x.sedes().map(function (s) { var c = X.ciudad(x.ciudad); return { cells: [a(href('sede', s.id), esc(s.nombre)), String(s.escenarios.length), String(s.deportes.length)], href: href('sede', s.id) }; });
    var body = cabLista('Sedes', plural(rows.length, 'sede', 'sedes'), true) +
      tabla('sedes', { label: 'Sedes', cols: [{ title: 'Sede', size: '3fr' }, { title: 'Escenarios', size: '1fr', align: 'end' }, { title: 'Deportes', size: '1fr', align: 'end' }], rows: rows, vacio: vacio('Sin sedes', 'Este evento aún no tiene sedes registradas.') });
    return { title: 'Sedes', crumb: migas(x, [['Sedes']]), body: body };
  }

  /* Ciudad (transversal a los eventos) */
  V.ciudades = function (_x, r) {
    var c = X.ciudad(r.id);
    if (!c) return noEncontrada('Ciudad no encontrada', 'No encontramos esta ciudad.', '#/eventos', 'Volver a eventos');
    var evs = OLC.eventos().filter(function (e) { return c.eventos.indexOf(e.code) >= 0; });
    var rows = evs.map(function (e) {
      var x = X.de(e.code), sedes = x.sedes().map(function (s) { return a(href('sede', s.id, e.code), esc(s.nombre)); }).join(' · ');
      return { cells: [a('#/eventos/' + encodeURIComponent(e.code), esc(e.nombre)), esc(OLC.fechaCorta(e.inicio) + ' – ' + OLC.fechaCorta(e.fin)), esc(e.estado), sedes || '—'], href: '#/eventos/' + encodeURIComponent(e.code) };
    });
    var body = cab({ kind: 'Ciudad', titulo: esc(c.nombre), forma: 'pin', vis: ICO.pin, tags: c.pais ? [chip(c.pais)] : [],
      datos: [['País', esc(c.pais || '—')], ['Eventos', String(evs.length), 1]] }) +
      sec('Eventos en la ciudad', tabla('evs', { label: 'Eventos en ' + c.nombre, cols: [{ title: 'Evento', size: '3fr' }, { title: 'Fechas', size: '2fr' }, { title: 'Estado', size: '1.4fr' }, { title: 'Sedes', size: '3fr' }], rows: rows }));
    return { title: c.nombre, crumb: [['Eventos', '#/eventos'], [c.nombre]], body: body };
  };

  /* ── Punto de entrada: lo llama landing/app.js ── */
  window.Fichas = {
    view: function (r) {
      LPX.code = r.code;
      var x = r.tipo === 'ciudades' ? null : idx(r.code);
      if (r.tipo !== 'ciudades' && !x) return { title: 'Evento no encontrado', html: wrap(noEncontrada('Evento no encontrado', 'Puede que el enlace esté incompleto o que el evento ya no esté disponible.')), after: afterFicha(noEncontrada('', '')) };
      tablas = {}; secN = 0;
      var v = (V[r.tipo] || function () { return noEncontrada('Ficha no encontrada', '', '#/eventos'); })(x, r);
      if (v.redirect) return { redirect: v.redirect };
      return { title: v.title, html: wrap(v), after: afterFicha(v) };
    }
  };
  /* «Volver» regresa a la página de la que se venía (app.js); sin historial previo cae al padre de las migas. */
  function wrap(v) {
    var c = v.crumb || [], up = c.length > 1 ? c[c.length - 2][1] : '';
    return '<div class="lp-crumb"><div class="lp-wrap"><nwt-breadcrumb id="lpx-bc" aria-label="Migas de pan"></nwt-breadcrumb></div></div>' +
      '<div class="lp-wrap lpx-page">' + (up ? '<a class="lp-volver" href="' + esc(up) + '" data-volver>← Volver</a>' : '') + v.body + '</div>';
  }
  function afterFicha(v) {
    return function () {
      var app = document.getElementById('app'), bc = document.getElementById('lpx-bc');
      /* La ficha ya se nombra en el h1: las migas terminan en el padre. */
      var cr = (v.crumb || []).length > 1 ? v.crumb.slice(0, -1) : (v.crumb || []);
      var items = cr.map(function (c) { return c[1] ? { label: c[0], route: c[1] } : { label: c[0], active: true }; });
      /* DC-256: con scroll (.is-stuck) las migas suman la ficha como destino final; app.js alterna entre las dos listas. */
      var fin = (v.crumb || []).length > 1 ? v.crumb[v.crumb.length - 1] : null;
      var largo = fin ? items.concat([{ label: fin[0], active: true }]) : items;
      if (bc) {
        bc._lpItems = { corto: items, largo: largo };
        customElements.whenDefined('nwt-breadcrumb').then(function () { bc.items = bc.closest('.lp-crumb').classList.contains('is-stuck') ? largo : items; });
      }
      app.querySelectorAll('[data-tbl]').forEach(function (el) { if (!el.getAttribute('data-listo')) { el.setAttribute('data-listo', '1'); pintarTabla(el, el.getAttribute('data-tbl')); } });
      if (v.after) v.after(app);
      var h = document.getElementById('lpx-h'); if (h) h.focus({ preventScroll: true });
    };
  }
})();
