/* Formulario de contacto para la version estatica: arma un correo con los datos
   y abre la aplicacion de correo del visitante. No envia nada por si mismo. */
(function () {
  var DESTINO = 'Admin@capitalcorp-holdings.com';
  var form = document.querySelector('form.php-email-form');
  if (!form) return;

  var ok = form.querySelector('.sent-message');
  var err = form.querySelector('.error-message');
  var loading = form.querySelector('.loading');
  if (loading) loading.style.display = 'none';

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var nombre = (form.elements['name'].value || '').trim();
    var correo = (form.elements['email'].value || '').trim();
    var mensaje = (form.elements['message'].value || '').trim();
    if (!nombre || !correo || !mensaje) {
      if (err) { err.textContent = 'Completa todos los campos.'; err.style.display = 'block'; }
      return;
    }
    if (err) err.style.display = 'none';

    var asunto = 'Contacto desde la web - ' + nombre;
    var cuerpo = 'Nombre: ' + nombre + '\nCorreo: ' + correo + '\n\n' + mensaje;
    window.location.href = 'mailto:' + DESTINO +
      '?subject=' + encodeURIComponent(asunto) +
      '&body=' + encodeURIComponent(cuerpo);

    if (ok) {
      ok.textContent = 'Se abrió tu aplicación de correo con el mensaje listo. ' +
        'Pulsa Enviar allí para completarlo. Si no se abrió, escríbenos a ' + DESTINO + '.';
      ok.style.display = 'block';
    }
  });
})();
