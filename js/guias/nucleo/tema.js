/* Modo claro / oscuro. Usa la misma clave que la portada para que se mantenga en toda la web. */
import { store } from './util.js';
import { t, alCambiarIdioma } from './i18n.js';

const CLAVE = 'pf-theme-fusion';
const LUNA = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.4A8 8 0 0 1 9.6 4 8 8 0 1 0 20 14.4Z"/></svg>';
const SOL = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5 5l1.7 1.7M17.3 17.3 19 19M19 5l-1.7 1.7M6.7 17.3 5 19"/></svg>';

export function setTema(tema){
  document.documentElement.setAttribute('data-theme', tema);
  const btn = document.getElementById('themebtn');
  if(btn) btn.innerHTML = tema === 'light' ? SOL : LUNA;
  store.set(CLAVE, tema);
}

export function iniciarTema(){
  const btn = document.getElementById('themebtn');
  btn.addEventListener('click', () => setTema(document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light'));
  const etiqueta = () => btn.setAttribute('aria-label', t('theme'));
  etiqueta(); alCambiarIdioma(etiqueta);
  setTema(store.get(CLAVE) || 'light');
}
