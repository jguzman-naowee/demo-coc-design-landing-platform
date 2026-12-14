/* Paginado de la plataforma sobre nwt-pagination (SDK), alineado a la derecha.
   html(): contenedor; wire(raiz, pagina, paginas, alCambiar): fija valores y escucha nwtChange. */
(function () {
  window.NwsPager = {
    html: function () { return '<div class="nws-pager"><nwt-pagination nwt-size="small"></nwt-pagination></div>'; },
    wire: function (raiz, pagina, paginas, alCambiar) {
      var np = raiz.querySelector('.nws-pager nwt-pagination'); if (!np) return;
      np.addEventListener('nwtChange', function (e) { var p = +e.detail || 1; if (p !== pagina) alCambiar(p); });
      if (window.customElements) customElements.whenDefined('nwt-pagination').then(function () { np.totalPages = paginas; np.currentPage = pagina; np.labelPage = 'Página'; np.labelOf = 'de'; });
    }
  };
})();
