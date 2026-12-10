import test from 'node:test';
import assert from 'node:assert/strict';
import { cargar } from './cargar.mjs';

const N = cargar('experimentar', 'NUCLEO');
const DIA = 24 * 60 * 60 * 1000;
const AHORA = Date.UTC(2026, 11, 10, 15);

const base = { as_is_tiempos: '10;10;10;10;10', as_is_calidad: '3;3;3;3;3', voluntarios_total: 5, voluntarios_activos: 4 };

test('decidir: integra cuando baja 30 % o más, la calidad no empeora y lo usan 60 %', () => {
  const r = N.decidir({ ...base, to_be_tiempos: '6;6;7;6;6', to_be_calidad: '4;4;3;4;4' });
  assert.equal(r.decision, 'integrar');
  assert.equal(r.regla, 4);
});

test('decidir: un incidente rojo detiene aunque los números sean buenos', () => {
  const r = N.decidir({ ...base, to_be_tiempos: '5;5;5;5;5', to_be_calidad: '4;4;4;4;4', incidentes_rojos: 1 });
  assert.equal(r.decision, 'detener');
  assert.equal(r.regla, 1);
});

test('decidir: con menos de 5 mediciones se repite una vez y luego se detiene', () => {
  const p = { ...base, to_be_tiempos: '6;6', to_be_calidad: '4;4' };
  assert.equal(N.decidir(p).decision, 'repetir');
  assert.equal(N.decidir({ ...p, repeticiones: 1 }).decision, 'detener');
});

test('decidir: sin llegar a la meta, ajusta si hay hipótesis de cambio', () => {
  const p = { ...base, to_be_tiempos: '9;9;9;9;9', to_be_calidad: '4;4;4;4;4' };
  assert.equal(N.decidir(p).decision, 'detener');
  assert.equal(N.decidir({ ...p, hipotesis_de_cambio: true }).decision, 'ajustar');
});

test('decidir: otra unidad con la misma tarea sugiere escalar', () => {
  const r = N.decidir({ ...base, to_be_tiempos: '6;6;6;6;6', to_be_calidad: '4;4;4;4;4', otra_unidad_misma_tarea: true });
  assert.equal(r.segunda, 'escalar');
});

test('validarParametros: rechaza notas fuera de 1 a 5', () => {
  assert.throws(() => N.validarParametros({ ...base, to_be_tiempos: '6', to_be_calidad: '7' }), N.ErrorValidacion);
});

test('minutosDeTexto entiende formas comunes y rechaza días', () => {
  assert.equal(N.minutosDeTexto('unos 12 minutos'), 12);
  assert.equal(N.minutosDeTexto('1 h 30 min'), 90);
  assert.equal(N.minutosDeTexto('media hora'), 30);
  assert.ok(Number.isNaN(N.minutosDeTexto('3 días')));
});

test('filtro de datos: detecta correo, teléfono y cédula sin mostrar el valor', () => {
  const r = N.revisar('Escribir a ana@uniandes.edu.co o al 310 555 1234, cédula 1.020.345.678');
  assert.equal(r.limpio, false);
  assert.deepEqual([...new Set(r.hallazgos.map((h) => h.tipo))].sort(), ['correo', 'documento de identidad', 'teléfono']);
  assert.ok(!N.mensaje(r).includes('ana@'));
  assert.equal(N.redactar('correo ana@x.co'), 'correo [REDACTADO]');
});

// ---- Seguimiento con el CoE ----
const resumen = (extra = {}) => ({ id: 'e1', etapa: 'resultado', herramienta: 'Chatmigo', mediciones: 0, ayudas: [], ...extra });

test('seguimiento: el resumen no lleva las respuestas y redacta datos de personas', () => {
  const exp = { id: 'e1', titulo: 'Responder a ana@x.co', etapa: 'resultado',
    respuestas: { problema: { idea: 'texto privado' }, diseno: { d_herramienta: 'otra', d_herramienta_cual: 'Claude', d_color: 'verde' } },
    prueba: { mediciones: [{ fecha: 1, valor: 5 }], ayudas: [{ id: 'a1', tipo: 'tecnica', texto: 'llamar al 310 555 1234' }] } };
  const r = N.resumenSeguimiento(exp);
  assert.ok(!JSON.stringify(r).includes('texto privado'));
  assert.equal(r.titulo, 'Responder a [REDACTADO]');
  assert.equal(r.ayudas[0].texto, 'llamar al [REDACTADO]');
  assert.equal(r.herramientaCual, 'Claude');
  assert.equal(r.mediciones, 1);
});

test('seguimiento: sin cupo espera; con cupo queda lista; sin arrancar a los 3 días alerta', () => {
  assert.equal(N.estadoSeguimiento(resumen(), {}, AHORA).estado, 'espera_cupo');
  assert.equal(N.estadoSeguimiento(resumen(), { cupo: true, cupoFecha: AHORA - DIA }, AHORA).estado, 'lista');
  const e = N.estadoSeguimiento(resumen(), { cupo: true, cupoFecha: AHORA - 3 * DIA }, AHORA);
  assert.equal(e.estado, 'sin_arrancar');
  assert.equal(e.alerta, true);
});

test('seguimiento: «otra» herramienta espera hasta que el CoE la habilita', () => {
  const r = resumen({ herramienta: 'otra', herramientaCual: 'Claude' });
  assert.equal(N.estadoSeguimiento(r, {}, AHORA).estado, 'esperando_herramienta');
  assert.equal(N.estadoSeguimiento(r, { herramientaHabilitada: true }, AHORA).estado, 'espera_cupo');
});

test('seguimiento: en prueba pasa por ayuda, atrasada, al día y por cerrar', () => {
  const coe = { cupo: true };
  const enPrueba = resumen({ inicio: AHORA - DIA, mediciones: 1, ultimaMedicion: AHORA - DIA });
  assert.equal(N.estadoSeguimiento(enPrueba, coe, AHORA).estado, 'al_dia');
  const ayuda = { ...enPrueba, ayudas: [{ id: 'a1', tipo: 'metodo' }] };
  assert.equal(N.estadoSeguimiento(ayuda, coe, AHORA).estado, 'ayuda');
  assert.equal(N.estadoSeguimiento(ayuda, { ...coe, atendidas: ['a1'] }, AHORA).estado, 'al_dia');
  assert.equal(N.estadoSeguimiento({ ...enPrueba, inicio: AHORA - 5 * DIA, ultimaMedicion: AHORA - 4 * DIA }, coe, AHORA).estado, 'atrasada');
  assert.equal(N.estadoSeguimiento({ ...enPrueba, mediciones: 5 }, coe, AHORA).estado, 'por_cerrar');
  assert.equal(N.estadoSeguimiento({ ...enPrueba, incidente: 'datos rojos' }, coe, AHORA).estado, 'detenida');
});

test('seguimiento: a los 3 días de prueba toca la revisión de mitad, una sola vez', () => {
  const r = resumen({ inicio: AHORA - 3 * DIA, mediciones: 2, ultimaMedicion: AHORA - DIA });
  assert.equal(N.estadoSeguimiento(r, { cupo: true }, AHORA).tocaMitad, true);
  assert.equal(N.estadoSeguimiento(r, { cupo: true, mitad: true }, AHORA).tocaMitad, false);
});

test('cupos: 5 en total; la fila de espera va por fecha de cierre de la ficha', () => {
  const items = [
    ...[1, 2, 3, 4].map((i) => ({ resumen: resumen({ id: `p${i}`, inicio: AHORA - DIA, ultimaMedicion: AHORA }), coe: { cupo: true } })),
    { resumen: resumen({ id: 'tarde', listo: AHORA - DIA }), coe: {} },
    { resumen: resumen({ id: 'temprano', listo: AHORA - 5 * DIA }), coe: {} },
    { resumen: resumen({ id: 'cerrado', etapa: 'cerrado' }), coe: { cupo: true } },
  ];
  const c = N.cupos(items, AHORA);
  assert.equal(c.cupo, 5);
  assert.equal(c.ocupados, 4);
  assert.equal(c.libres, 1);
  assert.deepEqual([...c.fila], ['temprano', 'tarde']);
});

test('borradoresPrueba: pasa las mediciones a Resultado y marca sin incidente al completar 5', () => {
  const med = [5, 6, 5.5, 6, 5].map((valor) => ({ valor, calidad: 4 }));
  const b = N.borradoresPrueba({ mediciones: med });
  assert.equal(b.tb_tiempos, '5; 6; 5,5; 6; 5');
  assert.equal(b.tb_calidad, '4; 4; 4; 4; 4');
  assert.equal(b.m_incidente, 'no');
  assert.equal(N.borradoresPrueba({ mediciones: med.slice(0, 2), incidente: { tipo: 'datos rojos' } }).m_incidente, 'datos rojos');
});

test('herramientas de la lista: Chatmigo, ChatGPT, Copilot y Gemini quedan habilitadas', () => {
  for (const h of ['Chatmigo', 'ChatGPT', 'Microsoft Copilot', 'Gemini']) assert.equal(N.herramientaHabilitada(h), true, h);
  assert.equal(N.herramientaHabilitada('No sé'), false);
});
