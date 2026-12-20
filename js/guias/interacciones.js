/* Interacción de los bloques de lección (copiar código, ejercicios, test y "marcar como completada").
   Va delegada en document: funciona aunque la página se vuelva a pintar. */
import { t } from './nucleo/i18n.js';
import { prefiereMenosMovimiento } from './nucleo/util.js';
import { alternarHecha } from './nucleo/estado.js';
import { pintar } from './nucleo/router.js';

const normalizar = s => s.trim().replace(/\s+/g, ' ').toLowerCase();
const esValida = input => input.dataset.ok.split('|').map(normalizar).includes(normalizar(input.value));
const mensaje = (caja, texto, bien) => { const m = caja.querySelector('.ex-msg'); m.textContent = texto; m.className = 'ex-msg ' + (texto ? (bien ? 'msg-ok' : 'msg-bad') : ''); };
const marcar = (input, bien) => { input.classList.toggle('is-ok', bien); input.classList.toggle('is-bad', !bien); };
const mostrarPorque = caja => { const p = caja.querySelector('.ex-why'); if(p) p.hidden = false; };
const solucion = input => { input.value = input.dataset.ok.split('|')[0]; marcar(input, true); };

document.addEventListener('click', e => {
  const el = e.target;

  /* enlaces a una parte de la página sin tocar la ruta (#/…) */
  const ancla = el.closest('[data-scroll]');
  if(ancla){
    e.preventDefault();
    const destino = document.getElementById(ancla.dataset.scroll);
    if(destino){ destino.scrollIntoView({ behavior:prefiereMenosMovimiento() ? 'auto' : 'smooth', block:'start' }); if(!destino.hasAttribute('tabindex')) destino.setAttribute('tabindex', '-1'); destino.focus({ preventScroll:true }); }
    return;
  }
  const copiar = el.closest('[data-copy]');
  if(copiar){
    const pre = document.getElementById(copiar.dataset.copy);
    try{ navigator.clipboard.writeText(pre.textContent); }catch(err){}
    copiar.textContent = t('copied'); setTimeout(() => { copiar.textContent = t('copy'); }, 1400);
    return;
  }
  /* Completar */
  const completar = el.closest('[data-fill]');
  if(completar){
    const caja = document.getElementById('ex-' + completar.dataset.fill), huecos = [...caja.querySelectorAll('.blank')];
    let bien = 0; huecos.forEach(i => { const ok = esValida(i); marcar(i, ok); if(ok) bien++; });
    mensaje(caja, bien === huecos.length ? t('allCorrect') : t('someWrong')(bien, huecos.length), bien === huecos.length);
    return;
  }
  const completarSol = el.closest('[data-fill-sol]');
  if(completarSol){ const caja = document.getElementById('ex-' + completarSol.dataset.fillSol); caja.querySelectorAll('.blank').forEach(solucion); mensaje(caja, ''); return; }
  /* Salida ("¿qué imprime?") */
  const salida = el.closest('[data-predict]');
  if(salida){
    const caja = document.getElementById('ex-' + salida.dataset.predict), input = caja.querySelector('.blank'), ok = esValida(input);
    marcar(input, ok); mensaje(caja, ok ? t('correct') : t('wrongPredict'), ok); if(ok) mostrarPorque(caja);
    return;
  }
  const salidaSol = el.closest('[data-predict-sol]');
  if(salidaSol){ const caja = document.getElementById('ex-' + salidaSol.dataset.predictSol); solucion(caja.querySelector('.blank')); mostrarPorque(caja); mensaje(caja, ''); return; }
  /* Test */
  const opcion = el.closest('[data-quiz]');
  if(opcion){
    const caja = document.getElementById('ex-' + opcion.dataset.quiz); if(caja.classList.contains('is-answered')) return;
    const correcta = +caja.dataset.ok, elegida = +opcion.dataset.i;
    caja.classList.add('is-answered');
    caja.querySelectorAll('.qopt').forEach((b, i) => { b.disabled = true; if(i === correcta) b.classList.add('is-ok'); else if(i === elegida) b.classList.add('is-bad'); });
    mensaje(caja, elegida === correcta ? t('correct') : t('wrongQuiz'), elegida === correcta); mostrarPorque(caja);
    return;
  }
  /* Marcar lección como completada */
  const hecha = el.closest('[data-done]');
  if(hecha){ alternarHecha(hecha.dataset.done); pintar({ mantenerScroll:true }); }
});

/* Enter dentro de un hueco = Comprobar */
document.addEventListener('keydown', e => {
  if(e.key !== 'Enter' || !e.target.classList || !e.target.classList.contains('blank')) return;
  const boton = e.target.closest('.ex')?.querySelector('.btn-check'); if(boton) boton.click();
});
