/* { tipo:'Parrafo', texto } — el texto admite HTML básico: <strong>, <em>, <code>, <a> */
export default function Parrafo({ texto }){
  return `<p>${texto}</p>`;
}
