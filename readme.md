# Cinema BA 🎬

Sitio web desarrollado como Trabajo Práctico Final para la materia **Informática General** (cursada 2025/2026) en la **Universidad Nacional de las Artes (UNA)**.

## 🌐 Enlaces del proyecto
* **Sitio publicado (GitHub Pages):** [Pegar acá tu URL de GitHub Pages]
* **Documentación del proyecto (PDF):** [Ver PDF de documentación](./documentacion.pdf)
* **Presentación visual de apoyo:** [Ver presentación](./presentacion.pdf)

## 🎯 Temática y propuesta
**Cinema BA** es un sitio web responsive diseñado con enfoque *mobile-first* que simula la plataforma de un cine propio. Permite recorrer la cartelera, consultar fichas de películas con horarios, explorar próximos estrenos actualizados desde una API pública, recorrer una galería fotográfica interactiva, jugar un quiz de cine y enviar consultas reales mediante un formulario.

## 🛠️ Tecnologías utilizadas
* **HTML5:** Estructura semántica y validada en las 11 páginas del sitio.
* **CSS3 y Framework CSS:** **Bootstrap 5** combinado con hoja de estilos externa personalizada (`css/estilos.css`), paleta propia (`#071B2B`, `#167D8D`, `#B9E4E8`, `#EEEEEE`) y tipografías *Bebas Neue* y *Quicksand*.
* **JavaScript (Vanilla) y Librería JS:** **Bootstrap 5 JS** (para menú desplegable y navegación responsive) junto con scripts propios:
  * **Formulario de contacto (`js/contacto.js`):** Validación de campos en JavaScript y envío asíncrono con `fetch` conectado a **Formspree** (sin `mailto:`).
  * **API pública (`js/estrenos.js`):** Consulta asíncrona a la API de **TVMaze** con `async`/`await`, procesamiento de `JSON` y manejo de errores con `try`/`catch`.
  * **Galería interactiva (`js/galeria.js`):** Visor modal dinámico con ampliación de imagen y epígrafes.
  * **Juego interactivo (`js/juego.js`):** Quiz de cine con banco de 30 preguntas aleatorias (`.slice()`, `Math.random()`, `.splice()`), sistema de 3 vidas, puntaje y ranking Top 5 guardado en `localStorage`.

## 🤖 Declaración resumida del uso de Inteligencia Artificial
Se utilizó **Gemini** como herramienta de apoyo y tutoría técnica durante el desarrollo del proyecto (estructuración de scripts en JavaScript, ajustes responsive con Bootstrap 5, depuración de errores y organización de documentación). Todo el código sugerido fue revisado, probado, adaptado y personalizado por la estudiante según los requisitos de la cátedra y las decisiones de diseño propias.

## 👩‍💻 Autora
* **Nombre y apellido:** Natalia Morello
* **Materia:** Informática General
* **Carrera:** Licenciatura en Artes Multimediales
* **Universidad:** Universidad Nacional de las Artes (UNA)