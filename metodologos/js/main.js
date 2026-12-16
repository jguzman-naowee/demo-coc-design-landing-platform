/* Arranque: guard de sesión y primera ruta. El móvil arranca en #/login, que trae el splash. */
(() => {
  "use strict";
  const PUBLICAS = ["/login"];
  /* Web: como Plataforma y Landing, sin splash ni login; entra directo con sesión a Eventos. */
  if (document.documentElement.classList.contains("web")) {
    Router.guard((path) => {
      if (!Session.isLoggedIn) Session.login(); /* cualquier salida (perfil, «Restablecer») vuelve con sesión */
      return path === "/login" ? "/eventos" : null;
    });
    Router.start("/eventos");
    return;
  }
  /* app_router.dart::_guard: sin sesión solo /login; con sesión, /login → /eventos */
  Router.guard((path) => {
    if (path === "/celular") return null; /* inicio del celular simulado (alertas): se ve con o sin sesión */
    if (!Session.isLoggedIn) return PUBLICAS.includes(path) ? null : "/login";
    return PUBLICAS.includes(path) ? "/eventos" : null;
  });
  Router.start("/login");
})();
