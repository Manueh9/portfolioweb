/* { tipo:'Salida', id, titulo, codigo, respuestas:['3'], explicacion, lenguaje? } — "¿qué imprime?" */
import { esc, limpiarCodigo } from '../../nucleo/util.js';
import { resaltar } from '../../nucleo/resaltado.js';
import { t } from '../../nucleo/i18n.js';

export default function Salida({ id, titulo, codigo, respuestas, explicacion, lenguaje = 'csharp' }, ctx){
  return `<div class="ex" id="ex-${esc(id)}"><p class="ex-kind">${t('exercise')} ${ctx.numero}</p><h3 class="ex-t">${esc(titulo)}</h3>
    <pre class="ex-code"><code>${resaltar(limpiarCodigo(codigo), lenguaje)}</code></pre>
    <div class="ex-act"><label class="pred"><span>${t('output')}</span><input class="blank blank-wide" data-ok="${esc(respuestas.join('|'))}" autocomplete="off" spellcheck="false"></label>
      <button type="button" class="btn-check" data-predict="${esc(id)}">${t('check')}</button><button type="button" class="btn-sol" data-predict-sol="${esc(id)}">${t('solution')}</button></div>
    <p class="ex-msg" aria-live="polite"></p>${explicacion ? `<p class="ex-why" hidden>${explicacion}</p>` : ''}</div>`;
}
