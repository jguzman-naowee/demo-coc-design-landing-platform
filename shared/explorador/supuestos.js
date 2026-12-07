/* Registro único de supuestos del explorador: de aquí salen la marca en las fichas, los pendientes del
   marco y los pedidos a dev. `eventos`: 'real' (Santa Fe), 'sinteticos' o '*'. */
(function () {
  'use strict';
  if (window.OLCX_SUPUESTOS) return;

  window.OLCX_PEDIDOS = {
    1: 'Identificador estable de deportista en resultados y servicio de ficha (foto, nacimiento, club, disciplina).',
    2: 'Renombrar «delegation» (hoy trae el nombre del deportista) a «athlete_name» y agregar la delegación como entidad: id, nombre, tipo (país, municipio, independiente) y país opcional.',
    3: 'Escenario por ronda y catálogo de sedes con sus escenarios, dirección y coordenadas.',
    4: 'Prueba madre explícita que agrupe series, semifinales y final.',
    5: 'Hora en todas las rondas.',
    6: 'Medallero oficial por servicio, contado solo en las rondas que entregan medalla.',
    7: 'Ciudad como entidad, con su país anfitrión.'
  };

  window.OLCX_SUPUESTOS = [
    { id: 'dep-id', tipo: 'supuesto', entidad: 'deportista', eventos: '*', pedido: 1,
      texto: 'La API solo trae el nombre: el identificador se arma con nombre y delegación. Dos homónimos de la misma delegación se verían como una sola persona.' },
    { id: 'dep-perfil', tipo: 'supuesto', entidad: 'deportista', eventos: '*', pedido: 1,
      texto: 'Foto, fecha de nacimiento y club no existen en la API. No se inventan.' },
    { id: 'dep-sindelegacion', tipo: 'supuesto', entidad: 'deportista', eventos: 'real', pedido: 2,
      texto: 'El resultado no trae delegación para este nombre.' },
    { id: 'delegacion-entidad', tipo: 'supuesto', entidad: 'delegacion', eventos: '*', pedido: 2,
      texto: 'La API no tiene delegaciones: se derivan del código de país. Toda delegación es hoy de tipo país.' },
    { id: 'prueba-madre', tipo: 'derivado', entidad: 'prueba', eventos: '*', pedido: 4,
      texto: 'Las rondas se agrupan por deporte, nombre y sexo; la API no dice qué series y finales son una misma prueba.' },
    { id: 'ronda-hora', tipo: 'supuesto', entidad: 'ronda', eventos: 'real', pedido: 5,
      texto: 'La hora no viene en esta ronda.' },
    { id: 'esc-real', tipo: 'supuesto', entidad: 'escenario', eventos: 'real', pedido: 3,
      texto: 'La API trae el escenario vacío en todas las rondas: este nombre es ilustrativo y se asigna por deporte.' },
    { id: 'esc-sintetico', tipo: 'supuesto', entidad: 'escenario', eventos: 'sinteticos', pedido: 3,
      texto: 'Evento de muestra: el escenario se toma de las sedes del evento según el tipo de deporte.' },
    { id: 'sede-complejo', tipo: 'supuesto', entidad: 'sede', eventos: '*', pedido: 3,
      texto: 'No hay catálogo de sedes: la agrupación de escenarios en sedes es ilustrativa.' },
    { id: 'sede-ubicacion', tipo: 'supuesto', entidad: 'sede', eventos: '*', pedido: 3,
      texto: 'Dirección y mapa por confirmar.' },
    { id: 'ciudad-entidad', tipo: 'supuesto', entidad: 'ciudad', eventos: '*', pedido: 7,
      texto: 'La ciudad sale del texto «lugar» del evento; no es una entidad en la API.' },
    { id: 'medallero-parcial', tipo: 'supuesto', entidad: 'delegacion', eventos: 'real', pedido: 6,
      texto: 'Medallero sumado en el navegador con 8 de 14 jornadas descargadas.' }
  ];

  window.OLCX_SUPUESTO = function (id) {
    for (var i = 0; i < window.OLCX_SUPUESTOS.length; i++) if (window.OLCX_SUPUESTOS[i].id === id) return window.OLCX_SUPUESTOS[i];
    return null;
  };
})();
