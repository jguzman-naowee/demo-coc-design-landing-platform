/* Clasificación del Ciclo Olímpico (priorizados y estratégicos), del consolidado de priorización del COC (4-dic-2026).
   Solo conteos por deporte y códigos de metodólogo: SIN nombres de atletas. Marcas y asignaciones son MUESTRA en
   localStorage y no pasan a producción. La lista de deportes olímpicos es PROVISIONAL (pendiente del COC). */
(function () {
  var CATEGORIAS = [
    { id: 'prio', tema: 'secondary', nombre: 'Priorizado', corto: 'Priorizado', def: "Atleta con expectativa de medalla (oro, plata o bronce) en Juegos Olímpicos o Mundiales de Mayores de deportes olímpicos, u oro en Panamericanos." },
    { id: 'mundial', tema: 'informative', nombre: 'Estratégico · Mundial', corto: 'Estratégico', def: "Expectativa de resultado internacional: plata o bronce en Panamericanos Lima 2027, diploma olímpico (4.º a 8.º) o medalla en un Mundial de Mayores de un deporte no olímpico." },
    { id: 'mayores', tema: 'informative', nombre: 'Estratégico · Mayores', corto: 'Estratégico', def: "Medallista (oro, plata o bronce) de Centroamericanos o Suramericanos en pruebas individuales; oro o plata en dobles, ternas y equipos." },
    { id: 'juvenil', tema: 'informative', nombre: 'Estratégico · Juvenil', corto: 'Estratégico', def: "Medallista en Suramericanos Juveniles, diploma en Olímpicos de la Juventud, u oro en Bolivarianos de la Juventud." }
  ];
  var DEPORTES = {"Atletismo": {"prio": 20, "mundial": 20, "mayores": 0, "juvenil": 20, "metodologos": ["MTALERO"], "olimpico": true}, "Bowling": {"prio": 0, "mundial": 4, "mayores": 6, "juvenil": 8, "metodologos": ["RTELLEZ"], "olimpico": false}, "Boxeo": {"prio": 4, "mundial": 5, "mayores": 4, "juvenil": 6, "metodologos": ["JPADILLA"], "olimpico": true}, "Béisbol": {"prio": 0, "mundial": 0, "mayores": 0, "juvenil": 0, "metodologos": [], "olimpico": true}, "Canotaje": {"prio": 0, "mundial": 4, "mayores": 10, "juvenil": 0, "metodologos": ["JVERDUGO"], "olimpico": true}, "Ciclismo": {"prio": 25, "mundial": 14, "mayores": 23, "juvenil": 15, "metodologos": ["JVERDUGO"], "olimpico": true}, "Esgrima": {"prio": 3, "mundial": 13, "mayores": 3, "juvenil": 11, "metodologos": ["JPADILLA"], "olimpico": true}, "Esquí": {"prio": 0, "mundial": 4, "mayores": 12, "juvenil": 0, "metodologos": ["RTELLEZ"], "olimpico": false}, "Fútbol": {"prio": 0, "mundial": 0, "mayores": 0, "juvenil": 0, "metodologos": [], "olimpico": true}, "Gimnasia": {"prio": 2, "mundial": 14, "mayores": 0, "juvenil": 5, "metodologos": ["RTELLEZ"], "olimpico": true}, "Judo": {"prio": 1, "mundial": 4, "mayores": 9, "juvenil": 0, "metodologos": ["JPADILLA"], "olimpico": true}, "Karate": {"prio": 0, "mundial": 0, "mayores": 0, "juvenil": 0, "metodologos": [], "olimpico": false}, "Levantamiento de pesas": {"prio": 5, "mundial": 7, "mayores": 11, "juvenil": 19, "metodologos": ["JVERDUGO"], "olimpico": true}, "Lucha": {"prio": 0, "mundial": 0, "mayores": 0, "juvenil": 0, "metodologos": [], "olimpico": true}, "Natación": {"prio": 1, "mundial": 12, "mayores": 19, "juvenil": 16, "metodologos": ["MTALERO"], "olimpico": true}, "Patinaje": {"prio": 3, "mundial": 6, "mayores": 34, "juvenil": 3, "metodologos": ["MTALERO"], "olimpico": true}, "Remo": {"prio": 0, "mundial": 0, "mayores": 0, "juvenil": 0, "metodologos": [], "olimpico": true}, "Squash": {"prio": 6, "mundial": 3, "mayores": 0, "juvenil": 8, "metodologos": ["RTELLEZ"], "olimpico": true}, "Taekwondo": {"prio": 6, "mundial": 6, "mayores": 6, "juvenil": 7, "metodologos": ["JPADILLA"], "olimpico": true}, "Tenis": {"prio": 3, "mundial": 7, "mayores": 9, "juvenil": 15, "metodologos": ["RTELLEZ"], "olimpico": true}, "Tenis de mesa": {"prio": 0, "mundial": 4, "mayores": 10, "juvenil": 15, "metodologos": ["RTELLEZ"], "olimpico": true}, "Tiro con arco": {"prio": 12, "mundial": 0, "mayores": 0, "juvenil": 8, "metodologos": ["RTELLEZ"], "olimpico": true}, "Triatlón": {"prio": 0, "mundial": 1, "mayores": 5, "juvenil": 1, "metodologos": ["MTALERO"], "olimpico": true}, "Voleibol": {"prio": 0, "mundial": 0, "mayores": 0, "juvenil": 0, "metodologos": [], "olimpico": true}};
  var K_MARCAS = 'coc:prio:marcas:v1', K_ASIG = 'coc:prio:asignaciones:v1';
  function leer(k, base) { try { return JSON.parse(localStorage.getItem(k)) || base; } catch (e) { return base; } }
  function guardar(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} document.dispatchEvent(new CustomEvent('coc-prio-cambio')); }
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim(); }
  var IDX = {}; Object.keys(DEPORTES).forEach(function (n) { IDX[norm(n)] = n; });
  function deporte(nombre) { var n = IDX[norm(nombre)]; return n ? DEPORTES[n] : null; }
  window.COC_PRIO = {
    categorias: CATEGORIAS,
    deportes: DEPORTES,
    deporteConPriorizados: function (nombre) { var d = deporte(nombre); return !!(d && d.prio > 0); },
    deporteConClase: function (nombre) { var d = deporte(nombre); return !!(d && d.prio + d.mundial + d.mayores + d.juvenil > 0); },
    /* Etiqueta del deporte: priorizado si tiene alguien en esa categoría; si no, estratégico; si no, null */
    claseDeDeporte: function (nombre) { var d = deporte(nombre); if (!d) return null; return d.prio ? 'prio' : (d.mundial || d.mayores || d.juvenil) ? 'estrategico' : null; },
    /* Etiqueta visible del deporte (provisional, sale de los conteos): Prioritario / Estratégico / En desarrollo */
    etiquetaDeporte: function (nombre) { var c = this.claseDeDeporte(nombre); return c === 'prio' ? { id: 'prio', texto: 'Prioritario', tema: 'secondary' } : c === 'estrategico' ? { id: 'estrategico', texto: 'Estratégico', tema: 'informative' } : { id: 'desarrollo', texto: 'En desarrollo', tema: 'neutral' }; },
    esOlimpico: function (nombre) { var d = deporte(nombre); return !!(d && d.olimpico); },
    /* Marca por deportista (clave estable): la fija el metodólogo y se puede cambiar */
    marca: function (id) { return leer(K_MARCAS, {})[id] || null; },
    marcar: function (id, cat) { var m = leer(K_MARCAS, {}); if (cat) m[id] = cat; else delete m[id]; guardar(K_MARCAS, m); },
    nombreCategoria: function (id) { var c = CATEGORIAS.filter(function (x) { return x.id === id; })[0]; return c ? c.nombre : ''; },
    /* Metodólogos: base = la del consolidado; la asignación se puede editar */
    metodologos: function () { var s = {}; Object.keys(DEPORTES).forEach(function (n) { DEPORTES[n].metodologos.forEach(function (m) { s[m] = 1; }); }); return Object.keys(s).sort(); },
    nombreMetodologo: function (c) { return c.charAt(0) + '. ' + c.slice(1).charAt(0) + c.slice(2).toLowerCase(); },
    asignaciones: function () {
      var e = leer(K_ASIG, null); if (e) return e;
      var a = {}; Object.keys(DEPORTES).forEach(function (n) { DEPORTES[n].metodologos.forEach(function (m) { (a[m] = a[m] || []).push(n); }); }); return a;
    },
    asignar: function (met, deportes) { var a = this.asignaciones(); a[met] = deportes; guardar(K_ASIG, a); },
    deportesDe: function (met) { return this.asignaciones()[met] || []; }
  };
})();
