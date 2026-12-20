/* Tarjeta cuadrada del catálogo */
import { esc } from '../../nucleo/util.js';
import { t } from '../../nucleo/i18n.js';
import { estadisticas, publicado } from '../../nucleo/modelo.js';
import { IconoGuia } from './piezas.js';

export default function TarjetaGuia(c, seleccionado){
  const s = estadisticas(c), vivo = publicado(c);
  const etiqueta = vivo ? (s.hechas ? `${s.pct}%` : t('live')) : t('soon');
  return `<li><button type="button" class="ht" data-hubsel="${esc(c.id)}" aria-pressed="${seleccionado}">
    <span class="ht-ico">${IconoGuia(c)}</span><span class="ht-name">${esc(c.nombre)}</span>
    <span class="ht-st${vivo ? ' is-live' : ''}">${etiqueta}</span>
  </button></li>`;
}
