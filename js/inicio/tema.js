/* Modo claro / oscuro. */
const THEME_KEY = 'pf-theme-fusion';   // misma clave que /guias: el tema se mantiene al pasar de una a otra
const DEFAULT_THEME = 'light';

const MOON = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.4A8 8 0 0 1 9.6 4 8 8 0 1 0 20 14.4Z"/></svg>';
const SUN  = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5 5l1.7 1.7M17.3 17.3 19 19M19 5l-1.7 1.7M6.7 17.3 5 19"/></svg>';
const themebtn = document.getElementById('themebtn');
function setTheme(t){
  ROOT.setAttribute('data-theme', t);
  themebtn.innerHTML = (t === 'light') ? SUN : MOON;
  try{ localStorage.setItem(THEME_KEY, t); }catch(e){}
}
themebtn.addEventListener('click', () => setTheme(ROOT.getAttribute('data-theme') === 'light' ? 'dark' : 'light'));
