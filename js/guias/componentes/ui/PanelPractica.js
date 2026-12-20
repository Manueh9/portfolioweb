/* Panel plegable de la derecha con tres pestañas: práctica, resumen y chuleta */
import { L, t } from '../../nucleo/i18n.js';
import { pintarBloques, Resumen, Chuleta } from '../leccion/index.js';

const FLECHA = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';

export default function PanelPractica(contenido, ctx, { abierto, pestana }){
  const pestanas = [['practice', t('practice'), (contenido.practica || []).length], ['summary', t('summary')], ['cheat', t('cheat')]];
  const etiqueta = abierto ? t('closePanel') : t('openPanel');
  const panel = (id, html) => `<div class="lab-pane" role="tabpanel" id="pane-${id}" aria-labelledby="tab-${id}"${pestana === id ? '' : ' hidden'}>${html}</div>`;
  return `<aside class="ll-lab" aria-label="${t('practice')}">
    <div class="lab-bar">
      <button type="button" class="lab-toggle" data-labtoggle aria-expanded="${abierto}" aria-controls="lab-body" title="${etiqueta}">${FLECHA}<span class="sr">${etiqueta}</span></button>
      <div class="lab-tabs" role="tablist">${pestanas.map(([id, texto, n]) => `<button type="button" role="tab" class="lab-tab" id="tab-${id}" aria-controls="pane-${id}" aria-selected="${pestana === id}" data-tab="${id}"><span class="lab-tab-t">${texto}</span>${n ? `<span class="lab-tab-n">${n}</span>` : ''}</button>`).join('')}</div>
    </div>
    <div class="lab-body" id="lab-body"${abierto ? '' : ' hidden'}>
      ${panel('practice', pintarBloques(contenido.practica, ctx))}
      ${panel('summary', `<div class="lab-sum">${Resumen(contenido.resumen || [])}</div>`)}
      ${panel('cheat', Chuleta(contenido.chuleta || [], ctx.guia.lenguaje || 'csharp'))}
    </div>
  </aside>`;
}
