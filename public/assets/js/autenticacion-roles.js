const CLAVE_SESION = 'huilatour_usuario_activo';

const ROLES_SISTEMA = {
    TURISTA: 'turista',
    OPERADOR: 'operador',
    ADMINISTRADOR: 'administrador'
};

const PERMISOS_POR_ROL = {
    [ROLES_SISTEMA.TURISTA]: ['catalogo-destinos'],
    [ROLES_SISTEMA.OPERADOR]: ['catalogo-destinos', 'gestion-servicios'],
    [ROLES_SISTEMA.ADMINISTRADOR]: [
        'catalogo-destinos',
        'gestion-servicios',
        'panel-administracion'
    ]
};

// Usuarios de prueba locales mientras se integra la consulta contra PostgreSQL.
const USUARIOS_REGISTRADOS = [
    {
        nombre: 'Turista Huila',
        correo: 'turista@huilatour.com',
        contrasena: 'Turista123',
        rol: ROLES_SISTEMA.TURISTA
    },
    {
        nombre: 'Operador Huila',
        correo: 'operador@huilatour.com',
        contrasena: 'Operador123',
        rol: ROLES_SISTEMA.OPERADOR
    },
    {
        nombre: 'Administrador Huila',
        correo: 'admin@huilatour.com',
        contrasena: 'Admin1234',
        rol: ROLES_SISTEMA.ADMINISTRADOR
    }
];

/**
 * Valida credenciales de usuario contra los registros disponibles.
 *
 * @param {string} correo - Correo electrónico ingresado.
 * @param {string} contrasena - Contraseña ingresada.
 * @returns {Object|null} Datos públicos del usuario autenticado o null si falla.
 */
function autenticarUsuario(correo, contrasena) {
    const correoNormalizado = correo.trim().toLowerCase();
    const usuarioEncontrado = USUARIOS_REGISTRADOS.find((usuario) => {
        return usuario.correo === correoNormalizado && usuario.contrasena === contrasena;
    });

    if (!usuarioEncontrado) {
        return null;
    }

    return {
        nombre: usuarioEncontrado.nombre,
        correo: usuarioEncontrado.correo,
        rol: usuarioEncontrado.rol
    };
}

/**
 * Determina si un rol tiene permiso para acceder a una vista específica.
 *
 * @param {string} rolUsuario - Rol del usuario autenticado.
 * @param {string} vistaObjetivo - Identificador de la vista solicitada.
 * @returns {boolean} True si el rol puede acceder a la vista.
 */
function tienePermisoVista(rolUsuario, vistaObjetivo) {
    const vistasPermitidas = PERMISOS_POR_ROL[rolUsuario] || [];
    return vistasPermitidas.includes(vistaObjetivo);
}

/**
 * Guarda la sesión activa del usuario en sessionStorage.
 *
 * @param {Object} usuario - Datos del usuario autenticado.
 */
function guardarSesion(usuario) {
    sessionStorage.setItem(CLAVE_SESION, JSON.stringify(usuario));
}

/**
 * Obtiene la sesión activa almacenada si existe y es válida.
 *
 * @returns {Object|null} Usuario activo o null si no hay sesión.
 */
function obtenerSesionActiva() {
    const datosGuardados = sessionStorage.getItem(CLAVE_SESION);
    if (!datosGuardados) {
        return null;
    }

    try {
        return JSON.parse(datosGuardados);
    } catch (error) {
        sessionStorage.removeItem(CLAVE_SESION);
        return null;
    }
}

/**
 * Muestra las vistas permitidas según el rol y oculta las restringidas.
 *
 * @param {Object} usuario - Usuario autenticado con su rol asignado.
 */
function renderizarPanelPorRol(usuario) {
    const seccionLogin = document.getElementById('seccion-login');
    const panelRol = document.getElementById('panel-rol');
    const etiquetaRol = document.getElementById('etiqueta-rol');
    const saludoUsuario = document.getElementById('saludo-usuario');
    const tarjetasVista = document.querySelectorAll('.tarjeta-vista');

    seccionLogin.classList.add('oculto');
    panelRol.classList.remove('oculto');
    etiquetaRol.textContent = `Rol: ${usuario.rol}`;
    saludoUsuario.textContent = `Sesión iniciada como ${usuario.nombre} (${usuario.correo})`;

    tarjetasVista.forEach((tarjeta) => {
        const nombreVista = tarjeta.dataset.vista;
        if (tienePermisoVista(usuario.rol, nombreVista)) {
            tarjeta.classList.remove('oculto');
        } else {
            tarjeta.classList.add('oculto');
        }
    });
}

/**
 * Cierra la sesión actual y restaura la vista de inicio de sesión.
 */
function cerrarSesion() {
    const seccionLogin = document.getElementById('seccion-login');
    const panelRol = document.getElementById('panel-rol');
    const estadoAcceso = document.getElementById('estado-acceso');

    sessionStorage.removeItem(CLAVE_SESION);
    panelRol.classList.add('oculto');
    seccionLogin.classList.remove('oculto');
    estadoAcceso.textContent = '';
}

/**
 * Verifica el acceso cuando el usuario intenta abrir una vista del panel.
 *
 * @param {string} vistaObjetivo - Identificador de la vista solicitada.
 */
function manejarAccesoVista(vistaObjetivo) {
    const usuarioActivo = obtenerSesionActiva();
    const estadoAcceso = document.getElementById('estado-acceso');

    estadoAcceso.className = 'mensaje-estado';

    if (!usuarioActivo || !tienePermisoVista(usuarioActivo.rol, vistaObjetivo)) {
        estadoAcceso.textContent = 'Acceso denegado: tu rol no tiene permiso para esta vista.';
        estadoAcceso.classList.add('es-error');
        return;
    }

    estadoAcceso.textContent = `Acceso permitido a ${vistaObjetivo} para rol ${usuarioActivo.rol}.`;
    estadoAcceso.classList.add('es-exito');
}

/**
 * Inicializa los eventos de autenticación y control de vistas al cargar el DOM.
 */
function inicializarAutenticacion() {
    const formularioLogin = document.getElementById('formulario-login');
    const estadoLogin = document.getElementById('estado-login');
    const btnCerrarSesion = document.getElementById('btn-cerrar-sesion');
    const botonesAcceso = document.querySelectorAll('.btn-acceder');

    if (!formularioLogin || !estadoLogin || !btnCerrarSesion) {
        return;
    }

    const sesionExistente = obtenerSesionActiva();
    if (sesionExistente) {
        renderizarPanelPorRol(sesionExistente);
    }

    formularioLogin.addEventListener('submit', (evento) => {
        evento.preventDefault();
        const correo = document.getElementById('correo-login').value;
        const contrasena = document.getElementById('contrasena-login').value;
        const usuarioAutenticado = autenticarUsuario(correo, contrasena);

        estadoLogin.className = 'mensaje-estado';

        if (!usuarioAutenticado) {
            estadoLogin.textContent = 'Credenciales inválidas. Verifica correo y contraseña.';
            estadoLogin.classList.add('es-error');
            return;
        }

        guardarSesion(usuarioAutenticado);
        formularioLogin.reset();
        estadoLogin.textContent = '';
        renderizarPanelPorRol(usuarioAutenticado);
    });

    btnCerrarSesion.addEventListener('click', cerrarSesion);

    botonesAcceso.forEach((boton) => {
        boton.addEventListener('click', () => {
            manejarAccesoVista(boton.dataset.destino);
        });
    });
}

document.addEventListener('DOMContentLoaded', inicializarAutenticacion);
