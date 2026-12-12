/* ==========================================================================
   INTEGRACIÓN DE API PÚBLICA - ESTRENOS CINEMA BA
   Consulta la API pública de TVMaze usando async/await, procesa el JSON
   y genera las tarjetas de forma dinámica con manejo de errores.
   ========================================================================== */

// Parámetros configurables
const URL_API = 'https://api.tvmaze.com/shows';
const CANTIDAD_ESTRENOS = 6; // Podés cambiar este número (ej: 6, 9 o 12)

// 1. Capturamos los elementos del DOM
const contenedorEstrenos = document.getElementById('contenedor-estrenos');
const estadoCarga = document.getElementById('estado-carga');
const mensajeError = document.getElementById('mensaje-error');

// 2. Función asíncrona principal para pedir los datos a la API
async function cargarEstrenos() {
  try {
    // Hacemos la petición a la API externa y esperamos la respuesta
    const respuesta = await fetch(URL_API);

    // Si el servidor responde con un error (ej: 404 o 500), lanzamos un error manual
    if (!respuesta.ok) {
      throw new Error('No se pudo obtener la lista de estrenos desde el servidor.');
    }

    // Convertimos la respuesta recibida en formato JSON a un arreglo de JavaScript
    const datos = await respuesta.json();

    // Tomamos solo la cantidad deseada para mantener la grilla prolija
    const listaEstrenos = datos.slice(0, CANTIDAD_ESTRENOS);

    // Dibujamos las tarjetas en el HTML
    mostrarTarjetas(listaEstrenos);

  } catch (error) {
    // Si falla internet o la API no responde, mostramos un mensaje amigable
    console.error('Error al cargar la API:', error);
    mensajeError.textContent = 'En este momento no pudimos cargar los estrenos. Por favor, intentá nuevamente más tarde.';
    mensajeError.classList.remove('d-none');

  } finally {
    // Pase lo que pase (éxito o error), ocultamos el spinner de carga
    estadoCarga.classList.add('d-none');
  }
}

// 3. Función que crea el HTML de cada tarjeta a partir del JSON
function mostrarTarjetas(estrenos) {
  contenedorEstrenos.innerHTML = '';

  estrenos.forEach(function (item) {
    // Leemos los datos con valores de respaldo por si alguno viene vacío
    const titulo = item.name || 'Sin título';
    const imagen = item.image ? item.image.medium : 'https://placehold.co/400x600/071B2B/EEEEEE?text=Sin+Poster';
    const generos = item.genres && item.genres.length > 0 ? item.genres.join(' / ') : 'Varios';
    const puntaje = item.rating && item.rating.average ? `${item.rating.average} / 10` : 'Sin calificación';
    const anio = item.premiered ? item.premiered.slice(0, 4) : 'Próximamente';

    // Creamos la columna de Bootstrap y le inyectamos la tarjeta
    const columna = document.createElement('div');
    columna.classList.add('col-sm-6', 'col-md-4');

    columna.innerHTML = `
      <div class="card h-100 shadow-sm custom-card">
        <img src="${imagen}" class="card-img-top" alt="Póster de ${titulo}">
        <div class="card-body text-center d-flex flex-column">
          <h3 class="card-title h4 titulo-oscuro">${titulo}</h3>
          <p class="card-text fw-bold mb-1">${generos}</p>
          <p class="card-text small mb-3">Año: ${anio} | Puntaje: ★ ${puntaje}</p>
          <a href="contacto.html" class="btn px-4 rounded-pill custom-btn mt-auto">Consultar Entradas</a>
        </div>
      </div>
    `;

    // Agregamos la tarjeta terminada al contenedor de la página
    contenedorEstrenos.appendChild(columna);
  });
}

// 4. Ejecutamos la función apenas termina de cargar el script
cargarEstrenos();