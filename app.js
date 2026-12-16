/* Kalibra · envoltorio de app instalable (no hace falta tocar este archivo).
 * Muestra la web app de Apps Script a pantalla completa, con pantalla de
 * carga de la marca y aviso si no hay internet. */
(function () {
  var cfg = window.KALIBRA || {};
  var ruta = document.body.getAttribute('data-ruta') || '';
  var marco = document.getElementById('app');
  var carga = document.getElementById('carga');
  var aviso = document.getElementById('aviso');

  function mostrarAviso(titulo, texto) {
    aviso.querySelector('h2').textContent = titulo;
    aviso.querySelector('p').textContent = texto;
    aviso.hidden = false;
    carga.classList.add('oculto');
  }
  function urlFinal() {
    var base = String(cfg.URL_APP || '').trim();
    if (!/^https:\/\/script\.google\.com\/.+\/exec$/.test(base)) return '';
    return base + ruta;
  }
  function cargar() {
    var url = urlFinal();
    if (!url) {
      mostrarAviso('Falta un paso de configuración',
        'Pega la URL de la app (la que termina en /exec) en el archivo config.js.');
      return;
    }
    if (!navigator.onLine) {
      mostrarAviso('Sin conexión a internet',
        'Conéctate a internet y la app se abrirá sola.');
      return;
    }
    aviso.hidden = true;
    carga.classList.remove('oculto');
    marco.addEventListener('load', function () {
      setTimeout(function () { carga.classList.add('oculto'); }, 250);
    }, { once: true });
    setTimeout(function () { carga.classList.add('oculto'); }, 15000);
    marco.src = url;
  }
  window.addEventListener('online', function () { if (!marco.src) cargar(); });
  aviso.querySelector('button').addEventListener('click', function () { location.reload(); });
  cargar();

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('../sw.js', { scope: './' }).catch(function () {});
  }
})();
