/* Sesión de mentira. Se conserva en localStorage hasta «Cerrar sesión»: la demo abre en el login y no lo vuelve a pedir.
   La app real inicia sesión con Keycloak en un WebView; aquí «Ingresar» entra directo con el usuario fijo de Data. */
(() => {
  "use strict";
  const K = "naowee.metodologos.sesion";
  const leer = () => { try { return localStorage.getItem(K) === "1"; } catch (e) { return false; } };
  const guardar = (v) => { try { if (v) localStorage.setItem(K, "1"); else localStorage.removeItem(K); } catch (e) { /* sin almacenamiento: dura lo que la página */ } };
  /* `?sesion=1` (los casos que no son el de login) entra ya con sesión; `?sesion=0` parte sin ella (el caso de login). */
  const q = new URLSearchParams(location.search).get("sesion");
  if (q === "0") guardar(false); else if (q !== null) guardar(true);
  let user = leer() ? Data.usuario : null;
  window.Session = {
    get user() { return user; },
    get isLoggedIn() { return !!user; },
    login() { user = Data.usuario; guardar(true); return user; },
    logout() { user = null; guardar(false); },
  };
})();
