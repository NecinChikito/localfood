/* Términos y condiciones: ventana obligatoria hasta que se presione "Aceptar".
   Por motivos de demostración se muestra SIEMPRE que se abre la app (no se guarda la aceptación). */
(function () {
  'use strict';
  var overlay = document.getElementById('termsOverlay');
  var btn = document.getElementById('termsAcceptBtn');
  if (!overlay || !btn) return;

  // Mientras no se acepte, nada de la app es interactivo (ni con teclado)
  var blocked = document.querySelectorAll('.role-simulator, .app-header, .main-container, #pwaPopup, #pwaTab, #restaurantModal');
  function setInert(on) {
    Array.prototype.forEach.call(blocked, function (el) {
      if (on) el.setAttribute('inert', ''); else el.removeAttribute('inert');
    });
  }
  setInert(true);

  btn.addEventListener('click', function () {
    setInert(false);
    document.documentElement.classList.add('terms-ok');   // desbloquea el scroll de la página
    overlay.classList.add('terms-out');
    setTimeout(function () { overlay.remove(); }, 350);
  });

  // La ventana no se cierra con Esc ni tocando fuera: solo con "Aceptar"
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.body.contains(overlay)) e.preventDefault();
  });
  setTimeout(function () { btn.focus({ preventScroll: true }); }, 1800);
})();
