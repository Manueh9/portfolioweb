/* Botón que copia el email. */
const EMAIL = 'manuel.garcia.rodriguez.010@gmail.com';
document.querySelectorAll('[data-copy-email]').forEach(btn => {
  btn.addEventListener('click', () => {
    try{ navigator.clipboard.writeText(EMAIL); }catch(e){}
    const target = btn.querySelector('.email-text') || btn;
    if(target.dataset.orig === undefined) target.dataset.orig = target.textContent;
    target.textContent = u('copied');
    clearTimeout(btn._t);
    btn._t = setTimeout(() => { target.textContent = target.dataset.orig; }, 1600);
  });
});
