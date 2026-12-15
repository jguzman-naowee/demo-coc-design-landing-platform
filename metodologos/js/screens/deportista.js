/* Perfil del deportista / Perfil del deporte (lib/features/deportistas/presentation/pages/deportista_perfil_page.dart).
   Ruta #/deportista/:id (id de deportista, de equipo o de integrante: c1-m1).
   Contrato con la pantalla de evaluación (la implementa otro agente):
     - enlaces a  #/evaluacion/:deportistaId/:pruebaIndex[?modo=ver|editar]   (sin modo = crear; ver = solo lectura; editar = ver + intención de editar)
       pruebaIndex = posición de la prueba en deportista.pruebas.
     - al registrar una evaluación, la pantalla de evaluación puede avisar con
         PerfilRecientes.marcar(deportistaId, pruebaIndex, { fecha, evaluador, editableUntil })
       y el perfil pinta la prueba como Calificada con esa metadata (igual que _recienCalificadas de la app). */
(() => {
  "use strict";

  /* Iconos de Material que usa la página y que el registro no trae (viewBox 24) */
  Ui.registerIcon("m-home_outlined", '<svg viewBox="0 0 24 24"><path d="M12 5.69l5 4.5V18h-2v-6H9v6H7v-7.81l5-4.5M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3z" fill="currentColor"/></svg>');
  Ui.registerIcon("m-download", '<svg viewBox="0 0 24 24"><path d="M5 20h14v-2H5v2zM19 9h-4V3H9v6H5l7 7 7-7z" fill="currentColor"/></svg>');
  Ui.registerIcon("m-group_off_outlined", '<svg viewBox="0 0 24 24"><path d="M16.67 13.13C18.04 14.06 19 15.32 19 17v3h4v-3c0-2.18-3.57-3.47-6.33-3.87zM15 12c2.21 0 4-1.79 4-4s-1.79-4-4-4c-.47 0-.91.1-1.33.24C14.5 5.27 15 6.58 15 8s-.5 2.73-1.33 3.76c.42.14.86.24 1.33.24zM9 12c2.21 0 4-1.79 4-4S11.21 4 9 4 5 5.79 5 8s1.79 4 4 4zm0-6c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm0 7c-2.67 0-8 1.34-8 4v3h16v-3c0-2.66-5.33-4-8-4zm6 5H3v-.99C3.2 16.29 6.3 15 9 15s5.8 1.29 6 2v1z" fill="currentColor"/><path d="M3.41 2L2 3.41 20.59 22 22 20.59z" fill="currentColor"/></svg>');

  /* _recienCalificadas: en memoria, sobrevive a la navegación dentro de la sesión de la demo */
  const recientes = new Map();
  window.PerfilRecientes = window.PerfilRecientes || {
    marcar(id, idx, meta) { recientes.set(id + "|" + idx, meta || {}); },
    get(id, idx) { return recientes.get(id + "|" + idx) || null; },
  };

  const esc = Ui.esc;
  const dep = (id) => Data.deportistaById(id);
  /* Un integrante de equipo (informativo, sin calificar) = aparece en la lista de miembros de algún deportista.
     En la app lo marca el backend (esMiembroEquipo); la muestra de coc_sample no lo trae, se deduce de la pertenencia. */
  const esMiembro = (d) => d.esMiembroEquipo || !!Data.equipoDeMiembro(d.id);

  /* Estado de una prueba. La muestra no trae alreadyEvaluated/evaluable (el backend sí): estado "calificado" => ya evaluada;
     sin motivo de bloqueo => evaluable. */
  const calificada = (d, i) => { const p = d.pruebas[i]; return p.alreadyEvaluated || p.estado === "calificado" || !!PerfilRecientes.get(d.id, i); };
  const evaluable = (p) => p.evaluable || !p.blockedReason;
  const puedeEditar = (d, i) => d.pruebas[i].editable || !!PerfilRecientes.get(d.id, i);
  const conMeta = (d, i) => { const r = PerfilRecientes.get(d.id, i); const p = d.pruebas[i]; return r ? Object.assign({}, p, { fecha: r.fecha || p.fecha, evaluador: r.evaluador || p.evaluador }) : p; };
  const estadoEfectivo = (d) => !d.pruebas.length ? d.estado : (d.pruebas.every((_, i) => calificada(d, i)) ? "calificado" : "sinCalificacion");
  const url = (d, i, modo) => "#/evaluacion/" + encodeURIComponent(d.id) + "/" + i + (modo ? "?modo=" + modo : "");

  const gap = (k) => '<div class="pf-gap-' + k + '"></div>';
  /* Títulos de sección del perfil: 20px (--fs-subtitle), un escalón bajo el h2 de 22px */
  const h2 = (t) => '<h2 class="t-subtitle" style="color:var(--negro)">' + esc(t) + "</h2>";

  /* La foto de muestra reemplaza la inicial; si no hay (o es un equipo), se ven las iniciales */
  const avatarInterior = (d, texto) => { const f = !d.esEquipo && Data.datosGenerales ? Data.datosGenerales(d).foto : null;
    return f ? '<img class="pf-foto" src="' + f + '" alt="" title="Foto de muestra" width="88" height="88" data-testid="perfil-foto">' : "<span>" + esc((texto || "").charAt(0).toUpperCase()) + "</span>"; };

  /* ── Datos generales (muestra, no pasa a prod): tarjetas separadas, solo para personas (no para el perfil del deporte) ── */
  const DOC = { ok: ["m-check", "Entregado", "ok"], pendiente: ["reloj", "Pendiente", "pend"], vencido: ["nwt-alerta-o", "Vencido", "venc"] };
  function datosGenerales(d) {
    if (d.esEquipo || !Data.datosGenerales) return "";
    const g = Data.datosGenerales(d), par = (k, v, t) => '<div class="dg-par"><dt>' + esc(k) + "</dt><dd" + (t ? ' data-testid="' + t + '"' : "") + ">" + v + "</dd></div>";
    const txt = (xs, id) => xs.map((x, i) => par(x[0], esc(x[1]), "perfil-dg-" + id + "-" + i)).join("");
    const docs = g.documentos.map((x, i) => { const e = DOC[x[1]]; return par(x[0], '<span class="dg-est ' + e[2] + '">' + Ui.icon(e[0], { size: 16, color: "currentColor" }) + "<span>" + e[1] + "</span></span>", "perfil-dg-doc-" + i); }).join("");
    const card = (id, t, cuerpo) => '<nwt-card class="co-card dg-card" data-testid="perfil-dg-' + id + '"><h3 slot="header" class="co-tit">' + t + '</h3><dl class="dg-pares">' + cuerpo + "</dl></nwt-card>";
    return '<section class="dg" data-testid="perfil-datos-generales"><div class="dg-grid">' + card("identificacion", "Identificación", txt(g.identificacion, "id")) + card("contacto", "Contacto", txt(g.contacto, "ct")) +
      card("documentos", "Documentos", docs) + card("complementaria", "Información complementaria", txt(g.complementaria, "cp")) + '</div><p class="co-nota dg-muestra">Datos de muestra: no pasan a producción.</p></section>';
  }

  function header(d) {
    const titulo = d.esEquipo ? d.deporte : d.nombre;
    const inicial = (d.esEquipo ? d.deporte : d.nombre) || "";
    return '<div class="pf-head" data-testid="perfil-header"><div class="pf-avatar" data-testid="perfil-avatar" aria-hidden="true">' + avatarInterior(d, inicial) + "</div>" +
      '<div class="pf-head-txt"><h2 class="t-h2" style="color:var(--negro)" data-testid="perfil-nombre">' + esc(titulo) + "</h2>" +
      (d.colegio ? '<div class="pf-colegio">' + Ui.icon("m-home_outlined", { size: 16, color: "var(--gray-700)" }) + '<span class="t-body">' + esc(d.colegio) + "</span></div>" : "") +
      Ui.clasificacion(d, { size: "medium" }) + "</div></div>";
  }

  /* ── Ciclo olímpico (6.2, 6.4, 6.5): clasificación que marca el metodólogo, trayectoria y evaluaciones ── */
  const SIN_CLASIF = "ninguna";
  /* Los criterios del COC son por atleta: el perfil de un equipo (deporte) no se clasifica */
  const clasificable = (d, miembro) => miembro || !d.esEquipo;
  const defClasif = (d) => { const c = COC_PRIO.categorias.find((x) => x.id === COC_PRIO.marca(d.id));
    return c ? c.def : "Sin clasificar. Elige una categoría si el deportista cumple alguno de los criterios del Comité."; };
  const bloqueClasif = (d) => '<nwt-card class="co-card" data-testid="perfil-clasificacion"><h2 slot="header" class="co-tit">Clasificación del ciclo olímpico</h2>' +
    '<nwt-select class="co-select" nwt-size="medium" data-testid="perfil-clasificacion-select"></nwt-select>' +
    '<p class="co-def" data-testid="perfil-clasificacion-def">' + esc(defClasif(d)) + "</p></nwt-card>";

  const inicioEv = (ev) => ((Data.fechasIso || {})[ev.id] || ["9999"])[0];
  const rangoEv = (ev) => { const f = (Data.fechasIso || {})[ev.id]; return f ? Data.fechaCorta(f[0]) + " – " + Data.fechaCorta(f[1]) : ev.fecha; };
  /* Una entrada por prueba, del evento más antiguo al más reciente. Los datos no traen resultados: no se inventan. */
  const itemsTrayectoria = (d) => d.pruebas.map((p, i) => ({ p, i, ev: Data.evento(p.eventoId || "e1") })).filter((x) => x.ev)
    .sort((a, b) => inicioEv(a.ev).localeCompare(inicioEv(b.ev)) || a.i - b.i)
    .map(({ p, i, ev }) => ({ title: ev.nombre, nwtTheme: ev.estado === "enCurso" ? "informative" : undefined,
      subtitle: [rangoEv(ev), d.deporte, d.modalidad, p.nombre, "Sin resultado registrado", calificada(d, i) ? "Evaluación registrada" : ""].filter(Boolean).join(" · ") }));
  const irEvaluaciones = (testid, n) => '<nwt-button nwt-variant="quiet" nwt-size="small" data-act="ir-evaluaciones" data-testid="' + testid + '">' + (n === 1 ? "Ver su evaluación" : "Ver sus " + n + " evaluaciones") + "</nwt-button>";
  function bloqueTrayectoria(d) {
    const n = completadas(d).length;
    return '<section class="co-sec" data-testid="perfil-trayectoria">' + h2("Trayectoria deportiva") +
      (d.pruebas.length ? gap("s") + '<p class="t-body pf-intro">Eventos del ciclo en orden cronológico, con deporte, modalidad, prueba y resultado.</p>' + gap("m") + '<nwt-card class="co-card co-card-linea"><nwt-timeline class="co-linea" data-testid="perfil-trayectoria-linea"></nwt-timeline>' +
        (n ? '<div class="co-pie">' + irEvaluaciones("perfil-trayectoria-ir-evaluaciones", n) + "</div>" : "") + "</nwt-card>"
        : gap("s") + '<p class="t-body pf-intro">Aún no participa en eventos del ciclo.</p>') + "</section>";
  }
  /* Evaluaciones cualitativas ya hechas, de la más reciente a la más antigua; cada una abre en solo lectura */
  const idxEvaluaciones = (d) => completadas(d).sort((a, b) => inicioEv(Data.evento(d.pruebas[b].eventoId || "e1") || { id: "" }).localeCompare(inicioEv(Data.evento(d.pruebas[a].eventoId || "e1") || { id: "" })));
  const itemsEvaluaciones = (d) => idxEvaluaciones(d).map((i) => {
    const p = conMeta(d, i), ev = Data.evento(p.eventoId || "e1"), op = Evaluaciones.get(d.id, i) || {};
    return { title: p.nombre, nwtTheme: "informative", subtitle: [ev ? ev.nombre : "", p.fecha, p.evaluador].filter(Boolean).join(" · ") + (op.conclusions ? " · Conclusiones: " + op.conclusions : "") };
  });
  /* La línea de tiempo del SDK solo trae título y subtítulo: el botón de cada evaluación se anexa a su renglón al pintarse */
  function anexarVerEvaluacion(linea, d) {
    const idx = idxEvaluaciones(d), poner = (intento) => {
      const cont = linea.querySelectorAll(".nwt-timeline__content");
      if (cont.length < idx.length) { if (intento < 30) requestAnimationFrame(() => poner(intento + 1)); return; }
      cont.forEach((c, k) => { if (c.querySelector(".co-pie")) return; const w = document.createElement("div"); w.className = "co-pie";
        w.innerHTML = '<nwt-button nwt-variant="quiet" nwt-size="small" data-act="ver-eval" data-href="' + esc(url(d, idx[k], "ver")) + '" data-testid="perfil-evals-ver-' + idx[k] + '">Ver evaluación</nwt-button>'; c.appendChild(w); });
    };
    poner(0);
  }
  function bloqueEvaluaciones(d) {
    const n = completadas(d).length;
    return '<section class="co-sec" data-testid="perfil-evals"><h2 class="t-subtitle co-tit" style="color:var(--negro)" tabindex="-1">Evaluaciones</h2>' +
      (n ? gap("s") + '<p class="t-body pf-intro">Evaluaciones cualitativas ya hechas, de la más reciente a la más antigua.</p>' + gap("m") + '<nwt-card class="co-card co-card-linea"><nwt-timeline class="co-linea-ev" data-testid="perfil-evals-linea"></nwt-timeline></nwt-card>'
        : gap("s") + '<p class="t-body pf-intro">Aún no tiene evaluaciones registradas.</p>') + "</section>";
  }

  /* Celdas de Info. Deportiva: [etiqueta, html del valor, ¿es chip?, testid]. Las comparten la card móvil y la pestaña «Datos» web. */
  function celdas(d, miembro) {
    const tieneClasif = d.clasificacionFuncional && d.clasificacionFuncional !== "—";
    const val = (t) => esc(t);
    const cells = [
      ["Deporte", '<div class="pf-sportchip" data-testid="perfil-deporte-chip">' + Ui.icon(Data.deporteIcono(d.deporte), { size: 16, color: "var(--orange-600)" }) + '<span class="t-tag">' + esc(d.deporte) + "</span></div>", true, "perfil-info-deporte"],
      ["Tipo de deporte", val(d.tipo), false, "perfil-info-tipo"],
      [d.esEquipo ? "Género" : "Sexo", val(!d.sexo || !d.sexo.trim() ? "No registrado" : d.sexo), false, "perfil-info-sexo"],
    ];
    if (!miembro && tieneClasif) cells.push(["Clasificación funcional", val(d.clasificacionFuncional), false, "perfil-info-clasificacion"]);
    cells.push(["Estado", '<span data-testid="perfil-estado">' + Ui.chip(estadoEfectivo(d)) + "</span>", true, "perfil-info-estado"]);
    return cells;
  }

  function infoDeportiva(d, miembro) {
    const cells = celdas(d, miembro);
    let rows = "";
    for (let i = 0; i < cells.length; i += 2) {
      const par = cells.slice(i, i + 2);
      rows += '<div class="pf-irow">' + par.map((c) => '<div class="pf-ilabel t-body-small">' + esc(c[0]) + "</div>").join("") + (par.length < 2 ? "<div></div>" : "") +
        par.map((c) => '<div class="pf-ival t-body-small' + (c[2] ? " chipcell" : "") + '" data-testid="' + c[3] + '">' + c[1] + "</div>").join("") + "</div>";
    }
    return '<section class="pf-card" data-testid="perfil-info"><h3 class="t-subtitle pf-info-title">Info. Deportiva</h3><div class="pf-info-rows">' + rows + "</div></section>";
  }

  const ico = (n, s, c) => Ui.icon(n, { size: s, color: c });
  const iconBtn = (icon, label, href, testid) => '<a class="pf-iconbtn" href="' + esc(href) + '" aria-label="' + esc(label) + '" data-testid="' + testid + '">' + ico(icon, 20, "var(--orange-700)") + "</a>";
  /* Una sola acción por evaluación: «Editar» mientras el plazo siga abierto; «Ver» (solo lectura) cuando ya no se puede editar. */
  const acciones = (d, i, sufijo, soloVer) => '<div class="pf-acts">' + (!soloVer && puedeEditar(d, i)
    ? iconBtn("lapiz", "Editar evaluación", url(d, i, "editar"), "perfil-editar" + sufijo)
    : iconBtn("ojo-abierto", "Ver evaluación", url(d, i, "ver"), "perfil-ver" + sufijo)) + "</div>";

  const pruebaHeader = (p) => '<div class="pf-ph"><div class="t-caption cap">Prueba</div><b>' + esc(p.nombre) + "</b></div>";
  const metaRow = (icon, txt, color, two) => '<div class="pf-mrow' + (two ? " two" : "") + '"><span class="tx" style="color:' + color + '">' + esc(txt) + "</span>" + ico(icon, 14, "var(--gray-700)") + "</div>";
  const calificadoMeta = (p) => '<div class="pf-meta">' + (p.fecha ? metaRow("reloj", p.fecha, "var(--negro)", false) : "") + (p.evaluador ? metaRow("usuario", p.evaluador, "var(--gray-700)", true) : "") + "</div>";
  const bloqueado = (p, start, testid) => '<div class="pf-block' + (start ? " start" : "") + '" data-testid="' + testid + '"><i class="pf-block-ico" aria-hidden="true">' + Ui.icon("nwt-info-o", { size: 24, color: "currentColor" }) + "</i><b>" + esc(p.blockedReason || "No disponible") + "</b><span>No se puede calificar</span>" + (p.eventoId && p.blockedReason === "El evento aún no inicia" && Data.evento(p.eventoId) ? '<em class="pf-prog">' + Ui.chip("programado", "Programado") + "<span>El evento inicia el " + esc(Data.evento(p.eventoId).fecha.split("-")[0].trim()) + "</span></em>" : "") + "</div>";

  /* Card compacta de una prueba ya calificada: nombre (+ chip solo en «Calificar»), fecha, evaluador y plazo; ver/editar a la derecha.
     En el historial no lleva chip: estar ahí ya significa «Calificado». */
  function plazoTexto(d, i) {
    const r = PerfilRecientes.get(d.id, i), op = Evaluaciones.get(d.id, i);
    const hasta = (r && r.editableUntil) || (op && op.editableUntil) || "";
    if (!hasta) return "";
    return puedeEditar(d, i) ? "Editable hasta el " + Data.fechaLarga(hasta) : "El plazo de edición terminó el " + Data.fechaLarga(hasta);
  }
  function calificadaCard(d, i, conChip, soloVer) {
    const p = conMeta(d, i), plazo = soloVer ? "" : plazoTexto(d, i);
    /* Solo lectura (integrante de equipo): si aún se puede editar, el aviso va en la propia card y manda a editar desde el perfil del deporte; si no, no dice nada */
    const plazoEquipo = soloVer && puedeEditar(d, i) ? plazoTexto(d, i) : "";
    const fila = (icon, txt) => '<span class="pf-cmrow">' + ico(icon, 16, "var(--gray-700)") + '<span class="tx">' + esc(txt) + "</span></span>";
    /* Solo lectura con plazo vencido: no lleva la alerta negativa, así que el reposo se marca aquí */
    const reposo = soloVer && !puedeEditar(d, i) ? " pf-reposo" : "";
    return '<article class="pf-ccard' + reposo + '" data-testid="perfil-prueba-' + i + '"><div class="pf-cmain"><div class="pf-ctitle"><b>' + esc(p.nombre) + "</b>" + (conChip ? Ui.chip("calificado") : "") + "</div>" +
      '<div class="pf-cmeta">' + (p.fecha ? fila("reloj", p.fecha) : "") + (p.evaluador ? fila("usuario", p.evaluador) : "") +
      (plazo ? Ui.alertaMute(puedeEditar(d, i) ? "informative" : "negative", esc(plazo), "perfil-plazo-" + i) : "") +
      (plazoEquipo ? Ui.alertaMute("informative", esc(plazoEquipo) + '. Hazlo desde el <a href="#/deportista/' + esc(encodeURIComponent(d.id)) + '" data-testid="perfil-ir-equipo-' + i + '">perfil del deporte</a>.', "perfil-plazo-" + i) : "") + "</div></div>" +
      acciones(d, i, "-" + i, soloVer) + "</article>";
  }

  function pruebaCard(d, i, enHistorial, soloVer) {
    const p = conMeta(d, i), cal = calificada(d, i), estado = cal ? "calificado" : "sinCalificacion", t = "perfil-prueba-" + i;
    if (cal) return calificadaCard(d, i, !enHistorial, soloVer);
    return '<article class="pf-card row pf-prueba" data-testid="' + t + '"><div class="pf-flex1">' + pruebaHeader(p) + '<div class="chipgap" style="height:8px"></div>' + Ui.chip(estado) + "</div>" +
      '<div class="pf-cta">' + (evaluable(p) ? Ui.button({ title: "Iniciar calificación", variant: "primary", size: "small", fit: true, href: url(d, i), testid: "perfil-iniciar-" + i }) : bloqueado(p, false, "perfil-bloqueado-" + i)) + "</div></article>";
  }

  /* Pestañas del perfil individual: «Calificar» (pendientes y evaluaciones aún editables) e «Historial» (todas las completadas). */
  const TABS = [["calificar", "Calificar"], ["historial", "Historial"]];
  /* «Progresión» solo en deportistas individuales (los equipos y sus integrantes no tienen marca propia) */
  const tabsDe = (d, miembro) => (!miembro && !d.esEquipo ? TABS.concat([["progresion", "Progresión"]]) : TABS);
  const claveTab = (d, miembro) => { const k = ultimaTab[d.id]; return k === "progresion" && tabsDe(d, miembro).length > 2 ? k : k === "historial" ? k : "calificar"; };
  /* «Registrar resultado»: acción del perfil individual con pruebas medibles; abre la hoja (app) o el modal (web) */
  const registrar = (d, miembro) => (!miembro && !d.esEquipo && window.Marcas && Marcas.aplica(d)
    ? '<div class="pf-regrow"><nwt-button nwt-variant="quiet" nwt-size="small" icon="add" data-act="registrar-resultado" data-testid="perfil-registrar-resultado">Registrar resultado</nwt-button></div>' : "");
  /* Pestaña abierta por sujeto (web): al volver de calificar a un integrante se regresa a «Pruebas», no a «Datos» */
  const ultimaTab = {};
  const tabsHtml = (tabs = TABS, activa = tabs[0][0]) => '<div class="tabs" role="tablist" data-testid="perfil-tabs">' + tabs.map((t, i) => { const on = t[0] === activa; return '<button type="button" role="tab" class="tab' + (on ? " on" : "") + '" aria-selected="' + on + '" data-tab="' + i + '" data-key="' + t[0] + '" data-testid="perfil-tab-' + t[0] + '"><span class="tab-in"><span class="tab-txt">' + t[1] + '</span><span class="tab-bar"></span></span></button>'; }).join("") + '<span class="pf-tabind" aria-hidden="true"></span></div>';

  /* Agrupa índices de pruebas por evento (en curso primero, luego el resto en el orden de Data.eventos): [{ ev, idx }] */
  function agruparPorEvento(d, idx) {
    const ids = [...new Set(idx.map((i) => d.pruebas[i].eventoId || "e1"))];
    const rank = (e) => (e.estado === "enCurso" ? 0 : 1) * 100 + Data.eventos.indexOf(e);
    return ids.map((id) => Data.evento(id)).filter(Boolean).sort((x, y) => rank(x) - rank(y))
      .map((ev) => ({ ev, idx: idx.filter((i) => (d.pruebas[i].eventoId || "e1") === ev.id) }));
  }

  function porEvento(d, idx, siempre, soloVer) {
    const grupos = agruparPorEvento(d, idx);
    return grupos.map(({ ev: e, idx: ids }) => {
      const cards = ids.map((i) => pruebaCard(d, i, true, soloVer)).join("");
      const head = siempre || grupos.length > 1
        ? '<div class="pf-evgrupo" data-testid="perfil-evento-' + esc(e.id) + '"><span class="t-caption nm">' + esc(e.nombre) + "</span>" + Ui.chip(e.estado) + "</div>" : "";
      return head + cards;
    }).join("");
  }

  /* Edición del perfil (muestra): los cambios de identificación, contacto e información complementaria se guardan en el navegador
     por deportista y se leen desde Data.datosGenerales, así que la web y la app los ven igual. Salud y consentimientos quedan fuera (pendiente de PMO). */
  const CLAVE_PERFIL = "coc-perfil-editado";
  const leerEdiciones = () => { try { return JSON.parse(localStorage.getItem(CLAVE_PERFIL) || "{}") || {}; } catch (e) { return {}; } };
  const GRUPOS_EDITABLES = [["identificacion", "Identificación"], ["contacto", "Contacto"], ["complementaria", "Información complementaria"]];
  if (Data.datosGenerales && !Data.datosGenerales.editable) {
    const base = Data.datosGenerales;
    Data.datosGenerales = (d) => {
      const g = base(d), o = leerEdiciones()[d.id];
      if (o) GRUPOS_EDITABLES.forEach(([k]) => { g[k] = g[k].map(([l, v]) => [l, o[l] != null ? o[l] : v]); });
      return g;
    };
    Data.datosGenerales.editable = true;
  }

  function abrirEditarPerfil(d) {
    const g = Data.datosGenerales(d);
    const campos = GRUPOS_EDITABLES.map(([k, titulo]) => '<h2 class="chq-sec">' + titulo + '</h2><div class="chq-par">' +
      g[k].map(([l, v]) => '<nwt-text-field class="chq-f" nwt-size="large" label="' + esc(l) + '" data-l="' + esc(l) + '"></nwt-text-field>').join("") + "</div>").join("");
    Ui.openSheet({
      title: "Editar perfil",
      body: '<div class="chq chq-modal"><p class="chq-lead">Cambia los datos de ' + esc(d.nombre) + '. Son datos de muestra: no pasan a producción.</p><form class="chq-form" novalidate data-testid="perfil-editar-form">' + campos +
        '<div class="chq-acciones"><nwt-button nwt-variant="mute" data-act="cancelar" data-testid="perfil-editar-cancelar">Cancelar</nwt-button><nwt-button data-act="guardar" data-testid="perfil-editar-guardar">Guardar cambios</nwt-button></div></form></div>',
      onMount(el, close) {
        const vals = {};
        Ui.cuando("nwt-text-field", () => el.querySelectorAll("nwt-text-field[data-l]").forEach((f) => {
          const l = f.dataset.l, orig = GRUPOS_EDITABLES.flatMap(([k]) => g[k]).find((x) => x[0] === l);
          vals[l] = orig ? orig[1] : ""; f.value = vals[l];
          f.addEventListener("nwtChange", (e) => { vals[l] = String(e.detail == null ? "" : e.detail); });
        }));
        Ui.on(el, "click", "[data-act=cancelar]", () => close());
        Ui.on(el, "click", "[data-act=guardar]", () => {
          const todo = leerEdiciones(); todo[d.id] = Object.assign({}, todo[d.id], vals);
          try { localStorage.setItem(CLAVE_PERFIL, JSON.stringify(todo)); } catch (e) { /* sin almacenamiento: queda solo en esta vista */ }
          close(); Router.refresh();
          setTimeout(() => Ui.toast("Los datos de " + d.nombre + " quedaron actualizados.", "success", 3500, "Perfil actualizado"), 60);
        });
      },
    });
  }

  /* Descarga del perfil: un .xlsx con identidad, contacto, documentos e información complementaria (sin salud ni consentimientos). */
  function descargarPerfil(d) {
    const g = Data.datosGenerales(d), T = (v) => ({ v, s: "texto" });
    const DOC_TXT = { ok: "Entregado", pendiente: "Pendiente", vencido: "Vencido" };
    const sec = (t, xs) => [[], [{ v: t, s: "negrita" }]].concat(xs.map(([k, v]) => [k, T(v)]));
    const filas = [[{ v: "Perfil del deportista", s: "titulo" }],
      [{ v: "Deportista", s: "negrita" }, d.nombre], [{ v: "Deporte", s: "negrita" }, d.deporte], [{ v: "Categoría", s: "negrita" }, d.categoria || ""], [{ v: "Colegio o institución", s: "negrita" }, d.colegio || ""],
      [{ v: "Generado", s: "negrita" }, Evaluaciones.formatFechaHora(new Date()) + " · " + (Data.metodologo ? Data.metodologo.nombre : "")]]
      .concat(sec("Identificación", g.identificacion), sec("Contacto", g.contacto), sec("Documentos", g.documentos.map(([k, v]) => [k, DOC_TXT[v] || v])), sec("Información complementaria", g.complementaria));
    const slug = Data.norm(d.nombre).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    Xlsx.descargar("perfil-" + slug + ".xlsx", { hoja: "Perfil", columnas: [30, 48], filas });
    Ui.toast("El archivo quedó en tu dispositivo.", "success", 3500, "Perfil descargado");
  }

  /* Descarga del historial: un .xlsx con una fila por evaluación completada, de todos los eventos del ciclo. */
  const completadas = (d) => d.pruebas.map((_, i) => i).filter((i) => calificada(d, i));
  /* El Excel es del deportista: sus evaluaciones individuales y, si es integrante, la del equipo (es el mismo registro del equipo, no una copia). */
  function descargarHistorial(d) {
    const T = (v) => ({ v, s: "texto" }), t = esMiembro(d) ? Data.equipoDeMiembro(d.id) : null;
    const filas = [
      [{ v: "Historial de evaluaciones", s: "titulo" }],
      [{ v: "Deportista", s: "negrita" }, d.nombre],
      t ? [{ v: "Equipo", s: "negrita" }, t.nombre] : [],
      [{ v: "Deporte", s: "negrita" }, d.deporte],
      [{ v: "Categoría", s: "negrita" }, d.categoria],
      [{ v: "Colegio o institución", s: "negrita" }, d.colegio],
      [{ v: "Generado", s: "negrita" }, Evaluaciones.formatFechaHora(new Date()) + " · " + (Data.metodologo ? Data.metodologo.nombre : "")],
      [],
      ["Evento", "Estado del evento", "Evaluación", "Prueba", "Fecha de evaluación", "Evaluador", "Plazo de edición", "Países en la prueba", "N.º de atletas", "Aspecto técnico", "Aspecto táctico", "Preparación física", "Conclusiones", "Recomendaciones"].map((v) => ({ v, s: "encabezado" })),
    ];
    [[d, "Individual"], [t, "Equipo"]].filter((x) => x[0]).forEach(([src, tipo]) => agruparPorEvento(src, completadas(src)).forEach(({ ev, idx }) => idx.forEach((i) => {
      const p = conMeta(src, i), op = Evaluaciones.get(src.id, i) || {};
      filas.push([T(ev.nombre), ev.estadoLabel, tipo, T(p.nombre), p.fecha || "", T(p.evaluador || ""), T(plazoTexto(src, i)), T(op.countries || ""), typeof op.athletesCount === "number" ? op.athletesCount : (op.athletesCount || ""), T(op.technicalAspect || ""), T(op.tacticalAspect || ""), T(op.physicalPreparation || ""), T(op.conclusions || ""), T(op.recommendations || "")]);
    })));
    const slug = Data.norm(d.nombre).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    Xlsx.descargar("historial-evaluaciones-" + slug + ".xlsx", { hoja: "Historial", columnas: [34, 16, 14, 22, 24, 26, 36, 24, 12, 48, 48, 48, 48, 48], filas });
    Ui.toast("El archivo quedó en tu dispositivo.", "success", 3500, "Historial descargado");
  }

  function panelCalificar(d, evId) {
    const idx = d.pruebas.map((_, i) => i).filter((i) => (d.pruebas[i].eventoId || "e1") === evId && (!calificada(d, i) || puedeEditar(d, i)));
    return h2("Calificar deportista") + gap("s") +
      (idx.length ? '<p class="t-body pf-intro">Diligencia la evaluación técnico-metodológica por cada prueba, compuesta por las calificaciones psicológica, táctica y técnica.</p>' : "") + gap("m") +
      (idx.length ? idx.map((i) => pruebaCard(d, i)).join("") : '<div class="pf-empty" data-testid="perfil-calificar-vacio">' + ico("m-info_outline", 40, "var(--gray-400)") + "<p>No hay evaluaciones por calificar. Las completadas están en el historial.</p></div>");
  }

  /* Web: historial como tabla (NwtDatatable), una fila por evaluación completada */
  const COLS_HIST = [["Evento", 3.4], ["Prueba", 1.8], ["Fecha", 2], ["Evaluador", 2], ["Plazo de edición", 3.4], ["", 0.7]];
  function tablaHistorial(src, idx, soloVer) {
    const filas = agruparPorEvento(src, idx).flatMap(({ ev, idx: ids }) => ids.map((i) => ({ ev, i })));
    const celda = (n, h) => '<td class="nwt-datatable__cell" style="flex:' + COLS_HIST[n][1] + '">' + h + "</td>";
    const plazo = (i) => {
      const r = PerfilRecientes.get(src.id, i), op = Evaluaciones.get(src.id, i), hasta = (r && r.editableUntil) || (op && op.editableUntil) || "", edit = puedeEditar(src, i);
      if (!hasta || (soloVer && !edit)) return '<span class="pfw-nd">—</span>';
      return '<span class="pfw-plazo ' + (edit ? "info" : "neg") + '">' + (edit ? "Hasta el " : "Terminó el ") + esc(Data.fechaCorta(hasta)) + "</span>";
    };
    return '<div class="nwt-datatable pfw-tabla" data-testid="perfil-historial-lista"><div class="nwt-datatable__table"><table><thead class="nwt-datatable__head"><tr class="nwt-datatable__header">' +
      COLS_HIST.map((c) => '<th class="nwt-datatable__title" style="flex:' + c[1] + '">' + c[0] + "</th>").join("") + '</tr></thead><tbody class="nwt-datatable__body">' +
      filas.map(({ ev, i }) => {
        const p = conMeta(src, i);
        return '<tr class="nwt-datatable__record" data-testid="perfil-prueba-' + i + '">' +
          celda(0, '<span class="pfw-evc"><b>' + esc(ev.nombre) + "</b>" + Ui.chip(ev.estado, ev.estadoLabel) + "</span>") + celda(1, '<b class="pfw-pn">' + esc(p.nombre) + "</b>") +
          celda(2, esc(p.fecha || "—")) + celda(3, esc(p.evaluador || "—")) + celda(4, plazo(i)) + celda(5, acciones(src, i, "-" + i, soloVer)) + "</tr>";
      }).join("") + "</tbody></table></div></div>";
  }

  /* Web: título + subtítulo a la izquierda y la descarga como botón primary a su lado */
  const histCabeceraWeb = (txt, hay) => '<div class="pfw-histhead"><div>' + txt + "</div>" +
    (hay ? Ui.button({ title: "Descargar historial", variant: "primary", size: "small", fit: true, leftIcon: "m-download", act: "descargar-historial", testid: "perfil-descargar-historial" }) : "") + "</div>";

  function panelHistorial(d) {
    const idx = d.pruebas.map((_, i) => i).filter((i) => calificada(d, i));
    const intro = idx.length ? '<p class="t-body pf-intro">Evaluaciones completadas a este deportista a lo largo de los eventos del ciclo.</p>' : "";
    if (esWeb()) return histCabeceraWeb(h2("Historial de evaluaciones") + gap("s") + intro, idx.length) + gap("m") +
      (idx.length ? tablaHistorial(d, idx, false)
        : '<div class="pf-empty" data-testid="perfil-historial-vacio">' + ico("m-info_outline", 40, "var(--gray-400)") + "<p>Aún no hay evaluaciones completadas en los eventos del ciclo.</p></div>");
    return h2("Historial de evaluaciones") + gap("s") + intro + gap("m") +
      (idx.length ? Ui.button({ title: "Descargar historial", variant: "cream-outlined", leftIcon: "m-download", act: "descargar-historial", testid: "perfil-descargar-historial" }) + gap("m") : "") +
      (idx.length
        ? '<div data-testid="perfil-historial-lista">' + porEvento(d, idx, true) + "</div>"
        : '<div class="pf-empty" data-testid="perfil-historial-vacio">' + ico("m-info_outline", 40, "var(--gray-400)") + "<p>Aún no hay evaluaciones completadas en los eventos del ciclo.</p></div>");
  }

  const conTabs = (d, miembro, evId) => { const k = claveTab(d, miembro);
    return registrar(d, miembro) + tabsHtml(tabsDe(d, miembro), k) + gap("m") + '<div data-panel>' + panelWeb(d, miembro, k, evId) + "</div>"; };

  function calificarEnConjunto(d) {
    if (!d.pruebas.length) return "";
    const p = conMeta(d, 0);
    if (calificada(d, 0)) {
      const fila = (icon, txt) => '<div class="pf-mfila">' + ico(icon, 16, "var(--gray-700)") + '<span class="tx">' + esc(txt) + "</span></div>";
      return '<div class="pf-card row" data-testid="perfil-equipo-calificado"><div class="pf-flex1">' + (p.fecha ? fila("reloj", p.fecha) : "") + (p.evaluador ? fila("usuario", p.evaluador) : "") + "</div>" +
        '<div style="width:8px;flex:none"></div>' + acciones(d, 0, "-equipo") + "</div>";
    }
    if (evaluable(p)) return Ui.button({ title: "Calificar en conjunto", variant: "primary", href: url(d, 0), testid: "perfil-calificar-conjunto" });
    return '<div class="pf-card" data-testid="perfil-equipo-bloqueado">' + bloqueado(p, true, "perfil-bloqueado-equipo") + "</div>";
  }

  /* Fila de un integrante: se elige a quién calificar; cada uno tiene su propia evaluación y se califica de a uno */
  function filaIntegrante(m) {
    const p = m.pruebas[0], cal = !!p && calificada(m, 0);
    const accion = !p ? "" : cal ? acciones(m, 0, "-" + m.id)
      : evaluable(p) ? Ui.button({ title: "Iniciar calificación", variant: "primary", size: "small", fit: true, href: url(m, 0), testid: "perfil-integrante-calificar-" + m.id })
      : '<span class="t-caption c-gray-700" data-testid="perfil-integrante-bloqueado-' + esc(m.id) + '">No se puede calificar</span>';
    const reposo = !esWeb() && p && !cal && !evaluable(p) ? " pf-reposo" : "";
    return '<div class="pf-card row pf-fila-int' + reposo + '" data-testid="perfil-fila-' + esc(m.id) + '"><a class="pf-flex1 pf-fila-nombre" href="#/deportista/' + esc(encodeURIComponent(m.id)) + '" data-testid="perfil-integrante-' + esc(m.id) + '"><b>' + esc(m.nombre) + "</b>" + (esWeb() ? "" : '<span class="pf-fila-estado">' + Ui.chip(estadoEfectivo(m)) + "</span>") + "</a>" +
      '<div class="pf-fila-acc">' + (esWeb() ? Ui.chip(estadoEfectivo(m)) : "") + accion + "</div></div>";
  }

  function panelEquipo(d) {
    return h2("Evaluación del equipo") + gap("s") +
      '<p class="t-body pf-intro">Una sola calificación para todo el equipo. Es independiente de la de cada integrante.</p>' + gap("m") +
      calificarEnConjunto(d) + gap("l") + h2("Evaluaciones individuales") + gap("s") +
      (!d.miembros.length
        ? '<div class="pf-empty" data-testid="perfil-integrantes-vacio">' + ico("m-group_off_outlined", 40, "var(--gray-400)") + "<p>El equipo se encuentra sin integrantes</p></div>"
        : '<p class="t-body pf-intro" data-testid="perfil-integrantes-nota">Elige a quién calificar. Cada integrante tiene su propia evaluación y se califica de a uno, en cualquier orden.</p>' + gap("m") +
          d.miembros.map(filaIntegrante).join(""));
  }

  const sub = (t) => '<h3 class="t-body pf-sub"><b>' + esc(t) + "</b></h3>";
  const vacio = (t) => '<div class="pf-empty" data-testid="perfil-historial-vacio">' + ico("m-info_outline", 40, "var(--gray-400)") + "<p>" + t + "</p></div>";
  const listaHist = (src, idx, soloVer) => esWeb() ? tablaHistorial(src, idx, soloVer) : '<div data-testid="perfil-historial-lista">' + porEvento(src, idx, true, soloVer) + "</div>";

  /* Historial del equipo: su evaluación y, aparte, las de cada integrante */
  function historialEquipo(t) {
    const idx = completadas(t), conInd = t.miembros.map((m) => [m, completadas(m)]).filter((x) => x[1].length);
    const intro = '<p class="t-body pf-intro">Evaluaciones completadas a este equipo y a sus integrantes a lo largo de los eventos del ciclo.</p>';
    const cuerpo = (!idx.length && !conInd.length) ? vacio("Aún no hay evaluaciones completadas.")
      : sub("Evaluación del equipo") + (idx.length ? listaHist(t, idx, false) : '<p class="t-body pf-intro">El equipo aún no tiene evaluación completada.</p>') + gap("l") +
        sub("Evaluaciones individuales") + (conInd.length ? conInd.map(([m, ix]) => '<div class="pf-int-hist" data-testid="perfil-hist-' + esc(m.id) + '"><div class="t-caption pf-int-nm">' + esc(m.nombre) + "</div>" + listaHist(m, ix, false) + "</div>").join("") : '<p class="t-body pf-intro">Ningún integrante tiene evaluación completada.</p>');
    if (esWeb()) return histCabeceraWeb(h2("Historial de evaluaciones") + gap("s") + intro, false) + gap("m") + cuerpo;
    return h2("Historial de evaluaciones") + gap("s") + intro + gap("m") + cuerpo; /* el equipo no tiene descarga: va en el historial de cada deportista */
  }

  /* Integrante: sus evaluaciones individuales (editables) y, aparte, la del equipo (solo lectura: se edita desde el perfil del deporte) */
  function historialMiembro(m) {
    const t = Data.equipoDeMiembro(m.id), idx = completadas(m), idxT = t ? completadas(t) : [];
    const intro = '<p class="t-body pf-intro">Tus evaluaciones individuales y la del equipo, a lo largo de los eventos del ciclo.</p>';
    const cuerpo = (!idx.length && !idxT.length) ? vacio("Aún no hay evaluaciones completadas.")
      : sub("Evaluaciones individuales") + (idx.length ? listaHist(m, idx, false) : '<p class="t-body pf-intro">Aún no tiene evaluación individual completada.</p>') + gap("l") +
        sub("Evaluación del equipo") + (idxT.length ? listaHist(t, idxT, true) : '<p class="t-body pf-intro">El equipo aún no tiene evaluación completada.</p>');
    if (esWeb()) return histCabeceraWeb(h2("Historial de evaluaciones") + gap("s") + intro, idx.length) + gap("m") + cuerpo;
    return h2("Historial de evaluaciones") + gap("s") + intro + gap("m") + (idx.length ? Ui.button({ title: "Descargar historial", variant: "cream-outlined", leftIcon: "m-download", act: "descargar-historial", testid: "perfil-descargar-historial" }) + gap("m") : "") + cuerpo;
  }

  function miembroAviso() {
    return '<div class="pf-card pf-aviso" data-testid="perfil-aviso-miembro">' + ico("m-info_outline", 24, "var(--orange-700)") +
      '<p class="t-body">Este deportista tiene dos evaluaciones en la prueba: la suya y la del equipo ("Calificar en conjunto"). Son independientes y se hacen en cualquier orden.</p></div>';
  }

  /* Panel «Calificar» según el sujeto: individual, equipo (su evaluación + la de cada integrante) o integrante (sus pruebas + aviso) */
  const panelCalificarSujeto = (d, miembro, evId) => miembro ? miembroAviso() + gap("m") + panelCalificar(d, evId) : d.esEquipo ? panelEquipo(d) : panelCalificar(d, evId);
  const panelHistorialSujeto = (d, miembro) => (miembro ? historialMiembro(d) : d.esEquipo ? historialEquipo(d) : panelHistorial(d));
  /* Bloques del ciclo olímpico bajo las pestañas (móvil y web) */
  const cicloOlimpico = (d) => gap("l") + bloqueTrayectoria(d) + gap("m") + bloqueEvaluaciones(d);

  /* ── Perfil web (≥900 px): cabecera en card, navegación lateral y pestañas Datos / Pruebas / Historial ── */
  Ui.registerIcon("m-arrow_back", '<svg viewBox="0 0 24 24"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" fill="currentColor"/></svg>');
  Ui.registerIcon("m-person_outline", '<svg viewBox="0 0 24 24"><path d="M12 6c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2m0 9c2.7 0 5.8 1.29 6 2v1H6v-.99c.2-.72 3.3-2.01 6-2.01m0-11C9.79 4 8 5.79 8 8s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm0 9c-2.67 0-8 1.34-8 4v3h16v-3c0-2.66-5.33-4-8-4z" fill="currentColor"/></svg>');
  const esWeb = () => document.documentElement.classList.contains("web") && window.matchMedia("(min-width:900px)").matches;
  const tabsWeb = (d, miembro) => tabsDe(d, miembro);

  /* Franja de datos clave bajo la cabecera (web): etiqueta pequeña en mayúsculas, valor grande. «Estado» ya va junto al nombre. */
  function cardDatos(d, miembro) {
    const campos = celdas(d, miembro).filter((c) => c[3] !== "perfil-info-estado").map((c) => [c[0], c[1], c[3]]);
    campos[0][1] = '<span class="pfw-dep">' + Ui.icon(Data.deporteIcono(d.deporte), { size: 22, color: "var(--orange-700)" }) + "<span>" + esc(d.deporte) + "</span></span>";
    if (d.categoria) campos.splice(1, 0, ["Categoría", esc(d.categoria), "perfil-info-categoria"]);
    return '<div class="pfw-strip" data-testid="perfil-info" aria-label="' + (!miembro && d.esEquipo ? "Datos del deporte" : "Datos del deportista") + '">' +
      campos.map((c) => '<div class="pfw-campo"><span class="pfw-label">' + esc(c[0]) + '</span><div class="pfw-valor" data-testid="' + c[2] + '">' + c[1] + "</div></div>").join("") + "</div>";
  }

  /* Datos generales (web, muestra): Identificación y Contacto en una tarjeta ancha; Documentos con avance; Información complementaria */
  function datosWeb(d) {
    const g = Data.datosGenerales(d);
    const par = (k, v, t, ancho) => '<div class="pfw-par' + (ancho ? " ancho" : "") + '"><dt>' + esc(k) + "</dt><dd" + (t ? ' data-testid="' + t + '"' : "") + ">" + v + "</dd></div>";
    const ancho = (x) => /correo|e-?mail/i.test(x[0]), lista = (xs, id) => xs.slice().sort((x, y) => ancho(x) - ancho(y)).map((x, i) => par(x[0], esc(x[1]), "perfil-dg-" + id + "-" + i, ancho(x))).join("");
    const entregados = g.documentos.filter((x) => x[1] === "ok").length, tot = g.documentos.length;
    const docs = g.documentos.map((x, i) => { const e = DOC[x[1]];
      return '<li class="pfw-doc"><span>' + esc(x[0]) + '</span><span class="dg-est ' + e[2] + '" data-testid="perfil-dg-doc-' + i + '">' + Ui.icon(e[0], { size: 16, color: "currentColor" }) + "<span>" + e[1] + "</span></span></li>"; }).join("");
    const comp = g.complementaria, medida = (x) => { const m = /^([\d.,]+)\s*(.*)$/.exec(String(x[1])); return m ? '<b>' + esc(m[1]) + "</b>" + (m[2] ? "<small>" + esc(m[2]) + "</small>" : "") : "<b>" + esc(x[1]) + "</b>"; };
    const nums = comp.filter((x) => /^[\d.,]+\s*\S*$/.test(String(x[1]))), resto = comp.filter((x) => nums.indexOf(x) < 0);
    return '<section class="pfw-dg" data-testid="perfil-datos-generales"><div class="pfw-dg-izq">' +
      '<div class="pfw-card"><h2 class="pfw-h">Identificación</h2><dl class="pfw-pares">' + lista(g.identificacion, "id") + "</dl>" +
        '<hr class="pfw-sep"><h2 class="pfw-h">Contacto</h2><dl class="pfw-pares">' + lista(g.contacto, "ct") + "</dl></div>" + "@@CLASIF@@" + "</div>" +
      '<div class="pfw-dg-der"><div class="pfw-card" data-testid="perfil-dg-documentos"><div class="pfw-hrow"><h2 class="pfw-h">Documentos</h2><span class="pfw-prog"><b>' + entregados + " de " + tot + "</b> entregados</span></div>" +
        '<div class="pfw-bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + tot + '" aria-valuenow="' + entregados + '"><i style="width:' + (tot ? Math.round(entregados / tot * 100) : 0) + '%"></i></div><ul class="pfw-docs">' + docs + "</ul></div>" +
      '<div class="pfw-card pfw-comp" data-testid="perfil-dg-complementaria"><h2 class="pfw-h">Información complementaria</h2>' +
        (nums.length ? '<div class="pfw-medidas">' + nums.map((x) => '<div class="pfw-medida"><span>' + esc(x[0]) + "</span><p>" + medida(x) + "</p></div>").join("") + "</div>" : "") +
        resto.map((x) => '<div class="pfw-obs"><span>' + esc(x[0]) + "</span><p>" + esc(x[1]) + "</p></div>").join("") + "</div></div></section>" +
      '<p class="co-nota dg-muestra">Datos de muestra: no pasan a producción.</p>';
  }

  const datosWebConClasif = (d, miembro) => datosWeb(d).replace("@@CLASIF@@", clasificable(d, miembro) ? bloqueClasif(d) : "");

  const panelWeb = (d, miembro, key, evId) => key === "historial" ? panelHistorialSujeto(d, miembro) : key === "progresion" ? Progresion.panel(d) : panelCalificarSujeto(d, miembro, evId);

  function perfilWeb(d, miembro, evId) {
    const ev = Data.evento(evId), esDeporte = !miembro && d.esEquipo, titulo = esDeporte ? d.deporte : d.nombre, tab = claveTab(d, miembro);
    return '<div class="pfw" data-testid="perfil-web">' +
      '<a class="web-volver" href="#/eventos" data-act="volver" data-testid="perfil-volver">' + ico("m-arrow_back", 24, "currentColor") + "<span>" + (miembro ? "Volver al deporte" : ev ? "Volver al evento" : "Volver a eventos") + "</span></a>" +
      '<section class="pfw-head' + (esDeporte ? " deporte" : "") + '" data-testid="perfil-header"><div class="pfw-head-top">' +
        (esDeporte ? '<div class="pf-avatar pfw-av-deporte" data-testid="perfil-avatar" aria-hidden="true">' + ico(Data.deporteIcono(d.deporte), 44, "var(--orange-700)") + "</div>"
          : '<div class="pf-avatar" data-testid="perfil-avatar" aria-hidden="true">' + avatarInterior(d, titulo || "") + "</div>") +
        '<div class="pfw-id"><p class="pfw-eyebrow" data-testid="perfil-tipo">' + (miembro ? "Perfil del deportista" : esDeporte ? "Perfil del deporte" : "Perfil del deportista") + "</p>" +
        '<div class="pfw-name"><h1 class="t-h2" data-testid="perfil-nombre">' + esc(titulo) + '</h1><span data-testid="perfil-estado">' + Ui.chip(estadoEfectivo(d)) + "</span>" + Ui.clasificacion(d, { size: "medium" }) +
        (esDeporte ? '<span class="pfw-meta">' + d.miembros.length + (d.miembros.length === 1 ? " integrante" : " integrantes") + "</span>" : miembro ? '<span class="pfw-meta">Integrante del equipo</span>' : "") +
        "</div>" +
        (d.colegio ? '<p class="pfw-sub">' + esc(d.colegio) + "</p>" : "") + "</div>" +
        (esDeporte ? "" : '<div class="pfw-botones"><nwt-button nwt-variant="quiet" nwt-size="medium" icon="edit" data-act="editar-perfil" data-testid="perfil-editar">Editar</nwt-button><nwt-button nwt-size="medium" icon="download" data-act="descargar-perfil" data-testid="perfil-descargar">Descargar perfil</nwt-button></div>') +
        "</div>" + cardDatos(d, miembro) + "</section>" +
        (d.esEquipo ? (clasificable(d, miembro) ? gap("m") + bloqueClasif(d) : "") : gap("m") + datosWebConClasif(d, miembro)) +
        '<section class="pfw-main' + (tab === "historial" ? " sin-card" : "") + '">' + registrar(d, miembro) + tabsHtml(tabsWeb(d, miembro), tab) + gap("m") + '<div data-panel>' + panelWeb(d, miembro, tab, evId) + "</div></section>" + cicloOlimpico(d) + "</div>";
  }

  /* Evento por el que se llegó (?evento=); sin él, el primero que contiene al deportista. */
  const eventoActual = (d, ctx) => { const e = ctx && ctx.query && Data.evento(ctx.query.evento); return (e || Data.eventoDeDeportista(d.id) || {}).id || "e1"; };

  Router.add("/deportista/:id", {
    render(params, ctx) {
      const d = dep(params.id);
      if (!d) return Ui.page({ nav: "eventos", testid: "pantalla-deportista", body: Ui.empty("No encontramos al deportista", { icon: "m-search_off" }) });
      const miembro = esMiembro(d);
      const titulo = !miembro && d.esEquipo ? "Perfil del deporte" : "Perfil del deportista";
      if (esWeb()) return Ui.page({ nav: "eventos", testid: "pantalla-deportista", scroll: true, body: '<div class="pf" data-testid="perfil-contenido" data-es-equipo="' + (d.esEquipo && !miembro) + '">' + perfilWeb(d, miembro, eventoActual(d, ctx)) + "</div>" });
      const cuerpo = '<div class="pf-titlerow fija a-sangre" data-testid="perfil-barra"><a class="backlink" href="#/eventos" data-act="volver" data-testid="perfil-volver" aria-label="Volver">' + ico("m-chevron_left", 32, "var(--orange-700)") + "</a>" +
        '<h1 class="t-h1" style="color:var(--negro)" data-testid="perfil-titulo">' + titulo + "</h1></div>" + gap("m") + header(d) + gap("m") + infoDeportiva(d, miembro) + (d.esEquipo ? "" : gap("m") + datosGenerales(d)) +
        (clasificable(d, miembro) ? gap("m") + bloqueClasif(d) : "") + gap("l") +
        conTabs(d, miembro, eventoActual(d, ctx)) + cicloOlimpico(d);
      return Ui.page({ nav: "eventos", testid: "pantalla-deportista", scroll: true, body: '<div class="pf" data-testid="perfil-contenido" data-es-equipo="' + (d.esEquipo && !miembro) + '">' + cuerpo + "</div>" });
    },
    mount(root, params, ctx) {
      const d = dep(params.id), ev = d && Data.evento(eventoActual(d, ctx));
      /* DC-039: una sola barra fija; con scroll solo gana sombra y su texto pasa a «Perfil de <nombre>» (arriba no muestra el nombre) */
      const scroller = root.querySelector(".page-body"), barra = root.querySelector(".pf-titlerow"), h1 = root.querySelector("[data-testid=perfil-titulo]");
      if (d && scroller && barra && h1) {
        const arriba = h1.textContent, abajo = "Perfil de " + (!esMiembro(d) && d.esEquipo ? d.deporte : d.nombre);
        const sombra = Ui.fijar(scroller, barra);
        const texto = () => { h1.textContent = barra.classList.contains("pegada") ? abajo : arriba; };
        scroller.addEventListener("scroll", texto, { passive: true }); texto();
      }
      /* Subrayado deslizante bajo la pestaña activa (mide el texto de la pestaña) */
      const ind = root.querySelector(".pf-tabind");
      const moverInd = (t, animar) => {
        if (!ind || !t) return;
        const tin = t.querySelector(".tab-in"), caja = t.parentElement.getBoundingClientRect(), r = tin.getBoundingClientRect();
        ind.classList.toggle("sin-anim", !animar);
        ind.style.width = r.width + "px";
        ind.style.transform = "translateX(" + (r.left - caja.left) + "px)";
      };
      const activa = () => root.querySelector(".tab.on");
      /* Progresión pinta su gráfica al montarse y escucha los registros nuevos: se suelta al salir de la pestaña */
      let limpiarProg = null;
      const montarProgresion = () => { if (limpiarProg) { limpiarProg(); limpiarProg = null; } const panel = root.querySelector("[data-panel]"), t = activa();
        if (d && panel && t && t.dataset.key === "progresion") limpiarProg = Progresion.montar(panel, d); };
      montarProgresion();
      requestAnimationFrame(() => moverInd(activa(), false));
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => moverInd(activa(), false));
      window.addEventListener("resize", () => moverInd(activa(), false));
      const sinMovimiento = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      Ui.on(root, "click", ".tab", (e, t) => {
        const panel = root.querySelector("[data-panel]"); if (!d || !panel) return;
        if (t.classList.contains("on")) return;
        ultimaTab[d.id] = t.dataset.key;
        root.querySelectorAll(".tab").forEach((x) => { const on = x === t; x.classList.toggle("on", on); x.setAttribute("aria-selected", String(on)); });
        moverInd(t, true);
        const main = root.querySelector(".pfw-main"); if (main) main.classList.toggle("sin-card", t.dataset.key === "historial");
        panel.innerHTML = panelWeb(d, esMiembro(d), t.dataset.key, eventoActual(d, ctx));
        montarProgresion();
        /* Entrada suave del contenido nuevo */
        if (!sinMovimiento && panel.animate) panel.animate([{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], { duration: 220, easing: "ease-out" });
      });
      Ui.on(root, "click", "[data-act=registrar-resultado]", () => { if (d) Registrar.abrir(d, { alGuardar: () => { const t = root.querySelector(".tab[data-key=progresion]"); if (t) t.click(); } }); });
      Ui.on(root, "click", "[data-act=descargar-historial]", () => { if (!d) return; descargarHistorial(d); });
      Ui.on(root, "click", "[data-act=editar-perfil]", () => { if (d) abrirEditarPerfil(d); });
      Ui.on(root, "click", "[data-act=descargar-perfil]", () => { if (d) descargarPerfil(d); });
      Ui.on(root, "click", "[data-act=volver]", (e) => { e.preventDefault(); const eq = esMiembro(d) ? Data.equipoDeMiembro(d.id) : null; Router.back(eq ? "/deportista/" + encodeURIComponent(eq.id) + (ev ? "?evento=" + encodeURIComponent(ev.id) : "") : ev ? "/evento/" + ev.id : "/eventos"); });
      if (!d) return;
      /* Ciclo olímpico: el select guarda la marca (COC_PRIO) y el aviso confirma; las etiquetas se repintan al cambiar */
      const sel = root.querySelector(".co-select"), linea = root.querySelector(".co-linea");
      if (sel) {
        Ui.cuando("nwt-select", () => {
          sel.label = "Clasificación";
          sel.options = [{ key: SIN_CLASIF, label: "Sin clasificar", value: SIN_CLASIF }].concat(COC_PRIO.categorias.map((c) => ({ key: c.id, label: c.nombre, value: c.id })));
          sel.value = COC_PRIO.marca(d.id) || SIN_CLASIF;
        });
        sel.addEventListener("nwtChange", (e) => {
          const cat = e.detail && e.detail !== SIN_CLASIF ? e.detail : null;
          if (cat === COC_PRIO.marca(d.id)) return;
          COC_PRIO.marcar(d.id, cat);
          Ui.toast(d.nombre + (cat ? " quedó como «" + COC_PRIO.nombreCategoria(cat) + "»." : " quedó sin clasificar."), "success", 4000, "Clasificación guardada");
        });
      }
      if (linea) Ui.cuando("nwt-timeline", () => { linea.items = itemsTrayectoria(d); });
      const lineaEv = root.querySelector(".co-linea-ev");
      if (lineaEv) Ui.cuando("nwt-timeline", () => { lineaEv.items = itemsEvaluaciones(d); anexarVerEvaluacion(lineaEv, d); });
      const alCambiar = () => { Ui.repintarClasificacion(root); const def = root.querySelector("[data-testid=perfil-clasificacion-def]"); if (def) def.textContent = defClasif(d); };
      document.addEventListener("coc-prio-cambio", alCambiar);
      Ui.on(root, "click", "[data-act=ver-eval]", (e, el) => { location.hash = el.dataset.href; });
      Ui.on(root, "click", "[data-act=ir-evaluaciones]", () => {
        const b = root.querySelector("[data-testid=perfil-evals]"); if (!b) return;
        b.scrollIntoView({ behavior: sinMovimiento ? "auto" : "smooth", block: "start" });
        const h = b.querySelector(".co-tit"); if (h) h.focus({ preventScroll: true });
      });
      return () => { document.removeEventListener("coc-prio-cambio", alCambiar); if (limpiarProg) limpiarProg(); };
    },
  });
})();
