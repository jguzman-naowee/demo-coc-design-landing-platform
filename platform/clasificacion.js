/* Clasificación y criterio «Olímpico» de la plataforma (window.PlatClasif), sobre COC_PRIO.
   Los deportistas de resultados no traen el id de metodólogos: la clasificación es MUESTRA, no pasa a prod.
   Sin priorizacion.js (roles.html) el módulo no se crea y los consumidores se apagan. */
(function () {
  'use strict';
  var P = window.COC_PRIO; if (!P) return;
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var norm = function (s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); };
  function whenDefined(tag, fn) { if (window.customElements) customElements.whenDefined(tag).then(fn); }

  /* Comité y Admin (consulta) la ven; Dirección COC aún no es un rol de la demo: al existir se suma aquí y en ningún otro sitio. */
  var ROL = (window.MED_ROLES || {}).rol || 'comite';
  var VE = ROL === 'comite' || ROL === 'admin';

  /* El dato real trae la modalidad pegada al deporte y en mayúscula («Ciclismo Ruta»); se parte con la lista del COC.
     Es el mismo criterio de Medallería: en minúscula es parte del nombre («Fútbol sala» no es Fútbol). */
  var BASES = Object.keys(P.deportes).sort(function (a, b) { return b.length - a.length; });
  function partir(nombre) {
    var n = norm(nombre);
    for (var i = 0; i < BASES.length; i++) {
      var b = norm(BASES[i]), sig = String(nombre).charAt(b.length + 1);
      if (n === b || (n.indexOf(b + ' ') === 0 && sig !== sig.toLowerCase())) return { deporte: BASES[i], modalidad: String(nombre).slice(b.length).trim(), olimpico: P.esOlimpico(BASES[i]) };
    }
    return { deporte: nombre, modalidad: '', olimpico: false };
  }
  function esOlimpico(nombre) { return partir(nombre).olimpico; }
  function pasaOlimpico(filtro, nombreDeporte) { return !filtro || filtro === 'todos' || (filtro === 'si') === esOlimpico(nombreDeporte); }

  /* Muestra determinista: ~40 % de los colombianos de un deporte con clasificados reciben categoría, repartida según los
     conteos del consolidado. Una marca real de COC_PRIO (clave «pl:<nombre>») manda sobre la muestra. */
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function clasificacionDe(nombre, deporteNombre) {
    if (!VE || !nombre || String(nombre).indexOf('(') >= 0) return null;
    var real = P.marca('pl:' + norm(nombre)); if (real) return real;
    var base = partir(deporteNombre).deporte, d = P.deportes[base]; if (!d) return null;
    var tot = P.categorias.reduce(function (a, c) { return a + (d[c.id] || 0); }, 0); if (!tot) return null;
    var h = hash(norm(nombre) + '|' + base); if (h % 100 >= 40) return null;
    var pos = (h >>> 8) % tot;
    for (var i = 0; i < P.categorias.length; i++) { var c = P.categorias[i]; pos -= d[c.id] || 0; if (pos < 0) return c.id; }
    return null;
  }
  function cat(id) { return P.categorias.filter(function (c) { return c.id === id; })[0] || null; }
  function pasaClasif(filtro, id) { return !filtro || (filtro === 'sin' ? !id : id === filtro); }

  /* Etiqueta sutil (nwt-badge quiet); vacía si el rol no la ve o el deportista no tiene categoría. */
  function etiqueta(id, tam) {
    var c = VE && id && cat(id); if (!c) return '';
    return '<span class="plc" title="Clasificación de muestra: no pasa a prod"><nwt-badge nwt-theme="' + esc(c.tema || 'neutral') + '" nwt-variant="quiet" nwt-size="' + (tam || 'small') + '">' + esc(c.nombre) + '</nwt-badge></span>';
  }
  function etiquetaDe(nombre, deporteNombre, tam) { return VE ? etiqueta(clasificacionDe(nombre, deporteNombre), tam) : ''; }
  function nota() { return VE ? '<p class="plc__nota">Clasificación de muestra: se asigna por deporte y no pasa a producción.</p>' : ''; }

  /* Selector «Todos / Olímpico / No olímpico»: host es un <nwt-tag-group> ya en el DOM. */
  var ITEMS_OLIM = [{ id: 'todos', label: 'Todos', value: 'todos' }, { id: 'si', label: 'Olímpico', value: 'si' }, { id: 'no', label: 'No olímpico', value: 'no' }];
  function olimpicoHtml(cls) { return '<nwt-tag-group class="plc-olim' + (cls ? ' ' + cls : '') + '" nwt-size="medium" aria-label="Filtrar por deporte olímpico"></nwt-tag-group>'; }
  function iniciarOlimpico(host, valor, alCambiar, conFoco) {
    if (!host) return;
    whenDefined('nwt-tag-group', function () {
      host.items = ITEMS_OLIM; host.value = valor || 'todos';
      host.addEventListener('nwtChange', function (e) { var v = e.detail; if (v && v !== (valor || 'todos')) { valor = v; alCambiar(v === 'todos' ? '' : v); } });
      if (conFoco) setTimeout(function () { var b = host.querySelector('.nwt-tag-group__tag--active') || host.querySelector('.nwt-tag-group__tag'); if (b) b.focus({ preventScroll: true }); }, 60);
    });
  }

  /* Filtro «Clasificación»: un nwt-select con las 4 categorías de COC_PRIO y «Sin clasificar». Solo existe para quien la ve. */
  function clasifHtml(cls) { return VE ? '<nwt-select class="plc-clasif' + (cls ? ' ' + cls : '') + '" nwt-size="medium"></nwt-select>' : ''; }
  function iniciarClasif(host, valor, alCambiar) {
    if (!host) return;
    whenDefined('nwt-select', function () {
      host.label = 'Clasificación'; host.value = valor || '';
      host.options = [{ key: '', label: 'Todas las clasificaciones', value: '' }].concat(P.categorias.map(function (c) { return { key: c.id, label: c.nombre, value: c.id }; }), [{ key: 'sin', label: 'Sin clasificar', value: 'sin' }]);
      host.value = valor || '';
      host.addEventListener('nwtChange', function (e) { var v = e.detail || ''; if (v !== (valor || '')) { valor = v; alCambiar(v); } });
    });
  }

  /* Etiqueta del deporte (Prioritario / Estratégico / En desarrollo), provisional y sutil. Sin deporte en la lista
     del COC no hay dato y no se pinta nada: «En desarrollo» sería inventar. Un solo sitio para decidir quién la ve. */
  var VE_ETIQUETA_DEPORTE = true;
  /* Etiqueta «Olímpico» del deporte (requerimiento 4 de Vanessa Angulo): sale en TODO lugar donde se muestre el deporte,
     junto a la de prioridad. Sale de la lista provisional de deportes olímpicos; un sitio solo para decidirlo. */
  function olimpicoBadge(nombre, tam) {
    if (!partir(nombre).olimpico) return '';
    return '<span class="plc-dep plc-olimpico" title="Deporte olímpico (lista provisional)">Olímpico</span>';
  }
  function etiquetaDeporte(nombre, tam) {
    var base = partir(nombre).deporte;
    var olim = olimpicoBadge(nombre, tam);
    if (!VE_ETIQUETA_DEPORTE || !P.deportes[base]) return olim;
    var e = P.etiquetaDeporte(base);
    return olim + '<nwt-badge class="plc-dep" title="Etiqueta provisional del deporte: no pasa a prod" nwt-theme="' + esc(e.tema) + '" nwt-variant="quiet" nwt-size="' + (tam || 'small') + '">' + esc(e.texto) + '</nwt-badge>';
  }

  /* Criterio PROVISIONAL de «evento olímpico»: más de la mitad de sus deportes (por nombre base, sin modalidades) lo son.
     Los deportes fuera de la lista del COC cuentan como no olímpicos. Vive solo aquí. */
  var UMBRAL_OLIMPICO = 0.5;
  var REGLA_OLIMPICO = 'Criterio provisional: un evento es olímpico si más de la mitad de sus deportes lo son.';
  var _evOlim = {};
  function eventoOlimpico(code) {
    if (code in _evOlim) return _evOlim[code];
    var d = null, bases = {}, n = 0, o = 0;
    try { d = window.OLC && OLC.datosDe(code); } catch (e) { d = null; }
    ((d && d.deportes) || []).forEach(function (x) { var p = partir(x.nombre); if (!bases[p.deporte]) { bases[p.deporte] = 1; n++; if (p.olimpico) o++; } });
    return (_evOlim[code] = { si: n > 0 && o / n > UMBRAL_OLIMPICO, olimpicos: o, total: n });
  }

  window.PlatClasif = {
    ve: VE, etiquetaDeporte: etiquetaDeporte, eventoOlimpico: eventoOlimpico, reglaOlimpico: REGLA_OLIMPICO, partir: partir, esOlimpico: esOlimpico, pasaOlimpico: pasaOlimpico,
    clasificacionDe: clasificacionDe, pasaClasif: pasaClasif, etiqueta: etiqueta, etiquetaDe: etiquetaDe, nota: nota,
    olimpicoHtml: olimpicoHtml, iniciarOlimpico: iniciarOlimpico, clasifHtml: clasifHtml, iniciarClasif: iniciarClasif
  };
})();
