/* resumen: ['frase 1', 'frase 2'] — admite HTML básico */
export default function Resumen(lista){
  return `<ul class="sum">${lista.map(s => `<li>${s}</li>`).join('')}</ul>`;
}
