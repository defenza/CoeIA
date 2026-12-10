# Assessment de perfiles de Champion

Versión 0.2 · borrador para validar en la ola 1 · página: [¿Qué perfil tienes con la IA?](https://claude.ai/artifact/Lzba1ewriJnLi6LM8p69Tu)
Código: `paginas/assessment-champions/index.html` · pruebas: `pruebas/assessment.test.mjs`

## Para qué sirve

Ubicar a cada persona en uno de los tres perfiles (curioso, Champion, Champion mentor), decirle por qué y qué le ofrece el CoE, y darle al CoE un mapa por dependencia para escoger a quién buscar primero en la ola 1. No es un examen ni una evaluación de desempeño.

## Cómo funciona

- **Parte 1, para todos (unos 3 minutos):** 9 o 10 preguntas sobre lo que hace hoy con IA. La pregunta de resultados solo aparece si implementó o participó en una solución.
- **Parte 2 (unos 2 minutos):** solo para quien quiere «probar con acompañamiento y medirlo» y para todo Champion mentor. Revisa los 5 requisitos del rol, incluido un ejercicio de clasificar datos.
- **Resultado:** perfil, la regla que lo decidió, lo que ofrece el CoE, señales para la conversación y, si hizo la Parte 2, el estado de cada requisito.

## Parte 1

| # | Pregunta | Opciones |
|---|---|---|
| 1 | ¿En qué dependencia trabajas? | Texto libre, sin nombre |
| 2 | ¿Con qué frecuencia usas IA en tu trabajo? | A diario · Cada semana · De vez en cuando · Todavía no |
| 3 | ¿Qué has hecho con IA? (varias) | La uso en tareas mías · Instrucciones o plantillas que reuso · Le he enseñado a colegas · Construí algo que otros usan · Participé en implementar una solución en la Universidad · Lo hice con DSIT o un proveedor · Tomé cursos · Ninguna |
| 3b | ¿Qué resultados ha tenido esa solución? (solo si construyó, participó o lo hizo con DSIT) | Los 6 resultados del perfil · Todavía no hay resultados |
| 4 | ¿Para qué tarea la usas o te gustaría usarla? | Una frase; el filtro bloquea correos, teléfonos, códigos y cédulas |
| 5 | ¿Cuánto tiempo te ahorra cada vez? | Minutos · No sé |
| 6 | ¿Revisas lo que produce la IA antes de usarlo? | Siempre · A veces · Casi nunca · Todavía no la uso |
| 7 | ¿Tus colegas te buscan para preguntarte de IA? | Seguido · A veces · No |
| 8 | ¿Con qué herramienta? | Chatmigo · ChatGPT · Microsoft Copilot · Gemini · Otra · Prefiero no decir |
| 9 | ¿Qué te interesa? | Contar lo que hago · Probarlo con acompañamiento y medirlo · Aprender · Solo enterarme |

## Reglas del perfil

Se aplican en este orden; gana la primera que se cumple.

1. **Champion mentor:** experiencia demostrada (construyó, participó o lo hizo con DSIT, y marcó al menos un resultado visible) **y** sus colegas lo buscan seguido.
2. **Champion:** usa IA a diario o cada semana en tareas suyas **y** sabe cuánto le ahorra o reusa plantillas.
3. **Champion:** experiencia demostrada, aunque no lo busquen seguido. La regla le dice que le falta influencia para ser mentor.
4. **Curioso:** le interesa contar, probar o aprender, o tomó cursos.
5. **Solo información:** solo quiere enterarse.

**Señales** (no cambian el perfil): *Prioridad para la ola 1* (Champion que quiere probar o al que buscan seguido); *Influencia sin cargo* (lo buscan seguido y no es mentor); *Casi nunca revisa* (se recomienda la sesión de uso crítico).

## Parte 2: requisitos del rol

| Requisito | Pregunta | Cumple | En duda |
|---|---|---|---|
| Conoce el proceso por dentro | ¿Haces o coordinas la tarea que quieres mejorar? | La hago · La coordino | — |
| Tolera que algo no funcione | Cuando la IA no te da lo que esperabas, ¿qué haces? | Ajusto y vuelvo a probar · Busco cómo lo hacen otros | — |
| Respaldo de su jefe | ¿Tu jefe sabe que usas IA y lo apoya? | Sí, lo apoya | Lo sabe sin pronunciarse · No lo sabe · Prefiero no decir |
| Criterio con datos de personas | Clasificar tres usos en verde, amarillo o rojo | 3 de 3 | 2 de 3 |
| Compromiso de dedicación | ¿2 horas por semana durante un semestre, con aval del jefe? | Sí · Sí, con ajustes | — |

Ejercicio de datos (borrador; validar los ejemplos con el Frente 3):
- Resumen del reglamento de compras publicado en la página de la Universidad → **verde** (información pública).
- Respuestas con el procedimiento interno de la oficina, sin nombres → **amarillo** (interna, con revisión de datos).
- Lista de estudiantes con notas para que la IA diga quién va mal → **rojo** (identifica personas).

**Resultado de la Parte 2:** *Listo* si cumple los 5; *Todavía no* si faltan 3 o más; *Listo con dudas* en otro caso.

## Datos y privacidad

- Cada respuesta se guarda en `respuestas/<id de la persona>`: la persona lee y escribe la suya; solo Editores y dueño del CoE leen todas.
- Se guardan solo las preguntas que aplican, el perfil, la regla, las señales y el resultado de la Parte 2.
- El nombre aparece en el mapa del CoE solo si la persona acepta que la contacten; el correo, solo si lo escribe.
- Para que la respuesta se guarde, la persona necesita acceso de **Colaborador** a la página.

## Por validar en la ola 1

- Que las reglas ubiquen bien a 10 o 15 personas que el CoE ya conoce.
- Los ejemplos del ejercicio de datos, con el Frente 3.
- Si quien respondió antes del cambio a tres perfiles (versión 1) debe responder de nuevo: sí, porque la versión 1 no preguntaba resultados.
