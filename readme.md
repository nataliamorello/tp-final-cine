# Cinema BA 🎬

Sitio web desarrollado como Trabajo Final para la materia **Informática General** (cursada 2025) en la **Universidad Nacional de las Artes (UNA)**.

## 🌐 Sitio publicado
* **Enlace online:** [Pegar acá el link de GitHub Pages una vez publicado]

## 🎯 Sobre el proyecto
**Cinema BA** es un sitio web responsive diseñado con enfoque *mobile-first* que simula la plataforma de un cine propio, permitiendo recorrer la cartelera, consultar fichas de películas, ver próximos estrenos mediante una API pública, explorar una galería interactiva, jugar un quiz de cine y enviar consultas reales a través de un formulario.

## 🛠️ Tecnologías utilizadas
* **HTML5:** Estructura semántica en todas las pantallas.
* **CSS3 & Bootstrap 5:** Diseño adaptable (*responsive*), paleta personalizada (`#071B2B`, `#167D8D`, `#B9E4E8`, `#EEEEEE`) y tipografías *Bebas Neue* y *Quicksand*.
* **JavaScript (Vanilla):**
  * Validación de formulario y envío asíncrono (`fetch`) conectado a **Formspree** (`js/contacto.js`).
  * Consumo de API pública (**TVMaze**) con `async`/`await`, procesamiento de `JSON` y manejo de errores (`js/estrenos.js`).
  * Visor modal interactivo para la galería de imágenes (`js/galeria.js`).
  * Juego de preguntas y respuestas con puntaje, vidas y ranking guardado en `localStorage` (`js/juego.js`).

## 📂 Estructura del sitio
* `index.html`: Portada principal con hero, cartelera destacada y accesos rápidos.
* `cartelera.html`: Listado completo de películas con tarjetas horizontales adaptables.
* `pelicula-1.html` a `pelicula-4.html`: Fichas individuales con sinopsis, ficha técnica y horarios.
* `estrenos.html`: Catálogo dinámico cargado desde API pública.
* `galeria.html`: Galería fotográfica con visor modal interactivo.
* `juego.html`: Quiz interactivo de cine con Top 5 en `localStorage`.
* `contacto.html`: Formulario con validación en JavaScript y envío sin `mailto:`.
* `alumno.html`: Página de créditos académicos y presentación del proyecto.

## 👩‍💻 Autora
* **Nombre:** Natalia Morello
* **Materia:** Informática General (2025)
* **Carrera:** [Completar con tu carrera]
* **Universidad:** Universidad Nacional de las Artes (UNA)