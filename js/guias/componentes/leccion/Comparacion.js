/* { tipo:'Comparacion', titulo, mal:{ codigo, error? }, bien:{ codigo, nota? }, lenguaje? } */
import { esc, limpiarCodigo } from '../../nucleo/util.js';
import { resaltar } from '../../nucleo/resaltado.js';
import { t } from '../../nucleo/i18n.js';

export default function Comparacion({ titulo, mal, bien, lenguaje = 'csharp' }){
  return `<div class="compare">${titulo ? `<p class="compare-t">${esc(titulo)}</p>` : ''}<div class="compare-g">
    <div class="cmp cmp-bad"><p class="cmp-l"><span aria-hidden="true">✕</span> ${t('bad')}</p><pre><code>${resaltar(limpiarCodigo(mal.codigo), lenguaje)}</code></pre>${mal.error ? `<p class="cmp-err">${esc(mal.error)}</p>` : ''}</div>
    <div class="cmp cmp-good"><p class="cmp-l"><span aria-hidden="true">✓</span> ${t('good')}</p><pre><code>${resaltar(limpiarCodigo(bien.codigo), lenguaje)}</code></pre>${bien.nota ? `<p class="cmp-note">${bien.nota}</p>` : ''}</div>
  </div></div>`;
}
