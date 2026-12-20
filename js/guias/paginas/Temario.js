/* Página de una guía: portada con progreso y temario por módulos */
import { L, t } from '../nucleo/i18n.js';
import { guiaPorId, publicado } from '../nucleo/modelo.js';
import CabeceraGuia from '../componentes/ui/CabeceraGuia.js';
import ModuloTemario from '../componentes/ui/ModuloTemario.js';

export default {
  nombre:'temario',
  titulo:({ guiaId }) => { const c = guiaPorId(guiaId); return c ? L(c.titulo) : t('guides'); },
  render({ guiaId }){
    const c = guiaPorId(guiaId);
    if(!c) return `<section class="vacio wrap"><p>${t('notFound')}</p><a class="btn btn-purple" href="#/">${t('backToGuides')}</a></section>`;
    return `${CabeceraGuia(c)}
      ${publicado(c) ? '' : `<div class="notice"><div class="wrap">${t('soonGuide')}</div></div>`}
      <section class="band band-paper"><div class="wrap">
        <h2 class="bigh">${t('syllabus')}</h2>
        <ol class="mods">${c.modulos.map((m, mi) => ModuloTemario(c, m, mi)).join('')}</ol>
      </div></section>`;
  }
};
