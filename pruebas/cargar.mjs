// Carga la lógica de una página sin navegador: ejecuta su primer <script>, que llena NUCLEO o LOGICA.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

export function cargar(pagina, global) {
  const ruta = fileURLToPath(new URL(`../paginas/${pagina}/index.html`, import.meta.url));
  const html = readFileSync(ruta, 'utf8');
  const codigo = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  const ctx = vm.createContext({ console });
  vm.runInContext(`${codigo};globalThis.__x = ${global};`, ctx);
  return ctx.__x;
}
