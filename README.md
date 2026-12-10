# CoE de IA

Páginas del CoE de IA, copiadas tal como están publicadas en claude.ai el 10 de diciembre de 2026.

| Carpeta | Página | Versión publicada |
|---|---|---|
| `paginas/experimentar/` | experImentAr: guía para proponer y medir un experimento con IA | 1796944059-b801 |
| `paginas/demo-experimentar/` | Demo de experImentAr con un caso ficticio y el tablero del CoE | 1794257645-ce18 |
| `paginas/assessment-champions/` | Assessment de perfiles de Champion: curioso, Champion y Champion mentor | 1795724494-f5bb |

Cada página es un solo `index.html`. Fuera de claude.ai se abre y se responde, pero no guarda en la base del CoE ni llama a la IA.

## Qué hay en el repositorio

| Ruta | Qué es |
|---|---|
| `paginas/experimentar/` | La guía con el acompañamiento del CoE (etapa de Prueba, cupos, tablero). Publicada en claude.ai el 10 de diciembre de 2026, versión 1796944059-b801. |
| `paginas/*/declaracion.json` | Los permisos que cada página declara en claude.ai. |
| `entregables/champions/` | Perfil de Champion, assessment y cómo encontrar Champions. |
| `entregables/comite/` | Láminas para el Comité (`laminas-comite.pptx`) y el script que las genera. |
| `pruebas/` | Pruebas de la lógica y recorridos en el navegador. |

## Pruebas

```bash
npm test                 # lógica de la guía y del assessment (node --test)
npm run test:navegador   # guía con una cuenta simulada de claude.ai, y la demo (requiere Playwright)
```

## Después de publicar la guía con acompañamiento

- Las reglas de `seguimiento` ya están declaradas (`paginas/experimentar/declaracion.json`).
- Falta dar acceso de Colaborador a quienes proponen experimentos y de Editor al equipo del CoE.
- Falta probarla con cuentas reales: hasta ahora se probó con una cuenta simulada.
