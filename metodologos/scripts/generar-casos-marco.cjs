/* Genera los casos del marco de demos desde casos.js + casos-detalle.js + casos-web.js (la fusión que hace js/web-casos.js).
   Uso: node metodologos/scripts/generar-casos-marco.cjs   (desde la raíz del repo). Regenerar si cambian los casos. */
const fs = require("fs"), vm = require("vm"), path = require("path");
const raiz = path.resolve(__dirname, ".."), repo = path.resolve(raiz, "..");
global.window = {};
for (const f of ["casos.js", "casos-detalle.js", "casos-web.js"]) vm.runInThisContext(fs.readFileSync(path.join(raiz, f), "utf8"), { filename: f });
/* casos-ciclo.js (HU 1.4 y 7.x) es solo del marco: si existe, sus casos se suman al final de cada plataforma. */
const archivoCiclo = path.join(raiz, "casos-ciclo.js");
if (fs.existsSync(archivoCiclo)) vm.runInThisContext(fs.readFileSync(archivoCiclo, "utf8"), { filename: "casos-ciclo.js" });
const W = global.window, PREF = "../../../metodologos/";
const FALTA63 = (s) => String(s || "").replace("que la demo no incluye", "que vive en el proyecto Plataforma de esta demo, no en esta app");

/* goto: la URL se resuelve desde proyectos/<id>/; el caso de login parte sin sesión (?sesion=0) y los demás ya la traen (?sesion=1). */
const url = (u, pagina) => PREF + (u ? u.replace(/^index\.html/, pagina) : pagina + "?sesion=0");
/* La web del origen aún clica la pestaña «Pruebas» (hoy «Calificar») y «Datos» (hoy una card): se actualizan. El paso «aviso»
   inyectaba una notificación a mitad del caso; el runner del marco no puede, así que llega con el goto (?aviso=…) y el paso pasa a ser una nota sobre la campana. */
const arreglarWeb = (steps) => {
  const av = steps.find((s) => s.t === "aviso");
  return steps.filter((s) => !(s.sel && /perfil-tab-datos/.test(s.sel))).map((s) => {
    if (s.sel && /perfil-tab-pruebas/.test(s.sel)) return Object.assign({}, s, { sel: s.sel.replace("pruebas", "calificar"), body: String(s.body).replace("«Pruebas»", "«Calificar»") });
    if (s.t === "aviso") return { t: "note", sel: '[data-testid="web-campana"]', body: s.body };
    if (s.t === "goto" && av) return Object.assign({}, s, { aviso: av });
    return s;
  });
};
/* Datos del marco para la vista Casos: rol, su HU (mismo id), resumen = el «quiero» de la HU y el primer flujo que la cita. */
const leer = (r) => { try { return JSON.parse(fs.readFileSync(path.join(repo, r), "utf8")); } catch (e) { return {}; } };
const DOC = {
  mobile: { h: leer("marco/proyectos/metodologos-app/docs/historias.json"), f: leer("marco/proyectos/metodologos-app/docs/flujos.json") },
  web: { h: leer("marco/proyectos/plataforma/docs/historias.json"), f: leer("marco/proyectos/plataforma/docs/flujos-metodologo.json") },
};
const marcoDe = (id, plataforma) => {
  const d = DOC[plataforma], h = (d.h.historias || []).find((x) => x.id === id), fl = (d.f.flujos || []).find((x) => (x.hu || []).includes(id) || (x.nodos || []).some((n) => (n.hu || []).includes(id)));
  return Object.assign({ rol: "metodologo" }, h ? { hu: [id] } : {}, h && h.quiero ? { resumen: h.quiero.charAt(0).toUpperCase() + h.quiero.slice(1) + "." } : {}, fl ? { flujo: fl.id } : {});
};
const reescribir = (c, pagina, plataforma) => Object.assign({
  id: c.id, plataforma, titulo: c.titulo, falta: c.id === "6.3" ? FALTA63(c.falta) : c.falta,
  steps: (plataforma === "web" ? arreglarWeb(c.steps) : c.steps.filter((s) => s.t !== "aviso")).map((s) => {
    if (s.t !== "goto") return s;
    let u = url(s.url, pagina); const av = s.aviso; delete s.aviso;
    if (av) u = u.replace(/(#.*)?$/, (h) => (u.includes("?") ? "&" : "?") + "aviso=" + av.tipo + "&d=" + av.d + "&idx=" + (av.idx || 0) + (h || ""));
    return Object.assign({}, s, { url: u });
  }),
}, marcoDe(c.id, plataforma));
const salida = (archivo, casos, cabecera) => {
  fs.mkdirSync(path.dirname(archivo), { recursive: true });
  fs.writeFileSync(archivo, "/* " + cabecera + " */\nwindow.CASOS = " + JSON.stringify(casos, null, 2) + ";\n");
  console.log(path.relative(repo, archivo), casos.length + " casos");
};
const movil = W.CASOS.map((c) => reescribir(c, "index.html", "mobile"));
const web = W.CASOS.map((c) => Object.assign({}, c, W.CASOS_WEB[c.id] || {})).filter((c) => !c.soloMovil).map((c) => reescribir(c, "web.html", "web"));
const ciclo = (plat) => (W.CASOS_CICLO || []).filter((c) => c.plataformas.includes(plat)).map((c) => Object.assign({}, c, { steps: plat === "web" ? c.stepsWeb || c.steps : c.steps }));
movil.push(...ciclo("mobile").map((c) => reescribir(c, "index.html", "mobile")));
web.push(...ciclo("web").map((c) => reescribir(c, "web.html", "web")));
const cab = (de) => "Generado por metodologos/scripts/generar-casos-marco.cjs (" + de + "); los pasos «aviso» pasan a ?aviso= en el goto.";
salida(path.join(repo, "marco/proyectos/metodologos-app/casos/metodologos.js"), movil, cab("casos.js"));
salida(path.join(repo, "marco/proyectos/plataforma/casos/metodologos.js"), web, cab("casos.js + casos-web.js"));

/* Las historias del marco ya están redactadas a mano: reescribirlas desde los casos las adelgaza. Solo con --historias. */
if (!process.argv.includes("--historias")) process.exit(0);
/* Historias: una por caso (id = id del caso, así el marco las enlaza solo), con los grupos y la referencia Jira del propio origen. */
const G = W.CASOS_GRUPOS, g1 = G.find((g) => g.ids), enG1 = new Set(g1.ids);
const grupos = (p) => [{ id: p + "prod-59", titulo: g1.titulo }, { id: p + "mejoras", titulo: G.find((g) => g.resto).titulo }];
const hist = (p, rol, detalle) => W.CASOS.map((c) => Object.assign({ id: c.id, grupo: p + (enG1.has(c.id) ? "prod-59" : "mejoras"), titulo: c.titulo }, rol ? { rol } : {}, enG1.has(c.id) ? { jira: g1.ref } : {}));
const origen = { fuente: "manual", detalle: "Una historia por caso de design-demo-metodologos@4db7df9 (títulos, grupos y PROD-59 del origen); sin criterios" };
const escribir = (archivo, extra) => {
  const j = fs.existsSync(archivo) ? JSON.parse(fs.readFileSync(archivo, "utf8")) : { $schema: "../../../motor/schema/docs/historias.schema.json", origen, historias: [] };
  j.grupos = (j.grupos || []).filter((x) => !/^(met-)?(prod-59|mejoras)$/.test(x.id)).concat(extra.grupos);
  j.historias = j.historias.filter((h) => !/^\d\.\d$/.test(h.id)).concat(extra.historias);
  if (!extra.mantenerOrigen) j.origen = origen;
  fs.writeFileSync(archivo, JSON.stringify(j, null, 2) + "\n"); console.log(path.relative(repo, archivo), j.historias.length + " historias");
};
escribir(path.join(repo, "marco/proyectos/metodologos-app/docs/historias.json"), { grupos: grupos(""), historias: hist("", null) });
escribir(path.join(repo, "marco/proyectos/plataforma/docs/historias.json"), { grupos: grupos("met-"), historias: hist("met-", "metodologo"), mantenerOrigen: true });
