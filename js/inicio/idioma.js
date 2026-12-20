/* Botón de idioma: cambia el idioma y vuelve a dibujar la página. */
const langbtn = document.getElementById('langbtn');
function setLang(l){
  lang = l;
  try{ localStorage.setItem('pf-lang', l); }catch(e){}
  ROOT.lang = l;
  langbtn.textContent = (l === 'es') ? 'EN' : 'ES';
  langbtn.setAttribute('aria-label', u('langLabel'));
  themebtn.setAttribute('aria-label', u('theme'));
  applyI18n(l);
  renderAll();
}
langbtn.addEventListener('click', () => setLang(lang === 'es' ? 'en' : 'es'));
