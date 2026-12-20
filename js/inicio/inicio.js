/* Arranque: aplica el tema y el idioma guardados y dibuja la página. */
(function(){ let t = DEFAULT_THEME; try{ const s = localStorage.getItem(THEME_KEY); if(s) t = s; }catch(e){} setTheme(t); })();
setLang(lang);
