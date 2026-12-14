/* Shell unificado (mockup aprobado en .design/eventos-unificado): <nwt-sidebar> + barra superior <nwt-toolbar>.
   Plataforma y Metodólogos lo montan igual; solo cambian ítems del menú, marca, usuario y si hay campana. */
(function () {
  'use strict';
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var BREAKPOINT = 1024;
  function whenDefined(tag, fn) { if (window.customElements) customElements.whenDefined(tag).then(fn); }
  function iniciales(n) { return String(n || '').split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase(); }
  function setTid(el, tid) { if (el && tid && el.getAttribute('data-testid') !== tid) el.setAttribute('data-testid', tid); }

  // Sin slot de marca en el SDK: logo · separador · nombre, como Metodólogos.
  function marcaHtml(m) {
    return '<a class="su-marca" href="' + esc(m.href) + '" aria-label="' + esc(m.label || m.nombre) + '"' + (m.testid ? ' data-testid="' + esc(m.testid) + '"' : '') + '>' +
      '<img src="' + esc(m.logo) + '" alt="" width="44" height="44"><span class="su-marca__sep" aria-hidden="true"></span><span class="su-marca__nombre">' + esc(m.nombre) + '</span></a>';
  }
  function campanaHtml(c) {
    return '<span class="su-campana">' +
      '<nwt-icon-button class="su-campana__btn" icon="notification" nwt-size="medium" nwt-variant="quiet" nwt-theme="neutral" label="Notificaciones"' +
        (c.act ? ' data-act="' + esc(c.act) + '"' : '') + (c.testid ? ' data-testid="' + esc(c.testid) + '"' : '') + '></nwt-icon-button>' +
      // nwt-icon-button no acepta badge: se superpone el nwt-badge.
      '<nwt-badge class="su-campana__n" nwt-theme="caution" nwt-size="small" nwt-variant="loud" role="status" hidden' + (c.insigniaTestid ? ' data-testid="' + esc(c.insigniaTestid) + '"' : '') + '></nwt-badge></span>';
  }
  function usuarioHtml(u) {
    var ops = (u.opciones || []).map(function (o) {
      return '<a class="su-usuario__op" href="' + esc(o.href) + '"' + (o.testid ? ' data-testid="' + esc(o.testid) + '"' : '') + '>' + (o.icon ? '<nwt-icon value="' + esc(o.icon) + '"></nwt-icon>' : '') + '<span>' + esc(o.label) + '</span></a>';
    }).join('');
    // nwt-popover no vuelve enfocable su disparador: el avatar va dentro de un botón nativo.
    return '<nwt-popover class="su-usuario" trigger-on="click" position="bottom" heading="' + esc(u.nombre) + '" description="' + esc(u.rol) + '">' +
      '<button type="button" class="su-usuario__btn" aria-label="Cuenta de ' + esc(u.nombre) + '"' + (u.testid ? ' data-testid="' + esc(u.testid) + '"' : '') + '>' +
        '<nwt-avatar nwt-size="small" nwt-color="blue">' + esc(iniciales(u.nombre)) + '</nwt-avatar></button>' +
      (ops ? '<div slot="content" class="su-usuario__ops">' + ops + '</div>' : '') + '</nwt-popover>';
  }

  /* o: { side, head, marca, usuario, campana?, accionesHtml?, onMenu(item), onLogout?, testids?: {colapsar, logout, nav(item)} } */
  function montar(o) {
    var side = o.side, head = o.head, tids = o.testids || {}, menus = [], viaMenu = false;
    var root = document.documentElement;
    side.setAttribute('breakpoint', String(BREAKPOINT));
    // La marca va en el slot antes de que Stencil hidrate (el bundle se carga con defer).
    if (!side.querySelector('.su-marca')) side.innerHTML = marcaHtml(o.marca);
    head.classList.add('su-top');
    head.innerHTML = '<nwt-icon-button class="su-top__menu" icon="drawer" label="Abrir menú" nwt-size="medium" nwt-variant="mute" hidden></nwt-icon-button>' +
      '<nwt-icon-button class="su-top__volver" icon="chevron-left" label="Volver" nwt-size="medium" nwt-variant="quiet" hidden></nwt-icon-button>' +
      '<nwt-toolbar class="su-top__bar"><div slot="actions" class="su-top__actions">' + (o.accionesHtml || '') +
        (o.campana ? campanaHtml(o.campana) : '') + usuarioHtml(o.usuario) + '</div></nwt-toolbar>';
    var $menu = head.querySelector('.su-top__menu'), $bar = head.querySelector('.su-top__bar'), $volver = head.querySelector('.su-top__volver');
    $volver.addEventListener('click', function () { if ($volver.dataset.href) location.hash = $volver.dataset.href; });
    var menuBtn = function () { return $menu.querySelector('button'); };
    // DC-202: el SDK no trae estado «con scroll» en la barra. Vale solo el scroll vertical del contenido bajo ella.
    var scroller = null;
    var sombra = function () { head.classList.toggle('su-top--sombra', !!scroller && scroller.isConnected && scroller.scrollTop > 0); };
    document.addEventListener('scroll', function (e) {
      var t = e.target === document ? document.scrollingElement : e.target;
      if (!t || !t.getBoundingClientRect || side.contains(t) || head.contains(t) || t.scrollHeight <= t.clientHeight + 1) return;
      if (t !== document.scrollingElement && Math.abs(t.getBoundingClientRect().top - head.getBoundingClientRect().bottom) > 2) return;
      scroller = t; sombra();
    }, true);
    window.addEventListener('hashchange', function () { requestAnimationFrame(sombra); });

    var esDrawer = function () { return side.classList.contains('nwt-sidebar--mode-drawer'); };
    var abierto = function () { return side.classList.contains('nwt-sidebar--open'); };
    function syncInert() { if (esDrawer() && !abierto()) side.setAttribute('inert', ''); else side.removeAttribute('inert'); }
    /* Estado del sidebar reflejado en <html> (su-drawer, su-colapsado): cada demo ajusta su contenido con eso. */
    function syncClases() {
      root.classList.toggle('su-drawer', esDrawer());
      root.classList.toggle('su-colapsado', side.classList.contains('nwt-sidebar--collapsed'));
      $menu.hidden = !esDrawer();
      var b = menuBtn(); if (b) b.setAttribute('aria-expanded', String(esDrawer() && abierto()));
      syncInert();
    }
    /* Stencil recrea los nodos al reasignar menus: los testids de los casos y aria-current se vuelven a poner. */
    function estampar() {
      setTid(side.querySelector('.nwt-sidebar__toolbar__button'), tids.colapsar);
      var out = side.querySelector('.nwt-sidebar__footer__logout');
      setTid(out, tids.logout);
      if (out && !o.onLogout && !out.hasAttribute('aria-disabled')) { out.setAttribute('aria-disabled', 'true'); out.title = 'No incluido en este prototipo'; }
      side.querySelectorAll('.nwt-sidebar__menu__link').forEach(function (a) {
        var m = menus.filter(function (x) { return x.route === a.getAttribute('href'); })[0];
        if (m && tids.nav) setTid(a, tids.nav(m));
        // DC-194: el SDK no tiene ítem deshabilitado; se apaga a mano (sin foco ni clic).
        if (m && m.disabled && a.getAttribute('aria-disabled') !== 'true') { a.setAttribute('aria-disabled', 'true'); a.tabIndex = -1; }
        var act = !!(m && m.active);
        if (act && a.getAttribute('aria-current') !== 'page') a.setAttribute('aria-current', 'page');
        else if (!act && a.hasAttribute('aria-current')) a.removeAttribute('aria-current');
      });
    }
    new MutationObserver(function () { syncClases(); estampar(); }).observe(side, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });

    side.addEventListener('nwtMenuClick', function (e) {
      viaMenu = true;
      if (o.onMenu) o.onMenu(e.detail || {});
      if (side.closeDrawer) side.closeDrawer();
    });
    side.addEventListener('nwtLogout', function () { if (o.onLogout) { if (side.closeDrawer) side.closeDrawer(); o.onLogout(); } });
    side.addEventListener('nwtOpenChange', function (e) {
      var open = !!e.detail;
      var b = menuBtn(); if (b) b.setAttribute('aria-expanded', String(open));
      if (open) { side.removeAttribute('inert'); var f = side.querySelector('.nwt-sidebar__toolbar__button'); if (f) setTimeout(function () { f.focus(); }, 0); }
      else if (!viaMenu && esDrawer() && b) b.focus();
      viaMenu = false;
    });
    /* Foco atrapado mientras el drawer está abierto. */
    side.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab' || !esDrawer() || !abierto()) return;
      var fs = side.querySelectorAll('a[href],button:not([disabled])');
      if (!fs.length) return;
      var first = fs[0], last = fs[fs.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    $menu.addEventListener('click', function (e) { e.stopPropagation(); side.removeAttribute('inert'); if (side.openDrawer) side.openDrawer(); });
    // Sin el backdrop del SDK (ver shell.css), el clic fuera del drawer lo cierra aquí.
    document.addEventListener('click', function (e) { if (esDrawer() && abierto() && !side.contains(e.target) && !$menu.contains(e.target) && side.closeDrawer) side.closeDrawer(); });

    whenDefined('nwt-icon-button', function () {
      $menu.componentOnReady().then(function () { var b = menuBtn(); if (b) { b.setAttribute('aria-controls', side.id || ''); syncClases(); } });
      if (o.campana) {
        var c = head.querySelector('.su-campana__btn');
        c.componentOnReady().then(function () { var b = c.querySelector('button'); if (b) { b.setAttribute('aria-haspopup', 'dialog'); b.setAttribute('aria-expanded', 'false'); } });
      }
    });
    whenDefined('nwt-sidebar', function () { side.menus = menus; syncClases(); });
    // Al navegar (p. ej. «Perfil»), el menú de usuario se cierra; nwt-popover no expone close(): se usa su disparador.
    window.addEventListener('hashchange', function () {
      var pop = head.querySelector('.su-usuario'), panel = pop && pop.querySelector('.nwt-popover__panel');
      if (panel && !panel.hidden) { var t = pop.querySelector('.nwt-popover__trigger'); if (t) t.click(); }
    });

    var api = {
      setMenus: function (arr) { menus = arr; whenDefined('nwt-sidebar', function () { side.menus = menus; }); },
      setBreadcrumbs: function (items) { whenDefined('nwt-toolbar', function () { $bar.breadcrumbs = items; }); },
      // DC-181: volver como icon button a la izquierda del breadcrumb; null lo oculta.
      setVolver: function (v) { $volver.hidden = !v; $volver.dataset.href = v ? v.href : ''; $volver.setAttribute('label', v ? v.label : 'Volver'); },
      insignia: function (n) {
        var b = head.querySelector('.su-campana__n'), c = head.querySelector('.su-campana__btn');
        if (!b) return;
        b.textContent = n || ''; b.hidden = !n;
        if (c) c.setAttribute('label', 'Notificaciones' + (n ? ', ' + n + ' sin leer' : ''));
      },
      campanaBoton: function () { var c = head.querySelector('.su-campana__btn'); return c && c.querySelector('button'); },
      visible: function (v) { side.hidden = !v; head.hidden = !v; }
    };
    syncClases();
    return api;
  }

  window.ShellUnificado = { montar: montar, marcaHtml: marcaHtml, BREAKPOINT: BREAKPOINT };
})();
