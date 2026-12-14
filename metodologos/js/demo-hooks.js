/* Ganchos del marco de demos: ruta, simulación de estados y restablecer. Inertes si la app se abre sola. */
(() => {
  "use strict";
  const WEB = document.documentElement.classList.contains("web"), EN_MARCO = window.parent !== window;
  const KEYS = ["naowee.web.estado", "naowee.metodologos.sesion", "met:web:sidebar:colapsado"]; /* la última: persist-key del menú web */
  const ESTADOS = [["normal", "Normal"], ["cargando", "Cargando"], ["error", "Error"], ["sinconexion", "Sin conexión"], ["vacio", "Vacío"]];
  const estado = () => { try { return localStorage.getItem(KEYS[0]) || "normal"; } catch (e) { return "normal"; } };

  /* «Restablecer datos» del panel: borra lo de la demo y vuelve al login conservando marco=1 (sin ?sesion=1 que lo re-entre). */
  window.DEMO = window.DEMO || {};
  window.DEMO.restablecer = () => {
    KEYS.forEach((k) => { try { localStorage.removeItem(k); } catch (e) { /* sin almacenamiento */ } });
    try { sessionStorage.removeItem("metodologos.casosWeb"); } catch (e) { /* sin almacenamiento */ }
    const q = new URLSearchParams(location.search); q.set("sesion", "0");
    location.replace(location.pathname + "?" + q + "#/login");
  };
  /* ?aviso=<tipo>&d=<deportista>&idx=<n>: hace llegar una notificación al cargar (los casos web 6.x; el runner no inyecta pasos). */
  const qa = new URLSearchParams(location.search);
  if (qa.get("aviso") && window.Alertas) { Alertas.llegar(qa.get("aviso"), qa.get("d"), +qa.get("idx") || 0); if (window.Ui && Ui.actualizarCampana) Ui.actualizarCampana(); }
  if (!EN_MARCO) return;

  /* Ruta: el marco conserva el hash al cambiar de rol o de app; si aquí no existe, se cae al listado. */
  const aviso = () => { try { window.parent.postMessage({ type: "demo-ruta", hash: location.hash || "" }, "*"); } catch (e) { /* sin padre */ } };
  const pendiente = () => { if (document.querySelector('[data-testid="pantalla-pendiente"]')) { Router.replace("/eventos"); return true; } return false; };
  addEventListener("hashchange", () => { if (!pendiente()) aviso(); });
  if (!pendiente()) aviso();

  /* Simulación: solo la web trae estados (carga, error, sin conexión, vacío); el móvil manda grupos vacíos. */
  const publicar = () => window.parent.postMessage({ type: "demo-sim", grupos: WEB ? [{ id: "estado", etiqueta: "Estado", valor: estado(), opciones: ESTADOS.map(([valor, etiqueta]) => ({ valor, etiqueta })) }] : [] }, "*");
  addEventListener("message", (e) => {
    const d = e.data || {};
    if (e.source !== window.parent) return;
    if (d.type === "demo-sim-get") publicar();
    if (d.type === "demo-sim-set" && d.id === "estado" && window.Estados) { Estados.set(d.valor); publicar(); }
  });
  publicar();
})();
