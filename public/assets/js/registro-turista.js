const LONGITUD_MINIMA_CONTRASENA = 8;
const EXPRESION_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Verifica si una cadena tiene formato de correo electrónico válido.
 *
 * @param {string} correo - Correo ingresado por el turista.
 * @returns {boolean} True si el formato del correo es válido.
 */
function esCorreoValido(correo) {
    return EXPRESION_CORREO.test(correo.trim());
}

/**
 * Verifica si la contraseña cumple con la longitud mínima exigida.
 *
 * @param {string} contrasena - Contraseña ingresada por el turista.
 * @returns {boolean} True si tiene al menos 8 caracteres.
 */
function esContrasenaValida(contrasena) {
    return contrasena.length >= LONGITUD_MINIMA_CONTRASENA;
}

/**
 * Muestra un mensaje de error debajo de un campo del formulario.
 *
 * @param {HTMLElement} campo - Elemento de entrada o selección.
 * @param {string} idError - ID del elemento donde se muestra el error.
 * @param {string} mensaje - Texto descriptivo del error.
 */
function mostrarErrorCampo(campo, idError, mensaje) {
    const elementoError = document.getElementById(idError);
    campo.classList.add('campo-invalido');
    if (elementoError) {
        elementoError.textContent = mensaje;
    }
}

/**
 * Limpia el estado de error visual de un campo específico.
 *
 * @param {HTMLElement} campo - Elemento de entrada o selección.
 * @param {string} idError - ID del elemento de error asociado.
 */
function limpiarErrorCampo(campo, idError) {
    const elementoError = document.getElementById(idError);
    campo.classList.remove('campo-invalido');
    if (elementoError) {
        elementoError.textContent = '';
    }
}

/**
 * Valida todos los campos del formulario de registro de turistas.
 *
 * @returns {boolean} True si todos los campos cumplen las reglas.
 */
function validarFormularioRegistro() {
    const campoNombre = document.getElementById('nombre-turista');
    const campoCorreo = document.getElementById('correo-turista');
    const campoPais = document.getElementById('pais-turista');
    const campoIdioma = document.getElementById('idioma-turista');
    const campoContrasena = document.getElementById('contrasena-turista');

    let esFormularioValido = true;

    limpiarErrorCampo(campoNombre, 'error-nombre');
    limpiarErrorCampo(campoCorreo, 'error-correo');
    limpiarErrorCampo(campoPais, 'error-pais');
    limpiarErrorCampo(campoIdioma, 'error-idioma');
    limpiarErrorCampo(campoContrasena, 'error-contrasena');

    if (campoNombre.value.trim() === '') {
        mostrarErrorCampo(campoNombre, 'error-nombre', 'Ingresa tu nombre completo.');
        esFormularioValido = false;
    }

    if (!esCorreoValido(campoCorreo.value)) {
        mostrarErrorCampo(campoCorreo, 'error-correo', 'Ingresa un correo electrónico válido.');
        esFormularioValido = false;
    }

    if (campoPais.value === '') {
        mostrarErrorCampo(campoPais, 'error-pais', 'Selecciona tu país de origen.');
        esFormularioValido = false;
    }

    if (campoIdioma.value === '') {
        mostrarErrorCampo(campoIdioma, 'error-idioma', 'Selecciona un idioma preferido.');
        esFormularioValido = false;
    }

    if (!esContrasenaValida(campoContrasena.value)) {
        mostrarErrorCampo(
            campoContrasena,
            'error-contrasena',
            'La contraseña debe tener al menos 8 caracteres.'
        );
        esFormularioValido = false;
    }

    return esFormularioValido;
}

/**
 * Inicializa los eventos del formulario de registro al cargar el DOM.
 */
function inicializarRegistroTurista() {
    const formulario = document.getElementById('formulario-registro');
    const mensajeEstado = document.getElementById('mensaje-estado');

    if (!formulario || !mensajeEstado) {
        return;
    }

    formulario.addEventListener('submit', (evento) => {
        evento.preventDefault();
        mensajeEstado.className = 'mensaje-estado';

        if (!validarFormularioRegistro()) {
            mensajeEstado.textContent = 'Revisa los campos marcados antes de continuar.';
            mensajeEstado.classList.add('es-error');
            return;
        }

        mensajeEstado.textContent = 'Registro validado correctamente. Bienvenido a HuilaTour.';
        mensajeEstado.classList.add('es-exito');
        formulario.reset();
    });
}

document.addEventListener('DOMContentLoaded', inicializarRegistroTurista);
