/* Landing · pestaña «Sedes» (DC-211): antes vivía al pie de Deportes. */
(function () {
  'use strict';
  window.Tabs = window.Tabs || {};
  window.Tabs['sedes'] = {
    render: function (el, ctx) {
      var L = window.LPT, esc = L.esc, data = ctx.data;
      var sedes = data.evento.sedes || [], dx = data.deportes;
      var cada = sedes.map(function (s) { return dx.filter(function (d) { return d.escenario === s; }).map(function (d) { return d.nombre; }); });
      /* Sin escenario por deporte en el fixture: se reparten para que ninguna tarjeta quede vacía. */
      if (sedes.length && !cada.some(function (a) { return a.length; })) {
        cada = sedes.map(function () { return []; });
        dx.forEach(function (d, i) { cada[i % sedes.length].push(d.nombre); });
      }
      var x = window.OLCX && window.OLCX.de(data.evento.code), idx = x ? x.sedes() : [];
      var nombre = function (s) {
        var m = idx.filter(function (o) { return o.nombre === s; })[0];
        return m ? '<a class="lpx" href="' + esc(window.OLCX.href.sede(data.evento.code, m.id)) + '">' + esc(s) + '</a>' : esc(s);
      };
      var h = '<div class="lp-tab lp-sedes-tab"><section class="lp-sedes" aria-labelledby="lp-sd-h"><h2 id="lp-sd-h">Sedes</h2><ul class="lp-sd-g">';
      sedes.forEach(function (s, i) {
        var n = cada[i];
        h += '<li class="lp-sd"><div class="lp-sd-ph" role="img" aria-label="Foto de la sede: ' + esc(s) + '">Foto de la sede</div><div class="lp-sd-b"><b>' + L.svg('pin') + nombre(s) + '</b>' +
          '<span class="lp-sd-d">' + (n.length ? (n.length > 4 ? n.slice(0, 4).join(', ') + ' y ' + (n.length - 4) + ' más' : n.join(', ')) : 'Sede del evento') + '</span></div></li>';
      });
      el.innerHTML = h + '</ul></section></div>';
    }
  };
})();
