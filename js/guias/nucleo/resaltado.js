/* Resaltado de sintaxis ligero para los bloques de código.
   Lenguajes: csharp (por defecto), sql, bash, dockerfile, yaml y texto (sin resaltar). */
import { esc } from './util.js';

const palabras = l => `\\b(?:${l})\\b`;
const REGLAS = {
  csharp:[
    ['tc', '\\/\\/[^\\n]*'],
    ['ts', `\\$?"(?:[^"\\\\]|\\\\.)*"|'(?:[^'\\\\]|\\\\.)'`],
    ['tk', palabras('abstract|as|async|await|base|break|case|catch|class|const|continue|default|do|else|enum|false|finally|for|foreach|get|if|in|init|interface|internal|is|new|null|out|override|private|protected|public|readonly|record|ref|return|sealed|set|static|struct|switch|this|throw|true|try|using|var|virtual|void|while|yield')],
    ['tt', palabras('int|long|double|decimal|float|bool|char|string|object|byte|short|Console|Task|List|Dictionary|Convert|Math|DateTime')],
    ['tn', '\\b\\d[\\d_]*(?:\\.\\d+)?[mLdf]?\\b']
  ],
  sql:[
    ['tc', '--[^\\n]*'],
    ['ts', "'(?:[^']|'')*'"],
    ['tk', '(?i)' + palabras('SELECT|FROM|WHERE|JOIN|INNER|LEFT|RIGHT|FULL|OUTER|ON|GROUP|BY|ORDER|HAVING|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|ALTER|DROP|TABLE|INDEX|VIEW|AS|AND|OR|NOT|NULL|IS|IN|TOP|DISTINCT|ASC|DESC|BEGIN|END|PRIMARY|KEY|FOREIGN|REFERENCES|DECLARE|EXEC')],
    ['tt', '(?i)' + palabras('COUNT|SUM|AVG|MIN|MAX|INT|NVARCHAR|VARCHAR|DATETIME2|DECIMAL|BIT|GETDATE')],
    ['tn', '\\b\\d+(?:\\.\\d+)?\\b']
  ],
  bash:[
    ['tc', '(?:^|\\s)#[^\\n]*'],
    ['ts', `"(?:[^"\\\\]|\\\\.)*"|'[^']*'`],
    ['tk', '^\\$|' + palabras('git|docker|dotnet|npm|npx|cd|ls|cat|echo|sudo|mkdir|rm|cp|mv|curl|ssh')],
    ['tn', '(?<=\\s)--?[\\w-]+']
  ],
  dockerfile:[
    ['tc', '#[^\\n]*'],
    ['ts', `"(?:[^"\\\\]|\\\\.)*"`],
    ['tk', '(?i)^\\s*(?:FROM|RUN|COPY|ADD|WORKDIR|EXPOSE|ENV|CMD|ENTRYPOINT|ARG|HEALTHCHECK|USER|LABEL|VOLUME)\\b|\\bAS\\b'],
    ['tn', '\\b\\d+\\b']
  ],
  yaml:[
    ['tc', '#[^\\n]*'],
    ['ts', `"(?:[^"\\\\]|\\\\.)*"|'[^']*'`],
    ['tk', '^\\s*-?\\s*[\\w.-]+(?=:)'],
    ['tn', '\\b\\d+\\b']
  ]
};
const compiladas = {};
function regex(lenguaje){
  if(compiladas[lenguaje]) return compiladas[lenguaje];
  const reglas = REGLAS[lenguaje];
  if(!reglas) return null;
  const ignoreCase = reglas.some(r => r[1].startsWith('(?i)'));
  const fuente = reglas.map(([, re]) => `(${re.replace('(?i)', '')})`).join('|');
  return (compiladas[lenguaje] = { re:new RegExp(fuente, 'gm' + (ignoreCase ? 'i' : '')), clases:reglas.map(r => r[0]) });
}

export function resaltar(codigo, lenguaje = 'csharp'){
  const r = regex(lenguaje);
  if(!r) return esc(codigo);
  let out = '', ultimo = 0, m;
  r.re.lastIndex = 0;
  while((m = r.re.exec(codigo))){
    if(!m[0]){ r.re.lastIndex++; continue; }
    const g = m.slice(1).findIndex(x => x !== undefined);
    out += esc(codigo.slice(ultimo, m.index)) + `<span class="${r.clases[g]}">${esc(m[0])}</span>`;
    ultimo = r.re.lastIndex;
  }
  return out + esc(codigo.slice(ultimo));
}
