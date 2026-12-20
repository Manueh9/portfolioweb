/* chuleta: [{ codigo:'int n = 5;', texto:'entero' }] */
import { esc } from '../../nucleo/util.js';
import { resaltar } from '../../nucleo/resaltado.js';
export default function Chuleta(lista, lenguaje = 'csharp'){
  return `<dl class="cheat">${lista.map(x => `<div class="cheat-i"><dt><code>${resaltar(x.codigo, x.lenguaje || lenguaje)}</code></dt><dd>${esc(x.texto)}</dd></div>`).join('')}</dl>`;
}
