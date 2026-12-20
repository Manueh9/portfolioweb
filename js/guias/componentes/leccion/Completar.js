/* { tipo:'Completar', id, titulo, enunciado, lineas:[{ codigo:'__ precio = 9.95m;', respuestas:['decimal', 'var'] }], lenguaje? }
   "__" marca el hueco; la primera respuesta es la que se muestra en "Ver solución" */
import { esc } from '../../nucleo/util.js';
import { resaltar } from '../../nucleo/resaltado.js';
import { t } from '../../nucleo/i18n.js';

export default function Completar({ id, titulo, enunciado, lineas, lenguaje = 'csharp' }, ctx){
  const codigo = lineas.map((ln, i) => {
    const [antes, despues = ''] = ln.codigo.split('__');
    return `${resaltar(antes, lenguaje)}<input class="blank" data-ok="${esc(ln.respuestas.join('|'))}" aria-label="${t('answer')} ${i + 1}" autocomplete="off" spellcheck="false" size="7">${resaltar(despues, lenguaje)}`;
  }).join('\n');
  return `<div class="ex" id="ex-${esc(id)}"><p class="ex-kind">${t('exercise')} ${ctx.numero}</p><h3 class="ex-t">${esc(titulo)}</h3>${enunciado ? `<p class="ex-ask">${enunciado}</p>` : ''}
    <pre class="ex-code ex-fill"><code>${codigo}</code></pre>
    <div class="ex-act"><button type="button" class="btn-check" data-fill="${esc(id)}">${t('check')}</button><button type="button" class="btn-sol" data-fill-sol="${esc(id)}">${t('solution')}</button></div>
    <p class="ex-msg" aria-live="polite"></p></div>`;
}
