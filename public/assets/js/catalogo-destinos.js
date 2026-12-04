/**
 * Módulo de catálogo y filtros por categoría para atractivos turísticos del Huila.
 */

const CATEGORIA_TODAS = 'todas';

const ETIQUETAS_CATEGORIA = {
    ecoturismo: 'Ecoturismo',
    miradores: 'Miradores',
    gastronomia: 'Gastronomía',
    historia: 'Historia'
};

const ICONOS_CATEGORIA = {
    ecoturismo:
        '<svg class="icono-categoria" viewBox="0 0 24 24" fill="none" ' +
        'stroke="currentColor" stroke-width="2" aria-hidden="true">' +
        '<path d="M12 3L4 19h16L12 3z"></path>' +
        '<path d="M12 12v7"></path></svg>',
    miradores:
        '<svg class="icono-categoria" viewBox="0 0 24 24" fill="none" ' +
        'stroke="currentColor" stroke-width="2" aria-hidden="true">' +
        '<circle cx="12" cy="12" r="3"></circle>' +
        '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"></path></svg>',
    gastronomia:
        '<svg class="icono-categoria" viewBox="0 0 24 24" fill="none" ' +
        'stroke="currentColor" stroke-width="2" aria-hidden="true">' +
        '<path d="M4 3v7a4 4 0 0 0 8 0V3"></path>' +
        '<path d="M8 3v18"></path>' +
        '<path d="M18 3v18"></path></svg>',
    historia:
        '<svg class="icono-categoria" viewBox="0 0 24 24" fill="none" ' +
        'stroke="currentColor" stroke-width="2" aria-hidden="true">' +
        '<path d="M3 21h18"></path>' +
        '<path d="M5 21V7l7-4 7 4v14"></path>' +
        '<path d="M9 21v-6h6v6"></path></svg>'
};

const DESTINOS_HUILA = [
    {
        id: 1,
        nombre: 'Desierto de la Tatacoa',
        categoria: 'ecoturismo',
        ubicacion: 'Villavieja, Huila',
        descripcion:
            'Bosque seco tropical famoso por sus laberintos ocres y grises, ' +
            'senderos ecológicos y observación astronómica.',
        horario: 'Abierto todos los días'
    },
    {
        id: 2,
        nombre: 'Parque Natural Cueva de los Guácharos',
        categoria: 'ecoturismo',
        ubicacion: 'Acevedo, Huila',
        descripcion:
            'Reserva natural andina con cavernas, ríos cristalinos y hábitat ' +
            'de aves nocturnas y bosques de roble.',
        horario: '08:00 a. m. - 04:00 p. m.'
    },
    {
        id: 3,
        nombre: 'La Mano del Gigante',
        categoria: 'miradores',
        ubicacion: 'Gigante, Huila',
        descripcion:
            'Mirador turístico en la cordillera Oriental con vista panorámica ' +
            'al embalse de Betania y las montañas huilenses.',
        horario: '08:00 a. m. - 06:00 p. m.'
    },
    {
        id: 4,
        nombre: 'Mirador El Tablón',
        categoria: 'miradores',
        ubicacion: 'Rivera, Huila',
        descripcion:
            'Balcón natural rodeado de aire fresco y cafetales, ideal para ' +
            'contemplar atardeceres sobre el valle del Magdalena.',
        horario: '09:00 a. m. - 07:00 p. m.'
    },
    {
        id: 5,
        nombre: 'Ruta del Asado Huilense y Achiras',
        categoria: 'gastronomia',
        ubicacion: 'Neiva y Altamira, Huila',
        descripcion:
            'Recorrido culinario tradicional para degustar asado huilense, ' +
            'bizcochos de achira horneados en barro y mistela.',
        horario: '10:00 a. m. - 08:00 p. m.'
    },
    {
        id: 6,
        nombre: 'Finca Cafetera Especial del Sur',
        categoria: 'gastronomia',
        ubicacion: 'Pitalito, Huila',
        descripcion:
            'Experiencia sensorial de recolección, beneficio y catación de ' +
            'cafés especiales de origen huilense.',
        horario: '08:30 a. m. - 05:00 p. m.'
    },
    {
        id: 7,
        nombre: 'Parque Arqueológico de San Agustín',
        categoria: 'historia',
        ubicacion: 'San Agustín, Huila',
        descripcion:
            'Patrimonio de la Humanidad con el mayor conjunto de monumentos ' +
            'religiosos y esculturas megalíticas de Sudamérica.',
        horario: '08:00 a. m. - 04:00 p. m.'
    },
    {
        id: 8,
        nombre: 'Parque Arqueológico Alto de los Ídolos',
        categoria: 'historia',
        ubicacion: 'Isnos, Huila',
        descripcion:
            'Sitio sagrado prehispánico ubicado sobre mesetas naturales con ' +
            'tumbas monumentales y estatuas talladas en piedra.',
        horario: '08:00 a. m. - 04:00 p. m.'
    }
];

/**
 * Filtra los destinos turísticos según la categoría seleccionada.
 *
 * @param {Array<Object>} destinos - Lista completa de destinos del Huila.
 * @param {string} categoria - Categoría a filtrar ('todas', 'ecoturismo', etc.).
 * @returns {Array<Object>} Lista de destinos que coinciden con la categoría.
 */
function filtrarDestinosPorCategoria(destinos, categoria) {
    const esCategoriaTodas = categoria === CATEGORIA_TODAS;

    if (esCategoriaTodas) {
        return destinos;
    }

    return destinos.filter((destino) => destino.categoria === categoria);
}

/**
 * Construye el elemento HTML de una tarjeta de destino turístico.
 *
 * @param {Object} destino - Datos del atractivo turístico.
 * @returns {HTMLElement} Artículo DOM listo para insertar en la rejilla.
 */
function crearTarjetaDestino(destino) {
    const tarjeta = document.createElement('article');
    tarjeta.className = 'tarjeta-destino';
    tarjeta.dataset.categoria = destino.categoria;

    const portada = document.createElement('div');
    portada.className = `portada-destino categoria-${destino.categoria}`;

    const insignia = document.createElement('span');
    insignia.className = 'insignia-categoria';
    insignia.textContent = ETIQUETAS_CATEGORIA[destino.categoria] || destino.categoria;

    portada.appendChild(insignia);
    portada.insertAdjacentHTML('beforeend', ICONOS_CATEGORIA[destino.categoria] || '');

    const cuerpo = document.createElement('div');
    cuerpo.className = 'cuerpo-destino';

    const titulo = document.createElement('h3');
    titulo.className = 'titulo-destino';
    titulo.textContent = destino.nombre;

    const ubicacion = document.createElement('p');
    ubicacion.className = 'ubicacion-destino';
    ubicacion.textContent = destino.ubicacion;

    const descripcion = document.createElement('p');
    descripcion.className = 'descripcion-destino';
    descripcion.textContent = destino.descripcion;

    const pie = document.createElement('div');
    pie.className = 'pie-destino';

    const horario = document.createElement('span');
    horario.className = 'horario-destino';
    horario.textContent = destino.horario;

    pie.appendChild(horario);

    cuerpo.appendChild(titulo);
    cuerpo.appendChild(ubicacion);
    cuerpo.appendChild(descripcion);
    cuerpo.appendChild(pie);

    tarjeta.appendChild(portada);
    tarjeta.appendChild(cuerpo);

    return tarjeta;
}

/**
 * Actualiza el texto informativo con la cantidad de destinos mostrados.
 *
 * @param {HTMLElement} elementoContador - Nodo donde se muestra el conteo.
 * @param {number} cantidad - Número de destinos visibles.
 * @param {string} categoria - Categoría activa actualmente.
 */
function actualizarContadorResultados(elementoContador, cantidad, categoria) {
    const sufijo = cantidad === 1 ? 'destino' : 'destinos';

    if (categoria === CATEGORIA_TODAS) {
        elementoContador.textContent = `Mostrando ${cantidad} ${sufijo} en total`;
        return;
    }

    const nombreCategoria = ETIQUETAS_CATEGORIA[categoria] || categoria;
    elementoContador.textContent = `Mostrando ${cantidad} ${sufijo} en ${nombreCategoria}`;
}

/**
 * Actualiza la apariencia y atributos ARIA de los botones de filtro.
 *
 * @param {NodeListOf<HTMLButtonElement>} botones - Botones de categoría.
 * @param {string} categoriaActiva - Categoría seleccionada.
 */
function actualizarEstadoBotones(botones, categoriaActiva) {
    botones.forEach((boton) => {
        const estaActivo = boton.dataset.categoria === categoriaActiva;
        boton.classList.toggle('esta-activo', estaActivo);
        boton.setAttribute('aria-pressed', String(estaActivo));
    });
}

/**
 * Renderiza la lista de destinos filtrados en el contenedor del catálogo.
 *
 * @param {Array<Object>} destinos - Lista de destinos a mostrar.
 * @param {string} categoria - Categoría seleccionada.
 */
function renderizarCatalogo(destinos, categoria) {
    const contenedorLista = document.getElementById('lista-destinos');
    const mensajeVacio = document.getElementById('mensaje-vacio');
    const elementoContador = document.getElementById('contador-resultados');

    if (!contenedorLista || !mensajeVacio || !elementoContador) {
        return;
    }

    const destinosFiltrados = filtrarDestinosPorCategoria(destinos, categoria);
    const tieneDestinos = destinosFiltrados.length > 0;

    contenedorLista.innerHTML = '';

    destinosFiltrados.forEach((destino) => {
        const tarjeta = crearTarjetaDestino(destino);
        contenedorLista.appendChild(tarjeta);
    });

    mensajeVacio.hidden = tieneDestinos;
    actualizarContadorResultados(elementoContador, destinosFiltrados.length, categoria);
}

/**
 * Inicializa los eventos de filtrado y carga inicial del catálogo.
 */
function inicializarCatalogo() {
    const botonesFiltro = document.querySelectorAll('.btn-filtro');

    if (botonesFiltro.length === 0) {
        return;
    }

    botonesFiltro.forEach((boton) => {
        boton.addEventListener('click', () => {
            const categoriaSeleccionada = boton.dataset.categoria || CATEGORIA_TODAS;
            actualizarEstadoBotones(botonesFiltro, categoriaSeleccionada);
            renderizarCatalogo(DESTINOS_HUILA, categoriaSeleccionada);
        });
    });

    renderizarCatalogo(DESTINOS_HUILA, CATEGORIA_TODAS);
}

document.addEventListener('DOMContentLoaded', inicializarCatalogo);
