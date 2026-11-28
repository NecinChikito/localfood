/* =========================================================
   LocalFood · Instalación PWA
   - Popup al entrar con botón "Instalar app" y X para cerrar
   - Al cerrar queda una pestaña a la derecha para reabrirlo
   - Se oculta todo si la app ya está instalada
   ========================================================= */
(function () {
  'use strict';

  var INSTALLED_KEY = 'localfood_pwa_installed';
  var SESSION_KEY = 'localfood_pwa_popup_seen';

  var popup = document.getElementById('pwaPopup');
  var tab = document.getElementById('pwaTab');
  var installBtn = document.getElementById('pwaInstallBtn');
  var closeBtn = document.getElementById('pwaCloseBtn');
  var helpBox = document.getElementById('pwaHelp');
  if (!popup || !tab || !installBtn || !closeBtn) return;

  var deferredPrompt = null;

  /* ---------- ¿Ya está instalada? ---------- */
  function isStandalone() {
    return window.matchMedia('(display-mode: standalone)').matches ||
           window.matchMedia('(display-mode: window-controls-overlay)').matches ||
           window.navigator.standalone === true;
  }
  function wasInstalled() {
    try { return localStorage.getItem(INSTALLED_KEY) === '1'; } catch (e) { return false; }
  }
  function markInstalled() {
    try { localStorage.setItem(INSTALLED_KEY, '1'); } catch (e) {}
    removeUI();
  }
  function removeUI() {
    popup.classList.remove('show');
    tab.classList.remove('show');
    setTimeout(function () { popup.classList.add('hidden'); tab.classList.add('hidden'); }, 400);
  }

  if (isStandalone()) { markInstalled(); return; }

  // Si el usuario desinstaló la app, la bandera ya no aplica al abrir en navegador
  try { localStorage.removeItem(INSTALLED_KEY); } catch (e) {}

  /* ---------- Plataforma ---------- */
  var ua = navigator.userAgent;
  var isIOS = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  /* ---------- Abrir / cerrar ---------- */
  function openPopup() {
    tab.classList.remove('show');
    popup.classList.remove('hidden');
    requestAnimationFrame(function () { popup.classList.add('show'); });
    tab.setAttribute('aria-expanded', 'true');
  }
  function showTab() {
    tab.classList.remove('hidden');
    requestAnimationFrame(function () { requestAnimationFrame(function () { tab.classList.add('show'); }); });
  }
  function closePopup() {
    popup.classList.remove('show');
    showTab();
    tab.setAttribute('aria-expanded', 'false');
    helpBox.classList.add('hidden');
  }

  closeBtn.addEventListener('click', closePopup);
  tab.addEventListener('click', openPopup);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && popup.classList.contains('show')) closePopup();
  });

  /* ---------- Instalar ---------- */
  function showHelp(html) {
    helpBox.innerHTML = html;
    helpBox.classList.remove('hidden');
  }

  installBtn.addEventListener('click', function () {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(function (choice) {
        deferredPrompt = null;
        if (choice.outcome === 'accepted') markInstalled();
        else closePopup();
      });
    } else if (isIOS) {
      showHelp('En Safari toca <strong>Compartir</strong> (el cuadro con flecha ↑) y luego <strong>“Añadir a pantalla de inicio”</strong>.');
    } else {
      showHelp('Abre el menú del navegador (<strong>⋮</strong>) y elige <strong>“Instalar aplicación”</strong> o <strong>“Añadir a pantalla de inicio”</strong>.');
    }
  });

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();          // guardamos el evento para lanzarlo con nuestro botón
    deferredPrompt = e;
    helpBox.classList.add('hidden');
  });

  window.addEventListener('appinstalled', markInstalled);

  // Si luego se abre como app instalada
  window.matchMedia('(display-mode: standalone)').addEventListener('change', function (e) {
    if (e.matches) markInstalled();
  });

  /* ---------- Service Worker ---------- */
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    });
  }

  /* ---------- Mostrar al entrar (una vez por visita) ---------- */
  var seen = false;
  try { seen = sessionStorage.getItem(SESSION_KEY) === '1'; sessionStorage.setItem(SESSION_KEY, '1'); } catch (e) {}

  window.addEventListener('load', function () {
    setTimeout(function () { seen ? showTab() : openPopup(); }, 1200);
  });
  popup.classList.add('hidden');
})();
