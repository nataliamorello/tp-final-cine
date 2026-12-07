// Esperamos a que todo el documento HTML termine de cargarse antes de ejecutar el script
document.addEventListener('DOMContentLoaded', function () {

    // =========================================================================
    // 1. CONFIGURACIÓN Y BANCO DE PREGUNTAS (BACKLOG)
    // =========================================================================
    // Constantes ajustables para controlar las reglas del juego fácilmente
    const CANTIDAD_PREGUNTAS = 5;
    const VIDAS_INICIALES = 3;
    const PUNTOS_POR_ACIERTO = 100;

    // Array de objetos con el banco total de 10 preguntas.
    // Cada objeto guarda el enunciado, la imagen, las opciones y el índice de la respuesta correcta (0 a 3).
    const bancoDePreguntas = [
        {
            pregunta: "¿Qué película argentina ganó el Premio Óscar a Mejor Película Internacional en 2010?",
            imagen: "https://placehold.co/600x450/071B2B/EEEEEE?text=Pregunta+1",
            opciones: ["Relatos Salvajes", "El secreto de sus ojos", "La historia oficial", "Argentina, 1985"],
            correcta: 1
        },
        {
            pregunta: "¿Quién dirigió la película 'Parque Jurásico' (Jurassic Park)?",
            imagen: "https://placehold.co/600x450/167D8D/EEEEEE?text=Pregunta+2",
            opciones: ["Steven Spielberg", "James Cameron", "Christopher Nolan", "George Lucas"],
            correcta: 0
        },
        {
            pregunta: "¿En qué año se estrenó la primera película de 'Toy Story'?",
            imagen: "https://placehold.co/600x450/071B2B/EEEEEE?text=Pregunta+3",
            opciones: ["1990", "1995", "2000", "1998"],
            correcta: 1
        },
        {
            pregunta: "¿Cómo se llama el planeta natal de Luke Skywalker en Star Wars?",
            imagen: "https://placehold.co/600x450/167D8D/EEEEEE?text=Pregunta+4",
            opciones: ["Naboo", "Endor", "Tatooine", "Coruscant"],
            correcta: 2
        },
        {
            pregunta: "¿Qué actriz protagonizó 'Titanic' junto a Leonardo DiCaprio?",
            imagen: "https://placehold.co/600x450/071B2B/EEEEEE?text=Pregunta+5",
            opciones: ["Nicole Kidman", "Julia Roberts", "Sandra Bullock", "Kate Winslet"],
            correcta: 3
        },
        {
            pregunta: "¿Cuál es el nombre del director de 'El Origen' (Inception) y 'Oppenheimer'?",
            imagen: "https://placehold.co/600x450/167D8D/EEEEEE?text=Pregunta+6",
            opciones: ["Quentin Tarantino", "Christopher Nolan", "Martin Scorsese", "Ridley Scott"],
            correcta: 1
        },
        {
            pregunta: "¿Qué película surcoreana hizo historia al ganar el Óscar a Mejor Película en 2020?",
            imagen: "https://placehold.co/600x450/071B2B/EEEEEE?text=Pregunta+7",
            opciones: ["Parásitos (Parasite)", "Oldboy", "Tren a Busan", "Minari"],
            correcta: 0
        },
        {
            pregunta: "¿Cómo se llama el estudio de animación japonés creador de 'El viaje de Chihiro'?",
            imagen: "https://placehold.co/600x450/167D8D/EEEEEE?text=Pregunta+8",
            opciones: ["Pixar", "DreamWorks", "Studio Ghibli", "Toei Animation"],
            correcta: 2
        },
        {
            pregunta: "¿Qué instrumento musical toca el protagonista de la película 'Coco'?",
            imagen: "https://placehold.co/600x450/071B2B/EEEEEE?text=Pregunta+9",
            opciones: ["Violín", "Piano", "Trompeta", "Guitarra"],
            correcta: 3
        },
        {
            pregunta: "¿Quién interpretó al Guasón (Joker) en 'El Caballero de la Noche' (2008)?",
            imagen: "https://placehold.co/600x450/167D8D/EEEEEE?text=Pregunta+10",
            opciones: ["Joaquin Phoenix", "Heath Ledger", "Jack Nicholson", "Jared Leto"],
            correcta: 1
        },
        {
            pregunta: "En 'Matrix', ¿de qué color es la pastilla que toma Neo para conocer la verdad?",
            imagen: "https://placehold.co/600x450/071B2B/EEEEEE?text=Pregunta+11",
            opciones: ["Roja", "Azul", "Verde", "Amarilla"],
            correcta: 0
        },
        {
            pregunta: "¿Quién dirigió la trilogía clásica de 'El Padrino'?",
            imagen: "https://placehold.co/600x450/167D8D/EEEEEE?text=Pregunta+12",
            opciones: ["Martin Scorsese", "Brian De Palma", "Francis Ford Coppola", "Sergio Leone"],
            correcta: 2
        },
        {
            pregunta: "¿Qué marca de auto se utiliza como máquina del tiempo en 'Volver al Futuro'?",
            imagen: "https://placehold.co/600x450/071B2B/EEEEEE?text=Pregunta+13",
            opciones: ["Ferrari", "DeLorean", "Mustang", "Chevrolet"],
            correcta: 1
        },
        {
            pregunta: "¿Cómo se llama el protagonista de 'El Rey León'?",
            imagen: "https://placehold.co/600x450/167D8D/EEEEEE?text=Pregunta+14",
            opciones: ["Simba", "Mufasa", "Scar", "Timón"],
            correcta: 0
        },
        {
            pregunta: "¿Quién dirigió la película argentina 'Relatos Salvajes'?",
            imagen: "https://placehold.co/600x450/071B2B/EEEEEE?text=Pregunta+15",
            opciones: ["Juan José Campanella", "Lucrecia Martel", "Fabián Bielinsky", "Damián Szifron"],
            correcta: 3
        },
        {
            pregunta: "¿A qué casa de Hogwarts pertenece Harry Potter?",
            imagen: "https://placehold.co/600x450/167D8D/EEEEEE?text=Pregunta+16",
            opciones: ["Slytherin", "Ravenclaw", "Gryffindor", "Hufflepuff"],
            correcta: 2
        },
        {
            pregunta: "¿Cómo se llama el planeta habitado por los Na'vi en 'Avatar'?",
            imagen: "https://placehold.co/600x450/071B2B/EEEEEE?text=Pregunta+17",
            opciones: ["Arrakis", "Pandora", "Krypton", "Vulcano"],
            correcta: 1
        },
        {
            pregunta: "En 'El Señor de los Anillos', ¿en qué tierra debe destruirse el Anillo Único?",
            imagen: "https://placehold.co/600x450/167D8D/EEEEEE?text=Pregunta+18",
            opciones: ["Mordor", "Gondor", "Rohan", "La Comarca"],
            correcta: 0
        },
        {
            pregunta: "¿Quién es el director de 'Tiempos Violentos' (Pulp Fiction)?",
            imagen: "https://placehold.co/600x450/071B2B/EEEEEE?text=Pregunta+19",
            opciones: ["Robert Rodriguez", "Guy Ritchie", "Quentin Tarantino", "David Fincher"],
            correcta: 2
        },
        {
            pregunta: "¿En qué ciudad australiana buscan a Nemo en 'Buscando a Nemo'?",
            imagen: "https://placehold.co/600x450/167D8D/EEEEEE?text=Pregunta+20",
            opciones: ["Melbourne", "Perth", "Brisbane", "Sídney"],
            correcta: 3
        },
        {
            pregunta: "¿En qué ciudad se desarrolla la historia del boxeador Rocky Balboa?",
            imagen: "https://placehold.co/600x450/071B2B/EEEEEE?text=Pregunta+21",
            opciones: ["Nueva York", "Filadelfia", "Chicago", "Boston"],
            correcta: 1
        },
        {
            pregunta: "¿Qué actor interpretó al fiscal Julio Strassera en 'Argentina, 1985'?",
            imagen: "https://placehold.co/600x450/167D8D/EEEEEE?text=Pregunta+22",
            opciones: ["Ricardo Darín", "Guillermo Francella", "Peter Lanzani", "Leonardo Sbaraglia"],
            correcta: 0
        },
        {
            pregunta: "En 'Intensamente' (Inside Out), ¿cuál es la primera emoción que aparece en la mente de Riley?",
            imagen: "https://placehold.co/600x450/071B2B/EEEEEE?text=Pregunta+23",
            opciones: ["Tristeza", "Furia", "Alegría", "Temor"],
            correcta: 2
        },
        {
            pregunta: "¿Qué famoso director dirigió el clásico de suspenso 'Psicosis' (1960)?",
            imagen: "https://placehold.co/600x450/167D8D/EEEEEE?text=Pregunta+24",
            opciones: ["Stanley Kubrick", "Alfred Hitchcock", "Orson Welles", "Billy Wilder"],
            correcta: 1
        },
        {
            pregunta: "¿Cuántas Gemas del Infinito busca Thanos en 'Avengers: Infinity War'?",
            imagen: "https://placehold.co/600x450/071B2B/EEEEEE?text=Pregunta+25",
            opciones: ["4", "5", "7", "6"],
            correcta: 3
        },
        {
            pregunta: "¿Cómo se llama el hotel donde transcurre 'El Resplandor' (The Shining)?",
            imagen: "https://placehold.co/600x450/167D8D/EEEEEE?text=Pregunta+26",
            opciones: ["Hotel Overlook", "Hotel Bates", "Gran Hotel Budapest", "Hotel Continental"],
            correcta: 0
        },
        {
            pregunta: "¿En qué lugar vive Shrek al comienzo de su primera película?",
            imagen: "https://placehold.co/600x450/071B2B/EEEEEE?text=Pregunta+27",
            opciones: ["Un castillo", "Un pantano", "Una cueva", "Una montaña"],
            correcta: 1
        },
        {
            pregunta: "¿En qué ciudad transcurre el musical 'La La Land'?",
            imagen: "https://placehold.co/600x450/167D8D/EEEEEE?text=Pregunta+28",
            opciones: ["París", "Nueva York", "Los Ángeles", "Londres"],
            correcta: 2
        },
        {
            pregunta: "¿Cómo se llama el general romano protagonista de 'Gladiador' (2000)?",
            imagen: "https://placehold.co/600x450/071B2B/EEEEEE?text=Pregunta+29",
            opciones: ["Máximo Décimo Meridio", "Julio César", "Marco Aurelio", "Cómodo"],
            correcta: 0
        },
        {
            pregunta: "¿Cómo se llama el personaje interpretado por Antonio Gasalla en 'Esperando la carroza'?",
            imagen: "https://placehold.co/600x450/167D8D/EEEEEE?text=Pregunta+30",
            opciones: ["Elvira", "Nora", "Susana", "Mamá Cora"],
            correcta: 3
        }
    ];


    // =========================================================================
    // 2. VARIABLES DE ESTADO DEL JUEGO
    // =========================================================================
    let nombreJugador = "";
    let preguntasRonda = []; // Aquí guardaremos las 5 preguntas sorteadas al azar
    let indiceActual = 0;    // Posición de la pregunta que se está mostrando
    let puntaje = 0;
    let vidas = VIDAS_INICIALES;


    // =========================================================================
    // 3. CAPTURA DE ELEMENTOS DEL DOM
    // =========================================================================
    const pantallaInicio = document.querySelector('#pantalla-inicio');
    const pantallaJuego = document.querySelector('#pantalla-juego');
    const pantallaFinal = document.querySelector('#pantalla-final');

    const inputNombre = document.querySelector('#input-nombre');
    const errorNombre = document.querySelector('#error-nombre');
    const btnComenzar = document.querySelector('#btn-comenzar');

    const textoProgreso = document.querySelector('#texto-progreso');
    const textoVidas = document.querySelector('#texto-vidas');
    const textoPuntaje = document.querySelector('#texto-puntaje');
    const imgPregunta = document.querySelector('#img-pregunta');
    const textoPregunta = document.querySelector('#texto-pregunta');
    const contenedorOpciones = document.querySelector('#contenedor-opciones');
    const mensajeFeedback = document.querySelector('#mensaje-feedback');
    const btnSiguiente = document.querySelector('#btn-siguiente');

    const tituloFinal = document.querySelector('#titulo-final');
    const resumenFinal = document.querySelector('#resumen-final');
    const btnReiniciar = document.querySelector('#btn-reiniciar');
    const tablaPosiciones = document.querySelector('#tabla-posiciones');


    // =========================================================================
    // 4. FUNCIONES PRINCIPALES DEL JUEGO
    // =========================================================================

    // Selecciona 5 preguntas al azar sin repetir usando slice() y splice()
    function seleccionarPreguntasAleatorias() {
        // Creamos una copia del banco original para no modificarlo
        let copiaBanco = bancoDePreguntas.slice();
        let seleccionadas = [];

        for (let i = 0; i < CANTIDAD_PREGUNTAS; i++) {
            // Generamos un índice aleatorio entre 0 y la longitud actual de la copia
            let indiceAzar = Math.floor(Math.random() * copiaBanco.length);
            // Extraemos esa pregunta con splice() para que no vuelva a salir
            let preguntaElegida = copiaBanco.splice(indiceAzar, 1)[0];
            seleccionadas.push(preguntaElegida);
        }

        return seleccionadas;
    }

    // Actualiza la barra superior (progreso, corazones y puntaje)
    function actualizarBarraEstado() {
        textoProgreso.innerText = `Pregunta ${indiceActual + 1} de ${CANTIDAD_PREGUNTAS}`;
        textoPuntaje.innerText = `${puntaje} pts`;

        // Construimos la cadena de corazones según las vidas restantes
        let corazones = "";
        for (let i = 0; i < vidas; i++) {
            corazones += "❤️";
        }
        textoVidas.innerText = corazones;
    }

    // Muestra en pantalla la pregunta actual y crea sus botones de respuesta
    function mostrarPregunta() {
        actualizarBarraEstado();

        // Ocultamos el feedback y el botón "Siguiente" de la pregunta anterior
        mensajeFeedback.classList.add('d-none');
        btnSiguiente.classList.add('d-none');

        // Obtenemos el objeto de la pregunta actual
        const preguntaObj = preguntasRonda[indiceActual];

        // Cargamos imagen y texto en el DOM
        imgPregunta.setAttribute('src', preguntaObj.imagen);
        imgPregunta.setAttribute('alt', `Imagen de la pregunta ${indiceActual + 1}`);
        textoPregunta.innerText = preguntaObj.pregunta;

        // Limpiamos los botones anteriores usando replaceChildren()
        contenedorOpciones.replaceChildren();

        // Recorremos las opciones y creamos un botón por cada una
        // Recorremos las opciones y creamos una columna (col-12 col-sm-6) con su botón adentro
        preguntaObj.opciones.forEach(function (textoOpcion, indiceOpcion) {
            // Creamos el div de columna de Bootstrap (2 columnas desde pantallas 'sm')
            const columna = document.createElement('div');
            columna.classList.add('col-12', 'col-sm-6');

            // Creamos el botón ocupando el 100% del ancho y alto de su celda
            const boton = document.createElement('button');
            boton.type = 'button';
            boton.classList.add('btn', 'btn-opcion', 'w-100', 'h-100');
            boton.innerText = textoOpcion;

            // Escuchamos el clic en esta opción
            boton.addEventListener('click', function () {
                verificarRespuesta(indiceOpcion, boton);
            });

            // Metemos el botón dentro de la columna y la columna dentro del contenedor
            columna.append(boton);
            contenedorOpciones.append(columna);
        });
    }

    // Evalúa si la opción elegida es correcta o incorrecta
    function verificarRespuesta(indiceElegido, botonPresionado) {
        const preguntaObj = preguntasRonda[indiceActual];
        const todosLosBotones = contenedorOpciones.querySelectorAll('button');

        // Deshabilitamos todos los botones para que no se pueda hacer clic dos veces
        todosLosBotones.forEach(function (btn) {
            btn.disabled = true;
        });

        // Comparamos la elección con el índice correcto
        if (indiceElegido === preguntaObj.correcta) {
            puntaje += PUNTOS_POR_ACIERTO;
            botonPresionado.classList.add('opcion-correcta');
            mensajeFeedback.innerText = "¡Correcto! Sumás 100 puntos.";
            mensajeFeedback.className = "fw-bold fs-5 mb-3 text-success";
        } else {
            vidas--;
            botonPresionado.classList.add('opcion-incorrecta');
            // Resaltamos también cuál era la respuesta correcta
            todosLosBotones[preguntaObj.correcta].classList.add('opcion-correcta');
            mensajeFeedback.innerText = "¡Incorrecto! Perdiste una vida.";
            mensajeFeedback.className = "fw-bold fs-5 mb-3 text-danger";
        }

        // Actualizamos la barra superior (puntaje o vidas)
        actualizarBarraEstado();

        // Mostramos el botón para continuar (o ver resultados si se quedó sin vidas o era la última)
        if (vidas === 0 || indiceActual === CANTIDAD_PREGUNTAS - 1) {
            btnSiguiente.innerText = "Ver Resultado Final";
        } else {
            btnSiguiente.innerText = "Siguiente Pregunta";
        }
        btnSiguiente.classList.remove('d-none');
    }

    // Guarda el puntaje en localStorage y muestra la pantalla final con el Top 5
    function finalizarJuego() {
        pantallaJuego.classList.add('d-none');
        pantallaFinal.classList.remove('d-none');

        // Mensaje personalizado según si ganó o se quedó sin vidas
        if (vidas === 0) {
            tituloFinal.innerText = `¡Fin del juego, ${nombreJugador}!`;
            resumenFinal.innerText = `Te quedaste sin vidas, pero lograste acumular ${puntaje} puntos.`;
        } else {
            tituloFinal.innerText = `¡Felicitaciones, ${nombreJugador}!`;
            resumenFinal.innerText = `Completaste la ronda con ${puntaje} puntos y ${vidas} vida(s) restante(s).`;
        }

        guardarYMostrarTop5();
    }

    // Gestiona el guardado en localStorage (JSON) y dibuja el Top 5 en la tabla
    function guardarYMostrarTop5() {
        // 1. Leemos el ranking guardado (si no existe, empezamos con un array vacío)
        let rankingGuardado = localStorage.getItem('rankingCinemaBA');
        let listaRanking = rankingGuardado ? JSON.parse(rankingGuardado) : [];

        // 2. Agregamos la partida actual
        listaRanking.push({
            nombre: nombreJugador,
            puntaje: puntaje
        });

        // 3. Ordenamos de mayor a menor puntaje
        listaRanking.sort(function (a, b) {
            return b.puntaje - a.puntaje;
        });

        // 4. Nos quedamos solo con los 5 mejores (Top 5)
        let top5 = listaRanking.slice(0, 5);

        // 5. Guardamos el Top 5 actualizado en localStorage como texto JSON
        localStorage.setItem('rankingCinemaBA', JSON.stringify(top5));

        // 6. Dibujamos las filas en la tabla HTML
        tablaPosiciones.replaceChildren();
        top5.forEach(function (registro, posicion) {
            const fila = document.createElement('tr');
            fila.innerHTML = `
                <td class="fw-bold">${posicion + 1}°</td>
                <td>${registro.nombre}</td>
                <td class="fw-bold">${registro.puntaje} pts</td>
            `;
            tablaPosiciones.append(fila);
        });
    }

    // Reinicia las variables y arranca una nueva ronda aleatoria
    function iniciarPartida() {
        indiceActual = 0;
        puntaje = 0;
        vidas = VIDAS_INICIALES;
        preguntasRonda = seleccionarPreguntasAleatorias();

        pantallaInicio.classList.add('d-none');
        pantallaFinal.classList.add('d-none');
        pantallaJuego.classList.remove('d-none');

        mostrarPregunta();
    }


    // =========================================================================
    // 5. EVENTOS DE BOTONES
    // =========================================================================

    // Al hacer clic en "Comenzar Partida"
    btnComenzar.addEventListener('click', function () {
        let valorIngresado = inputNombre.value.trim();

        // Validamos que el campo no esté vacío
        if (valorIngresado === "") {
            errorNombre.classList.remove('d-none');
        } else {
            errorNombre.classList.add('d-none');
            nombreJugador = valorIngresado;
            iniciarPartida();
        }
    });

    // Al hacer clic en "Siguiente Pregunta" / "Ver Resultado Final"
    btnSiguiente.addEventListener('click', function () {
        if (vidas === 0 || indiceActual === CANTIDAD_PREGUNTAS - 1) {
            finalizarJuego();
        } else {
            indiceActual++;
            mostrarPregunta();
        }
    });

    // Al hacer clic en "Volver a Jugar"
    btnReiniciar.addEventListener('click', function () {
        iniciarPartida();
    });

});