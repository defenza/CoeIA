// Recorre la guía en Chromium con una cuenta simulada de claude.ai: guardado, seguimiento y tablero del CoE.
// Uso: node pruebas/navegador.mjs
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const raiz = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));
const demo = readFileSync(raiz('paginas/demo-experimentar/index.html'), 'utf8');
// El caso ficticio de la demo sirve como experimento guardado en la cuenta.
const caso = JSON.parse(demo.match(/function demoCaso\(\) \{\n  const ahora = Date.now\(\);\n  const c = JSON\.parse\(JSON\.stringify\((\{.*\})\)\);\n/)[1]);

const runtime = ({ caso, editor }) => {
  const DIA = 864e5, ahora = Date.now();
  const p = caso.prueba_dias;
  const exp = { ...caso, version: 99, creado: ahora, actualizado: ahora,
    prueba: { listo: ahora + p.listo * DIA, inicio: ahora + p.inicio * DIA,
      mediciones: p.mediciones.map((m) => ({ fecha: ahora + m.dia * DIA, valor: m.valor, calidad: m.calidad })),
      ayudas: p.ayudas.map((a) => ({ id: a.id, fecha: ahora + a.dia * DIA, tipo: a.tipo, texto: a.texto })) } };
  delete exp.prueba_dias; delete exp.coe_demo;
  const store = new Map();
  store.set('data/users/u1/lab/experimentos/' + exp.id, exp);
  store.set('seguimiento/u2', { experimentos: { x2: { id: 'x2', titulo: 'Clasificar solicitudes de biblioteca', etapa: 'resultado', herramienta: 'Gemini', color: 'amarillo', nivel: '1', mediciones: 0, ayudas: [], listo: ahora - DIA, inicio: null, actualizado: ahora } }, actualizado: ahora });
  const subs = [];
  const clon = (x) => JSON.parse(JSON.stringify(x));
  const merge = (a, b) => { for (const [k, v] of Object.entries(b)) a[k] = v && typeof v === 'object' && !Array.isArray(v) && a[k] && typeof a[k] === 'object' && !Array.isArray(a[k]) ? merge({ ...a[k] }, v) : v; return a; };
  const snapDoc = (path) => ({ id: path.split('/').pop(), exists: store.has(path), data: () => (store.has(path) ? clon(store.get(path)) : undefined), metadata: { fromCache: false, hasPendingWrites: false } });
  const avisar = () => setTimeout(() => subs.forEach((s) => s()), 0);
  const docRef = (path) => ({
    id: path.split('/').pop(), path,
    get: async () => snapDoc(path),
    set: async (d) => { store.set(path, clon(d)); window.__escrituras.push(['set', path]); avisar(); },
    update: async (d) => { if (!store.has(path)) throw { code: 'invalid_argument' }; store.set(path, merge(clon(store.get(path)), clon(d))); window.__escrituras.push(['update', path]); avisar(); },
    delete: async () => { store.delete(path); avisar(); },
    onSnapshot: (next) => { const f = () => next(snapDoc(path)); subs.push(f); setTimeout(f, 0); return () => {}; },
    collection: (c) => colRef(`${path}/${c}`),
  });
  const colRef = (path, orden) => {
    const docs = () => { let ds = [...store.keys()].filter((k) => k.startsWith(path + '/') && k.split('/').length === path.split('/').length + 1).map(snapDoc);
      if (orden) ds.sort((a, b) => (b.data()[orden] || 0) - (a.data()[orden] || 0)); return ds; };
    const q = { docs: () => { const d = docs(); return { docs: d, size: d.length, empty: !d.length, docChanges: () => [], metadata: { fromCache: false } }; } };
    return { path, doc: (id) => docRef(`${path}/${id}`), orderBy: (f) => colRef(path, f), where: () => colRef(path, orden), limit: () => colRef(path, orden),
      get: async () => q.docs(), onSnapshot: (next) => { const f = () => next(q.docs()); subs.push(f); setTimeout(f, 0); return () => {}; } };
  };
  window.__store = store; window.__escrituras = [];
  const db = { doc: docRef, collection: (p) => colRef(p) };
  const user = { id: async () => 'u1', canEdit: async () => editor, profiles: async (ids) => Object.fromEntries(ids.map((i) => [i, { name: i === 'u1' ? 'Persona Uno' : 'Persona Dos' }])) };
  window.claude = { use: async (n) => ({ db, user })[n] ?? null };
};

const navegador = await chromium.launch();
const errores = [];
const abrir = async (editor) => {
  const pag = await navegador.newPage({ viewport: { width: 1280, height: 900 } });
  pag.on('pageerror', (e) => errores.push(e.message));
  pag.on('console', (m) => { if (m.type() === 'error' && !/fonts\.g/.test(m.text())) errores.push(m.text()); });
  await pag.addInitScript(runtime, { caso, editor });
  await pag.goto('file://' + raiz('paginas/experimentar/index.html'));
  await pag.waitForTimeout(800);
  return pag;
};
const res = [];
let despuesTexto = '';
const ok = (nombre, f) => { try { f(); res.push(`ok   ${nombre}`); } catch (e) { res.push(`FALLA ${nombre}: ${e.message}`); } };

// 1. Sin cuenta: la página carga, sin tablero.
{
  const pag = await navegador.newPage();
  pag.on('pageerror', (e) => errores.push(e.message));
  await pag.goto('file://' + raiz('paginas/experimentar/index.html'));
  await pag.waitForTimeout(500);
  const coe = await pag.locator('#tabCoe').isHidden();
  const guardado = await pag.locator('#pGuardado').textContent();
  ok('sin cuenta: carga, guarda en el navegador y no muestra el tablero', () => { assert.ok(coe); assert.match(guardado, /navegador/); });
  await pag.screenshot({ path: raiz('pruebas/capturas/1-sin-cuenta.png') });
}

// 2. Persona sin permiso de Editor: guarda en su cuenta y publica su resumen, sin respuestas.
{
  const pag = await abrir(false);
  const guardado = await pag.locator('#pGuardado').textContent();
  const seg = await pag.evaluate(() => window.__store.get('seguimiento/u1'));
  ok('proponente: guardado privado en su cuenta', () => assert.match(guardado, /cuenta/));
  ok('proponente: sube su resumen a seguimiento/u1 sin las respuestas', () => {
    assert.ok(seg?.experimentos?.['demo-compras']);
    assert.equal(seg.experimentos['demo-compras'].mediciones, 5);
    assert.ok(!JSON.stringify(seg).includes('respuestas'));
  });
  const sinTablero = await pag.locator('#tabCoe').isHidden();
  ok('proponente: no ve el tablero del CoE', () => assert.ok(sinTablero));
  await pag.close();
}

// 3. Editor del CoE: ve el tablero con los dos experimentos y asigna un cupo.
{
  const pag = await abrir(true);
  await pag.click('#tabCoe');
  await pag.waitForTimeout(400);
  const texto = await pag.locator('#main, body').first().innerText();
  ok('CoE: el tablero muestra los experimentos de las dos personas', () => { assert.match(texto, /Clasificar solicitudes de biblioteca/); assert.match(texto, /preguntas frecuentes sobre compras/i, 'el resumen propio del editor debe aparecer'); });
  ok('CoE: el tablero resuelve el nombre de quien lleva cada experimento', () => assert.match(texto, /Persona Dos/));
  await pag.screenshot({ path: raiz('pruebas/capturas/2-tablero-antes.png'), fullPage: true });
  await pag.getByRole('button', { name: 'Asignar cupo' }).first().click();
  await pag.waitForTimeout(400);
  const coe = await pag.evaluate(() => window.__store.get('seguimiento/u2').coe);
  const otros = await pag.evaluate(() => Object.keys(window.__store.get('seguimiento/u2').experimentos));
  ok('CoE: asignar cupo escribe en el seguimiento de esa persona sin borrar su resumen', () => { assert.equal(coe?.x2?.cupo, true); assert.deepEqual(otros, ['x2']); });
  const despues = await pag.locator('body').innerText();
  despuesTexto = despues;
  ok('CoE: tras asignar, la tarjeta pasa a «Lista para arrancar»', () => assert.match(despues, /Lista para arrancar/));
  await pag.screenshot({ path: raiz('pruebas/capturas/3-tablero-despues.png'), fullPage: true });
  await pag.close();
}

await navegador.close();
ok('el tablero no muestra «null»', () => assert.ok(!/\bnull\b/.test(despuesTexto)));
ok('sin errores en la consola', () => assert.deepEqual(errores, []));
console.log(res.join('\n'));
if (res.some((r) => r.startsWith('FALLA'))) process.exit(1);
