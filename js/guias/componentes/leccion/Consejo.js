/* { tipo:'Consejo', texto } — admite HTML básico */
import { t } from '../../nucleo/i18n.js';
export default function Consejo({ texto, titulo }){
  return `<aside class="tip"><p class="tip-l">${titulo || t('tip')}</p><p>${texto}</p></aside>`;
}
