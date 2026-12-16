// Arma datos.js del informe de avances: los 45 puntos salen de la presentación del ciclo
// olímpico (única fuente de su estado) y lo nuevo, de las versiones de cada proyecto.
// Uso: node docs/avances/generar.mjs
import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { execFileSync } from "node:child_process";

const raiz = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const lee = (p) => fs.readFileSync(path.join(raiz, p), "utf8");

const pres = lee("docs/ciclo-olimpico/presentacion.html");
const ini = pres.indexOf("const SEED=[");
const fin = pres.indexOf("const LK=");
const ctx = { window: {}, document: { getElementById: () => null }, localStorage: { getItem: () => null } };
vm.createContext(ctx);
vm.runInContext(lee("docs/ciclo-olimpico/avance.js"), ctx);
vm.runInContext(pres.slice(ini, fin).replace(/^const /gm, "var ") + "\nvar __P=P.map(p=>Object.assign(p,{nom:nomDe(p)}));", ctx);

// Ruta relativa a docs/avances/ de la primera captura que exista.
const imagen = (n, dir) => n && ["png", "jpg"].map((e) => `../ciclo-olimpico/${dir}/${n}.${e}`)
  .find((r) => fs.existsSync(path.join(raiz, "docs/avances", r))) || "";
const puntos = ctx.__P.map((p) => ({
  id: p.id, capa: p.capa, titulo: p.t, hacer: p.hacer, fuente: p.o && p.o.f, pedido: p.o && p.o.c,
  ref: p.o && p.o.r, nota: p.nota || "", estado: p.estado, nom: p.nom,
  captura: imagen(p.desp[0], "despues") || imagen(p.antes[0], "antes"), url: p.url,
}));

const DESDE = "2026-12-04";
const proyectos = [
  ["plataforma", "Plataforma"], ["landing", "Landing"], ["metodologos-app", "Metodólogos · App"],
].map(([id, nombre]) => {
  const c = JSON.parse(lee(`marco/proyectos/${id}/proyecto.json`)).cambios;
  const pj = JSON.parse(lee(`marco/proyectos/${id}/proyecto.json`));
  const doc = (f) => { try { return JSON.parse(lee(`marco/proyectos/${id}/docs/${f}`)); } catch { return null; } };
  const lista = (j) => (Array.isArray(j) ? j : (j && (j.items || j.historias || j.vistas || j.flujos || j.trabajos)) || []);
  const flujos = fs.readdirSync(path.join(raiz, `marco/proyectos/${id}/docs`)).filter((f) => /^flujos/.test(f) && f !== "flujos-roles.json")
    .flatMap((f) => lista(doc(f)).map((x) => x.titulo || x.nombre));
  // Cada archivo de casos reasigna window.CASOS: se cuentan por separado.
  const casos = fs.readdirSync(path.join(raiz, `marco/proyectos/${id}/casos`)).reduce((a, f) => {
    const c = { window: {} }; vm.createContext(c); vm.runInContext(lee(`marco/proyectos/${id}/casos/${f}`), c); return a + (c.window.CASOS || []).length; }, 0);
  const todos = c.versiones.filter((v) => v.fecha >= DESDE).flatMap((v) => v.cambios);
  const meta = { descripcion: pj.descripcion, roles: pj.roles.map((r) => ({ nombre: r.etiqueta, desc: r.desc })),
    trabajos: lista(doc("trabajos.json")).map((x) => x.titulo), flujos,
    cifras: { historias: lista(doc("historias.json")).length, casos, vistas: Object.keys((doc("vistas.json") || {}).vistas || {}).length, flujos: flujos.length,
      capturas: fs.readdirSync(path.join(raiz, `marco/proyectos/${id}/capturas`)).filter((f) => !f.endsWith(".json")).length, cambios: todos.length },
    nuevos: todos.filter((x) => x.tipo === "nuevo" || x.tipo === "rompe").map((x) => x.texto) };
  const v = c.versiones[0];
  return { id, nombre, meta, version: v.version, fecha: v.fecha, anterior: (c.versiones[1] || {}).version, repo: c.repo,
    cambios: v.cambios.map((x) => ({ id: x.id, tipo: x.tipo, texto: x.texto, fecha: x.fecha, app: x.app, commits: x.commits || [] })) };
});

// Actividad por día y por persona desde DESDE, sin merges.
const log = execFileSync("git", ["-C", raiz, "log", "--no-merges", "--since=" + DESDE + "T00:00", "--format=%ad|%an", "--date=short"], { encoding: "utf8" }).trim().split("\n");
const actividad = {}, autores = {};
log.forEach((l) => { const [d, a] = l.split("|"); actividad[d] = (actividad[d] || 0) + 1; const n = a.split(" ")[0]; autores[n] = (autores[n] || 0) + 1; });

const salida = "/* Generado por generar.mjs; no se edita a mano. */\nwindow.AVANCES=" +
  JSON.stringify({ generado: new Date().toISOString().slice(0, 10), desde: DESDE, actividad, autores, commits: log.length, puntos, proyectos }, null, 1) + ";\n";
fs.writeFileSync(path.join(raiz, "docs/avances/datos.js"), salida);
const n = (e) => puntos.filter((p) => p.estado === e).length;
console.log(`puntos ${puntos.length} · ok ${n("ok")} · pe ${n("pe")} · rv ${n("rv")} · cambios ${proyectos.map((p) => p.cambios.length).join("/")}`);
