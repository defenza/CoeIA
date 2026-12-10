// La demo abre con el caso ficticio, sin errores, y su tablero no muestra «null».
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const ruta = fileURLToPath(new URL('../paginas/demo-experimentar/index.html', import.meta.url));
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
const errores = []; p.on('pageerror', (e) => errores.push(e.message));
await p.goto('file://' + ruta); await p.waitForTimeout(500);
await p.click('#demoTablero'); await p.waitForTimeout(300);
const t = await p.locator('body').innerText();
await b.close();
const fallas = [];
if (errores.length) fallas.push(`errores: ${errores.join(' | ')}`);
if (/\bnull\b/.test(t)) fallas.push('el tablero muestra «null»');
if (!/Cupos ocupados/.test(t)) fallas.push('no abrió el tablero');
console.log(fallas.length ? fallas.join('\n') : 'ok   demo: abre, muestra el tablero y no hay errores');
process.exit(fallas.length ? 1 : 0);
