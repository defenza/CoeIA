# CoE de IA

Páginas del CoE de IA, copiadas tal como están publicadas en claude.ai el 10 de diciembre de 2026.

| Carpeta | Página | Versión publicada |
|---|---|---|
| `paginas/experimentar/` | experImentAr: guía para proponer y medir un experimento con IA | 1794023523-3e37 |
| `paginas/demo-experimentar/` | Demo de experImentAr con un caso ficticio y el tablero del CoE | 1794257645-ce18 |
| `paginas/assessment-champions/` | Assessment de perfiles de Champion: curioso, Champion y Champion mentor | 1795724494-f5bb |

Cada página es un solo `index.html`. Fuera de claude.ai se abre y se responde, pero no guarda en la base del CoE ni llama a la IA.

## Qué hay en el repositorio

| Ruta | Qué es |
|---|---|
| `paginas/experimentar/` | La guía **con** el acompañamiento del CoE (etapa de Prueba, cupos, tablero). Todavía no está publicada: en claude.ai sigue la versión sin acompañamiento. |
| `paginas/*/declaracion.json` | Los permisos que cada página declara en claude.ai. |
| `entregables/champions/` | Perfil de Champion, assessment y cómo encontrar Champions. |
| `entregables/comite/` | Láminas para el Comité (`laminas-comite.pptx`) y el script que las genera. |
| `pruebas/` | Pruebas de la lógica y recorridos en el navegador. |

## Pruebas

```bash
npm test                 # lógica de la guía y del assessment (node --test)
npm run test:navegador   # guía con una cuenta simulada de claude.ai, y la demo (requiere Playwright)
```

## Antes de publicar la guía con acompañamiento

1. Declarar en claude.ai los permisos de `paginas/experimentar/declaracion.json` (reglas de `seguimiento`). Hoy la guía publicada no tiene reglas.
2. Publicar `paginas/experimentar/index.html` sobre la guía.
3. Dar acceso de Colaborador a quienes proponen experimentos, y de Editor al equipo del CoE.
