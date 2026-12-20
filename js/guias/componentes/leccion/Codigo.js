/* { tipo:'Codigo', codigo, archivo?, lenguaje?, salida? }
   lenguaje: 'csharp' (por defecto) · 'sql' · 'bash' · 'dockerfile' · 'yaml' · 'texto' */
import { esc, limpiarCodigo } from '../../nucleo/util.js';
import { resaltar } from '../../nucleo/resaltado.js';
import { t } from '../../nucleo/i18n.js';

let contador = 0;
export default function Codigo({ codigo, archivo, lenguaje = 'csharp', salida }){
  const id = 'cb' + (++contador);
  return `<figure class="code">
    <figcaption class="code-head"><span class="code-file">${esc(archivo || lenguaje)}</span><button type="button" class="code-copy" data-copy="${id}">${t('copy')}</button></figcaption>
    <pre id="${id}"><code>${resaltar(limpiarCodigo(codigo), lenguaje)}</code></pre>
    ${salida ? `<div class="code-out"><span class="code-out-l">${t('output')}</span><samp>${esc(limpiarCodigo(salida))}</samp></div>` : ''}
  </figure>`;
}
