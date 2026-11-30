
// PASO 1: Esperar a que todo el documento HTML (DOM) termine de cargarse.
// Esto evita que JavaScript intente buscar etiquetas que todavía no existen.
document.addEventListener('DOMContentLoaded', function () {

    // PASO 2: Capturar los elementos del DOM y guardarlos en constantes.
    // querySelectorAll() busca todas las etiquetas con la clase '.foto-galeria'
    // y devuelve un ARRAY con todos esos elementos capturados.
    const imagenes = document.querySelectorAll('.foto-galeria');

    // querySelector() busca un único elemento por su identificador (#).
    // Si hubiera más de uno, captura solo el primero.
    const modal = document.querySelector('#visor-modal');
    const imgAmpliada = document.querySelector('#img-ampliada');
    const textoEpigrafe = document.querySelector('#texto-epigrafe');
    const btnCerrar = document.querySelector('#btn-cerrar');


    // PASO 3: Recorrer el array de imágenes y escuchar el evento 'click'.
    // El método forEach() recorre cada posición del array 'imagenes'
    // y ejecuta una función para cada elemento individual (llamado 'foto').
    imagenes.forEach(function (foto) {
        
        // Asignamos un escuchador de eventos (addEventListener) a cada foto.
        // Cuando el usuario haga 'click', se ejecutará esta función anónima (callback).
        foto.addEventListener('click', function () {
            
            // 3A. Leer los atributos de la imagen en la que se hizo clic
            // getAttribute() extrae el texto escrito dentro de src, alt y data-descripcion en el HTML.
            const ruta = foto.getAttribute('src');
            const textoAlt = foto.getAttribute('alt');
            const descripcion = foto.getAttribute('data-descripcion');

            // 3B. Modificar el DOM del visor modal con los datos capturados
            // setAttribute() reemplaza los valores vacíos de la imagen del modal.
            imgAmpliada.setAttribute('src', ruta);
            imgAmpliada.setAttribute('alt', textoAlt);
            
            // innerText reemplaza el texto interno del párrafo del epígrafe.
            textoEpigrafe.innerText = descripcion;

            // 3C. Mostrar el modal en pantalla
            // classList.add() agrega la clase CSS 'activo' (que cambia display: none por display: flex).
            modal.classList.add('activo');
        });
    });


    // PASO 4: Configurar las acciones para cerrar el visor modal.
    
    // Opción A: Al hacer clic en el botón de cerrar (la cruz '&times;')
    btnCerrar.addEventListener('click', function () {
        // classList.remove() quita la clase 'activo', volviendo a ocultar el modal.
        modal.classList.remove('activo');
    });

    // Opción B: Al hacer clic en el fondo oscuro (fuera de la imagen ampliada)
    // El parámetro 'evento' guarda la información detallada del clic que ocurrió.
    modal.addEventListener('click', function (evento) {
        // Verificamos si el lugar exacto donde se hizo clic (evento.target) es el fondo del modal
        // y no la foto ni el texto que están adentro.
        if (evento.target === modal) {
            modal.classList.remove('activo');
        }
    });

});