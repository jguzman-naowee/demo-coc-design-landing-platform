/* Dentro del marco, avisa la ruta para que el panel conserve dónde estás al cambiar de rol. */
(function () {
  /* Restablecer datos del panel del marco: borra las claves de la demo (coc.*, nws:*) y recarga. */
  window.DEMO = window.DEMO || {};
  window.DEMO.restablecer = function () {
    [window.localStorage, window.sessionStorage].forEach(function (s) {
      try { Object.keys(s).forEach(function (k) { if (/^(coc\.|nws:)/.test(k)) s.removeItem(k); }); } catch (e) { /* sin almacenamiento */ }
    });
    location.reload();
  };
  if (window.parent === window) return;
  function avisar() {
    var h = location.hash || '';
    try { window.parent.postMessage({ type: 'demo-ruta', hash: h }, '*'); } catch (e) {}
  }
  window.addEventListener('hashchange', avisar); avisar();
})();
