import test from 'node:test';
import assert from 'node:assert/strict';
import { cargar } from './cargar.mjs';

// El assessment tiene dos módulos en su script: el filtro de datos y las reglas.
const L = cargar('assessment-champions', 'LOGICA');

const champion = { dependencia: 'Compras', frecuencia: 'semanal', hecho: ['propias'], ahorro: 15, revisa: 'siempre', buscan: 'a_veces', interes: 'probar' };

test('perfil mentor: implementó con resultados visibles y lo buscan seguido', () => {
  const a = { ...champion, hecho: ['propias', 'construyo'], resultados: ['tiempo'], buscan: 'seguido' };
  assert.equal(L.calcularPerfil(a).perfil, 'mentor');
});

test('sin resultados visibles no hay experiencia demostrada', () => {
  const a = { ...champion, hecho: ['construyo'], resultados: ['aun_no'], buscan: 'seguido', frecuencia: 'ocasional' };
  assert.equal(L.experienciaDemostrada(a), false);
  assert.notEqual(L.calcularPerfil(a).perfil, 'mentor');
});

test('perfil Champion: uso frecuente en tareas propias con ahorro conocido o plantillas', () => {
  assert.equal(L.calcularPerfil(champion).perfil, 'champion');
  assert.equal(L.calcularPerfil({ ...champion, ahorro: null, hecho: ['propias', 'plantillas'] }).perfil, 'champion');
  assert.equal(L.calcularPerfil({ ...champion, ahorro: null }).perfil, 'curioso');
});

test('experiencia demostrada sin que lo busquen queda en Champion y la regla dice qué falta', () => {
  const r = L.calcularPerfil({ ...champion, frecuencia: 'ocasional', hecho: ['participe'], resultados: ['procesos'], buscan: 'no' });
  assert.equal(r.perfil, 'champion');
  assert.match(r.regla, /mentor/);
});

test('curioso e informado', () => {
  assert.equal(L.calcularPerfil({ frecuencia: 'nunca', hecho: ['ninguna'], interes: 'aprender' }).perfil, 'curioso');
  assert.equal(L.calcularPerfil({ frecuencia: 'nunca', hecho: ['ninguna'], interes: 'enterarme' }).perfil, 'informacion');
});

test('la pregunta de resultados solo aparece si implementó o participó', () => {
  assert.ok(!L.preguntasA({ hecho: ['propias'] }).some((q) => q.id === 'resultados'));
  assert.ok(L.preguntasA({ hecho: ['dsit'] }).some((q) => q.id === 'resultados'));
});

test('la Parte 2 es para quien quiere probar y para todo mentor', () => {
  assert.equal(L.muestraParteB(champion), true);
  assert.equal(L.muestraParteB({ ...champion, interes: 'contar' }), false);
  assert.equal(L.muestraParteB({ ...champion, interes: 'contar', hecho: ['construyo'], resultados: ['tiempo'], buscan: 'seguido' }), true);
});

const bListo = { proceso: 'hago', tolerancia: 'ajusto', jefe: 'apoya', tiempo: 'si', datos: { d1: 'verde', d2: 'amarillo', d3: 'rojo' } };

test('Parte 2: listo, con dudas y todavía no', () => {
  assert.equal(L.evaluarParteB(bListo).resultado, 'listo');
  assert.equal(L.evaluarParteB({ ...bListo, jefe: 'sabe' }).resultado, 'con_dudas');
  assert.equal(L.evaluarParteB({ ...bListo, proceso: 'no', tolerancia: 'no_sirve', tiempo: 'no' }).resultado, 'todavia_no');
  const datos = L.evaluarParteB({ ...bListo, datos: { d1: 'verde', d2: 'verde', d3: 'rojo' } }).requisitos.find((r) => r.id === 'datos');
  assert.equal(datos.estado, 'duda');
});

test('señales: prioridad ola 1 e influencia sin cargo', () => {
  const s = [...L.senales({ ...champion, buscan: 'seguido' })].map((x) => x.id);
  assert.deepEqual(s, ['ola', 'influencia']);
  assert.ok(L.senales({ ...champion, revisa: 'casi_nunca' }).some((x) => x.id === 'sin_revision'));
});

test('registro: guarda solo las preguntas que aplican y el correo solo si acepta contacto', () => {
  const r = L.registro({ ...champion, resultados: ['tiempo'] }, bListo, { acepta: false, correo: 'x@y.co' }, 1);
  assert.equal(r.a.resultados, undefined);
  assert.equal(r.correo, '');
  assert.equal(r.resultadoB, 'listo');
  assert.equal(r.version, 2);
});

test('mapa: agrupa por dependencia sin importar mayúsculas ni espacios', () => {
  const m = L.mapa([
    { a: { dependencia: 'Compras' }, perfil: 'champion', senales: ['ola'] },
    { a: { dependencia: ' compras ' }, perfil: 'mentor', senales: [] },
    { a: { dependencia: 'Admisiones' }, perfil: 'curioso', senales: [] },
  ]);
  assert.equal(m.dependencias[0].total, 2);
  assert.equal(m.dependencias[0].ola, 1);
  assert.equal(m.total.mentor, 1);
});
