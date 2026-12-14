/* Registros de MUESTRA compartidos entre la app/web de metodólogos y la plataforma (localStorage, mismo origen).
   No pasan a producción. API: COC_REG.marcas(depId), agregarMarca, enfrentamientos(evId), guardarEnfrentamiento, chequeos(), agregarChequeo. */
(function () {
  var K = { marcas: 'coc:reg:marcas:v1', enf: 'coc:reg:enfrentamientos:v1', chq: 'coc:reg:chequeos:v1' };
  function leer(k, base) { try { return JSON.parse(localStorage.getItem(k)) || base; } catch (e) { return base; } }
  function guardar(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} document.dispatchEvent(new CustomEvent('coc-reg-cambio')); }
  function id() { return 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); }
  /* Correspondencia de MUESTRA entre los eventos de metodólogos (e1..e5) y los de la plataforma, que no comparten ids. */
  var MAPA_EV = { e1: 'jja-2026', e2: 'intercolegiados-2026', e3: 'copa-coc-cali-2026', e4: 'judo-suram-2026', e5: 'natacion-nacional-2026' };
  function conCodigo(r) { if (r && r.evento && !r.eventoCodigo) r.eventoCodigo = MAPA_EV[r.evento] || r.evento; return r; }
  window.COC_REG = {
    codigoEvento: function (ev) { return MAPA_EV[ev] || ev; },
    /* Marca: { dep, prueba, marca, unidad, tipo: 'oficial'|'no-oficial', pos, nota, evento, fecha, origen: 'app'|'web'|'chequeo' } */
    marcas: function (dep) { var t = leer(K.marcas, []); return dep ? t.filter(function (m) { return m.dep === dep; }) : t; },
    agregarMarca: function (m) { var t = leer(K.marcas, []); m = conCodigo(Object.assign({ id: id(), creado: new Date().toISOString() }, m)); t.unshift(m); guardar(K.marcas, t); return m; },
    /* Enfrentamiento: { evento, deporte, a, b, marcadorA, marcadorB, ganador, origen, creado } */
    enfrentamientos: function (ev) { var t = leer(K.enf, []); return ev ? t.filter(function (e) { return e.evento === ev || e.eventoCodigo === ev; }) : t; },
    guardarEnfrentamiento: function (e) { var t = leer(K.enf, []).filter(function (x) { return x.id !== e.id; }); e = conCodigo(Object.assign({ id: id(), creado: new Date().toISOString() }, e)); t.unshift(e); guardar(K.enf, t); return e; },
    /* Chequeo / competencia no oficial: { nombre, tipo: 'chequeo'|'competencia', fecha, deporte, deportistas: [ids], lugar, observaciones } */
    chequeos: function () { return leer(K.chq, []); },
    agregarChequeo: function (c) { var t = leer(K.chq, []); c = Object.assign({ id: id(), creado: new Date().toISOString(), noOficial: true }, c); t.unshift(c); guardar(K.chq, t); return c; }
  };
})();
