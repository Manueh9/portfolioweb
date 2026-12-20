/* Punto de entrada: arranca tema, idioma, interacción y rutas */
import { iniciarTema } from './nucleo/tema.js';
import { iniciarIdioma, alCambiarIdioma } from './nucleo/i18n.js';
import { definirRutas, iniciarRouter, pintar } from './nucleo/router.js';
import './interacciones.js';
import Catalogo from './paginas/Catalogo.js';
import Temario from './paginas/Temario.js';
import Leccion from './paginas/Leccion.js';

definirRutas([
  { patron:/^\/?$/, pagina:Catalogo },
  { patron:/^\/g\/([\w-]+)\/?$/, pagina:Temario, params:m => ({ guiaId:m[1] }) },
  { patron:/^\/g\/([\w-]+)\/(\w+-\w+)\/?$/, pagina:Leccion, params:m => ({ guiaId:m[1], leccionId:m[2] }) }
]);

iniciarIdioma();
iniciarTema();
alCambiarIdioma(() => pintar({ mantenerScroll:true }));
iniciarRouter();
