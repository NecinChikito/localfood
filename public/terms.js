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

  // El botón "Aceptar" solo se habilita cuando están marcadas todas las casillas
  var checks = overlay.querySelectorAll('.terms-cb');
  function updateButton() {
    var all = true;
    Array.prototype.forEach.call(checks, function (c) { if (!c.checked) all = false; });
    btn.disabled = !all;
  }
  Array.prototype.forEach.call(checks, function (c) { c.addEventListener('change', updateButton); });
  updateButton();

  btn.addEventListener('click', function () {
    if (btn.disabled) return;
    setInert(false);
    document.documentElement.classList.add('terms-ok');   // desbloquea el scroll de la página
    overlay.classList.add('terms-out');
    setTimeout(function () { overlay.remove(); }, 350);
  });

  // La ventana no se cierra con Esc ni tocando fuera: solo con "Aceptar"
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.body.contains(overlay)) e.preventDefault();
  });
})();
