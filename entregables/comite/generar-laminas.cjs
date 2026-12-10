// Genera laminas-comite.pptx. Uso: node generar-laminas.cjs
const pptxgen = require('pptxgenjs');
const { applyTheme } = require(process.env.PPTX_SKILL + '/scripts/apply_theme.js');

const THEME = { name: 'CoE de IA', headFontFace: 'Arial', bodyFontFace: 'Arial',
  colors: { dk1: '16150F', lt1: 'FFFFFF', dk2: '5D5B52', lt2: 'F1F0EC', accent1: 'FFD500', accent2: '276B2B', accent3: '8A5D00', accent4: 'B3261E', accent5: '2F4F7F', accent6: 'DDDBD2', hlink: '2F4F7F', folHlink: '5D5B52' } };
const ENLACES = { assessment: 'https://claude.ai/artifact/Lzba1ewriJnLi6LM8p69Tu', demo: 'https://claude.ai/artifact/RTCzy2dJTS5zbGaan6b9qi', guia: 'https://claude.ai/artifact/M6PmXPAcwj8x9KoMXgxY3X' };

const pres = new pptxgen();
pres.layout = 'LAYOUT_16x9';
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = 'CoE de IA: avances para el Comité';
const C = pres.SchemeColor;

pres.defineSlideMaster({ title: 'Portada', background: { color: C.text1 }, objects: [
  { placeholder: { options: { name: 'kicker', type: 'body', x: 0.6, y: 1.2, w: 8.8, h: 0.4, fontSize: 14, bold: true, color: C.accent1, margin: 0 }, text: '' } },
  { placeholder: { options: { name: 'title', type: 'title', x: 0.6, y: 1.7, w: 8.8, h: 1.6, fontSize: 40, bold: true, color: C.background1, valign: 'top', align: 'left', margin: 0 }, text: '' } },
  { placeholder: { options: { name: 'body', type: 'body', x: 0.6, y: 3.5, w: 8.8, h: 1.2, fontSize: 16, color: C.accent6, valign: 'top', margin: 0 }, text: '' } },
] });
pres.defineSlideMaster({ title: 'Contenido', background: { color: C.background1 }, objects: [
  { placeholder: { options: { name: 'kicker', type: 'body', x: 0.5, y: 0.3, w: 9, h: 0.3, fontSize: 11, bold: true, color: C.text2, margin: 0 }, text: '' } },
  { placeholder: { options: { name: 'title', type: 'title', x: 0.5, y: 0.6, w: 9, h: 0.8, fontSize: 26, bold: true, color: C.text1, valign: 'top', align: 'left', margin: 0 }, text: '' } },
  { text: { text: 'CoE de IA · Universidad de los Andes', options: { x: 0.5, y: 5.25, w: 6, h: 0.25, fontSize: 9, color: C.text2, margin: 0 } } },
], slideNumber: { x: 9.0, y: 5.25, w: 0.5, h: 0.25, fontSize: 9, color: C.text2, align: 'right' } });

let n = 0;
const nombre = (s) => `o${++n}-${s}`;
const caja = (s, x, y, w, h, fill = C.background2) => s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, fill: { color: fill }, line: { type: 'none' }, rectRadius: 0.08, objectName: nombre('caja') });
const texto = (s, t, o) => s.addText(t, { isTextBox: true, margin: 0, valign: 'top', fontSize: 14, color: C.text1, objectName: nombre('texto'), ...o });
const numero = (s, t, x, y, fill = C.accent1, color = C.text1) => {
  s.addShape(pres.shapes.OVAL, { x, y, w: 0.42, h: 0.42, fill: { color: fill }, line: { type: 'none' }, objectName: nombre('circulo') });
  texto(s, t, { x, y, w: 0.42, h: 0.42, align: 'center', valign: 'middle', bold: true, fontSize: 14, color });
};
const boton = (s, t, url, x, y, w = 2.6) => {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h: 0.42, fill: { color: C.accent1 }, line: { type: 'none' }, rectRadius: 0.08, objectName: nombre('boton') });
  texto(s, [{ text: t, options: { hyperlink: { url, tooltip: t } } }], { x, y, w, h: 0.42, align: 'center', valign: 'middle', bold: true, fontSize: 13 });
};
const lista = (items, o = {}) => items.map((t, i) => ({ text: t, options: { bullet: true, breakLine: i < items.length - 1, paraSpaceAfter: 4, ...o } }));
const portada = (seccion, kicker, titulo, cuerpo, notas) => {
  const s = pres.addSlide({ masterName: 'Portada', sectionTitle: seccion });
  s.addText(kicker, { placeholder: 'kicker' }); s.addText(titulo, { placeholder: 'title' }); s.addText(cuerpo, { placeholder: 'body' });
  if (notas) s.addNotes(notas); return s;
};
const lamina = (seccion, kicker, titulo, notas) => {
  const s = pres.addSlide({ masterName: 'Contenido', sectionTitle: seccion });
  s.addText(kicker, { placeholder: 'kicker' }); s.addText(titulo, { placeholder: 'title' });
  if (notas) s.addNotes(notas); return s;
};

/* ---------- Avances por frente ---------- */
pres.addSection({ title: 'Avances por frente' });
portada('Avances por frente', 'COMITÉ DEL CoE DE IA · DICIEMBRE DE 2026', 'Avances por frente', 'experImentAr con acompañamiento del CoE, la Red de Champions y el assessment de perfiles.',
  'Tres avances: la guía para experimentar ahora tiene acompañamiento del CoE; la Red de Champions tiene una definición y tres perfiles; y hay un assessment para encontrar a las personas.');

{
  const s = lamina('Avances por frente', 'FRENTE: EXPERIMENTACIÓN', 'El CoE acompaña cada experimento',
    'Modelo de 4 semanas. El CoE tiene 5 cupos de prueba al mismo tiempo. El estado de cada experimento se calcula solo, a partir de lo que la persona anota: nadie tiene que reportar. El CoE ve un resumen, nunca las respuestas.');
  const pasos = [
    ['Semana 1', 'Diseño', 'La persona define problema, hipótesis y prueba. El CoE revisa datos y herramienta.'],
    ['Semana 2', 'Cupo y arranque', 'El CoE asigna uno de 5 cupos. Si a los 2 días no arranca, el tablero avisa.'],
    ['Semana 3', 'Prueba', 'Anota 5 mediciones y pide ayuda si la necesita. Contacto del CoE a la mitad.'],
    ['Semana 4', 'Resultado', 'La regla propone integrar, ajustar, repetir o detener. El caso va al banco.'],
  ];
  pasos.forEach(([sem, t, d], i) => {
    const x = 0.5 + i * 2.3;
    caja(s, x, 1.6, 2.1, 2.55);
    numero(s, String(i + 1), x + 0.2, 1.8);
    texto(s, sem.toUpperCase(), { x: x + 0.75, y: 1.88, w: 1.25, h: 0.3, fontSize: 10, bold: true, color: C.text2 });
    texto(s, t, { x: x + 0.2, y: 2.35, w: 1.8, h: 0.35, fontSize: 15, bold: true });
    texto(s, d, { x: x + 0.2, y: 2.85, w: 1.75, h: 1.3, fontSize: 12, color: C.text2 });
  });
  texto(s, [{ text: '5 cupos', options: { bold: true } }, { text: ' de prueba a la vez · el tablero del CoE muestra primero lo que pide acción: atrasadas, detenidas y pedidos de ayuda.' }], { x: 0.5, y: 4.4, w: 6.2, h: 0.6, fontSize: 13 });
  boton(s, 'Ver la demo', ENLACES.demo, 6.9, 4.45);
}

{
  const s = lamina('Avances por frente', 'FRENTE: RED DE CHAMPIONS', 'Tres perfiles en camino, no tres etiquetas',
    'Definición: una persona del personal administrativo que usa la IA en su trabajo, la prueba con experimentos medidos y lleva lo que aprende a su unidad. Integra la propuesta del colega: el mentor exige experiencia demostrada e influencia.');
  const perfiles = [
    ['Curioso', 'Le interesa y quiere aprender. Todavía no usa la IA de forma frecuente ni medida.', 'Talleres y un lugar como voluntario', C.background2],
    ['Champion', 'Usa IA cada semana en su trabajo. Conoce el proceso, cuida los datos, tiene aval de su jefe y 2 h por semana.', 'Herramienta segura, medir y tiempo protegido', C.background2],
    ['Champion mentor', 'Además, implementó una solución con resultados visibles y sus colegas lo buscan.', 'Su caso en el banco y acompañar a otros', C.accent1],
  ];
  perfiles.forEach(([t, d, o, fill], i) => {
    const x = 0.5 + i * 3.05;
    caja(s, x, 1.6, 2.85, 2.7, fill);
    texto(s, t, { x: x + 0.25, y: 1.8, w: 2.4, h: 0.4, fontSize: 18, bold: true });
    texto(s, d, { x: x + 0.25, y: 2.3, w: 2.4, h: 1.2, fontSize: 12 });
    texto(s, [{ text: 'El CoE ofrece: ', options: { bold: true } }, { text: o }], { x: x + 0.25, y: 3.55, w: 2.4, h: 0.6, fontSize: 11, color: C.text1 });
    if (i < 2) texto(s, '→', { x: x + 2.85, y: 2.7, w: 0.2, h: 0.4, fontSize: 16, bold: true, align: 'center', color: C.text2 });
  });
  texto(s, 'Responsabilidades: el Champion encuentra oportunidades, prueba con evidencia, cuida el uso responsable y es puente con el CoE. El mentor además comparte, acompaña, forma y documenta.', { x: 0.5, y: 4.5, w: 9, h: 0.6, fontSize: 12, color: C.text2 });
}

{
  const s = lamina('Avances por frente', 'FRENTE: RED DE CHAMPIONS', 'Cómo encontramos a las personas para la ola 1',
    'El assessment es la fuente principal; las otras confirman o completan. Orden sugerido: mentores primero, luego Champions con prioridad hasta llenar los 5 cupos, y curiosos de esas mismas dependencias como voluntarios.');
  const filas = [
    ['Fuente', 'Perfil que suele salir'],
    ['Assessment de perfiles', 'Los tres, con el mapa por dependencia'],
    ['Recomendación de jefes', 'Champion'],
    ['Soluciones con IA ya implementadas', 'Champion mentor'],
    ['«¿A quién le preguntas de IA?»', 'Champion o mentor (influencia)'],
    ['Asistentes a talleres y cursos', 'Curioso'],
    ['Banco de casos de experImentAr', 'Champion que puede pasar a mentor'],
  ];
  s.addTable(filas.map((f, i) => f.map((t) => ({ text: t, options: { bold: i === 0, fill: { color: i === 0 ? C.text1 : (i % 2 ? C.background1 : C.background2) }, color: i === 0 ? C.background1 : C.text1 } }))),
    { x: 0.5, y: 1.55, w: 5.6, colW: [2.9, 2.7], fontSize: 12, rowH: 0.42, border: { type: 'none' }, margin: 0.08, objectName: nombre('tabla') });
  caja(s, 6.45, 1.55, 3.05, 2.94, C.accent1);
  texto(s, 'Ola 1', { x: 6.7, y: 1.75, w: 2.6, h: 0.35, fontSize: 12, bold: true });
  texto(s, lista(['Mentores primero', 'Champions con prioridad, hasta 5 cupos', 'Curiosos como voluntarios en esos experimentos']), { x: 6.7, y: 2.15, w: 2.6, h: 2.2, fontSize: 13 });
}

/* ---------- Assessment: versión ejecutiva ---------- */
pres.addSection({ title: 'Assessment ejecutivo' });
{
  const s = lamina('Assessment ejecutivo', 'ASSESSMENT DE PERFILES', 'Cinco minutos para saber dónde está cada persona',
    'No es un examen ni evaluación de desempeño. Las reglas del perfil están a la vista: cada persona ve por qué quedó donde quedó. El CoE ve un mapa por dependencia. Se valida en la ola 1 con personas que el CoE ya conoce.');
  const cifras = [['3 min', 'Parte 1, para todos: lo que hace hoy con IA'], ['2 min', 'Parte 2, solo si quiere probar: los 5 requisitos del rol'], ['3', 'perfiles: curioso, Champion y Champion mentor']];
  cifras.forEach(([g, d], i) => {
    const y = 1.6 + i * 1.0;
    texto(s, g, { x: 0.5, y, w: 1.6, h: 0.8, fontSize: 36, bold: true, valign: 'middle' });
    texto(s, d, { x: 2.15, y, w: 3.3, h: 0.8, fontSize: 14, valign: 'middle', color: C.text2 });
  });
  caja(s, 5.8, 1.6, 3.7, 2.8);
  texto(s, 'Lo que obtiene', { x: 6.05, y: 1.8, w: 3.2, h: 0.35, fontSize: 14, bold: true });
  texto(s, lista(['La persona: su perfil, la regla que lo decidió y la oferta del CoE', 'El CoE: cifras por perfil y dependencia, y a quién buscar primero', 'Los datos: cada quien ve solo su respuesta; el nombre aparece solo si acepta contacto']), { x: 6.05, y: 2.2, w: 3.2, h: 2.1, fontSize: 12 });
  boton(s, 'Abrir el assessment', ENLACES.assessment, 0.5, 4.6);
}

/* ---------- Assessment: detalle ---------- */
pres.addSection({ title: 'Assessment en detalle' });
portada('Assessment en detalle', 'ASSESSMENT DE PERFILES · DETALLE', 'Cómo funciona el assessment', 'Preguntas, reglas, requisitos, resultado y lo que falta validar.');

{
  const s = lamina('Assessment en detalle', 'CÓMO FUNCIONA', 'Dos partes y un resultado con su porqué');
  const etapas = [['Parte 1', 'Todos · 3 min', '9 o 10 preguntas sobre uso, logros, ahorro, revisión e influencia.'], ['Parte 2', 'Si quiere probar o es mentor · 2 min', '5 requisitos del rol, con un ejercicio de datos.'], ['Resultado', 'Al instante', 'Perfil, regla aplicada, oferta del CoE y requisitos abiertos.']];
  etapas.forEach(([t, q, d], i) => {
    const x = 0.5 + i * 3.05;
    caja(s, x, 1.6, 2.85, 2.4, i === 2 ? C.accent1 : C.background2);
    numero(s, String(i + 1), x + 0.25, 1.8, i === 2 ? C.text1 : C.accent1, i === 2 ? C.background1 : C.text1);
    texto(s, t, { x: x + 0.85, y: 1.85, w: 1.8, h: 0.35, fontSize: 18, bold: true });
    texto(s, q, { x: x + 0.25, y: 2.4, w: 2.4, h: 0.35, fontSize: 11, bold: true, color: C.text2 });
    texto(s, d, { x: x + 0.25, y: 2.8, w: 2.4, h: 1.1, fontSize: 13 });
  });
  texto(s, 'La pregunta de resultados solo aparece si la persona implementó o participó en una solución. La tarea se escribe sin datos de personas: un filtro bloquea correos, teléfonos, códigos y cédulas.', { x: 0.5, y: 4.25, w: 9, h: 0.7, fontSize: 12, color: C.text2 });
}

{
  const s = lamina('Assessment en detalle', 'PARTE 1', 'Diez preguntas sobre lo que hace hoy con IA');
  const izq = ['Dependencia', 'Frecuencia de uso', 'Qué ha hecho con IA', 'Resultados de la solución (si aplica)', 'Tarea en la que la usa'];
  const der = ['Minutos que ahorra cada vez', 'Si revisa lo que produce', 'Si sus colegas lo buscan', 'Herramienta', 'Qué le interesa'];
  [izq, der].forEach((col, c) => col.forEach((t, i) => {
    const x = 0.5 + c * 4.6, y = 1.55 + i * 0.66;
    numero(s, String(c * 5 + i + 1), x, y);
    texto(s, t, { x: x + 0.6, y, w: 3.8, h: 0.42, fontSize: 14, valign: 'middle' });
  }));
  texto(s, 'Los 6 resultados que cuentan: tiempo, procesos, calidad, decisiones, experiencia de usuarios y conocimiento documentado.', { x: 0.5, y: 4.85, w: 9, h: 0.35, fontSize: 11, color: C.text2 });
}

{
  const s = lamina('Assessment en detalle', 'REGLAS DEL PERFIL', 'Gana la primera regla que se cumple',
    'Experiencia demostrada = construyó, participó o lo hizo con DSIT, y marcó al menos un resultado visible.');
  const reglas = [
    ['Champion mentor', 'Experiencia demostrada y sus colegas lo buscan seguido', C.accent1],
    ['Champion', 'Usa IA a diario o cada semana en tareas suyas y sabe cuánto ahorra o reusa plantillas', C.background2],
    ['Champion', 'Experiencia demostrada sin influencia todavía: la regla le dice qué le falta', C.background2],
    ['Curioso', 'Le interesa contar, probar o aprender, o tomó cursos', C.background2],
    ['Solo información', 'Solo quiere enterarse', C.background2],
  ];
  reglas.forEach(([p, d, fill], i) => {
    const y = 1.5 + i * 0.62;
    caja(s, 0.5, y, 9, 0.52, fill);
    texto(s, String(i + 1), { x: 0.65, y, w: 0.3, h: 0.52, fontSize: 14, bold: true, valign: 'middle' });
    texto(s, p, { x: 1.0, y, w: 2.2, h: 0.52, fontSize: 14, bold: true, valign: 'middle' });
    texto(s, d, { x: 3.25, y, w: 6.1, h: 0.52, fontSize: 12, valign: 'middle' });
  });
  texto(s, 'Señales que no cambian el perfil: prioridad para la ola 1 · influencia sin cargo · casi nunca revisa lo que produce la IA.', { x: 0.5, y: 4.7, w: 9, h: 0.4, fontSize: 11, color: C.text2 });
}

{
  const s = lamina('Assessment en detalle', 'PARTE 2', 'Cinco requisitos del rol: cumple, duda o falta');
  const req = [['Conoce el proceso', 'Hace o coordina la tarea'], ['Tolera que algo falle', 'Ajusta y vuelve a probar'], ['Respaldo del jefe', 'El jefe lo sabe y lo apoya'], ['Criterio con datos', 'Clasifica bien 3 usos'], ['Dedicación', '2 h por semana, un semestre']];
  req.forEach(([t, d], i) => {
    const x = 0.5 + i * 1.84;
    caja(s, x, 1.6, 1.7, 1.7);
    texto(s, t, { x: x + 0.15, y: 1.75, w: 1.4, h: 0.6, fontSize: 13, bold: true });
    texto(s, d, { x: x + 0.15, y: 2.4, w: 1.4, h: 0.8, fontSize: 11, color: C.text2 });
  });
  const res = [['Listo', 'Cumple los 5: conversación corta de confirmación', C.accent2], ['Listo con dudas', 'Falta 1 o 2: se revisan en la conversación', C.accent3], ['Todavía no', 'Faltan 3 o más: voluntario y repetir en la ola siguiente', C.accent4]];
  res.forEach(([t, d, color], i) => {
    const x = 0.5 + i * 3.05;
    texto(s, t, { x, y: 3.6, w: 2.85, h: 0.35, fontSize: 15, bold: true, color });
    texto(s, d, { x, y: 3.95, w: 2.85, h: 0.7, fontSize: 12 });
  });
}

{
  const s = lamina('Assessment en detalle', 'EJERCICIO DE DATOS', 'El criterio con datos se prueba, no se pregunta',
    'Borrador: los ejemplos se validan con el Frente 3 antes de lanzar. Al terminar, la persona ve la respuesta correcta de los usos que clasificó mal y por qué.');
  const usos = [['Verde', 'Resumen del reglamento de compras publicado en la página de la Universidad', 'Información pública', C.accent2], ['Amarillo', 'Respuestas con el procedimiento interno de la oficina, sin nombres', 'Interna: necesita revisión de datos', C.accent3], ['Rojo', 'Lista de estudiantes con sus notas para que la IA diga quién va mal', 'Identifica a personas: no se usa', C.accent4]];
  usos.forEach(([c, u, p, color], i) => {
    const x = 0.5 + i * 3.05;
    caja(s, x, 1.6, 2.85, 2.9);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + 0.25, y: 1.8, w: 1.2, h: 0.38, fill: { color }, line: { type: 'none' }, rectRadius: 0.19, objectName: nombre('etiqueta') });
    texto(s, c, { x: x + 0.25, y: 1.8, w: 1.2, h: 0.38, fontSize: 13, bold: true, align: 'center', valign: 'middle', color: C.background1 });
    texto(s, u, { x: x + 0.25, y: 2.4, w: 2.4, h: 1.2, fontSize: 13 });
    texto(s, p, { x: x + 0.25, y: 3.7, w: 2.4, h: 0.6, fontSize: 11, bold: true, color: C.text2 });
  });
  texto(s, '3 de 3 bien: cumple · 2 de 3: en duda · 1 o 0: falta', { x: 0.5, y: 4.7, w: 9, h: 0.35, fontSize: 12, color: C.text2 });
}

{
  const s = lamina('Assessment en detalle', 'RESULTADO Y MAPA', 'La persona sabe por qué; el CoE, a quién buscar');
  caja(s, 0.5, 1.6, 4.35, 3.0);
  texto(s, 'Lo que ve la persona', { x: 0.75, y: 1.8, w: 3.9, h: 0.35, fontSize: 15, bold: true });
  texto(s, lista(['Su perfil y su papel en la red', 'La regla que lo decidió', 'Lo que le ofrece el CoE', 'Señales: prioridad, influencia, revisión', 'Requisitos abiertos, si hizo la Parte 2']), { x: 0.75, y: 2.25, w: 3.9, h: 2.2, fontSize: 13 });
  caja(s, 5.15, 1.6, 4.35, 3.0, C.accent1);
  texto(s, 'Lo que ve el CoE', { x: 5.4, y: 1.8, w: 3.9, h: 0.35, fontSize: 15, bold: true });
  texto(s, lista(['Cifras por perfil y por dependencia', 'Lista de mentores', 'Prioridad para la ola 1', 'Influencia sin cargo', 'Nombre y correo solo si aceptó contacto']), { x: 5.4, y: 2.25, w: 3.9, h: 2.2, fontSize: 13 });
  texto(s, 'Para que su respuesta se guarde, cada persona necesita acceso de Colaborador a la página.', { x: 0.5, y: 4.75, w: 9, h: 0.35, fontSize: 11, color: C.text2 });
}

{
  const s = lamina('Assessment en detalle', 'DECISIONES', 'Lo que pedimos al Comité',
    'Pedir decisión sobre las tres primeras; las otras dos se validan en la ola 1.');
  const d = [['Aprobar los tres perfiles', 'Curioso, Champion y Champion mentor, con las reglas a la vista'], ['Tiempo del mentor', '2 h por semana no alcanzan para acompañar y formar: proponemos 3 a 4 h'], ['Aval del jefe', 'Cómo se registra: correo, formulario o conversación con el CoE'], ['Validar en la ola 1', 'Que las reglas ubiquen bien a 10 o 15 personas que ya conocemos'], ['Ejercicio de datos', 'Ejemplos revisados con el Frente 3']];
  d.forEach(([t, x], i) => {
    const y = 1.45 + i * 0.62;
    numero(s, String(i + 1), 0.5, y, i < 3 ? C.accent1 : C.background2);
    texto(s, t, { x: 1.1, y, w: 2.8, h: 0.42, fontSize: 15, bold: true, valign: 'middle' });
    texto(s, x, { x: 3.95, y, w: 5.55, h: 0.42, fontSize: 13, valign: 'middle', color: C.text2 });
  });
  boton(s, 'Abrir el assessment', ENLACES.assessment, 0.5, 4.7);
}

(async () => {
  await pres.writeFile({ fileName: 'laminas-comite.pptx' });
  await applyTheme('laminas-comite.pptx', THEME);
  console.log('listo');
})();
