/* Deportes asignados al metodólogo de la sesión (shared/priorizacion.js). Extiende Data con metodologoCodigo,
   misDeportes(), esMiDeporte(nombre) y alcance.mis: «Mis deportes» o «Todos» en el listado, solo en memoria. */
(() => {
  "use strict";
  const D = window.Data, P = window.COC_PRIO;
  /* Muestra, no pasa a prod: la sesión es «Juan José Pérez Granados» y no hay cruce con los códigos del consolidado.
     RTELLEZ es el código cuyos deportes más aparecen en los eventos de la demo (Gimnasia, Tenis de mesa). */
  D.metodologoCodigo = "RTELLEZ";
  D.misDeportes = () => (P ? P.deportesDe(D.metodologoCodigo) : []);
  D.esMiDeporte = (nombre) => D.misDeportes().some((x) => D.norm(x) === D.norm(nombre || ""));

  /* Dentro de un caso guiado se parte de «Todos»: los pasos ya escritos buscan deportistas fuera de estos deportes */
  const enCaso = () => {
    if (document.documentElement.classList.contains("wc-play")) return true;
    try { const s = JSON.parse(sessionStorage.getItem("metodologos.casosWeb") || "null"); if (s && s.id) return true; } catch (e) { /* sin almacenamiento */ }
    try { return window.parent !== window && (window.parent.document.documentElement.classList.contains("caso-activo") || window.parent.document.body.classList.contains("con-caso")); } catch (e) { return false; }
  };
  D.alcance = { mis: !enCaso() };
})();
