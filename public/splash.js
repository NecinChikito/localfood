/* Oculta el splash cuando la app terminó de cargar (con un mínimo para que se vea la animación) */
(function () {
  'use strict';
  var splash = document.getElementById('splash');
  if (!splash) return;

  var KEY = 'localfood_splash_seen';
  var first = true;
  try { first = sessionStorage.getItem(KEY) !== '1'; sessionStorage.setItem(KEY, '1'); } catch (e) {}

  var MIN = first ? 1600 : 700;   // visita nueva: animación completa · recargas: más corto
  var start = performance.now();
  var done = false;

  function hide() {
    if (done) return;
    done = true;
    var wait = Math.max(0, MIN - (performance.now() - start));
    setTimeout(function () {
      splash.classList.add('splash-out');
      document.body.classList.remove('splash-lock');
      setTimeout(function () { splash.remove(); }, 600);
    }, wait);
  }

  if (document.readyState === 'complete') hide();
  else window.addEventListener('load', hide);
  setTimeout(hide, 6000);          // por si 'load' tarda demasiado
})();
