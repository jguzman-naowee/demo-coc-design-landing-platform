/* Componente: «Por deporte» de la nominal. Solo deportes y pruebas con Colombia: sin faltantes, sin «N de M». */
(function () {
  var C = window.NWIN, esc = C.esc, num = C.num, card = C.card, vacio = C.vacio, por = C.por;
  var ORD = { dep: 'Deporte', ath: 'Deportistas', ins: 'Participaciones', cob: 'Pruebas' };
  var DIR = { dep: 'asc', ath: 'desc', ins: 'desc', cob: 'desc' };

  function fila(s) {
    var nota = s.conj ? (s.ins === 1 ? '1 equipo' : s.ins + ' equipos') : s.eq ? s.eq + ' de equipo' : '';
    return { cells: [
      '<span class="nwtab-in-d__n">' + esc(s.nombre) + '</span>' + (window.PlatClasif ? PlatClasif.etiquetaDeporte(s.nombre) : ''),
      s.conj ? '<span class="nwtab-in-d__a is-na" aria-label="No aplica">—</span>' : '<b class="nwtab-in-d__a">' + num(s.athN) + '</b>',
      '<div class="nwtab-in-d__i"><b>' + num(s.ins) + '</b>' + (nota ? '<small>' + nota + '</small>' : '') + '</div>',
      '<b>' + num(s.pc) + '</b>'
    ] };
  }

  /* Grupo = subencabezado del datatable; la paridad de la zebra no lo cuenta (nth-of-type). */
  function grupo(nombre, nota, arr) {
    return arr.length ? [{ group: '<span class="nwtab-in-d__gr">' + nombre + ' <span>' + arr.length + (arr.length === 1 ? ' deporte' : ' deportes') + nota + '</span></span>' }].concat(arr.map(fila)) : [];
  }

  function porDeporte(c, ui) {
    var tit = por(c, { pasado: '¿En qué deportes y pruebas participó Colombia?', presente: '¿En qué deportes y pruebas participa Colombia?', futuro: '¿En qué deportes y pruebas participará Colombia?' });
    var paras = ['Deportes y pruebas con deportistas de Colombia.', 'Deportistas no se suma: una misma persona puede competir en varios deportes (son ' + num(c.deportistas) + ' distintas).'];
    var con = c.deps;
    if (!con.length) return card('dep', tit, paras, vacio('Todavía no hay deportistas en la nominal', 'La tabla aparece cuando haya deportistas de Colombia en algún deporte.'), '', 'nwtab-in-card--dep');

    var k = ORD[ui.orden] ? ui.orden : 'ins', d = ui.ordenD === 'asc' || ui.ordenD === 'desc' ? ui.ordenD : DIR[k];
    var flip = d === DIR[k] ? 1 : -1;
    var cmp = {
      dep: function (a, b) { return a.nombre.localeCompare(b.nombre, 'es'); },
      ath: function (a, b) { return b.athN - a.athN; },
      ins: function (a, b) { return b.ins - a.ins; },
      cob: function (a, b) { return b.pc - a.pc; }
    }[k];
    var orden = function (arr) { return arr.slice().sort(function (a, b) { return flip * cmp(a, b) || a.nombre.localeCompare(b.nombre, 'es'); }); };

    var tools = '<div class="nwtab-in-dtools"><div class="nwtab-in-dsum"><strong>' + num(con.length) + '</strong> deportes · <strong>' + num(c.pruebasCol) + '</strong> pruebas</div></div>';

    /* data-in-orden y data-k los cablea inscripciones.js (orden y foco). */
    var col = function (key, size, align) {
      return { title: ORD[key], size: size, align: align, sort: { dir: k === key ? d : 'none', attrs: 'data-k="in-orden-' + key + '" data-in-orden="' + key + '"' } };
    };
    var cuerpo = tools + window.NwDatatable.html({
      className: 'nwtab-in-d', label: 'Deportistas, participaciones y pruebas de Colombia en cada deporte',
      columns: [col('dep', '2fr'), col('ath', '120px', 'center'), col('ins', '140px', 'center'), col('cob', '120px', 'center')],
      rows: grupo('Deportes individuales', '', orden(con.filter(function (s) { return !s.conj; })))
        .concat(grupo('Deportes de conjunto', ' · participan equipos, no deportistas', orden(con.filter(function (s) { return s.conj; }))))
    });
    return card('dep', tit, paras, cuerpo, '', 'nwtab-in-card--dep');
  }
  C.deportes = porDeporte;
})();
