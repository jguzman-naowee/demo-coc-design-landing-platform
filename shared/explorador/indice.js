/* Índice del explorador (window.OLCX): entidades, ids y relaciones de un evento, derivados de window.OLC.
   Solo lectura: no modifica OLC ni el modelo real. Se carga después de shared/data.js; los ids de supuesto se documentan en marco/proyectos/landing/docs/supuestos/. */
(function () {
  'use strict';
  if (window.OLCX) return;
  var OLC = window.OLC;
  var REAL = 'suramericanos-sante-fe-2026';

  function slug(s) {
    return String(s == null ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
      .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'x';
  }
  function hash(s) { var n = 0; for (var i = 0; i < s.length; i++) n = (n * 31 + s.charCodeAt(i)) >>> 0; return n; }
  function ordenMedallas(a, b) { return b.oro - a.oro || b.plata - a.plata || b.bronce - a.bronce; }
  function vacioMed() { return { oro: 0, plata: 0, bronce: 0, total: 0 }; }
  function sumar(m, metal) { var k = String(metal).toLowerCase(); if (m[k] != null) { m[k]++; m.total++; } }

  /* Escenarios del evento real: ilustrativos (supuesto esc-real), por deporte → [escenario, sede]. */
  var SEDES_REAL = {
    norte: 'Parque Deportivo Norte', acua: 'Centro Acuático', poli: 'Polideportivo Central', campo: 'Club de Campo', cost: 'Parque Urbano Costanera'
  };
  var ESC_REAL = {
    ATL: ['Pista de Atletismo', 'norte'], FUT: ['Estadio de Fútbol', 'norte'], RUG: ['Cancha de Rugby', 'norte'], HOC: ['Cancha de Hockey', 'norte'],
    SOF: ['Diamante de Softbol', 'norte'], PEN_MOD: ['Cancha de Pentatlón', 'norte'],
    NAT: ['Piscina Olímpica', 'acua'], SWA: ['Piscina Olímpica', 'acua'], DIV: ['Fosa de Clavados', 'acua'], POL_ACU: ['Piscina Olímpica', 'acua'],
    AGU_ABI: ['Pista Náutica', 'acua'], REM: ['Pista Náutica', 'acua'], RCB: ['Pista Náutica', 'acua'], CSP: ['Pista Náutica', 'acua'],
    CSL: ['Canal de Slalom', 'acua'], ESQ_NAU: ['Pista Náutica', 'acua'], SUP: ['Pista Náutica', 'acua'], VEL: ['Pista Náutica', 'acua'], TRI: ['Circuito de Triatlón', 'acua'],
    BOX: ['Coliseo de Combate', 'poli'], JUD: ['Coliseo de Combate', 'poli'], KAR: ['Coliseo de Combate', 'poli'], LUC: ['Coliseo de Combate', 'poli'],
    TAE: ['Coliseo de Combate', 'poli'], ESG: ['Sala de Esgrima', 'poli'], BALM: ['Coliseo Multideportivo', 'poli'], VVO: ['Coliseo Multideportivo', 'poli'],
    GAR: ['Coliseo de Gimnasia', 'poli'], GRY: ['Coliseo de Gimnasia', 'poli'], GTR: ['Coliseo de Gimnasia', 'poli'], BAD: ['Coliseo Multideportivo', 'poli'],
    TEN_MES: ['Coliseo Multideportivo', 'poli'], LEV_PES: ['Sala de Pesas', 'poli'], BOW: ['Bolera', 'poli'], BOU: ['Cancha de Bochas', 'poli'], ESPORTS: ['Arena Esports', 'poli'],
    TEN: ['Club de Raqueta', 'campo'], PAD: ['Club de Raqueta', 'campo'], SQU: ['Club de Raqueta', 'campo'], RAQ: ['Club de Raqueta', 'campo'],
    FRN: ['Frontón', 'campo'], FBA: ['Frontón', 'campo'], FGT: ['Frontón', 'campo'], GOL: ['Campo de Golf', 'campo'],
    EDR: ['Campo Ecuestre', 'campo'], EVE: ['Campo Ecuestre', 'campo'], EJP: ['Campo Ecuestre', 'campo'], TIR_ARC: ['Campo de Tiro con Arco', 'campo'], TIR_DEP: ['Polígono de Tiro', 'campo'],
    CTR: ['Velódromo', 'cost'], CRD: ['Circuito de Ciclismo', 'cost'], MTB: ['Circuito de Ciclismo', 'cost'], BMX: ['Parque Extremo', 'cost'], BMF: ['Parque Extremo', 'cost'],
    SKA: ['Parque Extremo', 'cost'], ESC: ['Muro de Escalada', 'cost'], ASK: ['Patinódromo', 'cost'], SSK: ['Patinódromo', 'cost'], VBV: ['Playa', 'cost'], SUR: ['Playa', 'cost']
  };
  /* País anfitrión cuando el «lugar» del evento no lo trae (supuesto ciudad-entidad). */
  var ANFITRION = { 'santa-fe': 'Argentina' };

  /* Eventos de muestra: el escenario del catálogo sintético es de Barranquilla en todos los eventos;
     se reubica en una sede del propio evento según el tipo de escenario (supuesto esc-sintetico). */
  var TIPO_ESC = [/piscina|acu[aá]tic/i, /vel[oó]dromo/i, /estadio|cancha/i, /coliseo|arena|sal[oó]n/i];
  function escenarioSintetico(ev, original, deporte) {
    var sedes = ev.sedes || [];
    if (!sedes.length) return original || '';
    if (sedes.indexOf(original) >= 0) return original;
    for (var i = 0; i < TIPO_ESC.length; i++) {
      if (!TIPO_ESC[i].test(original)) continue;
      for (var j = 0; j < sedes.length; j++) if (TIPO_ESC[i].test(sedes[j])) return sedes[j];
    }
    return sedes[hash(deporte) % sedes.length];
  }

  /* Nombre del participante: decide qué entidad es (regla de SPEC › «Fila de resultado»). */
  function esEquipo(nombre, paisNombre) { return nombre === paisNombre || /\(/.test(nombre); }
  function integrantes(nombre) {
    return String(nombre).split(' / ').map(function (s) { return s.trim(); }).filter(Boolean);
  }

  var cache = {};

  function construir(code) {
    var data = OLC.datosDe(code);
    if (!data) return null;
    var ev = data.evento, real = code === REAL;
    var x = { code: code, real: real, evento: ev, estado: data.estado, data: data,
      deportes: {}, pruebas: {}, rondas: {}, deportistas: {}, delegaciones: {}, escenarios: {}, sedes: {}, ciudad: null };

    function sup(ent, id) { if (ent.supuestos.indexOf(id) < 0) ent.supuestos.push(id); }
    function add(lista, v) { if (v != null && lista.indexOf(v) < 0) lista.push(v); }

    /* Ciudad */
    var partes = String(ev.lugar || '').split(',');
    var ciudadId = slug(partes[0]);
    x.ciudad = ciudadId;

    /* Sedes y escenarios */
    function sede(nombre) {
      var id = slug(nombre);
      return x.sedes[id] || (x.sedes[id] = { id: id, nombre: nombre, ciudad: ciudadId, escenarios: [], deportes: [], supuestos: ['sede-complejo', 'sede-ubicacion'] });
    }
    function escenario(nombre, sedeNombre) {
      var id = slug(nombre), s = sede(sedeNombre || nombre);
      var e = x.escenarios[id] || (x.escenarios[id] = { id: id, nombre: nombre, sede: s.id, rondas: [], deportes: [], dias: [], supuestos: [real ? 'esc-real' : 'esc-sintetico'] });
      add(s.escenarios, id);
      return e;
    }
    if (!real) (ev.sedes || []).forEach(function (n) { escenario(n, n); });

    /* Deportes */
    data.deportes.forEach(function (d) {
      x.deportes[d.codigo] = { id: d.codigo, nombre: d.nombre, pruebas: [], deportistas: [], delegaciones: [], escenarios: [], supuestos: [] };
    });

    /* Delegaciones (hoy todas de tipo país) */
    function delegacion(iso, nombre) {
      if (!iso || !/^[A-Za-z]{2}$/.test(iso)) return null;
      var id = 'pais-' + iso.toLowerCase();
      return x.delegaciones[id] || (x.delegaciones[id] = {
        id: id, nombre: nombre || OLC.paisNombre(iso), tipo: 'pais', pais: iso.toUpperCase(),
        deportistas: [], deportes: [], rondas: [], medallas: vacioMed(), pos: null, supuestos: real ? ['delegacion-entidad', 'medallero-parcial'] : ['delegacion-entidad']
      });
    }

    /* Deportistas */
    function deportista(nombre, iso, paisNombre) {
      var del = delegacion(iso, paisNombre);
      var id = slug(nombre) + '-' + (del ? iso.toLowerCase() : 'sindelegacion');
      var dp = x.deportistas[id];
      if (!dp) {
        dp = x.deportistas[id] = { id: id, nombre: nombre, delegacion: del ? del.id : null, deportes: [], participaciones: [], medallas: vacioMed(), mejorPuesto: null,
          supuestos: del ? ['dep-id', 'dep-perfil'] : ['dep-id', 'dep-perfil', 'dep-sindelegacion'] };
        if (del) add(del.deportistas, id);
      }
      return dp;
    }

    /* Un participante de una ronda → referencias {tipo, id} (una persona, dos en pareja, o la delegación). */
    function participante(nombre, iso, paisNombre) {
      nombre = String(nombre || '').trim();
      if (!nombre || nombre === 'BYE') return [];
      if (iso && esEquipo(nombre, paisNombre || OLC.paisNombre(iso))) {
        var d = delegacion(iso, paisNombre);
        return d ? [{ tipo: 'delegacion', id: d.id }] : [];
      }
      return integrantes(nombre).map(function (n) { return { tipo: 'deportista', id: deportista(n, iso, paisNombre).id }; });
    }

    /* Rondas y pruebas madre */
    data.pruebas.forEach(function (p) {
      var dep = x.deportes[p.deporte] || (x.deportes[p.deporte] = { id: p.deporte, nombre: p.deporteNombre || p.deporte, pruebas: [], deportistas: [], delegaciones: [], escenarios: [], supuestos: [] });
      var madreId = slug(p.deporte + ' ' + p.nombre + ' ' + p.sexo);
      var madre = x.pruebas[madreId] || (x.pruebas[madreId] = { id: madreId, nombre: p.nombre, sexo: p.sexo, sexoNombre: p.sexoNombre, deporte: dep.id, rondas: [], escenarios: [], supuestos: ['prueba-madre'] });
      add(dep.pruebas, madreId);

      var escNombre, sedeNombre;
      if (real) { var t = ESC_REAL[p.deporte]; escNombre = t ? t[0] : 'Escenario por confirmar'; sedeNombre = t ? SEDES_REAL[t[1]] : 'Sede por confirmar'; }
      else { escNombre = escenarioSintetico(ev, p.escenario, p.deporte); sedeNombre = escNombre; }
      var esc = escNombre ? escenario(escNombre, sedeNombre) : null;

      var r = { id: p.id, prueba: madreId, deporte: dep.id, ronda: p.ronda || 'Única', fecha: p.fecha, hora: p.hora || null, estado: p.estado, tipo: p.tipo,
        escenario: esc ? esc.id : null, participantes: [], supuestos: [] };
      if (real && !p.hora) r.supuestos.push('ronda-hora');
      x.rondas[r.id] = r;
      madre.rondas.push(r.id);
      if (esc) {
        add(esc.rondas, r.id); add(esc.deportes, dep.id); add(esc.dias, p.fecha); add(madre.escenarios, esc.id); add(dep.escenarios, esc.id);
        add(x.sedes[esc.sede].deportes, dep.id);
      }

      function registrar(refs, datos) {
        refs.forEach(function (ref) {
          var item = { ronda: r.id, prueba: madreId, deporte: dep.id, fecha: p.fecha, estado: p.estado };
          for (var k in datos) item[k] = datos[k];
          r.participantes.push({ tipo: ref.tipo, id: ref.id, puesto: datos.puesto, marca: datos.marca, medalla: datos.medalla });
          var ent = ref.tipo === 'deportista' ? x.deportistas[ref.id] : x.delegaciones[ref.id];
          if (ref.tipo === 'deportista') {
            ent.participaciones.push(item); add(ent.deportes, dep.id); add(dep.deportistas, ref.id);
            if (datos.medalla) sumar(ent.medallas, datos.medalla);
            if (datos.puesto && (ent.mejorPuesto == null || datos.puesto < ent.mejorPuesto)) ent.mejorPuesto = datos.puesto;
            var del = ent.delegacion && x.delegaciones[ent.delegacion];
            if (del) { add(del.deportes, dep.id); add(del.rondas, r.id); add(dep.delegaciones, del.id); }
          } else {
            add(ent.rondas, r.id); add(ent.deportes, dep.id); add(dep.delegaciones, ref.id);
          }
        });
      }

      var vistos = {};
      /* La medalla del deportista solo cuenta en la ronda que la entrega (misma regla que pinta la UI). */
      function med(f) { return f.medalla && f.premia !== false ? f.medalla : null; }
      if (p.filas.length) {
        p.filas.forEach(function (f) {
          vistos[f.deportista] = 1;
          registrar(participante(f.deportista, f.pais, f.paisNombre), { puesto: f.puesto, marca: f.marca, medalla: med(f) });
        });
      }
      if (p.match) {
        ['a', 'b'].forEach(function (k) {
          var s = p.match[k]; if (!s) return;
          vistos[s.nombre] = 1;
          var gan = p.match.ganador ? (p.match.ganador === k ? 'Ganó' : 'Perdió') : null;
          var c = (p.colombianos || []).filter(function (c) { return c.deportista === s.nombre; })[0];
          registrar(participante(s.nombre, s.pais, s.paisNombre), { puesto: null, marca: p.match.marcador, resultado: gan, medalla: c && c.premia !== false ? c.medalla : null });
        });
      }
      /* Colombianos que la fila no trae (Programadas o fuera de las filas descargadas). */
      (p.colombianos || []).forEach(function (c) {
        if (vistos[c.deportista]) return;
        registrar(participante(c.deportista, 'CO', 'Colombia'), { puesto: c.puesto, marca: c.marca, medalla: c.premia !== false ? c.medalla : null });
      });
    });

    /* Orden de rondas dentro de la prueba: fecha, hora y la final al final */
    Object.keys(x.pruebas).forEach(function (id) {
      x.pruebas[id].rondas.sort(function (a, b) {
        var ra = x.rondas[a], rb = x.rondas[b];
        return (ra.fecha + (ra.hora || '')).localeCompare(rb.fecha + (rb.hora || '')) || a.localeCompare(b);
      });
    });

    /* Medallas de delegación: las del medallero oficial de la demo, para cuadrar con la Medallería */
    data.medallero().forEach(function (m) {
      var d = delegacion(m.pais, m.paisNombre); if (!d) return;
      d.medallas = { oro: m.oro, plata: m.plata, bronce: m.bronce, total: m.total }; d.pos = m.pos;
    });

    /* Orden estable de listas */
    Object.keys(x.delegaciones).forEach(function (id) {
      x.delegaciones[id].deportistas.sort(function (a, b) { return x.deportistas[a].nombre.localeCompare(x.deportistas[b].nombre, 'es'); });
    });
    Object.keys(x.deportes).forEach(function (id) {
      x.deportes[id].deportistas.sort(function (a, b) { return x.deportistas[a].nombre.localeCompare(x.deportistas[b].nombre, 'es'); });
    });
    Object.keys(x.escenarios).forEach(function (id) { x.escenarios[id].dias.sort(); });
    return x;
  }

  function de(code) {
    if (!cache.hasOwnProperty(code)) cache[code] = construir(code);
    var x = cache[code];
    if (!x) return null;
    function lista(obj, orden) { var v = Object.keys(obj).map(function (k) { return obj[k]; }); return orden ? v.sort(orden) : v; }
    return {
      code: code, real: x.real, evento: x.evento, estado: x.estado, data: x.data, ciudad: x.ciudad,
      deporte: function (id) { return x.deportes[id] || null; },
      prueba: function (id) { return x.pruebas[id] || null; },
      ronda: function (id) { return x.rondas[id] || null; },
      deportista: function (id) { return x.deportistas[id] || null; },
      delegacion: function (id) { return x.delegaciones[id] || null; },
      escenario: function (id) { return x.escenarios[id] || null; },
      sede: function (id) { return x.sedes[id] || null; },
      deportes: function () { return lista(x.deportes); },
      pruebas: function () { return lista(x.pruebas); },
      deportistas: function () { return lista(x.deportistas, function (a, b) { return a.nombre.localeCompare(b.nombre, 'es'); }); },
      delegaciones: function () {
        return lista(x.delegaciones, function (a, b) { return (a.pos || 999) - (b.pos || 999) || a.nombre.localeCompare(b.nombre, 'es'); });
      },
      escenarios: function () { return lista(x.escenarios, function (a, b) { return a.nombre.localeCompare(b.nombre, 'es'); }); },
      sedes: function () { return lista(x.sedes, function (a, b) { return a.nombre.localeCompare(b.nombre, 'es'); }); },
      /* Referencia de un nombre pintado en una fila: lo que enlaza la UI. */
      refs: function (nombre, iso, paisNombre) {
        nombre = String(nombre || '').trim();
        if (!nombre || nombre === 'BYE') return [];
        if (iso && esEquipo(nombre, paisNombre || OLC.paisNombre(iso))) return x.delegaciones['pais-' + iso.toLowerCase()] ? [{ tipo: 'delegacion', id: 'pais-' + iso.toLowerCase(), nombre: nombre }] : [];
        return integrantes(nombre).map(function (n) {
          var id = slug(n) + '-' + (iso && /^[A-Za-z]{2}$/.test(iso) ? iso.toLowerCase() : 'sindelegacion');
          return x.deportistas[id] ? { tipo: 'deportista', id: id, nombre: n } : null;
        }).filter(Boolean);
      }
    };
  }

  /* Ciudades: transversales a los eventos */
  var ciudades = null;
  function todasCiudades() {
    if (ciudades) return ciudades;
    ciudades = {};
    OLC.eventos().forEach(function (e) {
      var partes = String(e.lugar || '').split(','), id = slug(partes[0]);
      var c = ciudades[id] || (ciudades[id] = { id: id, nombre: partes[0].trim(), pais: (partes[1] || '').trim() || ANFITRION[id] || '', eventos: [], supuestos: ['ciudad-entidad'] });
      c.eventos.push(e.code);
    });
    return ciudades;
  }

  function enc(s) { return encodeURIComponent(s); }
  function base(code) { return '#/eventos/' + enc(code); }

  window.OLCX = {
    REAL: REAL,
    slug: slug,
    de: de,
    ciudad: function (id) { return todasCiudades()[id] || null; },
    ciudades: function () { var c = todasCiudades(); return Object.keys(c).map(function (k) { return c[k]; }); },
    /* Único lugar donde se arman las URL de ficha. */
    href: {
      deporte: function (code, id) { return base(code) + '/deportes/' + enc(id); },
      prueba: function (code, id) { return base(code) + '/pruebas/' + enc(id); },
      ronda: function (code, rondaId) {
        var x = de(code), r = x && x.ronda(rondaId);
        return r ? base(code) + '/pruebas/' + enc(r.prueba) + '/' + enc(rondaId) : base(code);
      },
      /* Listados = pestañas del evento (DC-004); `q` lleva filtros como deporte o delegacion. */
      deportistas: function (code, q) { return base(code) + '?tab=deportistas' + Object.keys(q || {}).filter(function (k) { return q[k]; }).map(function (k) { return '&' + k + '=' + enc(q[k]); }).join(''); },
      deportista: function (code, id) { return base(code) + '/deportistas/' + enc(id); },
      delegaciones: function (code) { return base(code) + '?tab=delegaciones'; },
      delegacion: function (code, id) { return base(code) + '/delegaciones/' + enc(id); },
      escenario: function (code, id) { return base(code) + '/escenarios/' + enc(id); },
      sede: function (code, id) { return base(code) + '/sedes/' + enc(id); },
      ciudad: function (id) { return '#/ciudades/' + enc(id); }
    }
  };
})();
