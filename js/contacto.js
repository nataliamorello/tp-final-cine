/* ==========================================================================
   JS para VALIDACIÓN Y ENVÍO DEL FORMULARIO DE CONTACTO 
   se van a validar los campos del formulario antes de enviarlos a Formspree (sin usar mailto:)
   ========================================================================== */

// 1. Capturamos los elementos del DOM usando GETELEMENTBYID
const formulario = document.getElementById('formulario-contacto');
const inputNombre = document.getElementById('nombre');
const inputEmail = document.getElementById('email');
const selectMotivo = document.getElementById('motivo');
const inputMensaje = document.getElementById('mensaje');
const btnEnviar = document.getElementById('btn-enviar');
const estadoEnvio = document.getElementById('estado-envio');

// Párrafos donde se van a mostrar los mensajes que sean un error
const errorNombre = document.getElementById('error-nombre');
const errorEmail = document.getElementById('error-email');
const errorMotivo = document.getElementById('error-motivo');
const errorMensaje = document.getElementById('error-mensaje');

// 2. Funciones auxiliares para mostrar y limpiar errores - actualizacion
function mostrarError(elementoError, campo, texto) {
  elementoError.textContent = texto;
  elementoError.classList.remove('d-none');
  campo.classList.add('is-invalid');
}

function limpiarError(elementoError, campo) {
  elementoError.textContent = '';
  elementoError.classList.add('d-none');
  campo.classList.remove('is-invalid');
}

// 3. Función principal de validación (devuelve true si todo es válido)
function validarFormulario() {
  let esValido = true;

  // Limpiamos errores previos
  limpiarError(errorNombre, inputNombre);
  limpiarError(errorEmail, inputEmail);
  limpiarError(errorMotivo, selectMotivo);
  limpiarError(errorMensaje, inputMensaje);

  // Validar Nombre (mínimo 3 caracteres)
  if (inputNombre.value.trim().length < 3) {
    mostrarError(errorNombre, inputNombre, 'Por favor, ingresá tu nombre (mínimo 3 caracteres).');
    esValido = false;
  }

  // Validar Email (formato básico usuario@dominio.ext)
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexEmail.test(inputEmail.value.trim())) {
    mostrarError(errorEmail, inputEmail, 'Por favor, ingresá un correo electrónico válido.');
    esValido = false;
  }

  // Validar Motivo (que haya elegido una opción)
  if (selectMotivo.value === '') {
    mostrarError(errorMotivo, selectMotivo, 'Por favor, seleccioná un motivo de consulta.');
    esValido = false;
  }

  // Validar Mensaje (mínimo 10 caracteres)
  if (inputMensaje.value.trim().length < 10) {
    mostrarError(errorMensaje, inputMensaje, 'El mensaje debe tener al menos 10 caracteres.');
    esValido = false;
  }

  return esValido;
}

// 4. Escuchamos el evento "submit" del formulario
formulario.addEventListener('submit', async function (evento) {
  // Evitamos que la página se recargue al enviar
  evento.preventDefault();

  // Ocultamos el cartel de estado anterior si existía
  estadoEnvio.classList.add('d-none');
  estadoEnvio.classList.remove('alert-success', 'alert-danger');

  // Si la validación falla, frenamos el envío
  if (!validarFormulario()) {
    return;
  }

  // Deshabilitamos el botón mientras se envía para evitar doble clic
  btnEnviar.disabled = true;
  btnEnviar.textContent = 'Enviando...';

  try {
    // Enviamos los datos al servicio externo (Formspree) usando fetch
    const datosFormulario = new FormData(formulario);
    const respuesta = await fetch(formulario.action, {
      method: formulario.method,
      body: datosFormulario,
      headers: {
        'Accept': 'application/json'
      }
    });

    if (respuesta.ok) {
      estadoEnvio.textContent = '¡Gracias por escribirnos! Tu mensaje fue enviado correctamente.';
      estadoEnvio.classList.add('alert-success');
      estadoEnvio.classList.remove('d-none');
      formulario.reset(); // Limpia todos los campos del formulario
    } else {
      estadoEnvio.textContent = 'Hubo un problema al enviar tu mensaje. Verificá la configuración del formulario.';
      estadoEnvio.classList.add('alert-danger');
      estadoEnvio.classList.remove('d-none');
    }
  } catch (error) {
    estadoEnvio.textContent = 'No se pudo conectar con el servidor. Revisá tu conexión e intentá nuevamente.';
    estadoEnvio.classList.add('alert-danger');
    estadoEnvio.classList.remove('d-none');
  } finally {
    // Volvemos a habilitar el botón pase lo que pase
    btnEnviar.disabled = false;
    btnEnviar.textContent = 'Enviar Mensaje';
  }
});