/* Ayudante de tablas sobre <nwt-datatable> (Stencil real): columnas + filas → HTML, más orden, fila navegable,
   vacío y accesibilidad. El look vive en shared/datatable.css (clase .nw-dt). */
(function () {
  'use strict';
  if (window.NwDatatable) return;
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var ARIA = { asc: 'ascending', desc: 'descending', none: 'none' };
  var ICON = { asc: 'arrow-up', desc: 'arrow-down', none: 'sort' };
  var JUSTIFY = { start: 'flex-start', center: 'center', end: 'flex-end' };

  // El bundle vendorizado aún no trae `size` ni `sortKey` en title/cell: el ancho va por variable CSS
  // con la misma gramática (fr, px/rem, %). Al sincronizar el motor, este es el único punto a cambiar.
  function flex(size) {
    var v = String(size || '').trim(), m = /^([\d.]+)fr$/.exec(v);
    if (!v) return '1 1 0';
    if (m) return m[1] + ' 1 0';
    if (/%$/.test(v)) return '0 1 ' + v;
    return '0 0 ' + v;
  }
  function estilo(col) {
    var s = '--nw-dt-flex:' + flex(col.size) + ';';
    if (col.align && JUSTIFY[col.align]) s += '--naotech-datatable-justify-content:' + JUSTIFY[col.align] + ';text-align:' + (col.align === 'end' ? 'right' : col.align) + ';';
    return ' style="' + s + '"';
  }
  function clase(c) { return c ? ' class="' + esc(c) + '"' : ''; }

  // sort: { dir: 'asc'|'desc'|'none', attrs: 'data-…' } — los atributos propios conservan los listeners de cada pestaña.
  function titulo(col) {
    var s = col.sort, txt = esc(col.title);
    if (!s) return '<nwt-datatable-title' + clase(col.className) + estilo(col) + '>' + txt + '</nwt-datatable-title>';
    var dir = ARIA[s.dir] ? s.dir : 'none';
    return '<nwt-datatable-title' + clase(col.className) + estilo(col) + ' aria-sort="' + ARIA[dir] + '">' +
      '<button type="button" class="nw-dt__sort' + (dir !== 'none' ? ' is-on' : '') + '" ' + (s.attrs || '') + '><span>' + txt + '</span>' +
      '<nwt-icon class="nw-dt__sort-ic" value="' + ICON[dir] + '" aria-hidden="true"></nwt-icon></button></nwt-datatable-title>';
  }

  function celda(col, i, html) {
    // La etiqueta solo se ve en el modo compacto (sin cabecera), para que cada dato conserve su columna.
    var lbl = i > 0 && col.title && col.compactLabel !== false ? '<span class="nw-dt__lbl">' + esc(col.title) + '</span>' : '';
    return '<nwt-datatable-cell' + clase(col.className) + estilo(col) + '>' + lbl + (html == null ? '' : html) + '</nwt-datatable-cell>';
  }

  // row: { cells: [html], href?, theme?, className?, attrs? } o { group: html } (subencabezado de grupo).
  function fila(cols, row, chev) {
    if (row.group != null) return '<nwt-datatable-subheader><nwt-datatable-cell style="--nw-dt-flex:1 1 100%">' + row.group + '</nwt-datatable-cell></nwt-datatable-subheader>';
    var h = '<nwt-datatable-record' + clase(row.className) + (row.theme ? ' nwt-theme="' + esc(row.theme) + '"' : '') + (row.href ? ' data-dt-href="' + esc(row.href) + '"' : '') + (row.attrs ? ' ' + row.attrs : '') + '>' +
      cols.map(function (c, i) { return celda(c, i, row.cells[i]); }).join('');
    // Chevron decorativo: el enlace del nombre sigue siendo el único tope de tabulación de la fila.
    if (chev) h += '<nwt-datatable-cell control aria-hidden="true">' + (row.href ? '<nwt-icon class="nw-dt__chev" value="chevron-right"></nwt-icon>' : '') + '</nwt-datatable-cell>';
    return h + '</nwt-datatable-record>';
  }

  // cfg: { columns, rows, label, className?, testid?, empty?, header? }. Sin filas devuelve `empty` (cada pestaña
  // conserva su copy); header:false omite la cabecera (tablas clave/valor) y el SDK oculta el <thead>.
  function html(cfg) {
    var cols = cfg.columns || [], rows = cfg.rows || [];
    if (!rows.length) return cfg.empty || '';
    var chev = rows.some(function (r) { return r.href; });
    return '<nwt-datatable class="nw-dt' + (cfg.className ? ' ' + esc(cfg.className) : '') + '"' + (cfg.label ? ' data-dt-label="' + esc(cfg.label) + '"' : '') + (cfg.testid ? ' data-testid="' + esc(cfg.testid) + '"' : '') + '>' +
      (cfg.header === false ? '' : '<nwt-datatable-header slot="header">' + cols.map(titulo).join('') + (chev ? '<nwt-datatable-title control aria-hidden="true"></nwt-datatable-title>' : '') + '</nwt-datatable-header>') +
      rows.map(function (r) { return fila(cols, r, chev); }).join('') + '</nwt-datatable>';
  }

  function alClic(e) {
    var rec = e.target.closest && e.target.closest('.nw-dt nwt-datatable-record[data-dt-href]');
    if (!rec || e.target.closest('a,button,input,select,label,summary')) return;
    var a = rec.querySelector('a[href]');
    if (a) a.click(); else location.href = rec.getAttribute('data-dt-href');
  }

  // Llamar justo después del innerHTML. Stencil reubica los hijos al hidratar y eso bota el foco:
  // se recuerda el último foco dentro de `root` y se devuelve; además se nombra la <table> interna.
  function mount(root) {
    if (!root || !window.customElements) return Promise.resolve();
    if (!root.__nwDtClic) { root.__nwDtClic = true; root.addEventListener('click', alClic); }
    var foco = null, onFoco = function (e) { foco = e.target; };
    root.addEventListener('focusin', onFoco);
    return customElements.whenDefined('nwt-datatable').then(function () {
      var hosts = [].slice.call(root.querySelectorAll('nwt-datatable.nw-dt'));
      return Promise.all(hosts.map(function (h) { return h.componentOnReady ? h.componentOnReady() : null; })).then(function () {
        hosts.forEach(function (h) { var t = h.querySelector('table'), l = h.getAttribute('data-dt-label'); if (t && l) t.setAttribute('aria-label', l); });
        root.removeEventListener('focusin', onFoco);
        if (foco && foco.isConnected && document.activeElement !== foco) foco.focus({ preventScroll: true });
      });
    });
  }

  window.NwDatatable = { html: html, mount: mount, esc: esc };
})();
