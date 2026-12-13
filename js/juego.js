// Esperamos a que todo el documento HTML termine de cargarse antes de ejecutar el script
document.addEventListener('DOMContentLoaded', function () {

    // =========================================================================
    // 1. CONFIGURACIÓN Y BANCO DE PREGUNTAS (BACKLOG)
    // =========================================================================
    // Constantes ajustables para controlar las reglas del juego fácilmente
    const CANTIDAD_PREGUNTAS = 5;
    const VIDAS_INICIALES = 3;
    const PUNTOS_POR_ACIERTO = 100;

    // Array de objetos con el banco total de 30 preguntas.
    const bancoDePreguntas = [
        {
            pregunta: "¿Qué película argentina ganó el Premio Óscar a Mejor Película Internacional en 2010?",
            opciones: ["Relatos Salvajes", "El secreto de sus ojos", "La historia oficial", "Argentina, 1985"],
            correcta: 1
        },
        {
            pregunta: "¿Quién dirigió la película 'Parque Jurásico' (Jurassic Park)?",
            opciones: ["Steven Spielberg", "James Cameron", "Christopher Nolan", "George Lucas"],
            correcta: 0
        },
        {
            pregunta: "¿En qué año se estrenó la primera película de 'Toy Story'?",
            opciones: ["1990", "1995", "2000", "1998"],
            correcta: 1
        },
        {
            pregunta: "¿Cómo se llama el planeta natal de Luke Skywalker en Star Wars?",
            opciones: ["Naboo", "Endor", "Tatooine", "Coruscant"],
            correcta: 2
        },
        {
            pregunta: "¿Qué actriz protagonizó 'Titanic' junto a Leonardo DiCaprio?",
            opciones: ["Nicole Kidman", "Julia Roberts", "Sandra Bullock", "Kate Winslet"],
            correcta: 3
        },
        {
            pregunta: "¿Cuál es el nombre del director de 'El Origen' (Inception) y 'Oppenheimer'?",
            opciones: ["Quentin Tarantino", "Christopher Nolan", "Martin Scorsese", "Ridley Scott"],
            correcta: 1
        },
        {
            pregunta: "¿Qué película surcoreana hizo historia al ganar el Óscar a Mejor Película en 2020?",
            opciones: ["Parásitos (Parasite)", "Oldboy", "Tren a Busan", "Minari"],
            correcta: 0
        },
        {
            pregunta: "¿Cómo se llama el estudio de animación japonés creador de 'El viaje de Chihiro'?",
            opciones: ["Pixar", "DreamWorks", "Studio Ghibli", "Toei Animation"],
            correcta: 2
        },
        {
            pregunta: "¿Qué instrumento musical toca el protagonista de la película 'Coco'?",
            opciones: ["Violín", "Piano", "Trompeta", "Guitarra"],
            correcta: 3
        },
        {
            pregunta: "¿Quién interpretó al Guasón (Joker) en 'El Caballero de la Noche' (2008)?",
            opciones: ["Joaquin Phoenix", "Heath Ledger", "Jack Nicholson", "Jared Leto"],
            correcta: 1
        },
        {
            pregunta: "En 'Matrix', ¿de qué color es la pastilla que toma Neo para conocer la verdad?",
            opciones: ["Roja", "Azul", "Verde", "Amarilla"],
            correcta: 0
        },
        {
            pregunta: "¿Quién dirigió la trilogía clásica de 'El Padrino'?",
            opciones: ["Martin Scorsese", "Brian De Palma", "Francis Ford Coppola", "Sergio Leone"],
            correcta: 2
        },
        {
            pregunta: "¿Qué marca de auto se utiliza como máquina del tiempo en 'Volver al Futuro'?",
            opciones: ["Ferrari", "DeLorean", "Mustang", "Chevrolet"],
            correcta: 1
        },
        {
            pregunta: "¿Cómo se llama el protagonista de 'El Rey León'?",
            opciones: ["Simba", "Mufasa", "Scar", "Timón"],
            correcta: 0
        },
        {
            pregunta: "¿Quién dirigió la película argentina 'Relatos Salvajes'?",
            opciones: ["Juan José Campanella", "Lucrecia Martel", "Fabián Bielinsky", "Damián Szifron"],
            correcta: 3
        },
        {
            pregunta: "¿A qué casa de Hogwarts pertenece Harry Potter?",
            opciones: ["Slytherin", "Ravenclaw", "Gryffindor", "Hufflepuff"],
            correcta: 2
        },
        {
            pregunta: "¿Cómo se llama el planeta habitado por los Na'vi en 'Avatar'?",
            opciones: ["Arrakis", "Pandora", "Krypton", "Vulcano"],
            correcta: 1
        },
        {
            pregunta: "En 'El Señor de los Anillos', ¿en qué tierra debe destruirse el Anillo Único?",
            opciones: ["Mordor", "Gondor", "Rohan", "La Comarca"],
            correcta: 0
        },
        {
            pregunta: "¿Quién es el director de 'Tiempos Violentos' (Pulp Fiction)?",
            opciones: ["Robert Rodriguez", "Guy Ritchie", "Quentin Tarantino", "David Fincher"],
            correcta: 2
        },
        {
            pregunta: "¿En qué ciudad australiana buscan a Nemo en 'Buscando a Nemo'?",
            opciones: ["Melbourne", "Perth", "Brisbane", "Sídney"],
            correcta: 3
        },
        {
            pregunta: "¿En qué ciudad se desarrolla la historia del boxeador Rocky Balboa?",
            opciones: ["Nueva York", "Filadelfia", "Chicago", "Boston"],
            correcta: 1
        },
        {
            pregunta: "¿Qué actor interpretó al fiscal Julio Strassera en 'Argentina, 1985'?",
            opciones: ["Ricardo Darín", "Guillermo Francella", "Peter Lanzani", "Leonardo Sbaraglia"],
            correcta: 0
        },
        {
            pregunta: "En 'Intensamente' (Inside Out), ¿cuál es la primera emoción que aparece en la mente de Riley?",
            opciones: ["Tristeza", "Furia", "Alegría", "Temor"],
            correcta: 2
        },
        {
            pregunta: "¿Qué famoso director dirigió el clásico de suspenso 'Psicosis' (1960)?",
            opciones: ["Stanley Kubrick", "Alfred Hitchcock", "Orson Welles", "Billy Wilder"],
            correcta: 1
        },
        {
            pregunta: "¿Cuántas Gemas del Infinito busca Thanos en 'Avengers: Infinity War'?",
            opciones: ["4", "5", "7", "6"],
            correcta: 3
        },
        {
            pregunta: "¿Cómo se llama el hotel donde transcurre 'El Resplandor' (The Shining)?",
            opciones: ["Hotel Overlook", "Hotel Bates", "Gran Hotel Budapest", "Hotel Continental"],
            correcta: 0
        },
        {
            pregunta: "¿En qué lugar vive Shrek al comienzo de su primera película?",
            opciones: ["Un castillo", "Un pantano", "Una cueva", "Una montaña"],
            correcta: 1
        },
        {
            pregunta: "¿En qué ciudad transcurre el musical 'La La Land'?",
            opciones: ["París", "Nueva York", "Los Ángeles", "Londres"],
            correcta: 2
        },
        {
            pregunta: "¿Cómo se llama el general romano protagonista de 'Gladiador' (2000)?",
            opciones: ["Máximo Décimo Meridio", "Julio César", "Marco Aurelio", "Cómodo"],
            correcta: 0
        },
        {
            pregunta: "¿Cómo se llama el personaje interpretado por Antonio Gasalla en 'Esperando la carroza'?",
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
        let copiaBanco = bancoDePreguntas.slice();
        let seleccionadas = [];

        for (let i = 0; i < CANTIDAD_PREGUNTAS; i++) {
            let indiceAzar = Math.floor(Math.random() * copiaBanco.length);
            let preguntaElegida = copiaBanco.splice(indiceAzar, 1)[0];
            seleccionadas.push(preguntaElegida);
        }

        return seleccionadas;
    }

    // Actualiza la barra superior (progreso, corazones y puntaje)
    function actualizarBarraEstado() {
        textoProgreso.innerText = `Pregunta ${indiceActual + 1} de ${CANTIDAD_PREGUNTAS}`;
        textoPuntaje.innerText = `${puntaje} pts`;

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

        // Cargamos el texto de la pregunta en el DOM
        textoPregunta.innerText = preguntaObj.pregunta;

        // Limpiamos los botones anteriores usando replaceChildren()
        contenedorOpciones.replaceChildren();

        // Recorremos las opciones y creamos una columna (col-12 col-sm-6) con su botón adentro
        preguntaObj.opciones.forEach(function (textoOpcion, indiceOpcion) {
            const columna = document.createElement('div');
            columna.classList.add('col-12', 'col-sm-6');

            const boton = document.createElement('button');
            boton.type = 'button';
            boton.classList.add('btn', 'btn-opcion', 'w-100', 'h-100');
            boton.innerText = textoOpcion;

            boton.addEventListener('click', function () {
                verificarRespuesta(indiceOpcion, boton);
            });

            columna.append(boton);
            contenedorOpciones.append(columna);
        });
    }

    // Evalúa si la opción elegida es correcta o incorrecta
    function verificarRespuesta(indiceElegido, botonPresionado) {
        const preguntaObj = preguntasRonda[indiceActual];
        const todosLosBotones = contenedorOpciones.querySelectorAll('button');

        todosLosBotones.forEach(function (btn) {
            btn.disabled = true;
        });

        if (indiceElegido === preguntaObj.correcta) {
            puntaje += PUNTOS_POR_ACIERTO;
            botonPresionado.classList.add('opcion-correcta');
            mensajeFeedback.innerText = "¡Correcto! Sumás 100 puntos.";
            mensajeFeedback.className = "fw-bold fs-5 mb-3 text-success";
        } else {
            vidas--;
            botonPresionado.classList.add('opcion-incorrecta');
            todosLosBotones[preguntaObj.correcta].classList.add('opcion-correcta');
            mensajeFeedback.innerText = "¡Incorrecto! Perdiste una vida.";
            mensajeFeedback.className = "fw-bold fs-5 mb-3 text-danger";
        }

        actualizarBarraEstado();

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
        let rankingGuardado = localStorage.getItem('rankingCinemaBA');
        let listaRanking = rankingGuardado ? JSON.parse(rankingGuardado) : [];

        listaRanking.push({
            nombre: nombreJugador,
            puntaje: puntaje
        });

        listaRanking.sort(function (a, b) {
            return b.puntaje - a.puntaje;
        });

        let top5 = listaRanking.slice(0, 5);
        localStorage.setItem('rankingCinemaBA', JSON.stringify(top5));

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

    btnComenzar.addEventListener('click', function () {
        let valorIngresado = inputNombre.value.trim();

        if (valorIngresado === "") {
            errorNombre.classList.remove('d-none');
        } else {
            errorNombre.classList.add('d-none');
            nombreJugador = valorIngresado;
            iniciarPartida();
        }
    });

    btnSiguiente.addEventListener('click', function () {
        if (vidas === 0 || indiceActual === CANTIDAD_PREGUNTAS - 1) {
            finalizarJuego();
        } else {
            indiceActual++;
            mostrarPregunta();
        }
    });

    btnReiniciar.addEventListener('click', function () {
        iniciarPartida();
    });

});