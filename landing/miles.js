/* DC-230: los miles van con coma en todo el landing («5,000 m», «K1 1,000m»).
   Se normaliza el dato al cargar y no en cada vista; los slugs no cambian (coma y espacio dan «-»). */
(function () {
  var R = window.OLC_REAL; if (!R) return;
  function miles(s) {
    return s.replace(/\b(\d{1,3})[   ](?=\d{3}\b)/g, '$1,')
      .replace(/\b(\d{1,3})(\d{3})(?=\s?m\b)/g, '$1,$2');
  }
  function walk(o) {
    if (Array.isArray(o)) { for (var i = 0; i < o.length; i++) o[i] = typeof o[i] === 'string' ? miles(o[i]) : walk(o[i]); return o; }
    if (!o || typeof o !== 'object') return o;
    Object.keys(o).forEach(function (k) {
      var v = o[k], k2 = miles(k);
      v = typeof v === 'string' ? miles(v) : walk(v);
      if (k2 !== k) delete o[k];
      o[k2] = v;
    });
    return o;
  }
  walk(R);
})();
