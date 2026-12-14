/* Marcas por prueba (window.Marcas) para Progresión, Registrar resultado y Trayectoria.
   MUESTRA, NO PASA A PROD: las series se generan de forma determinista por deportista y prueba; las que registra el metodólogo
   (y los chequeos) vienen de COC_REG.marcas. Todo se calcula al llamar: Data.fechasIso lo define eventos.js, que carga después. */
(() => {
  "use strict";
  const D = window.Data;

  const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const rng = (seed) => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

  /* Tiempos: menos es mejor. Distancias y puntajes: más es mejor. Sin coincidencia = deporte sin marca numérica (tenis de mesa, combate, equipo). */
  const ESPEC = [
    [/100\s?m planos/i, { unidad: "s", menorMejor: true, base: 13.2, dec: 2, amp: 0.07 }],
    [/400\s?m planos/i, { unidad: "s", menorMejor: true, base: 58.5, dec: 2, amp: 0.07 }],
    [/relevo/i, { unidad: "s", menorMejor: true, base: 49.8, dec: 2, amp: 0.05 }],
    [/50\s?m libre/i, { unidad: "s", menorMejor: true, base: 29.4, dec: 2, amp: 0.06 }],
    [/100\s?m libre/i, { unidad: "s", menorMejor: true, base: 63.5, dec: 2, amp: 0.06 }],
    [/contrarreloj/i, { unidad: "min", menorMejor: true, base: 24.6, dec: 2, amp: 0.05 }],
    [/salto largo/i, { unidad: "m", menorMejor: false, base: 4.7, dec: 2, amp: 0.1 }],
    [/bala/i, { unidad: "m", menorMejor: false, base: 9.6, dec: 2, amp: 0.1 }],
    [/suelo|barras|viga|paralelas/i, { unidad: "pts", menorMejor: false, base: 11.8, dec: 2, amp: 0.05 }],
  ];
  const espec = (prueba) => { const h = ESPEC.find((e) => e[0].test(prueba || "")); return h ? h[1] : null; };
  const num = (v) => {
    if (typeof v === "number") return v;
    const s = String(v == null ? "" : v).trim().replace(",", ".");
    const mm = /^(\d+):(\d+(?:\.\d+)?)$/.exec(s);
    return mm ? +mm[1] * 60 + +mm[2] : parseFloat(s);
  };
  const fmt = (v, e) => (v == null || isNaN(v) ? "—" : v.toFixed(e.dec).replace(".", ",") + " " + e.unidad);
  const fmtN = (v, e) => (isNaN(v) ? "—" : v.toFixed(e.dec).replace(".", ","));

  /* Pruebas medibles por familia de deporte (el «Para» se descarta: Paraatletismo = atletismo) */
  const CATALOGO = {
    atletismo: ["100m planos", "400m planos", "Salto largo", "Lanzamiento de bala", "Relevo 4x100"],
    natacion: ["50m libre", "100m libre"],
    ciclismo: ["Contrarreloj"],
    gimnasia: ["Suelo", "Barras asimétricas"],
  };
  const familia = (d) => D.norm(d.deporte || "").replace(/^para\s*/, "");
  const esMiembro = (d) => d.esMiembroEquipo || !!D.equipoDeMiembro(d.id);
  const individual = (d) => !!d && !d.esEquipo && !esMiembro(d);

  const universo = () => {
    const vistos = new Set();
    return D.eventos.flatMap((e) => e.deportistas).filter((d) => individual(d) && !vistos.has(d.id) && vistos.add(d.id));
  };
  const reg = () => window.COC_REG;
  const delRegistro = (id) => (reg() ? reg().marcas(id) : []).filter((m) => espec(m.prueba));

  const pruebasDe = (d) => {
    if (!individual(d)) return [];
    const propias = d.pruebas.map((p) => p.nombre).filter(espec);
    return [...new Set(propias.concat(CATALOGO[familia(d)] || [], delRegistro(d.id).map((m) => m.prueba)))];
  };
  const aplica = (d) => pruebasDe(d).length > 0;

  /* Calendario de muestra (cronológico). Los eventos programados (e2, e5) no dan marcas oficiales. */
  const calendario = () => {
    const F = D.fechasIso || {}, ev = (id, f) => ({ evento: (D.evento(id) || {}).nombre || id, fecha: F[id] ? F[id][0] : f, tipo: "oficial" });
    return [
      { evento: "Campeonato Nacional Juvenil 2025", fecha: "2025-04-12", tipo: "oficial" },
      { evento: "Copa Colombia de Clubes 2025", fecha: "2025-07-05", tipo: "oficial" },
      { evento: "Chequeo técnico de preparación", fecha: "2025-09-20", tipo: "no-oficial" },
      { evento: "Selectivo Panamericano 2025", fecha: "2025-11-15", tipo: "oficial" },
      ev("e3", "2026-03-03"),
      { evento: "Competencia amistosa de preparación", fecha: "2026-06-14", tipo: "no-oficial" },
      ev("e4", "2026-08-01"),
    ].sort((a, b) => a.fecha.localeCompare(b.fecha));
  };
  const ms = (f) => Date.parse(f + "T12:00:00");

  /* Serie de muestra: mejora ~1,2 % por cita, ruido ±1 %, y el no oficial un poco peor */
  function serieMuestra(id, prueba) {
    const e = espec(prueba), r = rng(hash(id + "|" + prueba)), nivel = 1 + (r() - 0.5) * 2 * e.amp, dir = e.menorMejor ? -1 : 1;
    return calendario().map((c, i) => {
      const peor = c.tipo === "no-oficial" ? -dir * 0.006 : 0;
      const v = e.base * nivel * (1 + dir * 0.012 * i + peor + (r() - 0.5) * 0.02);
      return { id: "m-" + id + "-" + i, evento: c.evento, fecha: c.fecha, t: ms(c.fecha), valor: +v.toFixed(e.dec), tipo: c.tipo, muestra: true };
    });
  }
  const hoyIso = () => { const x = new Date(); return x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0"); };
  const nombreEvento = (v) => { const e = D.evento(v); return e ? e.nombre : (v || "Registro del metodólogo"); };
  function serieRegistro(id, prueba) {
    return delRegistro(id).filter((m) => m.prueba === prueba).map((m) => {
      const fecha = (m.fecha || (m.creado || "").slice(0, 10) || hoyIso()).slice(0, 10), noOf = m.tipo === "no-oficial" || m.origen === "chequeo";
      return { id: m.id, evento: m.evento ? nombreEvento(m.evento) : (noOf ? "Chequeo o competencia no oficial" : "Registro del metodólogo"), fecha, t: ms(fecha), valor: num(m.marca), tipo: noOf ? "no-oficial" : "oficial", muestra: false, origen: m.origen };
    }).filter((p) => !isNaN(p.valor));
  }
  /* Los ids de pares sintéticos empiezan por «x:»: solo tienen serie de muestra */
  const serie = (id, prueba) => (espec(prueba) ? serieMuestra(id, prueba).concat(String(id).startsWith("x:") ? [] : serieRegistro(id, prueba)).sort((a, b) => a.t - b.t) : []);

  const mejor = (s, e) => { const v = s.filter((p) => p.tipo === "oficial").map((p) => p.valor); return v.length ? (e.menorMejor ? Math.min.apply(null, v) : Math.max.apply(null, v)) : null; };

  /* Pares de muestra: sin ellos nadie compartiría prueba con el deportista y la comparación quedaría vacía */
  const SINT = ["A", "B", "C"];
  const sinteticos = (prueba) => SINT.map((l) => ({ id: "x:" + D.norm(prueba).replace(/[^a-z0-9]+/g, "-") + ":" + l, nombre: "Deportista de muestra " + l, muestra: true }));
  const reales = (prueba, exceptoId) => universo().filter((d) => d.id !== exceptoId && pruebasDe(d).includes(prueba)).map((d) => ({ id: d.id, nombre: d.nombre, muestra: false }));
  const pares = (prueba, exceptoId) => reales(prueba, exceptoId).concat(sinteticos(prueba));
  const nombreDe = (id) => { const d = D.deportistaById(id); return d ? d.nombre : (String(id).startsWith("x:") ? "Deportista de muestra " + id.slice(-1) : id); };
  /* Promedio de la prueba entre la cohorte de la muestra (reales + pares), solo marcas oficiales */
  const promedio = (prueba) => {
    const v = reales(prueba, null).concat(sinteticos(prueba)).flatMap((p) => serie(p.id, prueba)).filter((p) => p.tipo === "oficial").map((p) => p.valor);
    return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null;
  };

  /* Tendencia de un grupo: por fecha, promedio y mejor de las marcas oficiales de los deportistas dados */
  function tendencia(ids, prueba) {
    const e = espec(prueba), cub = {};
    ids.forEach((id) => serie(id, prueba).filter((p) => p.tipo === "oficial").forEach((p) => { (cub[p.fecha + "|" + p.evento] = cub[p.fecha + "|" + p.evento] || { fecha: p.fecha, t: p.t, evento: p.evento, v: [] }).v.push(p.valor); }));
    const filas = Object.keys(cub).map((k) => cub[k]).sort((a, b) => a.t - b.t);
    const media = (v) => v.reduce((a, b) => a + b, 0) / v.length, top = (v) => (e.menorMejor ? Math.min.apply(null, v) : Math.max.apply(null, v));
    const mk = (f, valor, tipo) => ({ id: tipo + f.fecha, evento: f.evento, fecha: f.fecha, t: f.t, valor, tipo: "oficial", n: f.v.length });
    return { promedio: filas.map((f) => mk(f, media(f.v), "p")), mejor: filas.map((f) => mk(f, top(f.v), "m")) };
  }

  window.Marcas = { espec, num, fmt, fmtN, pruebasDe, aplica, individual, esMiembro, universo, serie, mejor, pares, promedio, nombreDe, tendencia, hoyIso, nombreEvento, hash };
})();
