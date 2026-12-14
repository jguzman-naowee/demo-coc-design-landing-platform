/* Datos de deportistas ampliados (complementa data.js; mismo origen: lib/shared/sample/coc_sample.dart).
   data.js ya porta _deportistas, _deportistasConjunto, los integrantes, los eventos y el usuario. Este archivo:
   - completa los campos de DeportistaVm/PruebaVm que data.js omite (eventCode, organizationCode, participantCode,
     disciplineCode, liteDisciplineCode con sus defaults del Dart);
   - expone los helpers/contratos para las pantallas de evento, deportista, evaluación y perfil.
   NO se inventan datos: coc_sample.dart no trae evaluaciones de ejemplo ni catálogos; las listas de filtros se derivan
   de los datos fijos (mismas opciones que OcDeportistaFilterSheet) y la opinión de solo lectura la arma cada pantalla
   con los campos de la PruebaVm (fecha, evaluador) igual que la app cuando no hay respuesta del backend.

   Contrato (window.Data):
     Data.eventos[i].deportistas        DeportistaVm[] (individuales + conjunto, mismos objetos en e1/e2/e3)
     Data.deportistaById(id)            DeportistaVm | null (incluye integrantes: c1-m1 ...)
     Data.eventoDeDeportista(id)        EventoVm | null (primer evento que lo contiene; todos comparten la lista)
     Data.metodologo                    { nombre, rol, email }   (metodologoNombre / metodologoRol / metodologoEmail)
     Data.filtros                       { estados:[{label,value}], generos:[...], todosLosDeportes }
     Data.deportesDelEvento(evento)     nombres de deporte distintos (orden de aparición) = "Deportes a calificar"
     Data.deportesOrdenados(evento)     lo mismo, ordenado A-Z (dropdown del filtro)
     Data.deporteIcono(nombre)          nombre de icono (ICONS) del deporte (deporteIconoAsset)
     Data.categorias / Data.deportes    catálogos derivados de los datos fijos
   Estados de calificación: "calificado" | "sinCalificacion" (OcStatus). */
(() => {
  "use strict";
  const D = window.Data;

  /* Defaults de PruebaVm / DeportistaVm que data.js no rellena */
  /* Todos los deportistas conocidos: la lista común y las propias de cada evento (p. ej. Dakar), con sus integrantes */
  const base = [...new Set(D.deportistas.concat(D.eventos.flatMap((e) => e.deportistas)))];
  const all = base.concat(base.flatMap((d) => d.miembros));
  all.forEach((d) => {
    ["eventCode", "organizationCode"].forEach((k) => { if (d[k] == null) d[k] = ""; });
    d.pruebas.forEach((p) => ["participantCode", "disciplineCode", "liteDisciplineCode"].forEach((k) => { if (p[k] == null) p[k] = ""; }));
  });

  const unicos = (xs) => xs.filter((x, i) => x && xs.indexOf(x) === i);
  const sinAcentos = (s) => D.norm(s);

  /* deporte_iconos.dart::deporteIconoAsset (más específicos primero) */
  const ICONOS = [
    ["subacuatica", "actividades-sub-acuaticas"], ["natacion", "natacion"], ["acuatico", "natacion"], ["atletismo", "atletismo"],
    ["ciclismo", "ciclismo"], ["gimnasia", "gimnasia"], ["tenis de mesa", "tenis-de-mesa"], ["tenis", "tenis"],
    ["baloncesto", "baloncesto"], ["voleibol", "voleibol"], ["futbol sala", "futbol-sala"], ["futsal", "futbol-sala"],
    ["futbol", "futbol"], ["balonmano", "balon-mano"], ["balon mano", "balon-mano"], ["boccia", "Boccia"], ["badminton", "badminton"],
    ["boxeo", "boxeo"], ["judo", "judo"], ["karate", "karate"], ["taekwondo", "taekwondo"], ["lucha", "lucha"], ["esgrima", "esgrima"],
    ["patinaje", "patinaje"], ["tejo", "tejo"], ["triatlon", "triatlon"], ["rugby", "rugby"], ["beisbol", "beisbol"], ["softbol", "softbol"],
    ["ajedrez", "ajedrez"], ["pesas", "levantamiento-de-pesas"], ["levantamiento", "levantamiento-de-pesas"],
  ];
  const deporteIcono = (nombre) => { const d = sinAcentos(nombre || ""); const hit = ICONOS.find((p) => d.includes(p[0])); return hit ? hit[1] : "trofeo"; };

  /* Deportes a calificar: sportCodes vacío => evento completo => nombres distintos de los candidatos (orden de aparición) */
  const deportesDelEvento = (ev) => unicos((ev && ev.deportistas ? ev.deportistas : D.deportistas).map((d) => d.deporte));
  const deportesOrdenados = (ev) => deportesDelEvento(ev).slice().sort((a, b) => a.localeCompare(b, "es"));

  D.metodologo = { nombre: D.usuario.name, rol: D.usuario.rol, email: D.usuario.email };
  /* DeportistaFiltro: estados Sin calificación / Calificado; géneros Hombre / Mujer */
  D.filtros = {
    todosLosDeportes: "Todos los deportes",
    estados: [{ label: "Sin calificación", value: "sinCalificacion" }, { label: "Calificado", value: "calificado" }],
    generos: ["Hombre", "Mujer"],
  };
  D.deportes = deportesOrdenados(null);
  D.categorias = unicos(D.deportistas.map((d) => d.categoria));
  D.deportistaById = (id) => all.find((d) => d.id === id) || null;
  /* Equipo al que pertenece un integrante (los equipos viven en la lista de cada evento) */
  D.equipoDeMiembro = (id) => base.find((t) => t.miembros.some((m) => m.id === id)) || null;
  D.eventoDeDeportista = (id) => D.eventos.find((e) => e.deportistas.some((d) => d.id === id || d.miembros.some((m) => m.id === id))) || null;
  D.deportesDelEvento = deportesDelEvento;
  D.deportesOrdenados = deportesOrdenados;
  D.deporteIcono = deporteIcono;

  /* Datos generales de MUESTRA, no pasan a prod: se derivan del id del deportista, así que son siempre los mismos. */
  const hh = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const pick = (xs, h, k) => xs[Math.floor(h / (k || 1)) % xs.length];
  const ACUDIENTES = ["Marta Lucía Gómez", "Carlos Andrés Rojas", "Luz Marina Pardo", "Jorge Enrique Vélez", "Diana Patricia Mora", "Hernán Darío Cortés"];
  const OBS = ["Sin observaciones", "Sin observaciones", "Alergia a la penicilina", "Usa lentes de contacto", "Lesión previa de tobillo, ya recuperada"];
  const ESTADOS_DOC = ["ok", "ok", "ok", "pendiente", "vencido"];
  const FOTOS = ["#FFE1CC", "#DDE1F4", "#D6F0DD", "#FDE9B8", "#E9D8F2"];
  D.datosGenerales = (d) => {
    const h = hh(d.id), nombreMail = D.norm(d.nombre).replace(/[^a-z]+/g, ".").replace(/^\.|\.$/g, "");
    const menor = /juvenil|prejuvenil/i.test(d.categoria || "");
    const anio = (/prejuvenil/i.test(d.categoria || "") ? 2011 : 2009) + (h % 2), mes = 1 + (h >>> 3) % 12, dia = 1 + (h >>> 7) % 27;
    const iso = anio + "-" + String(mes).padStart(2, "0") + "-" + String(dia).padStart(2, "0");
    /* La foto de muestra es una silueta; uno de cada cuatro no tiene y se ve la inicial */
    const bg = pick(FOTOS, h, 5);
    const foto = h % 4 === 0 ? null : "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 88 88"><rect width="88" height="88" fill="' + bg + '"/><circle cx="44" cy="34" r="15" fill="#8788AB"/><path d="M14 88c0-17 13-28 30-28s30 11 30 28z" fill="#8788AB"/></svg>');
    return {
      foto,
      identificacion: [["Tipo de documento", menor ? "Tarjeta de identidad" : "Cédula de ciudadanía"], ["N.º de documento", String(1000000000 + h % 90000000)], ["Fecha de nacimiento", D.fechaLarga(iso)], ["Nacionalidad", "Colombiana"]],
      contacto: [["Teléfono", "3" + String(10 + h % 20) + " " + String(100 + (h >>> 4) % 900) + " " + String(1000 + (h >>> 9) % 9000)], ["Correo", nombreMail + "@ejemplo.co"], ["Acudiente", pick(ACUDIENTES, h, 3)]],
      documentos: [["Documento de identidad", pick(ESTADOS_DOC, h, 7)], ["Autorización del acudiente", pick(ESTADOS_DOC, h, 11)], ["Certificado médico", pick(ESTADOS_DOC, h, 13)]],
      complementaria: [["Talla", (1.5 + (h % 35) / 100).toFixed(2).replace(".", ",") + " m"], ["Peso", String(46 + (h >>> 5) % 30) + " kg"], ["Observaciones", pick(OBS, h, 17)]],
    };
  };
})();
