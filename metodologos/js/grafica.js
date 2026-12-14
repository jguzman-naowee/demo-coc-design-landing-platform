/* Gráfica de línea reutilizable (window.Grafica), SVG simple: el SDK de Stencil aún no trae gráficas (ver sdk-mejoras).
   Grafica.montar(el, { series, refs, esp, etiqueta }) → { destroy }.
     series: [{ id, nombre, color, puntos: [{ id, t, valor, tipo: "oficial"|"no-oficial", evento, fecha, extra? }] }]
     refs:   [{ nombre, valor, color }]   líneas horizontales de referencia
     esp:    { dec, unidad, menorMejor }   de Marcas.espec
   Oficial = trazo sólido y punto lleno; no oficial = trazo punteado y punto hueco (un tramo es punteado si alguno de sus extremos lo es).
   Se dibuja con el ancho medido del contenedor y se repinta al cambiar de tamaño, para que el texto no se encoja. */
(() => {
  "use strict";
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const MESES = ["ene.", "feb.", "mar.", "abr.", "may.", "jun.", "jul.", "ago.", "sep.", "oct.", "nov.", "dic."];
  const fechaCorta = (iso) => { const [y, m, d] = iso.split("-").map(Number); return d + " " + MESES[m - 1] + " " + y; };
  const mesAnio = (t) => { const x = new Date(t); return MESES[x.getMonth()] + " " + String(x.getFullYear()).slice(2); };
  const fmt = (v, e) => v.toFixed(e.dec).replace(".", ",");
  const paso = (rango, n) => { const crudo = rango / n, p = Math.pow(10, Math.floor(Math.log10(crudo))), f = crudo / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * p; };

  function montar(el, o) {
    let sel = null, vivo = true, ro = null;
    const series = (o.series || []).filter((s) => s.puntos.length), refs = o.refs || [], e = o.esp;
    const lectura = (p, s) => '<b>' + esc(p.evento) + "</b> · " + esc(fechaCorta(p.fecha)) + " · " + esc(fmt(p.valor, e) + " " + e.unidad) + " · " + (p.tipo === "oficial" ? "Oficial" : "No oficial") +
      (s && series.length > 1 ? " · " + esc(s.nombre) : "") + (p.extra ? " · " + esc(p.extra) : "");

    function pintar() {
      if (!vivo) return;
      const W = Math.max(el.clientWidth || 0, 260), H = W < 480 ? 240 : 300, m = { l: 50, r: 14, t: 14, b: 30 }, pw = W - m.l - m.r, ph = H - m.t - m.b;
      const todos = series.flatMap((s) => s.puntos);
      let html = "";
      if (!todos.length) { el.innerHTML = '<p class="gr-vacio" data-testid="grafica-vacio">Aún no hay marcas para graficar.</p>'; return; }
      let t0 = Math.min.apply(null, todos.map((p) => p.t)), t1 = Math.max.apply(null, todos.map((p) => p.t));
      if (t0 === t1) { t0 -= 15 * 864e5; t1 += 15 * 864e5; }
      const vals = todos.map((p) => p.valor).concat(refs.map((r) => r.valor).filter((v) => v != null));
      let v0 = Math.min.apply(null, vals), v1 = Math.max.apply(null, vals);
      const pad = (v1 - v0) * 0.12 || Math.abs(v1) * 0.05 || 1; v0 -= pad; v1 += pad;
      const st = paso(v1 - v0, 4), ini = Math.ceil(v0 / st) * st, ticks = [];
      for (let v = ini; v <= v1 + 1e-9; v += st) ticks.push(v);
      const X = (t) => m.l + 10 + ((t - t0) / (t1 - t0)) * (pw - 20), Y = (v) => m.t + (1 - (v - v0) / (v1 - v0)) * ph;
      const nx = W < 400 ? 3 : 4;
      /* Rejilla, ejes y referencias */
      html += ticks.map((v) => '<line x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + Y(v) + '" y2="' + Y(v) + '" class="gr-rej"/><text x="' + (m.l - 8) + '" y="' + (Y(v) + 4) + '" text-anchor="end" class="gr-txt">' + fmt(v, { dec: st < 1 ? 2 : st < 10 ? 1 : 0 }) + "</text>").join("");
      for (let i = 0; i < nx; i++) { const t = t0 + ((t1 - t0) * i) / (nx - 1); html += '<text x="' + X(t) + '" y="' + (H - 8) + '" text-anchor="' + (i === 0 ? "start" : i === nx - 1 ? "end" : "middle") + '" class="gr-txt">' + mesAnio(t) + "</text>"; }
      html += refs.filter((r) => r.valor != null).map((r) => '<line x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + Y(r.valor) + '" y2="' + Y(r.valor) + '" class="gr-ref" style="stroke:' + r.color + '"><title>' + esc(r.nombre + ": " + fmt(r.valor, e) + " " + e.unidad) + "</title></line>").join("");
      /* Tramos y puntos por serie */
      series.forEach((s, si) => {
        const ps = s.puntos.slice().sort((a, b) => a.t - b.t);
        for (let i = 1; i < ps.length; i++) {
          const punteado = ps[i].tipo === "no-oficial" || ps[i - 1].tipo === "no-oficial";
          html += '<line x1="' + X(ps[i - 1].t) + '" y1="' + Y(ps[i - 1].valor) + '" x2="' + X(ps[i].t) + '" y2="' + Y(ps[i].valor) + '" class="gr-tramo' + (punteado ? " pun" : "") + '" style="stroke:' + s.color + '"/>';
        }
        html += ps.map((p, pi) => {
          const on = sel && sel[0] === si && sel[1] === p.id, cx = X(p.t), cy = Y(p.valor);
          return '<g class="gr-pt' + (on ? " on" : "") + '" tabindex="0" role="button" data-s="' + si + '" data-p="' + esc(p.id) + '" data-testid="grafica-punto-' + si + "-" + pi + '" aria-label="' + esc(p.evento + ", " + fechaCorta(p.fecha) + ", " + fmt(p.valor, e) + " " + e.unidad + ", " + (p.tipo === "oficial" ? "oficial" : "no oficial") + (series.length > 1 ? ", " + s.nombre : "")) + '">' +
            '<circle cx="' + cx + '" cy="' + cy + '" r="16" class="gr-hit"/>' + (on ? '<circle cx="' + cx + '" cy="' + cy + '" r="9" class="gr-aro" style="stroke:' + s.color + '"/>' : "") +
            '<circle cx="' + cx + '" cy="' + cy + '" r="5" class="gr-dot' + (p.tipo === "oficial" ? "" : " hueco") + '" style="stroke:' + s.color + (p.tipo === "oficial" ? ";fill:" + s.color : "") + '"/></g>';
        }).join("");
      });
      const leyenda = series.map((s) => '<span class="gr-ley"><i class="gr-sw" style="background:' + s.color + '"></i>' + esc(s.nombre) + "</span>").join("") +
        refs.filter((r) => r.valor != null).map((r) => '<span class="gr-ley"><i class="gr-sw ref" style="border-color:' + r.color + '"></i>' + esc(r.nombre) + " (" + esc(fmt(r.valor, e) + " " + e.unidad) + ")</span>").join("") +
        '<span class="gr-ley"><i class="gr-sw sol"></i>Oficial</span><span class="gr-ley"><i class="gr-sw pun"></i>No oficial</span>';
      const hayLectura = sel && series[sel[0]] && series[sel[0]].puntos.find((p) => p.id === sel[1]);
      el.innerHTML = '<div class="gr-lienzo"><svg class="gr-svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + " " + H + '" role="group" aria-label="' + esc(o.etiqueta || "Gráfica de marcas") + '" data-testid="grafica-svg">' + html + "</svg></div>" +
        '<div class="gr-leyenda">' + leyenda + "</div>" + (e.menorMejor ? '<p class="gr-nota">En esta prueba un valor menor es mejor marca.</p>' : "") +
        '<div class="gr-lectura" aria-live="polite" data-testid="grafica-lectura">' + (hayLectura ? lectura(hayLectura, series[sel[0]]) : "Selecciona un punto para ver el evento, la fecha y la marca.") + "</div>";
    }

    const elegir = (g) => {
      if (!g) return;
      const si = +g.dataset.s, p = series[si].puntos.find((x) => x.id === g.dataset.p); if (!p) return;
      sel = [si, p.id]; pintar();
      const nuevo = el.querySelector('.gr-pt[data-s="' + si + '"][data-p="' + p.id.replace(/"/g, '\\"') + '"]'); if (nuevo) nuevo.focus({ preventScroll: true });
    };
    const alClic = (ev) => elegir(ev.target.closest && ev.target.closest(".gr-pt"));
    const alTecla = (ev) => { if (ev.key === "Enter" || ev.key === " ") { const g = ev.target.closest && ev.target.closest(".gr-pt"); if (g) { ev.preventDefault(); elegir(g); } } };
    el.addEventListener("click", alClic); el.addEventListener("keydown", alTecla);
    if (window.ResizeObserver) { let ancho = 0; ro = new ResizeObserver(() => { const w = el.clientWidth; if (w && Math.abs(w - ancho) > 1) { ancho = w; pintar(); } }); ro.observe(el); }
    pintar();
    return { destroy() { vivo = false; if (ro) ro.disconnect(); el.removeEventListener("click", alClic); el.removeEventListener("keydown", alTecla); } };
  }
  window.Grafica = { montar };
})();
