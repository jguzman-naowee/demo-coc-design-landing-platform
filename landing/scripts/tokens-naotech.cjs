#!/usr/bin/env node
// Extrae solo las variables de los bloques `:root` y `body` de vendor/foundations/dist/styles.css a landing/fichas/naotech-tokens.css.
// El styles.css completo trae reglas globales (body, h1-h6, p) que cambiarían toda la landing.
const fs = require('fs'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '../../vendor/foundations/dist/styles.css'), 'utf8');
let i = 0, depth = 0, ini = 0, out = [];
for (; i < src.length; i++) {
  const c = src[i];
  if (c === '{') { if (depth === 0) var abre = i; depth++; }
  else if (c === '}') {
    depth--;
    if (depth === 0) {
      const sel = src.slice(ini, abre).replace(/\/\*[\s\S]*?\*\//g, '').trim();
      if (sel === ':root' || sel === 'body') {
        // De `body` solo pasan las variables (--naotech-*), no las reglas con efecto.
        const decl = src.slice(abre + 1, i).split(';').map(d => d.trim()).filter(d => d.startsWith('--'));
        if (decl.length) out.push('{\n  ' + decl.join(';\n  ') + ';\n}');
      }
      ini = i + 1;
    }
  }
}
const css = '/* Generado por landing/scripts/tokens-naotech.cjs: solo tokens :root de foundations. No editar a mano. */\n' + out.map(b => ':root ' + b).join('\n') + '\n';
fs.writeFileSync(path.join(__dirname, '../fichas/naotech-tokens.css'), css);
console.log('bloques :root:', out.length, '· bytes:', css.length);
