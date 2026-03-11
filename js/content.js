const guideContent = [
    {
        category: "Introducción",
        items: [
            {
                id: "intro_start",
                shortTitle: "Inicio de 0 a 100",
                title: "Tu Camino hacia el Full-Stack Frontend",
                content: `
                    <h2>¡Hola Dev! 👋</h2>
                    <p>Bienvenido a la <strong>Guía Interactiva Máster 0 a 100</strong>. Hemos expandido dramáticamente esta guía para cubrir desde las bases más absolutas hasta el consumo de APIs externas de forma asíncrona.</p>
                    <p>El menú de la izquierda ahora contiene decenas de módulos organizados por categoría. Aprenderás la "Trinidad Web" real:</p>
                    <ul>
                        <li><strong>HTML:</strong> Semántica, Accesibilidad, Medios y Formularios.</li>
                        <li><strong>CSS:</strong> Grid, Flexbox, Posicionamiento y Layouts.</li>
                        <li><strong>JavaScript:</strong> Variables, Tipos, Arrays, Objetos, POO, Promesas, y Fetch.</li>
                        <li><strong>El DOM:</strong> Interacción con el navegador y eventos.</li>
                    </ul>
                    
                    <div class="exercise-box spotlight-target">
                        <h3>¿Cómo usar esta guía?</h3>
                        <p>Abre las categorías en el menú izquierdo, lee la teoría, analiza los ejemplos de código (¡Usa el botón <strong>Copiar</strong>!), y no olvides hacer los <strong>Ejercicios Interactivos</strong>. En los Módulos Finales tendrás que construir Apps completas.</p>
                        <hr style="border: 0; border-top: 1px solid rgba(255,255,255,0.1); margin: 1rem 0;">
                        <h4>🚀 Cómo probar el código de esta guía</h4>
                        <ol style="font-size: 0.9rem; opacity: 0.9;">
                            <li><strong>Crea una carpeta:</strong> En tu escritorio para tus ejercicios.</li>
                            <li><strong>VS Code:</strong> Arrastra la carpeta a Visual Studio Code.</li>
                            <li><strong>Archivo nuevo:</strong> Crea <code>index.html</code> (o el nombre que pida el ejercicio).</li>
                            <li><strong>Pega y Guarda:</strong> Pega el código de los ejemplos y presiona <code>Ctrl + S</code>.</li>
                            <li><strong>Ejecuta:</strong> Clic derecho en el archivo -> <em>Open with Live Server</em>.</li>
                        </ol>
                        <p>¡Mucho éxito en tu ruta!</p>
                    </div>
                `
            }
        ]
    },
    {
        category: "Módulo 1: HTML Exhaustivo",
        items: [
            {
                id: "html_basic",
                shortTitle: "Básicos y Semántica",
                title: "HTML: Estructura y Significado",
                guidedExercise: `
                    <ol>
                        <li>Abre tu editor de código y crea un archivo llamado <code>index.html</code>.</li>
                        <li>Escribe <code>!</code> y presiona <strong>Tab</strong> (o Enter) para generar la estructura básica de HTML5.</li>
                        <li>Dentro del <code>&lt;body&gt;</code>, crea un <code>&lt;header&gt;</code> con un <code>&lt;h1&gt;</code> que diga "Mi Primera Web".</li>
                        <li>Crea un <code>&lt;main&gt;</code> y dentro pon un <code>&lt;section&gt;</code> con un párrafo <code>&lt;p&gt;</code> describiendo tu ejercicio.</li>
                        <li>Usa Live Server (o abre el archivo en Chrome) para ver tu sitio funcionar.</li>
                    </ol>
                `,
                content: `
                    <h2>Estructura Base de un Documento</h2>
                    <p>Todo sitio web comienza con una estructura principal de etiquetas <code>&lt;html&gt;</code>, <code>&lt;head&gt;</code> y <code>&lt;body&gt;</code>.</p>
                    <pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang="es"&gt;
&lt;head&gt;
    &lt;meta charset="UTF-8"&gt;
    &lt;title&gt;Mi Web&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
    &lt;h1&gt;Bienvenido&lt;/h1&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>

                    <h2>HTML Semántico</h2>
                    <p>En lugar de usar <code>&lt;div&gt;</code> para todo, HTML5 introdujo etiquetas que dicen <strong>qué contienen</strong>, ayudando al SEO de Google y a lectores de pantalla (Accesibilidad A11Y).</p>
                    <ul>
                        <li><code>&lt;header&gt;</code>: Encabezado general o de sección.</li>
                        <li><code>&lt;nav&gt;</code>: Bloques de navegación (menús).</li>
                        <li><code>&lt;main&gt;</code>: El contenido fundamental de la página.</li>
                        <li><code>&lt;section&gt;</code> / <code>&lt;article&gt;</code>: Agrupadores de contenido temático o independiente.</li>
                        <li><code>&lt;footer&gt;</code>: El pie de la página.</li>
                    </ul>

                    <div class="tip-box">
                        <p class="box-title">🚀 Paso a Paso: Ejecución Local</p>
                        <ol>
                            <li>Crea un archivo llamado <code>ejercicio1.html</code> en VS Code.</li>
                            <li>Copia el código superior de la "Estructura Base".</li>
                            <li>Guarda los cambios (<code>Ctrl + S</code>).</li>
                            <li>Abre el archivo en tu navegador (arrastrándolo o con Live Server).</li>
                        </ol>
                    </div>

                    <div class="quiz-container" id="quizContainer"></div>
                `,
                quiz: [
                    {
                        question: "¿Cuál es la función principal del elemento <head> en un documento HTML?",
                        options: [
                            "Mostrar el encabezado visual de la página con el logo y menú",
                            "Contener metadatos, el título y los enlaces a estilos/scripts. No se muestra visualmente.",
                            "Es el primer elemento visible de la página, como un header de sección",
                            "Solo sirve para definir el charset del documento"
                        ],
                        correct: 1,
                        explanation: "El <head> contiene información sobre el documento (metadatos): el <title>, links a CSS, scripts, meta descripción para SEO, etc. Todo su contenido es para el navegador y buscadores, NO para el usuario."
                    },
                    {
                        question: "¿Por qué es preferible usar <nav> en vez de <div class='nav'> para un menú de navegación?",
                        options: [
                            "Porque <nav> tiene estilos por defecto más bonitos",
                            "Porque <div> no puede contener enlaces <a>",
                            "Porque <nav> es semántico: comunica al navegador, lectores de pantalla y buscadores que esa sección es navegación",
                            "No hay diferencia real, es solo convención de nombrado"
                        ],
                        correct: 2,
                        explanation: "El HTML semántico usa etiquetas que describen el *propósito* del contenido. <nav> le indica a los lectores de pantalla (accesibilidad) y a los motores de búsqueda que ese bloque contiene navegación del sitio, mejorando la accesibilidad y el SEO."
                    },
                    {
                        question: "¿Cuáles son los tres elementos obligatorios mínimos de todo documento HTML válido?",
                        options: [
                            "<html>, <body> y <p>",
                            "<!DOCTYPE html>, <html> y <body>",
                            "<html>, <head> y <body>",
                            "<!DOCTYPE html>, <head> y <main>"
                        ],
                        correct: 2,
                        explanation: "Todo documento HTML moderno requiere estructuralmente: <html> (raíz), <head> (metadatos) y <body> (contenido). Aunque la declaración <!DOCTYPE html> es indispensable para que el navegador use el modo estándar, no se considera una etiqueta HTML, sino un preámbulo del documento."
                    }
                ]
            },
            {
                id: "html_media",
                shortTitle: "Listas, Enlaces y Multimedia",
                title: "Enriqueciendo el Contenido Web",
                content: `
                    <h2>Enlaces y Listas</h2>
                    <p>Los enlaces (<code>&lt;a&gt;</code>) conectan todo internet. Las listas (<code>&lt;ul&gt;</code> y <code>&lt;ol&gt;</code>) organizan elementos.</p>
                    <pre><code>&lt;ul&gt;
    &lt;li&gt;&lt;a href="https://google.com" target="_blank"&gt;Ir a Google&lt;/a&gt;&lt;/li&gt;
&lt;/ul&gt;</code></pre>

                    <h2>Imágenes, Videos y Audio</h2>
                    <p>Usa atributos como <code>src</code> (origen) y <code>alt</code> (texto alternativo importantísimo para ciegos o si la imagen falla).</p>
                    <pre><code>&lt;!-- Imagen --&gt;
&lt;img src="gato.jpg" alt="Un lindo gato naranja" width="300"&gt;

&lt;!-- Video --&gt;
&lt;video src="clip.mp4" controls autoplay muted&gt;&lt;/video&gt;</code></pre>

                    <div class="exercise-box">
                        <h3>Ejercicio: Renderiza Multimedia</h3>
                        <p>Usa la URL de una imagen pública para crear un tag <code>&lt;img&gt;</code>.</p>
                        <div class="input-group">
                            <textarea id="mediaInput" rows="2" placeholder='&lt;img src="URL_IMAGEN" alt="Descripción"&gt;'>&lt;img src="https://picsum.photos/400/250" alt="Ejemplo de imagen" style="border-radius:12px"&gt;</textarea>
                        </div>
                        <button class="btn-primary" id="renderMediaBtn">Renderizar</button>
                        <div class="output-area" id="mediaOutput"></div>
                    </div>

                    <div class="tip-box">
                        <p class="box-title">🚀 Cómo probar multimedia</p>
                        <p>Para ver imágenes o videos locales, asegúrate de que el archivo (ej: <code>gato.jpg</code>) esté en la <strong>misma carpeta</strong> que tu <code>index.html</code>. Si usas una URL de internet, solo necesitas conexión.</p>
                    </div>
                `,
                initScript: () => {
                    const btn = document.getElementById('renderMediaBtn');
                    const input = document.getElementById('mediaInput');
                    const output = document.getElementById('mediaOutput');
                    if (btn && input && output) {
                        btn.onclick = () => {
                            output.innerHTML = input.value;
                            output.classList.add('success-anim');
                            setTimeout(() => output.classList.remove('success-anim'), 500);
                        };
                    }
                }
            },
            {
                id: "html_forms",
                shortTitle: "Formularios y Tablas",
                title: "Tablas de Datos y Captura de Inputs",
                guidedExercise: `
                    <h4>Ejercicio: Creando un formulario de contacto</h4>
                    <p>Vamos a estructurar un pequeño formulario para pedir datos al usuario.</p>
                    <ol>
                        <li>En tu documento HTML, abre la etiqueta <code>&lt;form&gt;</code>.</li>
                        <li>Añade un campo de texto: <code>&lt;label for="nombre"&gt;Nombre:&lt;/label&gt;</code> y luego <code>&lt;input type="text" id="nombre" required&gt;</code>.</li>
                        <li>Añade un campo de email: <code>&lt;label for="email"&gt;Correo:&lt;/label&gt;</code> y luego <code>&lt;input type="email" id="email" required&gt;</code>.</li>
                        <li>Termina con un botón de envío: <code>&lt;button type="submit"&gt;Enviar&lt;/button&gt;</code>.</li>
                    </ol>
                    <p><strong>Reto:</strong> Observa qué sucede si intentas interactuar con el botón enviar sin rellenar el campo de email (gracias al atributo <code>required</code> nativo).</p>
                `,
                content: `
                    <h2>Tablas Estructuradas</h2>
                    <p>Las tablas muestran datos tabulares complejos usando cabeceras (<code>&lt;thead&gt;</code>) y cuerpos (<code>&lt;tbody&gt;</code>).</p>
                    <pre><code>&lt;table border="1"&gt;
    &lt;thead&gt;
        &lt;tr&gt;&lt;th&gt;Atributo&lt;/th&gt;&lt;th&gt;Propósito&lt;/th&gt;&lt;/tr&gt;
    &lt;/thead&gt;
    &lt;tbody&gt;
        &lt;tr&gt;&lt;td&gt;lang="es"&lt;/td&gt;&lt;td&gt;Define el idioma principal&lt;/td&gt;&lt;/tr&gt;
    &lt;/tbody&gt;
&lt;/table&gt;</code></pre>

                    <h2>Formularios de Usuario</h2>
                    <p>Los formularios (<code>&lt;form&gt;</code>) son la principal vía de interacción de datos. Soportan validación nativa (required, min, max, type="email").</p>
                    <pre><code>&lt;form action="/procesar.php" method="POST"&gt;
    &lt;label for="email"&gt;Correo:&lt;/label&gt;
    &lt;input type="email" id="email" required placeholder="tu@email.com"&gt;
    
    &lt;label for="edad"&gt;Edad:&lt;/label&gt;
    &lt;input type="number" id="edad" min="18" max="99"&gt;
    
    &lt;button type="submit"&gt;Enviar Registro&lt;/button&gt;
&lt;/form&gt;</code></pre>

                    <div class="tip-box">
                        <p class="box-title">🚀 Prueba tu formulario</p>
                        <ol>
                            <li>Pega el código del formulario en tu HTML.</li>
                            <li>Ábrelo en el navegador.</li>
                            <li>Intenta dar clic en "Enviar" sin escribir nada. Verás la validación nativa de HTML en acción.</li>
                        </ol>
                    </div>
                `
            },
            {
                id: "html_a11y",
                shortTitle: "Accesibilidad (A11Y)",
                title: "HTML Accesible: Diseñar para Todos",
                guidedExercise: `
                    <h4>Ejercicio: Haciendo tu web accesible</h4>
                    <p>Vamos a mejorar la accesibilidad de nuestro código pensando en lectores de pantalla.</p>
                    <ol>
                        <li>Añade una imagen a tu web usando: <code>&lt;img src="https://picsum.photos/200"&gt;</code>.</li>
                        <li>¡Esto es un error de accesibilidad! Agrega el atributo <code>alt</code> para describirla: <code>alt="Una imagen aleatoria decorativa"</code>.</li>
                        <li>Crea un botón que solo tenga un icono visual (como una lupa 🔍), pero hazlo accesible con ARIA: <code>&lt;button aria-label="Buscar en la página"&gt;🔍&lt;/button&gt;</code>.</li>
                    </ol>
                    <p><strong>Nota:</strong> Los lectores de pantalla leerán "Buscar en la página" en vez de tratar de descifrar el ícono, mejorando inmensamente la UX auditiva.</p>
                `,
                content: `
                    <div class="summary-box">
                        <h4>En esta lección aprenderás</h4>
                        <ul>
                            <li>Qué es la Accesibilidad Web (A11Y) y por qué es obligatoria.</li>
                            <li>Cómo usan la web personas con discapacidades visuales (lectores de pantalla).</li>
                            <li>Atributos ARIA: <code>role</code>, <code>aria-label</code>, <code>aria-hidden</code>, y más.</li>
                            <li>Navegación por teclado y el atributo <code>tabindex</code>.</li>
                        </ul>
                        <div class="lesson-meta">
                            <span class="difficulty-badge beginner">Básico</span>
                            <span>⏱ 15 min</span>
                        </div>
                    </div>

                    <h2>¿Por qué importa la Accesibilidad?</h2>
                    <p>Más del <strong>15% de la población mundial</strong> vive con algún tipo de discapacidad. La accesibilidad web (abreviada <strong>A11Y</strong>, porque hay 11 letras entre la A y la Y de "Accessibility") garantiza que todas las personas puedan usar tu web.</p>

                    <div class="info-box">
                        <p class="box-title">💡 Dato Legal</p>
                        <p>En muchos países (incluyendo Colombia con la <strong>Ley 1618 de 2013</strong> y la Norma <strong>NTC 5854</strong>), las instituciones públicas y empresas de servicios están <strong>legalmente obligadas</strong> a tener sitios web accesibles siguiendo los estándares WCAG.</p>
                    </div>

                    <h2>Cómo navegan los usuarios con discapacidad visual</h2>
                    <p>Usan programas llamados <strong>Lectores de Pantalla</strong> (Screen Readers) como <a href="https://www.nvaccess.org/" target="_blank" rel="noopener">NVDA</a> o VoiceOver que leen el contenido en voz alta. Estos programas dependen del HTML semántico para entender la estructura de la página.</p>

                    <div class="analogy-box">
                        <p class="box-title">Analogía: La Radio vs La TV</p>
                        <p>Un lector de pantalla escucha tu HTML como si fuera radio: solo el texto y la semántica importan. Si tu página es como un cuadro artístico lleno de imágenes sin <code>alt</code> y botones sin etiquetas, para el lector de pantalla es como escuchar silencio.</p>
                    </div>

                    <h2>El texto alternativo: alt en imágenes</h2>
                    <p>El atributo <code>alt</code> describe el contenido de una imagen para quien no puede verla. No es opcional si la imagen transmite información.</p>
                    <pre><code>&lt;!-- MAL: Sin descripción --&gt;
&lt;img src="grafico-ventas.png"&gt;

&lt;!-- BIEN: Describe el contenido relevante --&gt;
&lt;img src="grafico-ventas.png" alt="Gráfico de barras: ventas de Q1 2024 aumentaron 35% vs Q4 2023"&gt;

&lt;!-- Imagen decorativa sin contenido semántico: alt vacío --&gt;
&lt;img src="patron-fondo.png" alt=""&gt;</code></pre>

                    <h2>Atributos ARIA</h2>
                    <p>ARIA (<strong>Accessible Rich Internet Applications</strong>) es un conjunto de atributos que añaden información semántica adicional a los elementos HTML, especialmente para componentes JavaScript interactivos.</p>

                    <h3>role: Definir el propósito del elemento</h3>
                    <p>Cuando usas un <code>&lt;div&gt;</code> como botón (aunque no deberías), debes indicarle al lector de pantalla que es un botón:</p>
                    <pre><code>&lt;!-- MAL: Un div como botón, el lector no sabe que es clickeable --&gt;
&lt;div class="btn" onclick="enviar()"&gt;Enviar&lt;/div&gt;

&lt;!-- MEJOR: Usar el elemento semántico correcto siempre que sea posible --&gt;
&lt;button onclick="enviar()"&gt;Enviar&lt;/button&gt;

&lt;!-- Con ARIA si no hay más remedio --&gt;
&lt;div class="btn" role="button" tabindex="0" onclick="enviar()"&gt;Enviar&lt;/div&gt;</code></pre>

                    <h3>aria-label: Etiqueta invisible para lectores</h3>
                    <p>Para botones de icono (como un botón de búsqueda con solo una lupa), <code>aria-label</code> proporciona un nombre legible por el lector de pantalla sin mostrar texto visible en pantalla.</p>
                    <pre><code>&lt;!-- Sin accesibilidad: el lector solo dice "botón" --&gt;
&lt;button&gt;🔍&lt;/button&gt;

&lt;!-- Con accesibilidad: el lector dice "botón Buscar en el catálogo" --&gt;
&lt;button aria-label="Buscar en el catálogo"&gt;🔍&lt;/button&gt;

&lt;!-- En iconos inline de SVG --&gt;
&lt;svg aria-hidden="true" focusable="false"&gt;...&lt;/svg&gt;
&lt;span class="sr-only"&gt;Cerrar menú&lt;/span&gt;</code></pre>

                    <h3>aria-hidden: Ocultar del árbol de accesibilidad</h3>
                    <p>Elementos puramente decorativos (iconos, separadores) deben ser ignorados por el lector de pantalla.</p>
                    <pre><code>&lt;!-- El ícono es solo decorativo, el texto ya lo describe --&gt;
&lt;span aria-hidden="true"&gt;★&lt;/span&gt; Favorito

&lt;!-- Modales ocultos no deben ser leíbles --&gt;
&lt;div id="modal" aria-hidden="true"&gt;...&lt;/div&gt;</code></pre>

                    <h3>Estados dinámicos: aria-expanded y aria-live</h3>
                    <pre><code>&lt;!-- Un menú desplegable --&gt;
&lt;button aria-expanded="false" aria-controls="submenu"&gt;Productos&lt;/button&gt;
&lt;ul id="submenu" hidden&gt;...&lt;/ul&gt;

&lt;!-- Al abrir, JS actualiza el atributo --&gt;
btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', !expanded);
    submenu.hidden = expanded;
});

&lt;!-- Para notificaciones dinámicas que deben anunciarse --&gt;
&lt;div aria-live="polite" id="notificacion"&gt;&lt;/div&gt;
&lt;!-- Cuando agregues texto aquí, el lector lo leerá en voz alta --&gt;</code></pre>

                    <h2>Navegación por teclado y tabindex</h2>
                    <p>Muchos usuarios no pueden usar ratón. Toda la interfaz debe ser navegable solo con el teclado (Tab, Shift+Tab, Enter, Flechas). La propiedad <code>tabindex</code> controla el orden y la accesibilidad con Tab.</p>
                    <pre><code>&lt;!-- tabindex="0" incluye el elemento en el flujo normal de Tab --&gt;
&lt;div role="button" tabindex="0"&gt;Clickeable con teclado&lt;/div&gt;

&lt;!-- tabindex="-1" permite el foco por JS pero no con Tab manual --&gt;
&lt;!-- Útil para dar foco programáticamente a modales --&gt;
&lt;dialog tabindex="-1"&gt;...&lt;/dialog&gt;

&lt;!-- EVITAR tabindex positivos (1, 2, 3...) rompen el orden natural --&gt;</code></pre>

                    <div class="tip-box">
                        <p class="box-title">💡 Regla de Oro A11Y</p>
                        <p>Si usas el elemento HTML correcto (<code>&lt;button&gt;</code> para botones, <code>&lt;nav&gt;</code> para navegación, <code>&lt;h1&gt;-&lt;h6&gt;</code> para títulos), obtienes accesibilidad básica <strong>gratis</strong>. Los atributos ARIA solo son necesarios cuando JavaScript crea interacciones complejas que el HTML estático no puede describir.</p>
                    </div>

                    <div class="quiz-container" id="quizContainer"></div>
                `,
                quiz: [
                    {
                        question: "Una imagen de un gráfico de ventas trimestral, ¿qué valor debe tener su atributo alt?",
                        options: [
                            "alt='imagen' — suficiente para identificarla",
                            "alt='' — las imágenes estadísticas no necesitan descripción",
                            "Una descripción del contenido informativo del gráfico (tendencias, datos clave)",
                            "El nombre del archivo: alt='grafico-q1.png'"
                        ],
                        correct: 2,
                        explanation: "El alt debe transmitir la misma información que la imagen. Para una imagen informativa como un gráfico, eso significa describir los datos relevantes (ej: 'Gráfico de barras: ventas aumentaron 35% en Q1'). Un alt='imagen' o el nombre del archivo no aporta ningún contexto."
                    },
                    {
                        question: "Un botón solo muestra un ícono de corazón (♥) sin texto. ¿Cómo lo haces accesible?",
                        options: [
                            "No se puede, los íconos nunca son accesibles",
                            "Añadiendo aria-label='Agregar a favoritos' al botón",
                            "Añadiendo title='Favoritos' al botón",
                            "Usando un div con role='icon' en lugar de button"
                        ],
                        correct: 1,
                        explanation: "aria-label proporciona un nombre accesible que los lectores de pantalla leerán en lugar del contenido visible. El atributo title puede ayudar como tooltip visual, pero no es igualmente confiable entre lectores de pantalla."
                    },
                    {
                        question: "¿Cuándo debes usar tabindex='0' en un elemento?",
                        options: [
                            "Cuando quieres que el elemento sea el primero en recibir foco con Tab",
                            "Para excluir un elemento de la navegación por teclado",
                            "Para añadir un elemento no interactivo (como un div) al flujo de navegación por teclado",
                            "Es el valor por defecto de todos los elementos"
                        ],
                        correct: 2,
                        explanation: "tabindex='0' incluye el elemento en el orden natural de tabulación del documento. Se usa cuando un elemento que normalmente no es interactivo (div, span) necesita recibir foco por teclado, por ejemplo al asignarle role='button' o role='tab'."
                    }
                ]
            },
            {
                id: "html_native_apis",
                shortTitle: "Nuevas APIs: Dialog y Popover",
                title: "Nuevas APIs HTML Nativas",
                guidedExercise: `
                    <h4>Ejercicio: Modal Nativo sin JavaScript complicado</h4>
                    <p>Crea un pop-up 100% funcional nativo de HTML5.</p>
                    <ol>
                        <li>En tu HTML, crea un botón para abrir el modal: <code>&lt;button onclick="document.getElementById('miModal').showModal()"&gt;Abrir Modal&lt;/button&gt;</code>.</li>
                        <li>Debajo, declara la etiqueta especial: <code>&lt;dialog id="miModal"&gt;</code>.</li>
                        <li>Agrega contenido adentro: un título <code>&lt;h3&gt;</code> y un <code>&lt;p&gt;</code>.</li>
                        <li>Agrega el botón de cerrar nativo usando un formulario: <code>&lt;form method="dialog"&gt;&lt;button&gt;Cerrar&lt;/button&gt;&lt;/form&gt;</code> y cierra el <code>&lt;/dialog&gt;</code>.</li>
                    </ol>
                    <p><strong>Resultado:</strong> Haz clic en el botón abrir. Obtendrás un modal perfectamente centrado que bloquea el fondo (backdrop) automáticamente.</p>
                `,
                content: `
                    <h2>Poder sin JavaScript de Terceros</h2>
                    <p>Históricamente crear modales, tooltips o popups requería mucha codificación JavaScript o usar librerías externas pesadas. HTML5 moderno ha solucionado esto introduciendo etiquetas y atributos nativos muy potentes.</p>
                    
                    <h3>El elemento &lt;dialog&gt;</h3>
                    <p>Es la forma nativa de crear cuadros de diálogo o ventanas modales. Soporta estilos de capa superior, oscurecimiento de fondo (backdrop) y encierra el teclado automáticamente para accesibilidad (Focus Trap).</p>
                    <div class="exercise-box">
                        <button class="btn-primary" onclick="document.getElementById('demo-dialog').showModal()">Abrir Modal Nativo</button>
                        <br><br>
                        <dialog id="demo-dialog" style="padding: 20px; border-radius: 8px; border: none; box-shadow: 0 4px 15px rgba(0,0,0,0.2);">
                            <h3 style="margin-top:0">¡Hola! Soy un &lt;dialog&gt;</h3>
                            <p>Esta ventana es 100% nativa. El fondo oscuro lo da el pseudo-elemento <code>::backdrop</code>.</p>
                            <form method="dialog">
                                <button class="btn-primary" style="background:#e11d48">Cerrar</button>
                            </form>
                        </dialog>
                        
                        <pre><code>&lt;dialog id="mi-modal"&gt;
    &lt;h3&gt;Título&lt;/h3&gt;
    &lt;p&gt;Contenido...&lt;/p&gt;
    &lt;!-- Este formulario cierra el dialog automáticamente sin JS explicito --&gt;
    &lt;form method="dialog"&gt;
        &lt;button&gt;Cerrar&lt;/button&gt;
    &lt;/form&gt;
&lt;/dialog&gt;

&lt;!-- JS solo para abrir --&gt;
&lt;button onclick="document.getElementById('mi-modal').showModal()"&gt;Abrir&lt;/button&gt;</code></pre>
                    </div>

                    <h3>La API Popover</h3>
                    <p>Similar al dialog, pero no es modal (no bloquea el resto de la interfaz). Es ideal para menús desplegables o tooltips. Todo el control se hace declarativamente desde el HTML.</p>
                    <div class="exercise-box">
                        <button class="btn-primary" popovertarget="demo-popover">Desplegar Menú Popover</button>
                        <br><br>
                        <div id="demo-popover" popover style="padding:15px; border-radius:8px; border: 1px solid #ccc; background: white; margin-top:5px; box-shadow: 0 4px 10px rgba(0,0,0,0.1);">
                            <p style="margin:0 0 10px; font-weight:bold; color:black;">Opciones Rápidas:</p>
                            <ul style="margin:0; padding-left:20px; color:black;">
                                <li>Configuración</li>
                                <li>Perfil</li>
                                <li>Salir</li>
                            </ul>
                        </div>
                        <p style="font-size: 0.9em; margin-top:20px; color: var(--text-secondary);"><em>Curiosidad: Intenta hacer clic fuera del menú, o presiona "ESC". Se cierra solo por su comportamiento intrínseco "light-dismiss". No requiere JS.</em></p>
                    </div>
                `
            }
        ]
    },
    {
        category: "Módulo 2: CSS Profundo",
        items: [
            {
                id: "css_basic",
                shortTitle: "Selectores y Modelo de Caja",
                title: "Dominando la Apariencia Web",
                guidedExercise: `
                    <ol>
                        <li>Crea un archivo <code>style.css</code> y pon <code>&lt;link rel="stylesheet" href="style.css"&gt;</code> en el <code>&lt;head&gt;</code> de tu HTML.</li>
                        <li>En tu HTML, crea un elemento: <code>&lt;div class="caja"&gt;Soy una caja&lt;/div&gt;</code>.</li>
                        <li>En tu CSS, dale forma: <code>.caja { width: 200px; height: 200px; background: cyan; margin: 20px; }</code>.</li>
                        <li>Ahota aplícale padding: <code>padding: 40px;</code>. Observa que la caja ¡se hace gigantesca!</li>
                        <li>Arréglalo agregando: <code>box-sizing: border-box;</code>. La caja vuelve a medir matemáticamente 200x200px incluyendo el padding interno.</li>
                    </ol>
                `,
                content: `
                    <h2>Cómo funciona CSS</h2>
                    <p>En CSS existen reglas compuestas de un Selector, Propiedades y Valores. Se leen en "Cascada" (lo de abajo sobreescribe lo de arriba) según la "Especificidad".</p>
                    
                    <h3>El Box Model (Modelo de Caja)</h3>
                    <p>Todo en CSS es un rectángulo compuesto por: <strong>Margin</strong> (distancia exterior), <strong>Border</strong> (línea del elemento), <strong>Padding</strong> (espacio interior) y <strong>Content</strong> (Area central).</p>
                    
                    <pre><code>.caja {
    width: 200px;
    padding: 20px;
    border: 2px solid green;
    margin: 10px auto;
    /* Box-Sizing hace que padding y border NO aumenten el ancho total de 200px */
    box-sizing: border-box; 
}</code></pre>

                    <div class="tip-box">
                        <p class="box-title">🚀 Cómo probar CSS</p>
                        <ol>
                            <li>Crea <code>index.html</code> y <code>style.css</code> en la misma carpeta.</li>
                            <li>En el <code>&lt;head&gt;</code> del HTML agrega: <code>&lt;link rel="stylesheet" href="style.css"&gt;</code>.</li>
                            <li>Escribe el código HTML y CSS correspondientes.</li>
                            <li>Guarda ambos archivos y refresca el navegador.</li>
                        </ol>
                    </div>
                `
            },
            {
                id: "css_flex",
                shortTitle: "Flexbox: Ejes Flexibles",
                title: "Manejo de Ejes con Flexbox",
                guidedExercise: `
                    <h4>Ejercicio: Alineando con Flexbox</h4>
                    <p>Crea un menú de navegación horizontal de forma moderna.</p>
                    <ol>
                        <li>Añade a tu HTML: <code>&lt;nav class="menu"&gt;&lt;a&gt;Inicio&lt;/a&gt;&lt;a&gt;Cursos&lt;/a&gt;&lt;a&gt;Login&lt;/a&gt;&lt;/nav&gt;</code>.</li>
                        <li>En CSS, convierte el nav en contenedor flex: <code>.menu { display: flex; }</code>.</li>
                        <li>Distribuye los ítems a los extremos: <code>justify-content: space-between;</code>.</li>
                        <li>Alinea verticalmente al centro (útil si el nav tiene altura): <code>align-items: center;</code>.</li>
                        <li>(Opcional) Agrupa los primeros elementos en un div, y deja el Login fuera para un layout clásico.</li>
                    </ol>
                    <p><strong>Resultado:</strong> Elementos perfectamente alineados sin usar flotados (float) antiguos ni márgenes matemáticos.</p>
                `,
                content: `
                    <h2>Alineación Perfecta</h2>
                    <p>Aplica <code>display: flex;</code> a un contenedor padre, y sus hijos directos se ordenarán mágicamente.</p>
                    <ul>
                        <li><code>flex-direction</code>: ¿Orden horizontal (row) o vertical (column)?</li>
                        <li><code>justify-content</code>: Alineación en el Eje Principal. Ej: <code>center</code>, <code>space-between</code>.</li>
                        <li><code>align-items</code>: Alineación en el Eje Secundario (Cruzado). Ej: <code>center</code>, <code>stretch</code>.</li>
                        <li><code>gap</code>: Añade separación entre elementos sin usar márgenes en cada uno.</li>
                    </ul>

                    <div class="exercise-box">
                        <h3>Prueba Flexbox</h3>
                        <div class="input-group">
                            <textarea id="flexInputA" rows="4">.padre-flex {
    display: flex;
    justify-content: space-evenly;
    align-items: center;
}</textarea>
                        </div>
                        <button class="btn-primary" id="renderFlexBtnA">Aplicar</button>
                        
                        <div class="output-area">
                            <style id="flexStylesA"></style>
                            <div class="padre-flex" style="background: rgba(0,0,0,0.5); border: 1px dashed var(--accent-primary); height: 120px;">
                                <div style="background:var(--accent-primary); width:40px; height:40px; color:white; text-align:center; line-height:40px">1</div>
                                <div style="background:var(--accent-secondary); width:50px; height:80px; color:white; text-align:center; line-height:80px">2</div>
                                <div style="background:#22c55e; width:40px; height:40px; color:white; text-align:center; line-height:40px">3</div>
                            </div>
                        </div>
                    </div>

                    <div class="quiz-container" id="quizContainer"></div>
                `,
                initScript: () => {
                    const btn = document.getElementById('renderFlexBtnA');
                    const input = document.getElementById('flexInputA');
                    const styles = document.getElementById('flexStylesA');

                    if (btn && input && styles) {
                        btn.onclick = () => styles.innerHTML = input.value;
                    }
                },
                quiz: [
                    {
                        question: "¿Sobre qué elemento se aplica 'display: flex' para activar Flexbox?",
                        options: [
                            "Sobre todos los elementos hijos que quieres alinear",
                            "Sobre el contenedor padre (el elemento que contiene los hijos)",
                            "Sobre el elemento <body> para activarlo globalmente",
                            "Sobre el primer hijo del contenedor"
                        ],
                        correct: 1,
                        explanation: "display: flex se aplica al PADRE (contenedor). Esto convierte a todos sus hijos directos en 'flex items' que seguirán las reglas de Flexbox. Los nietos no se ven afectados directamente."
                    },
                    {
                        question: "Tienes un nav con display: flex y quieres que los enlaces estén distribuidos con espacio igual entre ellos (no en los extremos). ¿Qué propiedad usas?",
                        options: [
                            "align-items: space-between",
                            "justify-content: space-around",
                            "justify-content: space-between",
                            "flex-direction: space-between"
                        ],
                        correct: 2,
                        explanation: "justify-content controla la distribución en el eje principal (horizontal por defecto). 'space-between' pone el primer elemento al inicio, el último al final, y distribuye el espacio restante equitativamente ENTRE los demás. 'space-around' añade espacio también en los extremos."
                    },
                    {
                        question: "¿Cuál es la diferencia entre justify-content y align-items en Flexbox?",
                        options: [
                            "justify-content es para texto, align-items es para elementos de bloque",
                            "justify-content alinea en el eje principal (horizontal), align-items en el eje cruzado (vertical)",
                            "Son lo mismo pero justify-content tiene más opciones",
                            "justify-content afecta a los hijos, align-items afecta al contenedor"
                        ],
                        correct: 1,
                        explanation: "justify-content controla la alineación en el eje principal (que por defecto es horizontal/fila). align-items controla el eje cruzado (perpendicular, por defecto vertical). Si cambias flex-direction: column, los ejes se invierten."
                    }
                ]
            },
            {
                id: "css_grid",
                shortTitle: "Grid & Responsive Layout",
                title: "CSS Grid y Media Queries",
                guidedExercise: `
                    <h4>Ejercicio: Tu primer Dashboard con Grid</h4>
                    <p>Vamos a maquetar una estructura básica de aplicación web robusta.</p>
                    <ol>
                        <li>Añade a tu HTML: <code>&lt;div class="grid-app"&gt;&lt;header&gt;Head&lt;/header&gt;&lt;aside&gt;Menu&lt;/aside&gt;&lt;main&gt;Contenido&lt;/main&gt;&lt;/div&gt;</code>.</li>
                        <li>En CSS, activa el superpoder: <code>.grid-app { display: grid; height: 100vh; }</code>.</li>
                        <li>Define las dimensiones: <code>grid-template-columns: 250px 1fr; grid-template-rows: 60px 1fr;</code>.</li>
                        <li>Haz que el header cruce ambas columnas en la primera fila: <code>header { grid-column: 1 / -1; }</code>.</li>
                    </ol>
                    <p><strong>Resultado:</strong> Un layout estructural perfecto de 2 columnas con cabecera superior global, logrado con apenas unas líneas de código.</p>
                `,
                content: `
                    <h2>CSS Grid: Layout Bidimensional</h2>
                    <p>Mientras Flexbox es ideal para 1 sola dimensión (una fila O una columna), <strong>Grid</strong> te permite crear plantillas en filas Y columnas (2 dimensiones).</p>
                    <pre><code>.grilla {
    display: grid;
    /* 3 columnas: 1 flexible, 1 de 200px exactos y 1 flexible */
    grid-template-columns: 1fr 200px 1fr;
    /* 2 filas de 100px */
    grid-template-rows: 100px 100px;
    gap: 15px;
}</code></pre>

                    <h2>Responsive Design (Diseño Adaptativo)</h2>
                    <p>Usamos <code>@media</code> queries para cambiar el CSS dependiendo del ancho de la pantalla (p. ej. en móviles).</p>
                    <pre><code>/* Pantallas pequeñas (menores a 768px de ancho) */
@media (max-width: 768px) {
    .grilla {
        grid-template-columns: 1fr; /* 1 sola columna en móviles */
    }
}</code></pre>
                `
            },
            {
                id: "css_position",
                shortTitle: "Posicionamiento y Z-Index",
                title: "CSS Posicionamiento: Controla el Espacio",
                guidedExercise: `
                    <h4>Ejercicio: El clásico botón flotante de Chat</h4>
                    <p>Crucemos los conceptos de Z-index y Fixed position.</p>
                    <ol>
                        <li>En tu HTML, justo antes de cerrar el <code>&lt;/body&gt;</code>: <code>&lt;button class="btn-chat"&gt;💬&lt;/button&gt;</code>.</li>
                        <li>En tu CSS, sácalo del flujo de la página: <code>.btn-chat { position: fixed; }</code>.</li>
                        <li>Anclalo visualmente a la esquina inferior derecha: <code>bottom: 20px; right: 20px;</code>.</li>
                        <li>Hazlo circular y bonito: <code>width: 50px; height: 50px; border-radius: 50%; background: blue; color: white; align-items: center; justify-content: center; display: flex;</code>.</li>
                        <li>Asegúrate de que no quede oculto detrás de otras cajas: <code>z-index: 999;</code>.</li>
                    </ol>
                    <p><strong>Reto:</strong> Haz scroll intensamente en tu página. El botón debe perseguirte siempre pegado a la pantalla.</p>
                `,
                content: `
                    <div class="summary-box">
                        <h4>En esta lección aprenderás</h4>
                        <ul>
                            <li>Cómo funciona la propiedad <code>position</code> y sus 5 valores.</li>
                            <li>Cuándo usar <code>relative</code>, <code>absolute</code>, <code>fixed</code> o <code>sticky</code>.</li>
                            <li>Qué es el <code>z-index</code> y cómo controlar el apilamiento visual.</li>
                        </ul>
                        <div class="lesson-meta">
                            <span class="difficulty-badge beginner">Básico</span>
                            <span>⏱ 15 min</span>
                        </div>
                    </div>

                    <h2>El flujo normal del documento</h2>
                    <p>Por defecto, todos los elementos siguen el <strong>flujo normal</strong>: se colocan uno tras otro de arriba a abajo. La propiedad <code>position</code> rompe o modifica ese flujo.</p>

                    <h3>position: static (por defecto)</h3>
                    <p>Es el valor predeterminado de todos los elementos. El elemento sigue el flujo normal. Las propiedades <code>top</code>, <code>left</code>, <code>right</code>, <code>bottom</code> <strong>no tienen efecto</strong>.</p>

                    <h3>position: relative</h3>
                    <p>El elemento se desplaza <strong>relativo a su propia posición original</strong>. El espacio que ocupaba originalmente en el flujo <strong>se mantiene reservado</strong> (no lo ocupan otros elementos).</p>
                    <pre><code>.caja-relativa {
    position: relative;
    top: 20px;  /* Se mueve 20px hacia abajo desde donde estaría */
    left: 30px; /* Se mueve 30px a la derecha */
}</code></pre>

                    <div class="analogy-box">
                        <p class="box-title">Analogía</p>
                        <p>Imagina que eres un estudiante sentado en clase. Con <code>position: relative</code>, te inclinas un poco hacia adelante en tu silla, pero tu silla sigue ocupando el mismo espacio en el aula. Nadie puede sentarse en "tu lugar original".</p>
                    </div>

                    <h3>position: absolute</h3>
                    <p>El elemento <strong>sale completamente del flujo normal</strong> (como si desapareciera del "papel"). Se posiciona relativo al <strong>ancestro más cercano que tenga <code>position</code> diferente a <code>static</code></strong>. Si no hay ninguno, se posiciona relativo al <code>&lt;html&gt;</code>.</p>

                    <div class="warning-box">
                        <p class="box-title">⚠ Patrón clave</p>
                        <p>Para usar <code>position: absolute</code> correctamente, el padre contenedor <strong>casi siempre debe tener <code>position: relative</code></strong>. Esto crea un contexto de posicionamiento.</p>
                    </div>

                    <pre><code>/* El padre se convierte en el "universo de referencia" */
.tarjeta {
    position: relative; /* Contexto de posicionamiento */
    width: 300px;
    height: 200px;
}

/* La etiqueta se ancla a una esquina de la tarjeta, no de la pantalla */
.etiqueta-nueva {
    position: absolute;
    top: 10px;
    right: 10px;
    background: #ef4444;
    color: white;
    padding: 4px 8px;
    border-radius: 4px;
}</code></pre>

                    <h3>position: fixed</h3>
                    <p>El elemento se fija relativo a la <strong>ventana del navegador</strong> (viewport). <strong>No se mueve al hacer scroll</strong>. Es el truco detrás de los headers pegajosos, botones de chat flotantes y barras de navegación que siempre se ven.</p>
                    <pre><code>.header-flotante {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%; /* Ocupa todo el ancho */
    z-index: 1000; /* Siempre encima de otros elementos */
    background: white;
}</code></pre>

                    <h3>position: sticky</h3>
                    <p>Es el más moderno. Funciona como <code>relative</code> <strong>hasta que el usuario hace scroll y el elemento llega al umbral definido</strong>, momento en que se comporta como <code>fixed</code>. El encabezado de las tablas largas o los menús de secciones usan esto.</p>
                    <pre><code>.seccion-titulo {
    position: sticky;
    top: 72px; /* Se "pega" a 72px del tope al hacer scroll */
    background: var(--bg-secondary);
    z-index: 10;
    padding: 0.5rem 0;
}</code></pre>

                    <h2>Z-Index: El eje de profundidad</h2>
                    <p>Cuando los elementos se superponen, el <code>z-index</code> determina cuál queda encima. Solo funciona en elementos con <code>position</code> distinta a <code>static</code>.</p>

                    <div class="info-box">
                        <p class="box-title">💡 Concepto Clave</p>
                        <p>Piensa en el z-index como "capas" (como en Photoshop o Figma). Un número mayor = más encima visualmente. Los valores pueden ser negativos para enviar elementos al "fondo".</p>
                    </div>

                    <pre><code>.modal-overlay {
    position: fixed;
    z-index: 9000; /* Capa muy alta: cubre casi todo */
}

.modal-box {
    position: fixed;
    z-index: 9001; /* Encima del overlay */
}

.header {
    position: sticky;
    z-index: 100; /* Más abajo que el modal, pero encima del contenido */
}</code></pre>

                    <h2>Tabla resumen</h2>
                    <table style="width:100%; border-collapse: collapse; font-size:0.9rem; margin: 1.5rem 0;">
                        <thead>
                            <tr style="background: rgba(139,92,246,0.15); color: var(--text-primary);">
                                <th style="padding:10px; text-align:left; border: 1px solid rgba(255,255,255,0.1);">Valor</th>
                                <th style="padding:10px; text-align:left; border: 1px solid rgba(255,255,255,0.1);">¿Sale del flujo?</th>
                                <th style="padding:10px; text-align:left; border: 1px solid rgba(255,255,255,0.1);">Referencia de posición</th>
                                <th style="padding:10px; text-align:left; border: 1px solid rgba(255,255,255,0.1);">Caso de uso típico</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
                                <td style="padding:10px; border: 1px solid rgba(255,255,255,0.07); color: var(--color-tip); font-family: var(--font-mono);">static</td>
                                <td style="padding:10px; border: 1px solid rgba(255,255,255,0.07);">No</td>
                                <td style="padding:10px; border: 1px solid rgba(255,255,255,0.07);">Flujo normal</td>
                                <td style="padding:10px; border: 1px solid rgba(255,255,255,0.07);">Todo por defecto</td>
                            </tr>
                            <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
                                <td style="padding:10px; border: 1px solid rgba(255,255,255,0.07); color: var(--color-info); font-family: var(--font-mono);">relative</td>
                                <td style="padding:10px; border: 1px solid rgba(255,255,255,0.07);">No (reserva espacio)</td>
                                <td style="padding:10px; border: 1px solid rgba(255,255,255,0.07);">Su propia posición</td>
                                <td style="padding:10px; border: 1px solid rgba(255,255,255,0.07);">Contexto para absolute</td>
                            </tr>
                            <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
                                <td style="padding:10px; border: 1px solid rgba(255,255,255,0.07); color: var(--color-warning); font-family: var(--font-mono);">absolute</td>
                                <td style="padding:10px; border: 1px solid rgba(255,255,255,0.07);">Sí</td>
                                <td style="padding:10px; border: 1px solid rgba(255,255,255,0.07);">Ancestro posicionado</td>
                                <td style="padding:10px; border: 1px solid rgba(255,255,255,0.07);">Badges, tooltips, overlays</td>
                            </tr>
                            <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
                                <td style="padding:10px; border: 1px solid rgba(255,255,255,0.07); color: var(--color-error); font-family: var(--font-mono);">fixed</td>
                                <td style="padding:10px; border: 1px solid rgba(255,255,255,0.07);">Sí</td>
                                <td style="padding:10px; border: 1px solid rgba(255,255,255,0.07);">Viewport</td>
                                <td style="padding:10px; border: 1px solid rgba(255,255,255,0.07);">Headers, modales, FABs</td>
                            </tr>
                            <tr>
                                <td style="padding:10px; border: 1px solid rgba(255,255,255,0.07); color: var(--accent-primary); font-family: var(--font-mono);">sticky</td>
                                <td style="padding:10px; border: 1px solid rgba(255,255,255,0.07);">No (hasta scroll)</td>
                                <td style="padding:10px; border: 1px solid rgba(255,255,255,0.07);">Relativo → Viewport</td>
                                <td style="padding:10px; border: 1px solid rgba(255,255,255,0.07);">Tablas, nav por sección</td>
                            </tr>
                        </tbody>
                    </table>

                    <div class="quiz-container" id="quizContainer"></div>
                `,
                quiz: [
                    {
                        question: "Quieres colocar una etiqueta '¡Nuevo!' en la esquina superior derecha de una tarjeta de producto. ¿Qué combinación de CSS es la correcta?",
                        options: [
                            "La tarjeta con position: relative y la etiqueta con position: absolute",
                            "Ambos elementos con position: fixed",
                            "La tarjeta con display: flex y la etiqueta con position: sticky",
                            "La etiqueta con position: absolute y sin modificar el padre"
                        ],
                        correct: 0,
                        explanation: "El patrón clásico es: padre con position: relative (crea el contexto de posicionamiento) + hijo con position: absolute (se ancla a ese contexto, no al viewport)."
                    },
                    {
                        question: "Un menú de navegación debe siempre estar visible en la parte superior de la pantalla, incluso al hacer scroll. ¿Qué valor de position debes usar?",
                        options: [
                            "position: relative",
                            "position: absolute",
                            "position: fixed",
                            "position: sticky"
                        ],
                        correct: 2,
                        explanation: "position: fixed ancla el elemento al viewport (ventana del navegador), no al documento. El elemento no se mueve con el scroll, lo que lo hace ideal para headers permanentes."
                    },
                    {
                        question: "¿En qué caso el z-index NO tiene ningún efecto?",
                        options: [
                            "Cuando el elemento tiene position: fixed",
                            "Cuando el elemento tiene position: static (el valor por defecto)",
                            "Cuando el z-index tiene un valor negativo",
                            "Cuando el elemento usa display: block"
                        ],
                        correct: 1,
                        explanation: "El z-index solo funciona en elementos con un valor de position diferente a static. En elementos estáticos (flujo normal), la propiedad z-index simplemente se ignora."
                    }
                ]
            },
            {
                id: "css_fx",
                shortTitle: "Animaciones y Variables",
                title: "Animaciones y Personalización",
                content: `
                    <h2>Variables CSS (Custom Properties)</h2>
                    <p>Decláralas en el bloque <code>:root</code> y úsalas en todo tu CSS. Si cambias el valor principal, todo el sitio cambia (excelente para Theming o Modo Oscuro).</p>
                    <pre><code>:root {
    --color-principal: #8b5cf6;
}
.boton { background-color: var(--color-principal); }</code></pre>

                    <h2>Transitions vs Animations (Keyframes)</h2>
                    <p>Las transiciones (<code>transition: all 0.3s ease</code>) cambian de estado A al B cuando hay un <code>:hover</code>. Los <strong>Keyframes</strong> permiten secuencias complejas sin hover.</p>
                    <pre><code>@keyframes latido {
    0%   { transform: scale(1); }
    50%  { transform: scale(1.1); }
    100% { transform: scale(1); }
}

.corazon { animation: latido 1.5s infinite ease-in-out; }</code></pre>
                `
            }
        ]
    },
    {
        category: "Módulo 3: JavaScript Core",
        items: [
            {
                id: "js_basic",
                shortTitle: "Fundamentos JS",
                title: "JavaScript: Variables y Tipos",
                guidedExercise: `
                    <ol>
                        <li>Abre la herramienta de desarrollo de tu navegador oprimiendo <strong>F12</strong> y ve a la pestaña <strong>Console (Consola)</strong>.</li>
                        <li>Declara una variable mutable: escribe <code>let nombre = "Juan";</code> y presiona Enter.</li>
                        <li>Mutando variables: escribe <code>nombre = "Pedro";</code> y verás su nuevo estado.</li>
                        <li>Experimentando errores inmutables: declara <code>const token = "12345";</code></li>
                        <li>Intenta reasignarlo: <code>token = "abc";</code>. Verás un hermoso error rojo (TypeError), porque una constante no puede ser reasignada en memoria.</li>
                    </ol>
                `,
                content: `
                    <h2>Variables en JS Moderno</h2>
                    <p>Antiguamente se usaba <code>var</code> (¡no lo uses!). Hoy usamos <code>let</code> para lo que cambiará y <code>const</code> para constantes.</p>
                    <pre><code>let puntaje = 0;
puntaje = puntaje + 10; // Vale 10

const BURL = "https://api.com";
// BURL = "otra"; // Error: No se puede reasignar</code></pre>

                    <h2>Tipos de Datos</h2>
                    <ul>
                        <li><strong>String:</strong> "Hola Mundo" (Texto)</li>
                        <li><strong>Number:</strong> 42, 3.14 (Enteros o decimales)</li>
                        <li><strong>Boolean:</strong> true, false</li>
                        <li><strong>Null / Undefined:</strong> Valor ausente intencional / Valor no definido aún.</li>
                    </ul>

                    <div class="tip-box">
                        <p class="box-title">🚀 Cómo ejecutar JavaScript</p>
                        <ol>
                            <li>No necesitas archivos nuevos para pruebas rápidas.</li>
                            <li>Abre cualquier página (incluso esta) y presiona <code>F12</code>.</li>
                            <li>Ve a la pestaña <strong>Console (Consola)</strong>.</li>
                            <li>Escribe <code>let x = 5;</code> y presiona Enter. ¡Ya estás programando!</li>
                        </ol>
                    </div>

                    <div class="quiz-container" id="quizContainer"></div>
                `,
                quiz: [
                    {
                        question: "¿Cuál es la diferencia clave entre 'let' y 'const' en JavaScript moderno?",
                        options: [
                            "let es para números, const es para strings",
                            "let permite reasignar su valor, const no permite reasignación",
                            "const es más rápido que let en tiempo de ejecución",
                            "No hay diferencia, son intercambiables"
                        ],
                        correct: 1,
                        explanation: "Con 'let' puedes cambiar el valor de la variable después de crearla (let x = 5; x = 10;). Con 'const' el binding es inmutable: no puedes reasignar la variable (aunque sí puedes mutar objetos o arrays que apunta). La regla general: usa const siempre que puedas, let cuando necesites cambiar el valor."
                    },
                    {
                        question: "¿Cuál es el tipo de dato de: typeof null en JavaScript?",
                        options: [
                            "'null'",
                            "'undefined'",
                            "'object'",
                            "'boolean'"
                        ],
                        correct: 2,
                        explanation: "Este es uno de los bugs históricos más famosos de JS: typeof null devuelve 'object', aunque null no sea un objeto. Existe desde la primera versión de JavaScript (1995) y no se ha corregido para no romper código existente. Para verificar null, usa === null."
                    },
                    {
                        question: "¿Por qué se recomienda NO usar 'var' en JavaScript moderno?",
                        options: [
                            "var es más lento que let y const",
                            "var tiene scope de función (no de bloque) y sufre de 'hoisting', lo que crea bugs difíciles de rastrear",
                            "var solo funciona en versiones antiguas del navegador",
                            "var no puede almacenar strings, solo números"
                        ],
                        correct: 1,
                        explanation: "var tiene scope de función, no de bloque (if, for). Además se 'eleva' (hoisting) al inicio de la función como undefined. Esto significa que puedes usarla antes de declararla sin error, lo que causa bugs sutiles. let y const tienen scope de bloque y comportamiento más predecible."
                    }
                ]
            },
            {
                id: "js_flow",
                shortTitle: "Control de Flujo",
                title: "Controlando las Decisiones del Código",
                guidedExercise: `
                    <h4>Ejercicio: Tu primer condicional</h4>
                    <p>Vamos a hacer que la consola tome una decisión por ti.</p>
                    <ol>
                        <li>Abre la consola de tu navegador (F12).</li>
                        <li>Declara tu edad: <code>let miEdad = 25;</code> (usa tu edad real).</li>
                        <li>Escribe este bloque if (puedes copiar y pegar): 
                            <pre><code>if (miEdad >= 18) {
    console.log("¡Eres mayor de edad! 🍺");
} else {
    console.log("Aún eres menor. 🧃");
}</code></pre>
                        </li>
                        <li>Oprime Enter. Verás la respuesta adecuada basada en la variable <code>miEdad</code>.</li>
                        <li><strong>Reto:</strong> Cambia el valor de <code>miEdad</code> a 15 y vuelve a ejecutar el bloque <code>if</code>.</li>
                    </ol>
                `,
                content: `
                    <h2>Condicionales (If / Else)</h2>
                    <p>Permiten que el código tome ramificaciones lógicas dependiendo de comparaciones (<code>===, !==, >, <, &&, ||</code>).</p>
                    <pre><code>const edad = 20;
const tienePermiso = true;

if (edad >= 18 && tienePermiso) {
    console.log("Puedes Entrar");
} else if (edad < 18) {
    console.log("Eres menor");
} else {
    console.log("No tienes permiso");
}</code></pre>

                    <h2>Bucles (Loops)</h2>
                    <p>Repiten código múltiples veces. <code>for</code> se usa cuando sabes la cantidad de veces, <code>while</code> si depende de una condición dinámica.</p>
                    <pre><code>// Imprime números del 1 al 5
for (let i = 1; i <= 5; i++) {
    console.log(i);
}</code></pre>
                `
            },
            {
                id: "js_functions",
                shortTitle: "Funciones Avanzadas",
                title: "Funciones: Clásicas y Flecha",
                guidedExercise: `
                    <h4>Ejercicio: Creando un conversor reutilizable</h4>
                    <p>Vamos a crear un convertidor de temperatura de Celsius a Fahrenheit.</p>
                    <ol>
                        <li>En la consola, declara la función clásica: 
                            <pre><code>function celsiusAFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}</code></pre>
                        </li>
                        <li>Ejecútala enviando un argumento y guarda el resultado: <code>let climaF = celsiusAFahrenheit(30);</code></li>
                        <li>Imprime el resultado: <code>console.log(climaF);</code> (Debería dar 86).</li>
                        <li><strong>Reto Moderno:</strong> Escribe la misma lógica pero usando una Arrow Function de una sola línea: <code>const cToF = (c) => (c * 9/5) + 32;</code></li>
                    </ol>
                `,
                content: `
                    <h2>Declaración de Funciones</h2>
                    <p>Las funciones agrupan un conjunto de sentencias para que puedan ser reutilizadas. Pueden recibir <strong>Parámetros</strong> y devolver (<strong>return</strong>) un valor.</p>
                    <pre><code>function sumar(a, b) {
    return a + b;
}
let resultado = sumar(10, 5); // 15</code></pre>

                    <h2>Arrow Functions (Funciones Flecha)</h2>
                    <p>Una sintaxis más corta introducida en ES6. Especialmente útil para pasar funciones pequeñas o callbacks.</p>
                    <pre><code>// Misma función de forma reducida
const sumarFlecha = (a, b) => a + b;</code></pre>

                    <div class="exercise-box">
                        <h3>Ejercicio JS</h3>
                        <p>Usa la alerta del navegador pasando el resultado de una función.</p>
                        <div class="input-group">
                            <textarea id="funcInput" rows="3">const saludo = (nombre) => "¡Hola, " + nombre + "!";
alert(saludo("Master Dev"));</textarea>
                        </div>
                        <button class="btn-primary" id="runFuncBtn">Ejecutar</button>
                    </div>
                `,
                initScript: () => {
                    const btn = document.getElementById('runFuncBtn');
                    const input = document.getElementById('funcInput');
                    if (btn && input) {
                        btn.onclick = () => {
                            try { (new Function(input.value))(); }
                            catch (e) { alert("Error JS: " + e.message); }
                        }
                    }
                }
            },
            {
                id: "js_data",
                shortTitle: "Estructuras de Datos",
                title: "Arrays, Objetos y Array Methods",
                guidedExercise: `
                    <h4>Ejercicio: Filtrando y Mapeando Arrays</h4>
                    <p>Imagina que tienes una tienda y quieres aplicar un descuento, pero solo a los productos caros.</p>
                    <ol>
                        <li>En la consola, crea un array de precios: <code>const precios = [100, 50, 300, 20];</code></li>
                        <li>Usa <code>filter</code> para quedarte solo con los precios mayores a 50 (los caros): 
                            <pre><code>const caros = precios.filter(p => p > 50);</code></pre>
                        </li>
                        <li>Acabas de crear un nuevo array. Ahora, usa <code>map</code> para aplicarles un 10% de descuento a esos productos:
                            <pre><code>const conDescuento = caros.map(p => p * 0.9);</code></pre>
                        </li>
                        <li>Imprime el resultado final: <code>console.log(conDescuento);</code></li>
                    </ol>
                    <p><strong>Resultado:</strong> Deberías obtener <code>[90, 270]</code>, transformando datos de forma declarativa y elegante.</p>
                `,
                content: `
                    <h2>Arrays y Métodos Multi-Iteración</h2>
                    <p>Los arrays son listas. Los métodos <code>map</code>, <code>filter</code> y <code>reduce</code> no modifican el array original, devuelven uno nuevo transformando datos elegantemente.</p>
                    <pre><code>const notas = [10, 5, 8, 3, 9];

// Array.filter (Solo los mayores de 5)
const aprobados = notas.filter(nota => nota >= 5); // [10, 8, 9]

// Array.map (Multiplicar por 2)
const doble = aprobados.map(nota => nota * 2); // [20, 16, 18]</code></pre>

                    <h2>Manipulando Objetos</h2>
                    <p>Los Objetos encienden información. ES6 introdujo la <strong>Desestructuración</strong> para extraer datos rápido.</p>
                    <pre><code>const coche = { marca: "Toyota", año: 2022, motor: "V8" };
// Desestructuración: 
const { marca, motor } = coche; 
console.log(marca); // "Toyota"</code></pre>
                `
            },
            {
                id: "js_oop",
                shortTitle: "POO: Clases y Herencia",
                title: "Programación Orientada a Objetos en JS",
                guidedExercise: `
                    <h4>Ejercicio: Tu primer Videojuego RPG (POO)</h4>
                    <p>Vamos a modelar Personajes usando Clases y demostrar el poder de la herencia.</p>
                    <ol>
                        <li>Abre tu consola. Crea una clase base: 
                            <pre><code>class Personaje {
    constructor(nombre, salud) {
        this.nombre = nombre;
        this.salud = salud;
    }
    recibirDano(cantidad) {
        this.salud -= cantidad;
        console.log(\`\${this.nombre} recibe \${cantidad} de daño. Salud restante: \${this.salud}\`);
    }
}</code></pre>
                        </li>
                        <li>Crea una instancia (una copia viva) para un guerrero: <code>const hero = new Personaje("Lancelot", 100);</code></li>
                        <li>Hazle daño llamando el método padre: <code>hero.recibirDano(20);</code></li>
                        <li><strong>Reto:</strong> Escribe <code>class Mago extends Personaje { lanzarHechizo() { console.log('¡Fuego!'); } }</code>, instáncialo y pruébalo.</li>
                    </ol>
                `,
                content: `
                    <div class="summary-box">
                        <h4>En esta lección aprenderás</h4>
                        <ul>
                            <li>Qué es la POO y por qué es fundamental para proyectos grandes.</li>
                            <li>Cómo crear <code>class</code> con <code>constructor</code>, métodos y propiedades privadas.</li>
                            <li>Herencia con <code>extends</code> y <code>super</code>.</li>
                            <li>Los conceptos de encapsulamiento y polimorfismo.</li>
                        </ul>
                        <div class="lesson-meta">
                            <span class="difficulty-badge intermediate">Intermedio</span>
                            <span>⏱ 20 min</span>
                        </div>
                    </div>

                    <h2>¿Qué es la POO?</h2>
                    <p>La <strong>Programación Orientada a Objetos</strong> es un paradigma de programación que organiza el código en <strong>Clases</strong> (moldes/plantillas) para crear <strong>Objetos</strong> (instancias concretas). Esto permite escribir código más organizado, reutilizable y fácil de mantener.</p>

                    <div class="analogy-box">
                        <p class="box-title">Analogía: El Molde y el Pan</p>
                        <p>Una <strong>Clase</strong> es como un molde para hacer panes. El molde define la forma y las propiedades (tiene corteza, tiene miga, tiene sabor). Cada pan que produces con ese molde es un <strong>Objeto</strong> (una instancia). Puedes hacer 100 panes con el mismo molde, cada uno con sus propios valores (pan de chocolate, pan de vainilla).</p>
                    </div>

                    <h2>La Clase: El Molde</h2>
                    <p>Una clase define la estructura con un método especial llamado <code>constructor</code> (que se ejecuta automáticamente al crear una instancia) y con métodos (funciones del objeto).</p>
                    <pre><code>class Animal {
    // El constructor recibe los datos iniciales
    constructor(nombre, sonido) {
        this.nombre = nombre;   // 'this' = el objeto que se está creando
        this.sonido = sonido;
        this.estaVivo = true;
    }

    // Método del objeto
    hablar() {
        console.log(\`\${this.nombre} dice: \${this.sonido}\`);
    }

    describir() {
        return \`Soy \${this.nombre} y estoy \${this.estaVivo ? 'vivo' : 'muerto'}\`;
    }
}

// Crear instancias (objetos)
const perro = new Animal("Rex", "Guau!");
const gato  = new Animal("Michi", "Miau!");

perro.hablar(); // "Rex dice: Guau!"
gato.hablar();  // "Michi dice: Miau!"
console.log(perro.nombre); // "Rex"</code></pre>

                    <h2>Herencia con extends y super</h2>
                    <p>Una clase puede <strong>heredar</strong> de otra usando <code>extends</code>. La clase hija recibe todos los métodos y propiedades del padre y puede añadir o sobreescribir los suyos. <code>super()</code> llama al constructor del padre.</p>
                    <pre><code>// La clase Perro hereda de Animal
class Perro extends Animal {
    constructor(nombre, raza) {
        // Llama al constructor del padre (Animal)
        super(nombre, "¡Guau!"); // nombre y sonido para Animal
        this.raza = raza; // Propiedad nueva, solo de Perro
    }

    // Método nuevo, solo de Perro
    traer(objeto) {
        console.log(\`\${this.nombre} trae el/la \${objeto}!\`);
    }

    // Sobreescribir (Override) el método del padre
    hablar() {
        console.log(\`\${this.nombre} ladra muy fuerte: ¡GUAU!\`);
    }
}

const rex = new Perro("Rex", "Labrador");
rex.hablar();        // "Rex ladra muy fuerte: ¡GUAU!" (método sobreescrito)
rex.describir();     // "Soy Rex y estoy vivo" (método heredado del padre)
rex.traer("pelota"); // "Rex trae la pelota!"

// instanceof verifica la herencia
console.log(rex instanceof Perro);  // true
console.log(rex instanceof Animal); // true (también!)</code></pre>

                    <h2>Encapsulamiento: Propiedades Privadas (#)</h2>
                    <p>ES2022 introdujo los campos privados con el prefijo <code>#</code>. Solo se pueden acceder y modificar desde dentro de la clase, protegiendo los datos internos.</p>
                    <pre><code>class CuentaBancaria {
    #saldo = 0; // Campo privado — NO es accesible desde fuera

    constructor(titular, saldoInicial) {
        this.titular = titular;
        this.#saldo = saldoInicial;
    }

    depositar(monto) {
        if (monto > 0) this.#saldo += monto;
    }

    retirar(monto) {
        if (monto > this.#saldo) {
            console.log("Fondos insuficientes");
            return;
        }
        this.#saldo -= monto;
    }

    // Getter: forma controlada de exponer el saldo
    get saldo() {
        return this.#saldo;
    }
}

const cuenta = new CuentaBancaria("Miguel", 1000);
cuenta.depositar(500);
console.log(cuenta.saldo); // 1500 (acceso por getter)
// cuenta.#saldo; // Error: campo privado — acceso denegado</code></pre>

                    <div class="tip-box">
                        <p class="box-title">💡 Consejo Pro</p>
                        <p>En el desarrollo real, los frameworks como React, Vue y Angular están construidos sobre estos principios de POO. Entender clases, herencia y encapsulamiento te dará una base sólida para aprenderlos. Los <strong>React Components</strong> de clase son literalmente <code>class MiComponente extends React.Component</code>.</p>
                    </div>

                    <div class="exercise-box">
                        <h3>Ejercicio POO en vivo</h3>
                        <p>El siguiente código crea una clase <code>Vehiculo</code> y una subclase <code>Moto</code>. Puedes modificarlo y ejecutarlo.</p>
                        <div class="input-group">
                            <textarea id="oopInput" rows="14">class Vehiculo {
    constructor(marca, velocidadMax) {
        this.marca = marca;
        this.velocidadMax = velocidadMax;
        this.velocidadActual = 0;
    }
    acelerar(kmh) { this.velocidadActual = Math.min(this.velocidadActual + kmh, this.velocidadMax); }
    estado() { return this.marca + " va a " + this.velocidadActual + " km/h"; }
}

class Moto extends Vehiculo {
    constructor(marca) { super(marca, 280); this.tipo = "moto"; }
    caballito() { return this.marca + " hace un caballito!"; }
}

const mv = new Moto("Honda");
mv.acelerar(100);
alert(mv.estado() + "\\n" + mv.caballito());</textarea>
                        </div>
                        <button class="btn-primary" id="runOopBtn">Ejecutar</button>
                    </div>

                    <div class="quiz-container" id="quizContainer"></div>
                `,
                initScript: () => {
                    const btn = document.getElementById('runOopBtn');
                    const input = document.getElementById('oopInput');
                    if (btn && input) {
                        btn.onclick = () => {
                            try { (new Function(input.value))(); }
                            catch (e) { alert("Error JS: " + e.message); }
                        };
                    }
                },
                quiz: [
                    {
                        question: "¿Cuál es el propósito del método constructor() en una clase?",
                        options: [
                            "Es un método que se ejecuta automáticamente cuando se crea una nueva instancia con 'new'",
                            "Es el método principal que contiene toda la lógica de la clase",
                            "Es un método estático que no necesita instancia para ejecutarse",
                            "Solo sirve para definir el nombre de la clase"
                        ],
                        correct: 0,
                        explanation: "El constructor() es un método especial que se invoca automáticamente cuando usas 'new NombreClase()'. Se usa para inicializar las propiedades del objeto recién creado."
                    },
                    {
                        question: "En una clase hija que usa 'extends', ¿para qué sirve llamar a super() dentro del constructor?",
                        options: [
                            "Para llamar a todos los métodos de la clase padre de una sola vez",
                            "Para invocar el constructor de la clase padre y heredar la inicialización de sus propiedades",
                            "Para copiar el código del padre dentro de la clase hija",
                            "Es obligatorio escribirlo aunque no haga nada"
                        ],
                        correct: 1,
                        explanation: "super() invoca el constructor de la clase padre, permitiendo que las propiedades definidas en el constructor del padre sean inicializadas correctamente en la instancia hija. En JavaScript, super() es obligatorio antes de usar 'this' en un constructor de clase hija."
                    },
                    {
                        question: "¿Qué hace el operador instanceof?",
                        options: [
                            "Crea una nueva instancia de una clase",
                            "Verifica si un objeto fue creado a partir de una clase (o sus ancestros)",
                            "Comprueba si una variable tiene un valor definido",
                            "Devuelve el prototipo de un objeto"
                        ],
                        correct: 1,
                        explanation: "instanceof devuelve true si el objeto es una instancia de la clase especificada o de cualquier clase de la que herede. Por eso 'rex instanceof Animal' es true aunque rex sea una instancia de Perro, que extiende Animal."
                    },
                    {
                        question: "¿Cuál es el propósito del prefijo # en un campo de clase (p.ej: #saldo)?",
                        options: [
                            "Hace que el campo sea estático, compartido por todas las instancias",
                            "Es solo una convención de nombres, no tiene efecto real en el lenguaje",
                            "Hace que el campo sea privado, solo accesible desde dentro de la clase",
                            "Marca el campo como de solo lectura (readonly)"
                        ],
                        correct: 2,
                        explanation: "Los campos privados con # son una característica de ES2022. Son accesibles únicamente desde dentro de la propia clase. Intentar acceder a ellos desde fuera lanza un SyntaxError, lo que permite encapsular la lógica interna."
                    }
                ]
            }
        ]
    },
    {
        category: "Módulo 4: El DOM y Asincronía",
        items: [
            {
                id: "dom_manipulation",
                shortTitle: "Selección de Nodos",
                title: "El DOM: Interfaz del HTML",
                guidedExercise: `
                    <h4>Ejercicio: Modificando el DOM como un Hacker</h4>
                    <p>Vamos a cambiar un elemento de la página en vivo usando la consola.</p>
                    <ol>
                        <li>En cualquier página web, haz click derecho sobre un título y elige "Inspeccionar". Luego ve a la pestaña "Console".</li>
                        <li>Selecciona el primer título que el navegador encuentre: <code>const titulo = document.querySelector('h1');</code></li>
                        <li>¡Mútalo!: <code>titulo.textContent = '¡DOM Hackeado por JS!';</code></li>
                        <li>Cámbiale los estilos en línea: <code>titulo.style.color = 'red'; titulo.style.transform = 'rotate(5deg)';</code></li>
                    </ol>
                    <p><strong>Resultado:</strong> Pura magia. Estás manipulando la estructura de la página en tiempo real sin recargar.</p>
                `,
                content: `
                    <h2>Manipulación de JS y HTML</h2>
                    <p>El DOM (Modelo de Objetos del Documento) convierte las etiquetas HTML en <strong>Objetos (Nodos) Javascript</strong>. Puedes cambiarlos programáticamente.</p>
                    <pre><code>// 1. querySelector es el más moderno (usa selectores tipo CSS)
const boton = document.querySelector(".btn-rojo");
const listaInputs = document.querySelectorAll("input");

// 2. Modificaciones (Clases y propiedades)
boton.classList.add("activo");
boton.disabled = true;

// 3. Crear HTML dinámico (Virtual, no inyectado aún)
const nuevoParrafo = document.createElement("p");
nuevoParrafo.textContent = "Texto desde JS";

// 4. Inyectarlo en la vista
document.body.appendChild(nuevoParrafo);</code></pre>
                `
            },
            {
                id: "dom_events",
                shortTitle: "Eventos y Propagación",
                title: "Escuchando al Usuario",
                guidedExercise: `
                    <h4>Ejercicio: Escuchador de Teclado Global</h4>
                    <p>Vamos a hacer que la página reaccione a tus teclas (útil para juegos o atajos de teclado).</p>
                    <ol>
                        <li>En la consola, agrega un listener global al documento entero: 
                            <pre><code>document.addEventListener('keydown', (evento) => {
    console.log(\`Presionaste: \${evento.key} (Código interno: \${evento.code})\`);
});</code></pre>
                        </li>
                        <li>Presiona diferentes teclas (Espacio, Enter, Letras).</li>
                        <li>Observa cómo la consola recibe el Objeto Evento (<code>evento</code>) cada vez que actúas.</li>
                    </ol>
                `,
                content: `
                    <h2>Event Listeners</h2>
                    <p>Se usan para detectar clics, teclas, scroll, y envíos de formulario. La recomendación oficial es <code>addEventListener</code>.</p>
                    <pre><code>const btn = document.querySelector("#miBoton");

// Se pasa el tipo de evento y un callback (función a ejecutar)
btn.addEventListener("click", (evento) => {
    console.log("¡Click detectado en las coordenadas: ", evento.clientX);
});</code></pre>
                    
                    <h3>El Objeto Event (e)</h3>
                    <p>Cuando ocurre el evento, la función detecta todos los metadatos de esa acción. Con los formularios, se usa mucho <code>e.preventDefault()</code> para evitar que la página se reinicie (comportamiento web antiguo).</p>

                    <div class="quiz-container" id="quizContainer"></div>
                `,
                quiz: [
                    {
                        question: "¿Cuál es la diferencia entre onclick='...' en el HTML y addEventListener('click', ...) en JS?",
                        options: [
                            "onclick es más moderno y recomendado actualmente",
                            "addEventListener permite agregar múltiples handlers al mismo evento sin sobreescribir; onclick solo permite uno",
                            "addEventListener solo funciona para el evento 'click', onclick funciona para todos",
                            "No hay diferencia funcional, son exactamente equivalentes"
                        ],
                        correct: 1,
                        explanation: "Con onclick solo puedes tener UN handler: si asignas otro, sobreescribe el anterior. addEventListener agrega el handler sin eliminar los existentes, permitiendo que múltiples funciones respondan al mismo evento. También separa la lógica JS del HTML."
                    },
                    {
                        question: "¿Para qué sirve e.preventDefault() en el listener de un formulario?",
                        options: [
                            "Para detener que el evento se propague a elementos padre (bubbling)",
                            "Para impedir que el formulario recargue la página al enviarse, permitiendo procesarlo con JS",
                            "Para deshabilitar todos los inputs del formulario",
                            "Para prevenir que el usuario escriba en los campos de texto"
                        ],
                        correct: 1,
                        explanation: "El comportamiento por defecto de un formulario al hacer submit es recargar la página (comportamiento HTTP clásico). preventDefault() cancela esa acción por defecto, permitiendo que JS procese los datos sin recargar: validación, envío AJAX, etc."
                    },
                    {
                        question: "¿Qué contiene el parámetro 'e' (o 'event') en un event listener?",
                        options: [
                            "Solo el elemento HTML que disparó el evento",
                            "Un objeto con información detallada sobre el evento: qué elemento lo disparó, coordenadas del click, tecla presionada, etc.",
                            "El valor del elemento (ej: texto de un input)",
                            "Un booleano que indica si el evento fue exitoso"
                        ],
                        correct: 1,
                        explanation: "El objeto Event contiene toda la información del evento: e.target (elemento que lo disparó), e.clientX/clientY (coordenadas del click), e.key (tecla presionada en keydown), e.type (tipo de evento), y métodos como preventDefault() y stopPropagation()."
                    }
                ]
            },
            {
                id: "dom_advanced",
                shortTitle: "Delegación de Eventos",
                title: "Event Delegation y Performance",
                guidedExercise: `
                    <h4>Ejercicio: Delegación en Práctica</h4>
                    <p>En vez de poner eventos a cada hijo individual, se lo pondremos al abuelo.</p>
                    <ol>
                        <li>En tu HTML (o consola), crea una lista: <code>&lt;ul id="milista"&gt;&lt;li&gt;Tarea 1&lt;/li&gt;&lt;li&gt;Tarea 2&lt;/li&gt;&lt;/ul&gt;</code></li>
                        <li>En consola, pon un solo listener al padre UL de esta forma mágica:
                            <pre><code>document.getElementById('milista').addEventListener('click', e => {
    if(e.target.tagName === 'LI') { // Verifica QUÉ fue tapeado exactamente
        e.target.style.textDecoration = 'line-through';
    }
});</code></pre>
                        </li>
                        <li>Haz clic en "Tarea 1". Se tachará mágicamente.</li>
                        <li><strong>Reto supremo:</strong> Inyecta un hijo nuevo al DOM: <code>document.getElementById('milista').innerHTML += '&lt;li&gt;Nueva Tarea Fantasma&lt;/li&gt;';</code>. Hazle clic a la tarea nueva. ¡Sigue funcionando sin romperte la cabeza reasignando eventos!</li>
                    </ol>
                `,
                content: `
                    <h2>El problema de los 1000 botones</h2>
                    <p>Si tienes una lista de 1000 elementos <code>&lt;li&gt;</code> y cada uno tiene un botón de "Eliminar", ponerle un <code>addEventListener</code> a los 1000 botones consumirá muchísima memoria (RAM) y hará la app lenta. Además, si agregas un nuevo elemento dinámicamente, su botón no tendrá el evento asignado.</p>
                    
                    <h3>La Solución: Event Delegation</h3>
                    <p>Aprovechamos la <strong>Propagación de Eventos (Event Bubbling)</strong>. Cuando haces click en un botón, el click "burbujea" hacia sus padres (el <code>&lt;ul&gt;</code>, el <code>&lt;div&gt;</code>, el <code>&lt;body&gt;</code>). Así que en vez de poner 1000 listeners, ponemos <strong>sólo 1</strong> en el padre <code>&lt;ul&gt;</code>, y verificamos quién disparó realmente el click (<code>e.target</code>).</p>
                    <pre><code>// 1. Asignamos el evento al Contenedor Padre
const listaTareas = document.querySelector(".ul-tareas");

listaTareas.addEventListener("click", (e) => {
    // 2. Comprobamos si el elemento clickeado es un botón de eliminar
    if (e.target.matches(".btn-eliminar")) {
        const idTarea = e.target.dataset.id;
        console.log("Eliminar tarea:", idTarea);
        
        // 3. Eliminamos el &lt;li&gt; padre de ese botón
        e.target.closest("li").remove();
    }
});</code></pre>

                    <div class="tip-box">
                        <p class="box-title">💡 Element.closest() y Element.matches()</p>
                        <p>Son tus mejores amigos en el DOM moderno. <code>matches(".clase")</code> revisa si el nodo cumple con el selector CSS. <code>closest(".padre")</code> busca hacia arriba en el árbol DOM hasta encontrar el contenedor que coincida.</p>
                    </div>
                `
            },
            {
                id: "dom_intersection",
                shortTitle: "Intersection Observer",
                title: "Intersection Observer API",
                guidedExercise: `
                    <h4>Ejercicio: Scroll Spy Básico</h4>
                    <p>Vamos a detectar cuando un elemento entra en pantalla sin matar el rendimiento.</p>
                    <ol>
                        <li>Abre una página web cualquiera con la consola, o crea este HTML: <code>&lt;div style="height: 150vh"&gt;&lt;/div&gt;&lt;h1 id="objetivo"&gt;¡Me ves!&lt;/h1&gt;</code>.</li>
                        <li>En JS, crea al vigilante:
                            <pre><code>const obs = new IntersectionObserver(entradas => {
    if(entradas[0].isIntersecting) {
        document.body.style.background = 'green';
    } else {
        document.body.style.background = 'white';
    }
});</code></pre>
                        </li>
                        <li>Ponlo a trabajar sobre el elemento deseado: <code>obs.observe(document.getElementById('objetivo'));</code></li>
                        <li>Haz scroll. Al asomarse el elemento, el fondo será verde. Al perderse, volverá a blanco, usando un costo de procesamiento de casi "0".</li>
                    </ol>
                `,
                content: `
                    <h2>Detectar cuando los elementos entran a la pantalla</h2>
                    <p>Antes, para hacer animaciones al hacer scroll o "Lazy Loading" de imágenes, tenías que escuchar el evento <code>scroll</code>. Eso calculaba la posición matemática de los elementos cientos de veces por segundo, devastando el rendimiento web (bajaba los FPS).</p>
                    
                    <p>El <strong>Intersection Observer API</strong> es la solución nativa: le delegas al navegador que te avise asíncronamente solo cuando un elemento intersecta el marco visual (Viewport).</p>
                    <pre><code>// 1. Crear el vigilante
const observador = new IntersectionObserver((entradas, obs) => {
    entradas.forEach(entrada => {
        // ¿Entró en la pantalla?
        if (entrada.isIntersecting) {
            entrada.target.classList.add("animar-fade-in");
            // Dejar de vigilar este elemento tras animarlo
            obs.unobserve(entrada.target);
        }
    });
}, {
    rootMargin: "0px", 
    threshold: 0.2 // Se dispara cuando asoma el 20% del elemento
});

// 2. Asignar vigilante a todos los elementos guardados
const elementos = document.querySelectorAll(".seccion-fantasma");
elementos.forEach(el => observador.observe(el));</code></pre>
                `
            },
            {
                id: "js_async_",
                shortTitle: "Promesas y Async/Await",
                title: "Javascript Asíncrono",
                guidedExercise: `
                    <h4>Ejercicio: Tu primer Await</h4>
                    <p>Vamos a simular una carga pesada de 3 segundos sin bloquear la página.</p>
                    <ol>
                        <li>En consola, crea una función que retorne una Promesa y "duerma":
                            <pre><code>const dormir = ms => new Promise(res => setTimeout(res, ms));</code></pre>
                        </li>
                        <li>Ahora, crea la función asíncrona principal:
                            <pre><code>async function iniciarCarga() {
    console.log("Cargando nivel...");
    await dormir(3000); // Esto pausa ESTA función, pero no la web
    console.log("¡Nivel cargado!");
}</code></pre>
                        </li>
                        <li>Ejecútala: <code>iniciarCarga();</code> y mientras pasan los 3 segundos, intenta seleccionar o escribir en la página (verás que la web no se congela).</li>
                    </ol>
                `,
                content: `
                    <h2>El Bucle de Eventos en JS</h2>
                    <p>Por defecto, Javascript corre en "un solo hilo". Si una tarea tarda (ej: llamar al servidor), frenaría toda la web. Para solucionarlo, JS envía las peticiones lentas "a un lado" y usa Promesas para alertar cuando terminaron (Asincronía).</p>
                    <pre><code>// Uso moderno de Async / Await para leer código como si fuera síncrono
async function esperarYDecirHola() {
    console.log("Iniciando...");
    
    // Esperar a que la promesa responda
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Pasan 2 segundos, JS continuará acá
    console.log("Hola después de 2 seg.");
}</code></pre>
                `
            },
            {
                id: "js_fetch",
                shortTitle: "Consumo de Web APIs",
                title: "El Método global Fetch",
                guidedExercise: `
                    <h4>Ejercicio: Consumiendo la PokéAPI</h4>
                    <p>Vamos a traer datos en vivo de una API real.</p>
                    <ol>
                        <li>En consola, crea tu petición asíncrona:
                            <pre><code>async function traerPokemon(nombre) {
    const resp = await fetch(\`https://pokeapi.co/api/v2/pokemon/\${nombre}\`);
    if(resp.ok) {
        const datos = await resp.json(); // Leer y extraer JSON
        console.log(\`¡Es \${datos.name}! Pesa: \${datos.weight}\`);
        console.log("Foto:", datos.sprites.front_default);
    } else {
        console.error("No se encontró ese Pokémon");
    }
}</code></pre>
                        </li>
                        <li>Prueba ejecutando: <code>traerPokemon('pikachu')</code> o <code>traerPokemon('mewtwo')</code>.</li>
                        <li>Haz clic en el enlace HTTP que devuelve la consola en la línea "Foto" para ver su Sprite oficial.</li>
                    </ol>
                `,
                content: `
                    <h2>Conectando al Front con el Backend</h2>
                    <p>La herramienta nativa del DOM para hacer peticiones HTTP (GET, POST, PUT, DELETE) es <code>fetch()</code>.</p>
                    <pre><code>async function pedirGatos() {
    try {
        // Pedir a servidor externo
        const respuesta = await fetch("https://catfact.ninja/fact");
        // Extraer y parsear el JSON
        const dataJson = await respuesta.json();
        
        console.log("Curiosidad de gato: ", dataJson.fact);
    } catch(err) {
        console.error("Falló la conexión de red", err);
    }
}
pedirGatos();</code></pre>
                `
            },
            {
                id: "js_async_advanced",
                shortTitle: "Promesas Concurrentes",
                title: "Promise.all y Concurrencia",
                guidedExercise: `
                    <h4>Ejercicio: Evitando el Cuello de Botella</h4>
                    <p>Comparemos enviar peticiones sincronas (cascada) vs en paralelo.</p>
                    <ol>
                        <li>Escribe la lógica concurrente mágica:
                            <pre><code>async function cargaRapida() {
    console.time("Modo Turbo");
    const promesas = [
        fetch('https://pokeapi.co/api/v2/pokemon/mew'),
        fetch('https://pokeapi.co/api/v2/pokemon/mewtwo')
    ];
    // ¡Ambas peticiones inician red al mismo tiempo!
    const respuestas = await Promise.all(promesas); 
    const jsons = await Promise.all(respuestas.map(r => r.json()));
    
    console.log("Listos:", jsons.map(p => p.name));
    console.timeEnd("Modo Turbo");
}</code></pre>
                        </li>
                        <li>Ejecuta <code>cargaRapida();</code>. Mide el tiempo en la consola. Tardará casi lo mismo que pedir uno solo, ¡pero solicitó dos pesados recursos a la vez!</li>
                    </ol>
                `,
                content: `
                    <h2>El problema de la cascada (Waterfalling)</h2>
                    <p>A veces necesitas pedir 3 cosas al servidor: Usuarios, Productos y Categorías. Si usas <code>await</code> secuencialmente, el tiempo total será la suma de las 3 pausas.</p>
                    <pre><code>// 🔴 PELIGRO: Ejecución en cascada (Lento)
const users = await fetch('/users');     // Espera 2 segs...
const prods = await fetch('/products');  // Espera 3 segs... (Va 5s)
const cats = await fetch('/categories'); // Espera 1 seg... (Demoró 6 segs)</code></pre>

                    <h2>Promise.all() al rescate</h2>
                    <p>Si las llamadas no dependen una de la otra, ¡ejecútalas todas al mismo tiempo en paralelo! <code>Promise.all()</code> dispara todas a la vez y espera solo lo que arrastre la más lenta.</p>
                    <pre><code>// 🟢 CORRECTO: Concurrencia paralela (Rápido)
// Las 3 inician al instante.
const [usersRes, prodsRes, catsRes] = await Promise.all([
    fetch('/users'),
    fetch('/products'),
    fetch('/categories')
]);
// El tiempo total será solo el de la promesa más lenta (3 segs).</code></pre>

                    <h3>Otros métodos útiles</h3>
                    <ul>
                        <li><code>Promise.race([])</code>: El primero que resuelva gana. Útil para hacer "Timeouts" compitiendo un fetch contra un timer.</li>
                        <li><code>Promise.allSettled([])</code>: Espera todas, pero si una falla, NO crashea. Te devuelve el array diciendo "Esta fue fulfilled, esta fue rejected".</li>
                    </ul>
                `
            }
        ]
    },
    {
        category: "Proyectos Integradores",
        items: [
            {
                id: "project_todo",
                shortTitle: "Proyecto: To-Do App Pro",
                title: "Integración Final y LocalStorage",
                content: `
                    <h2>Construcción Local</h2>
                    <p>Ensamblaremos una aplicación de tareas persistente interactuando con <code>localStorage</code> del Browser.</p>
                    
                    <div class="exercise-box" style="border-color: var(--accent-primary);">
                        <div class="input-group" style="display: flex; gap: 10px; margin-bottom: 0;">
                            <input type="text" id="nuevaTareaPro" placeholder="Tengo que hacer..." style="flex: 1; margin-bottom: 0;">
                            <button class="btn-primary" id="btnPro" style="margin-top: 0; white-space: nowrap;">Agregar</button>
                        </div>
                        <ul id="listaPro" style="list-style: none; padding: 0; margin-top: 1.5rem;"></ul>
                    </div>

                    <div class="tip-box">
                        <p class="box-title">🚀 Prueba el Proyecto To-Do Pro</p>
                        <ol>
                            <li>Crea <code>todo.html</code>.</li>
                            <li>Copia el HTML de arriba y el script de la sección <code>initScript</code> (adaptándolo si es necesario).</li>
                            <li>Agrega tareas y <strong>recarga la página</strong>.</li>
                            <li>Verás que las tareas no desaparecen gracias a <code>LocalStorage</code>.</li>
                        </ol>
                    </div>
                `,
                initScript: () => {
                    const input = document.getElementById('nuevaTareaPro');
                    const btn = document.getElementById('btnPro');
                    const lista = document.getElementById('listaPro');
                    const LS_KEY = 'todo_app_data_pro';

                    if (btn && input && lista) {
                        const guardarTareas = () => {
                            const tareas = [];
                            lista.querySelectorAll('li span').forEach(s => tareas.push(s.textContent));
                            localStorage.setItem(LS_KEY, JSON.stringify(tareas));
                        };

                        const crearElemento = (texto, animar = true) => {
                            if (!texto) return;
                            const li = document.createElement('li');
                            li.style.display = 'flex'; li.style.justifyContent = 'space-between';
                            li.style.alignItems = 'center'; li.style.padding = '0.75rem';
                            li.style.background = 'rgba(255,255,255,0.05)';
                            li.style.border = '1px solid var(--glass-border)';
                            li.style.borderRadius = '8px'; li.style.marginBottom = '0.75rem';

                            const span = document.createElement('span');
                            span.textContent = texto; span.style.color = "var(--text-primary)";

                            const borrarBtn = document.createElement('button');
                            borrarBtn.textContent = '❌'; borrarBtn.style.background = 'transparent';
                            borrarBtn.style.border = 'none'; borrarBtn.style.cursor = 'pointer';

                            borrarBtn.onclick = () => {
                                li.style.transform = 'translateX(20px)'; li.style.opacity = '0';
                                setTimeout(() => { lista.removeChild(li); guardarTareas(); }, 300);
                            };

                            li.appendChild(span); li.appendChild(borrarBtn);
                            if (animar) { li.style.opacity = '0'; li.style.transform = 'translateY(-10px)'; li.style.transition = 'all 0.3s'; }
                            lista.appendChild(li);
                            if (animar) { li.offsetHeight; li.style.opacity = '1'; li.style.transform = 'translateY(0)'; }
                        };

                        const cargar = () => JSON.parse(localStorage.getItem(LS_KEY) || '[]').forEach(t => crearElemento(t, false));
                        cargar();

                        const agregarAction = () => {
                            const t = input.value.trim();
                            if (t) { crearElemento(t, true); guardarTareas(); input.value = ''; input.focus(); }
                        };
                        btn.onclick = agregarAction;
                        input.addEventListener('keypress', e => e.key === 'Enter' && agregarAction());
                    }
                }
            },
            {
                id: "project_weather",
                shortTitle: "Proyecto: API del Clima",
                title: "App Asíncrona del Clima (Fetch)",
                content: `
                    <h2>Integrando Fetch asíncrono con el DOM</h2>
                    <p>Esta aplicación intentará consultar la temperatura real de un País en un servidor externo gratuito (Open-Meteo API) aplicando Async/Await para esperar los datos y luego procesarlos en JS, actualizando el HTML del DOM en consecuencia.</p>

                    <div class="exercise-box" id="weatherAppBox" style="background: linear-gradient(135deg, rgba(59,130,246,0.1), rgba(139,92,246,0.1)); border-color: var(--accent-secondary); text-align:center;">
                        <h3 style="margin-top:0">⛅ Weather Fetcher</h3>
                        <p style="color:var(--text-secondary); margin-bottom: 20px;">Llamando API meteorológica para Madrid, España:</p>
                        
                        <!-- Interfaz dinámica de clima -->
                        <div id="weatherLoader" style="opacity: 1;">
                            <span style="display:inline-block; font-size:2rem; animation: latido 1.5s infinite">⏳</span><br>
                            Obteniendo datos de Open-Meteo...
                        </div>
                        
                        <div id="weatherDataUI" style="display:none; transform: scale(0.9); transition: all 0.5s;">
                            <h2 style="font-size: 3rem; margin:1rem 0; color:var(--text-primary)" id="wTemp">--°C</h2>
                            <p style="text-transform: uppercase; font-weight:700; color:var(--accent-secondary);" id="wStatus">Status...</p>
                            <p style="font-size:0.9rem; color:var(--text-secondary)" id="wWind">Viento: -- km/h</p>
                        </div>
                        
                        <button class="btn-primary" id="wRefreshBtn" style="margin-top:20px;">Obtener Clima de otra Capital</button>
                    </div>
                    
                    <h3>Análisis Técnico</h3>
                    <p>La llamada principal ejecutada en el recuadro superior realiza algo como esto nativamente:</p>
                    <pre><code>// Endpoint que provee las coordenadas (ej. latitud/longitud)
const rsp = await fetch("https://api.open-meteo.com/v1/forecast?latitude=40.41&longitude=-3.70&current_weather=true");
const apiResult = await rsp.json();
document.getElementById('wTemp').textContent = \`\${apiResult.current_weather.temperature}°C\`;</code></pre>

                    <div class="tip-box">
                        <p class="box-title">🚀 Prueba la API del Clima</p>
                        <ol>
                            <li>Crea <code>clima.html</code>.</li>
                            <li>Copia el código <code>fetch</code> de arriba dentro de una función <code>async</code>.</li>
                            <li>Ejecútala y mira la consola. ¡Estás trayendo datos reales de satélites!</li>
                        </ol>
                    </div>
                `,
                initScript: () => {
                    const btn = document.getElementById('wRefreshBtn');
                    const loader = document.getElementById('weatherLoader');
                    const dataUI = document.getElementById('weatherDataUI');

                    const uTemp = document.getElementById('wTemp');
                    const uStatus = document.getElementById('wStatus');
                    const uWind = document.getElementById('wWind');

                    const locations = [
                        { name: "Madrid", lat: 40.41, lon: -3.70 },
                        { name: "Londres", lat: 51.50, lon: -0.12 },
                        { name: "Tokyo", lat: 35.68, lon: 139.69 },
                        { name: "Bogotá", lat: 4.60, lon: -74.08 },
                        { name: "N. York", lat: 40.71, lon: -74.00 }
                    ];

                    async function fetchWeather(loc) {
                        try {
                            loader.style.display = 'block';
                            dataUI.style.display = 'none';
                            dataUI.style.transform = 'scale(0.9)';

                            // Llamada Real
                            const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${loc.lat}&longitude=${loc.lon}&current_weather=true`);
                            if (!res.ok) throw new Error("HTTP error");
                            const data = await res.json();

                            // Fake wait para que se aprecie la UI de carga interactiva
                            await new Promise(r => setTimeout(r, 600));

                            // Llenar UI con JS al DOM
                            uTemp.textContent = `${data.current_weather.temperature}°C`;
                            uWind.textContent = `Viento a ${data.current_weather.windspeed} km/h`;
                            uStatus.textContent = `En ${loc.name}`;

                            loader.style.display = 'none';
                            dataUI.style.display = 'block';

                            // Re-flow anim
                            dataUI.offsetHeight;
                            dataUI.style.transform = 'scale(1)';

                        } catch (err) {
                            loader.innerHTML = "<span style='color:red'>Error al contactar la API externa</span>";
                        }
                    }

                    if (btn) {
                        // Consumo de arranque automático simple
                        fetchWeather(locations[0]);

                        btn.onclick = () => {
                            const randomLoc = locations[Math.floor(Math.random() * locations.length)];
                            fetchWeather(randomLoc);
                        };
                    }
                }
            }
        ]
    },
    {
        category: "Módulo 5: Arquitectura CSS Experta",
        items: [
            {
                id: "css_expert_bem",
                shortTitle: "Metodología BEM y Clases",
                title: "BEM: Block, Element, Modifier",
                content: `
                    <h2>Arquitectura Escalable en CSS</h2>
                    <p>Cuando un proyecto crece, nombrar clases al azar (<code>.titulo</code>, <code>.rojo</code>) crea conflictos. BEM previene esto estableciendo un formato estricto: <code>bloque__elemento--modificador</code>.</p>
                    <pre><code>/* Bloque principal (Independiente) */
.tarjeta { background: white; padding: 20px; }

/* Elemento (Depende del bloque, usa 2 guiones bajos) */
.tarjeta__imagen { width: 100%; }
.tarjeta__titulo { font-size: 1.5rem; }

/* Modificador (Cambia estilo o estado, usa 2 guiones medios) */
.tarjeta--destacada { border: 2px solid gold; box-shadow: 0 0 10px gold; }
.tarjeta__titulo--grande { font-size: 2.5rem; }</code></pre>
                    <h3>¿Por qué BEM?</h3>
                    <p>Mantiene la <strong>Especificidad baja</strong> (siempre usas 1 clase y no selectores encadenados <code>.tarjeta h2.activo</code>) y permite que cualquier programador sepa la jerarquía HTML solo leyendo el CSS.</p>

                    <div class="tip-box">
                        <p class="box-title">🚀 Prueba BEM</p>
                        <ol>
                            <li>Crea un archivo <code>bem.html</code>.</li>
                            <li>Usa el CSS de arriba y crea dos tarjetas: una normal <code>.tarjeta</code> y una <code>.tarjeta--destacada</code>.</li>
                            <li>Observa cómo las clases descriptivas evitan que los estilos se mezclen por accidente.</li>
                        </ol>
                    </div>
                `
            },
            {
                id: "css_expert_math",
                shortTitle: "Funciones Matemáticas",
                title: "Matemáticas en CSS (Calc, Clamp)",
                content: `
                    <h2>Diseño Fluido sin Media Queries</h2>
                    <p>Funciones como <code>clamp()</code> permiten establecer un valor mínimo, un valor ideal (fluido) y un valor máximo resolviendo problemas de tipografía o anchos sin usar un solo <code>@media</code> breakpoint.</p>
                    <pre><code>.titulo-fluido {
    /* 
       min: 1.5rem 
       ideal: 5% del ancho de la pantalla (5vw)
       max: 3rem
    */
    font-size: clamp(1.5rem, 5vw, 3rem);
}

.caja-dinamica {
    /* Mezcla unidades absolutas y relativas con calc() */
    width: calc(100% - 40px);
}</code></pre>
                `
            },
            {
                id: "css_expert_nesting_containers",
                shortTitle: "CSS Nesting & Container Queries",
                title: "CSS Moderno y Arquitectura 2.0",
                content: `
                    <h2>CSS Nesting (Anidamiento Nativo)</h2>
                    <p>Durante años los desarrolladores dependían de SASS para escribir CSS anidado. Ahora, CSS soporta el anidamiento de forma nativa, permitiendo que escribas código más limpio y modular agrupando selectores hijos directamente dentro del padre.</p>
                    <pre><code>.tarjeta {
  background: white;
  padding: 1rem;
  
  /* Uso del ampersand '&' para hacer referencia al padre (.tarjeta) */
  &:hover {
    box-shadow: 0 5px 15px rgba(0,0,0,0.2);
  }

  /* Anidar hijos es tan simple como abrir llaves */
  .tarjeta__titulo {
    color: var(--primary);
  }
}</code></pre>

                    <div class="tip-box">
                        <p class="box-title">🚀 Prueba el Anidamiento (Nesting)</p>
                        <ol>
                            <li>Crea <code>nesting.html</code>.</li>
                            <li>Usa el CSS de arriba tal cual.</li>
                            <li>Abre el archivo en un navegador moderno (Chrome 112+, Edge 112+).</li>
                            <li>Verás que el hover funciona sin necesidad de SASS o compiladores externos.</li>
                        </ol>
                    </div>
                    
                    <h2>Container Queries: El nuevo Responsive</h2>
                    <p>Las <code>@media</code> queries tradicionales mutan el diseño si la pantalla del usuario (el Viewport) cambia. Pero si tu sitio está compuesto de mini-componentes, ¿qué pasa si la pantalla es grande pero el espacio donde pones la tarjeta es pequeño?</p>
                    <p>Acá es donde brillan las <strong>Container Queries</strong>: Puedes hacer que un componente reaccione <em>no al tamaño de la pantalla</em>, sino al tamaño del contenedor (div) padre donde estés metiendo el elemento.</p>
                    <pre><code>/* 1. Declarar al Padre como un "Contenedor" consultable */
.seccion-articulos {
  container-type: inline-size;
  container-name: lateral;
}

/* 2. El hijo pregunta "¿Qué tamaño tiene mi padre?" */
.tarjeta-interior {
  /* Diseño Mobile-First por defecto */
  display: block;
}

/* Si el contenedor (.seccion-articulos) tiene más de 500px... */
@container lateral (min-width: 500px) {
  .tarjeta-interior {
    display: grid;
    grid-template-columns: 100px 1fr;
    gap: 15px;
  }
}</code></pre>

                    <h3>El poder relacional: :has()</h3>
                    <p>CSS ha tenido selectores desde el padre al hijo (<code>.padre .hijo</code>), pero no había un selector en reversa. ¿Cómo afectar al padre si existe un hijo específico? Con el pseudo-selector <code>:has()</code>.</p>
                    <pre><code>/* Si una tarjeta contiene una imagen (tiene un hijo img) haz esto... */
.card:has(img) {
    padding: 0;
    overflow: hidden;
}

/* Si el formulario tiene algún input que está inválido (!), pinta el borde en rojo */
form:has(:invalid) {
    border: 2px solid red;
}</code></pre>
                `
            },
            {
                id: "css_expert_scroll",
                shortTitle: "Scroll-Driven Animations",
                title: "Animaciones controladas al hacer Scroll",
                content: `
                    <h2>¡Adiós JS para animar en Scroll!</h2>
                    <p>Históricamente usar JS ligado al evento <code>scroll</code> mataba el rendimiento. Hoy CSS trae de forma nativa la propiedad <code>animation-timeline</code>.</p>
                    <p>Puedes atar la línea de tiempo de una animación, al progreso de scroll de la ventana (Scroll Timeline) o a la visibilidad de un elemento según entra o sale de la pantalla (View Timeline).</p>
                    
                    <pre><code>/* Barra de progreso de lectura superior */
.progress-bar {
    position: fixed;
    top: 0; left: 0; right: 0; height: 5px;
    background: var(--accent-primary);
    transform-origin: 0% 50%;
    
    /* Atamos la animación temporal normalizada */
    animation: growProgress linear;
    /* Al progreso de scroll del elemento raíz (la página) */
    animation-timeline: scroll(root);
}

@keyframes growProgress {
    from { transform: scaleX(0); }
    to { transform: scaleX(1); }
}</code></pre>

                    <div class="tip-box">
                        <p class="box-title">💡 Soporte</p>
                        <p>Esta es una feature modernísima y altamente performante (corre en el hilo del Compositor en GPU). Ideal para animaciones Parallax super livianas.</p>
                    </div>
                `
            },
            {
                id: "css_expert_view_transitions",
                shortTitle: "View Transitions API",
                title: "Transiciones SPA Nativas (View Transitions)",
                content: `
                    <h2>El Santo Grial de la Web</h2>
                    <p>Las View Transitions permiten simular los hero-animations super fluidos de aplicaciones móviles iOS/Android... pero nativo en web con CSS/JS básico, sin montar monstruosas librerías en React o Vue.</p>
                    
                    <h3>El proceso mágico:</h3>
                    <p>Cuando disparas <code>document.startViewTransition(callback)</code>, el navegador saca un "Screenshot" congelado de la pantalla actual. Luego ejecuta tu <em>callback</em> (que es donde cambias el HTML, sacas elementos, pones clases). Inmediatamente toma otro screenshot. Para terminar, realiza una interpolación (cross-fade o morphing por defecto) entre la imagen vieja y la app nueva.</p>
                    
                    <pre><code>// En vez de simplemente hacer:
// cargarNuevaPantalla();

// Hacemos:
if (!document.startViewTransition) {
  cargarNuevaPantalla(); // Fallback navegadores viejos
} else {
  // Magia de un solo screenshot
  document.startViewTransition(() => {
    cargarNuevaPantalla(); 
  });
}</code></pre>
                    
                    <h3>Nombrando Elementos Específicos (Morphing)</h3>
                    <p>Si la pantalla A tiene la imagen del producto en pequeñito, y la pantalla B la tiene en gigante, dales a ambas cajas el mismo <code>view-transition-name</code> en CSS. ¡El navegador las conectará y verás a la imagen volar de una pantalla a la otra transformando su tamaño solita!</p>
                    
                    <pre><code>.miniatura-producto, .detalle-producto-grande {
    /* Mismo nombre en la página 1 y 2 */
    view-transition-name: poster-pelicula;
}</code></pre>
                `
            }
        ]
    },
    {
        category: "Módulo 6: JS Under The Hood",
        items: [
            {
                id: "js_expert_context",
                shortTitle: "Execution Context & Hoisting",
                title: "Cómo lee el motor tu código",
                content: `
                    <h2>Execution Context (Contexto de Ejecución)</h2>
                    <p>El motor V8 de Google (usado en Chrome o Node) lee JS en 2 fases: <strong>Creation Phase</strong> (Memoria) y <strong>Execution Phase</strong> (Ejecutar línea por línea). En la primera fase JS busca todas las variables y las sube a la memoria (Hoisting).</p>
                    
                    <h3>Hoisting Histórico</h3>
                    <p>Las variables creadas con <code>var</code> y las funciones tradicionales se "elevan" a la cima del archivo. Por eso puedes llamar a una función ANTES de escribirla:</p>
                    <pre><code>decirHola(); // Imprime: Hola (¡Funciona!)
// imprimirAdiós(); // Error Cannot access before initialization

function decirHola() { console.log("Hola"); } // Sube completo por Hoisting
const imprimirAdiós = () => { console.log("Adios"); } // Solo let/const no se inicializan</code></pre>
                `
            },
            {
                id: "js_expert_closures",
                shortTitle: "Closures y Scope Chain",
                title: "Clausuras: Memoria Privada",
                content: `
                    <h2>Scope Chain (Cadena de Alcance)</h2>
                    <p>Las funciones anidadas pueden acceder a variables de funciones externas, pero NO al revés. Esta es la base de la seguridad del lenguaje.</p>
                    
                    <h2>Las Clausuras (Closures)</h2>
                    <p>Un Closure ocurre cuando una función interna <strong>RECUERDA</strong> el estado de las variables de su función padre, ¡incluso si el padre ya terminó de ejecutarse!</p>
                    <pre><code>function crearContadorPrivado() {
    let count = 0; // Privada
    // Retornar una nueva función
    return function() {
        count++; // La función hija RECUERDA a 'count'
        console.log(count);
    };
}

const miContador = crearContadorPrivado();
// crearContadorPrivado terminó de ejecutarse acá.
// Pero miContador() todavía tiene la variable atrapada:
miContador(); // 1
miContador(); // 2
// NO existe forma desde afuera de hacer count = 0. Es seguro.</code></pre>

                    <div class="tip-box">
                        <p class="box-title">🚀 Ejercicio en Consola</p>
                        <ol>
                            <li>Copia la función <code>crearContadorPrivado</code> en tu consola (F12).</li>
                            <li>Ejecuta <code>const c1 = crearContadorPrivado();</code> y <code>const c2 = crearContadorPrivado();</code>.</li>
                            <li>Llama a <code>c1()</code> varias veces y luego a <code>c2()</code>. Verás que cada uno tiene su propia memoria privada independiente.</li>
                        </ol>
                    </div>
                `
            },
            {
                id: "js_expert_this",
                shortTitle: "This, Call, Apply, Bind",
                title: "Controlando el contexto 'this'",
                content: `
                    <h2>La locura del 'this'</h2>
                    <p>A diferencia de Java o C++, <code>this</code> en Javascript <strong>NO DEPENDE</strong> de dónde se escribió la función, sino de <strong>QUIÉN la está llamando</strong> al momento de ejecutarse.</p>
                    
                    <pre><code>const user = {
    name: "Alex",
    hablar() { console.log("Hola " + this.name); }
};

user.hablar(); // "Hola Alex"

// El truco en el que fallan todos los juniors:
const aliasFunc = user.hablar;
aliasFunc(); // "Hola undefined" -> ¡Acá 'this' ahora es Window (global)!</code></pre>

                    <h3>Corrigiendo el Contexto</h3>
                    <p>Puedes forzar manualmente a dónde apunta <code>this</code>.</p>
                    <ul>
                        <li><code>bind()</code>: Devuelve una copia amarrada fijamente a un objeto.</li>
                        <li><code>call() / apply()</code>: La ejecuta de inmediato forzándole el contexto temporalmente.</li>
                    </ul>
                `
            },
            {
                id: "js_expert_eventloop",
                shortTitle: "Event Loop & Microtasks",
                title: "Concurrencia en un hilo único",
                content: `
                    <h2>El Corazón de NodeJS y el Navegador</h2>
                    <p>JavaScript tiene un solo hilo de ejecución (Call Stack). Pero maneja peticiones lentas enviándolas a las Web APIs del navegador (C++). Cuando éstas terminan, las devuelven a JS usando Colas (Queues) para no interrumpir lo que esté haciendo.</p>
                    
                    <h3>Microtasks vs Macrotasks</h3>
                    <p>Existen dos colas de espera que nutren al Call Stack cuando está vacío:</p>
                    <ul>
                        <li><strong>Microtask Queue (Prioritaria VIP):</strong> Promesas (<code>.then</code>, <code>.catch</code>), <code>MutationObserver</code>, <code>queueMicrotask()</code>.</li>
                        <li><strong>Macrotask Queue (La plebe):</strong> <code>setTimeout</code>, <code>setInterval</code>, <code>requestAnimationFrame</code>, Eventos de DOM, fetch callbacks viejos.</li>
                    </ul>
                    
                    <pre><code>console.log("1. Síncrono (Call Stack directo)");

setTimeout(() => {
    console.log("2. Macrotask (Se atiende de último)");
}, 0);

Promise.resolve().then(() => {
    console.log("3. Microtask (Pasa primero que el Macro)");
});

// Salida: 1, 3, 2</code></pre>

                    <div class="tip-box">
                        <p class="box-title">🚀 Visualiza el Event Loop</p>
                        <ol>
                            <li>Copia el código de arriba en la consola.</li>
                            <li>Mira el orden de salida. Aunque el <code>setTimeout</code> dice "0 ms", la Promesa siempre gana porque es una Microtask.</li>
                            <li>¡Acabas de entender la prioridad del motor de JS!</li>
                        </ol>
                    </div>
                `
            }
        ]
    },
    {
        category: "Módulo 7: Patrones y APIs",
        items: [
            {
                id: "js_patterns_pubsub",
                shortTitle: "Patrón Observer / PubSub",
                title: "Comunicación Desacoplada",
                content: `
                    <h2>Sistema Angular/React en Vanilla</h2>
                    <p>El patrón Observer (Publicador/Suscriptor) es cómo funcionan las librerías modernas de estados globales (Zustand, Redux). En vez de que Componente A llame al Componente B, todos se "suscriben" a eventos genéricos.</p>
                    <pre><code>const PubSub = {
    events: {},
    // Inscribirse
    on(evento, callback) {
        if (!this.events[evento]) this.events[evento] = [];
        this.events[evento].push(callback);
    },
    // Notificar
    emit(evento, data) {
        if (this.events[evento]) {
            this.events[evento].forEach(cb => cb(data));
        }
    }
};

// Modulo 1: Escucha (Se suscribe)
PubSub.on("user_login", (user) => console.log("Login de " + user.name));

// Modulo 2: Emite el evento en cualquier parte del software
PubSub.emit("user_login", { name: "Maria" });</code></pre>
                `
            },
            {
                id: "js_web_components",
                shortTitle: "Web Components: Custom Elements",
                title: "Crea tus propias Etiquetas HTML",
                content: `
                    <h2>APIs Nivel Dios del Navegador</h2>
                    <p>Los navegadores modernos soportan <strong>Custom Elements</strong> y <strong>Shadow DOM</strong> nativamente. Puedes encapsular HTML, CSS y JS en una nueva etiqueta como <code>&lt;user-card&gt;</code> sin que el CSS global la corrompa.</p>
                    
                    <div class="exercise-box">
                        <h3>Demo Shadow DOM</h3>
                        <p>Al pulsar el botón declararemos globalmente en esta sesión la etiqueta <strong>&lt;btn-fantasma&gt;</strong>. Intentar inyectarlo creará botones oscuros sin depender de nuestras variables CSS.</p>
                        <button class="btn-primary" id="btnWCRun">Registrar Web Component</button>
                        <div id="wcOutput" style="margin-top:10px"></div>
                    </div>
                `,
                initScript: () => {
                    const btn = document.getElementById("btnWCRun");
                    const out = document.getElementById("wcOutput");

                    if (btn && out) {
                        btn.onclick = () => {
                            if (!customElements.get("btn-fantasma")) {
                                class BtnFantasma extends HTMLElement {
                                    constructor() {
                                        super();
                                        // Usar shadow DOM previene que el CSS de la web entre
                                        this.attachShadow({ mode: 'open' });
                                        this.shadowRoot.innerHTML = `
                                            <style>
                                                button {
                                                    background: #000; color: #0fff50; border: 2px solid #0fff50; 
                                                    padding: 10px 20px; font-family: monospace; cursor: pointer; border-radius: 5px;
                                                }
                                                button:hover { background: #0fff50; color: #000; }
                                            </style>
                                            <button><slot></slot></button>
                                        `;
                                    }
                                }
                                customElements.define("btn-fantasma", BtnFantasma);
                                btn.textContent = "¡Registrado!";
                                btn.classList.add("copied");
                            }
                            // Inyectar etiquetas propias personalizadas
                            out.innerHTML += "<btn-fantasma style='margin:10px'>Soy Inmune al CSS Externo</btn-fantasma>";
                        }
                    }
                }
            },
            {
                id: "js_expert_modern",
                shortTitle: "JS Moderno: ?? , ?. y ESM",
                title: "JavaScript ES2020+ y Modularidad",
                content: `
                    <h2>Encadenamiento Opcional (?.)</h2>
                    <p>El terror de la consola roja típica es <code>Cannot read properties of undefined</code>. Si tratas de acceder a una propiedad en una API que no existe, la app crashea de inmediato. <strong>Optional Chaining</strong> permite preguntar suavemente: ¿existe "address"? ¿existe "city"?.</p>
                    <pre><code>const responseAPI = { user: { name: "Pepe" } };

// Peligro antiguo: Crashea la web porque address no existe
// console.log(responseAPI.user.address.city); 

// Moderno: Devuelve 'undefined' de forma segura sin romper la aplicación
console.log(responseAPI?.user?.address?.city);</code></pre>
                    
                    <h2>Nullish Coalescing (??)</h2>
                    <p>Normalmente se usa el operador OR (<code>||</code>) para valores por defecto. Pero "0" y "" (vacío) se evalúan como falsos. Si 0 es un valor de negocio válido, estás frito. Nullish Coalescing (<code>??</code>) <em>SÓLO</em> chequea estrictamente datos "malos": <code>null</code> o <code>undefined</code>.</p>
                    <pre><code>const config = { speed: 0 };

// Inesperado: 0 es evaluado false, y le asigna 100 (¡Bug!)
const velocidadOld = config.speed || 100; // 100

// Moderno: Solo si speed es NADA (null o undef), dale defecto.
const velocidadNew = config.speed ?? 100; // 0 (Correcto)</code></pre>

                    <h2>ES Modules (ESM)</h2>
                    <p>La web moderna usa un sistema estandarizado para separar código en muchos archivos diferentes importando e exportando trozos concretos usando <code>import</code> y <code>export</code> nativo en lugar de enormes etiquetas script que desorganizan las cosas.</p>
                    <pre><code>// mathUtils.js
export const pi = 3.1415;
export function sumar(a, b) { return a + b; }

// main.js
import { pi, sumar } from './mathUtils.js';
console.log(sumar(5, 5) * pi);</code></pre>
                    <p>Para usarlo nativamente en HTML sólo añades <code>type="module"</code> a tu bloque: <code>&lt;script type="module" src="main.js"&gt;&lt;/script&gt;</code></p>
                `
            },
            {
                id: "js_api_indexeddb",
                shortTitle: "Almacenamiento: IndexedDB",
                title: "Bases de Datos en el Navegador",
                content: `
                    <h2>Más allá de LocalStorage</h2>
                    <p><code>localStorage</code> es síncrono (frene la UI) y sólo permite guardar Strings de hasta 5MB. Hoy, las Web Apps complejas (PWA) usan <strong>IndexedDB</strong>.</p>
                    <p>IndexedDB es una base de datos NoSQL real completa, integrada asincrónicamente en el navegador de los usuarios.</p>
                    
                    <h3>Características:</h3>
                    <ul>
                        <li>Asíncrona y transaccional.</li>
                        <li>Permite almacenar Gigabytes de datos, incluyendo Archivos Binarios (Blobs), Imágenes ArrayBuffers y Objetos Gigantes.</li>
                        <li>Permite consultas rápidas usando <code>Index</code> y buscar por rangos con cursores.</li>
                    </ul>
                    
                    <pre><code>// Como IndexedDB usa callbacks viejos, es best-practice envolverlo en Promesas
const request = window.indexedDB.open("SuperDB", 1);

request.onupgradeneeded = (event) => {
    const db = event.target.result;
    // Crea una tabla (ObjectStore) con la llave primaria "id"
    db.createObjectStore("usuarios", { keyPath: "id", autoIncrement: true });
};

request.onsuccess = (event) => {
    const db = event.target.result;
    // ... acá usas transacciones para guardar miles de objetos
};</code></pre>
                `
            }
        ]
    },
    {
        category: "Módulo 8: Rendimiento y Arquitecturas",
        items: [
            {
                id: "perf_web_vitals",
                shortTitle: "Core Web Vitals",
                title: "Métricas Vitales de Google",
                content: `
                    <h2>El Juez de Rendimiento y SEO</h2>
                    <p>Google dejó de usar métricas antiguas como el "Tiempo al primer Byte" para el SEO moderno. Ahora evalúan la experiencia en tres Core Web Vitals (Métricas Vitales Principales). Para ganar SEO, tienes que aprobarlas.</p>
                    
                    <h3>1. Largest Contentful Paint (LCP)</h3>
                    <p>Mide el <strong>rendimiento de carga</strong>. Marca el momento cuando el bloque de texto o imagen más gigantesca de la pantalla aparece frente al usuario. Debe ser menor a <strong>2.5 segundos</strong>. Optimización típica: Usar formatos WeBP y comprimir imágenes enormes encima de la página the "Above The Fold".</p>
                    
                    <h3>2. Cumulative Layout Shift (CLS)</h3>
                    <p>Mide la <strong>estabilidad visual</strong>. Es la exasperante experiencia de ir a tocar un botón, pero la página mueve todo hacia abajo sorpresivamente (quizás por un banner saltarín repentino). Debe ser menor a <strong>0.1 puntos</strong>. Solución: Dar siempre altura/anchura nativa a etiquetas <code>&lt;img width="500" height="300"&gt;</code> para separar espacio en blanco temprano en el render.</p>

                    <h3>3. Interaction to Next Paint (INP)</h3>
                    <p>Mide la <strong>vibración o "latencia visual" al tocar</strong>. Evaluando el tiempo que pasa desde que un usuario clickea/tapea cualquier parte hasta que el navegador procesa la respuesta e inicia el repintado del frame visual. Debe ser menor a <strong>200 milisegundos</strong>. Tu Javascript NO debe acaparar el hilo principal del DOM.</p>
                `
            },
            {
                id: "perf_web_workers",
                shortTitle: "Web Workers (Multihilo)",
                title: "Asincronía Paralela con Web Workers",
                content: `
                    <h2>Rompiendo el Hilo Único</h2>
                    <p>Javascript corre estrictamente en <strong>Un Solo Hilo (Single Thread)</strong>. Esto significa que si pones un bucle o matemática extremadamente pesada a ejecutarse, JS ocupará el CPU completo impidiendo al navegador reaccionar a los clicks, congelando la interfaz. (Fastidiando el INP, visto arriba).</p>

                    <h3>La solución: Trabajos Periféricos (Workers)</h3>
                    <p>Los <em>Web Workers</em> permiten mandar guiones enteros gigantes a Hilos Paralelos que calcula tu CPU detrás de escenas (como la cocina en un restaurante). Esto permite que el Hilo del DOM (El salón/meseros) opere libre de cargas y siga siendo fluido.</p>
                    <pre><code>// main.js - En tu app
// Creamos un hilo pesado nuevo y separado de UI
const miObrero = new Worker('calculos_pesadillas.js');

// Enviarle mensaje al obrero "Comienza tu tarea por allá"
miObrero.postMessage("INICIAR_CALCULOS");

// Esperar asincronamente un "Grito de término" de allá
miObrero.onmessage = function(eventoRecibido){
    console.log("¡El Obrera avisa que finalizó!: ", eventoRecibido.data);
};</code></pre>
                    <pre><code>// calculos_pesadillas.js - Operación escondida
onmessage = function(evento) {
    if(evento.data === "INICIAR_CALCULOS"){
         // Operaciones matematicas durisimas millonarias...
         let total = 0; for(let i=0; i < 900000000; i++) { total+=i; }
         
         // Terminamos de sudar: Envía aviso al jefe
         postMessage(total); 
    }
};</code></pre>
                    <p>La limitación vital: Esos "obreros" matemáticos están ciegos. <strong>Nunca</strong> pueden contactar o ver <code>document</code> (No hay DOM) o <code>window</code>. Solamente calculan cosas crudas de JavaScript como arrays y mandan el paquete limpio de regreso mediante <code>postMessage</code>.</p>
                `
            },
            {
                id: "perf_lazy_loading",
                shortTitle: "Lazy Loading Nativo",
                title: "Optimización de Recursos bajo demanda",
                content: `
                    <h2>No cargues lo que no se ve</h2>
                    <p>En lugar de que el navegador descargue las 50 imágenes HD de tu página al entrar, retrasando el Largest Contentful Paint (LCP), puedes instruirle que descargue imágenes e iframes <strong>SOLO cuando el usuario haga scroll hacia ellos</strong>.</p>
                    
                    <h3>El atributo mágico: loading="lazy"</h3>
                    <p>Ya no necesitas complejas librerías de JS para esto. Hoy en día basta con añadir un simple atributo HTML e indicando explícitamente el ancho y alto.</p>
                    
                    <pre><code>&lt;!-- Evita el Cumulative Layout Shift (CLS) declarando dimensiones --&gt;
&lt;img 
    src="imagen-super-pesada-del-footer.jpg" 
    loading="lazy" 
    alt="Ejemplo de Performance" 
    width="800" 
    height="600"
/&gt;

&lt;!-- Funciona brutal para mapas pesados de Google y Videos incrustados --&gt;
&lt;iframe 
    src="https://youtube.com/..." 
    loading="lazy"
&gt;&lt;/iframe&gt;</code></pre>
                    <div class="tip-box">
                        <p class="box-title">🛑 Excepción de Oro</p>
                        <p><strong>NUNCA</strong> le pongas <code>loading="lazy"</code> a la primera imagen que ve el usuario apenas carga la web (el "Hero image"). Hacerlo destruirá el rendimiento LCP. El Lazy Loading es sólo para el contenido "Under the fold" (lo que hay que ir bajando para ver).</p>
                    </div>
                `
            },
            {
                id: "js_async_await",
                shortTitle: "Asincronía: Promesas y Async",
                title: "JavaScript Asíncrono: El Corazón de las APIs",
                content: `
                    <h2>¿Qué es la Asincronía?</h2>
                    <p>JavaScript es "single-threaded", pero puede manejar tareas que tardan tiempo (como pedir datos a un servidor) sin congelar la pantalla. Esto se logra mediante el <strong>Event Loop</strong> y las <strong>Promesas</strong>.</p>
                    
                    <div class="info-box">
                        <p class="box-title">💡 La Metáfora del Restaurante</p>
                        <p><strong>Síncrono:</strong> Pides comida y te quedas parado en la caja hasta que te la dan. Nadie más puede pedir.</p>
                        <p><strong>Asíncrono:</strong> Pides comida, te dan un "beeper" (Promesa) y te sientas. Cuando el beeper suena, recoges tu comida. Mientras tanto, el cajero atiende a otros.</p>
                    </div>

                    <h3>Fetch API: Consumo de Datos Reales</h3>
                    <p><code>fetch()</code> es la forma moderna de traer datos. Devuelve una Promesa que "promete" entregarte una respuesta.</p>
                    <pre><code>async function obtenerDatos() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users/1');
        const data = await response.json();
        console.log("Usuario:", data.name);
    } catch (error) {
        console.error("Fallo la red:", error);
    }
}</code></pre>

                    <div class="exercise-box">
                        <h3>Simulador de Red en Vivo</h3>
                        <p>Haz clic en el botón para simular una petición a una API de usuarios.</p>
                        <button class="btn-primary" id="simularFetchBtn">Ejecutar Fetch Simulado</button>
                        <div class="output-area" id="fetchOutput" style="min-height:60px; margin-top:15px; display:flex; align-items:center; justify-content:center;">
                            Esperando acción...
                        </div>
                    </div>
                `,
                initScript: () => {
                    const btn = document.getElementById('simularFetchBtn');
                    const output = document.getElementById('fetchOutput');
                    if (btn && output) {
                        btn.onclick = async () => {
                            btn.disabled = true;
                            output.innerHTML = '<div class="splash-spinner" style="width:30px; height:30px; border-width:3px"></div>';

                            // Simular retardo de red
                            await new Promise(r => setTimeout(r, 1500));

                            try {
                                const res = await fetch('https://jsonplaceholder.typicode.com/users');
                                const users = await res.json();
                                const randomUser = users[Math.floor(Math.random() * users.length)];

                                output.innerHTML = `
                                    <div class="success-anim" style="text-align:left; width:100%">
                                        <p style="margin:0; color:var(--gl-accent)"><strong>✓ Datos Recibidos:</strong></p>
                                        <p style="margin:5px 0 0">Nombre: ${randomUser.name}<br>Email: ${randomUser.email}</p>
                                    </div>
                                `;
                                if (window.showNotify) window.showNotify('Datos sincronizados con éxito', 'success');
                            } catch (e) {
                                output.innerHTML = '<p style="color:#ef4444">Error al conectar con la API</p>';
                            } finally {
                                btn.disabled = false;
                            }
                        };
                    }
                }
            }
        ]
    },
    {
        category: "Proyecto Final Masterclass",

        items: [
            {
                id: "project_vanilla_spa",
                shortTitle: "Dashboard Reactivo MVC",
                title: "Mini-Framework Vanilla (Estado Reactivo)",
                content: `
                    <h2>La Ilusión de los Frameworks</h2>
                    <p>Librerías como React o Vue "reaccionan" a cambios de variables (Estado) y repintan la interfaz automáticamente. Vamos a programar nuestro propio <strong>Mini-Framework Reactivo</strong> en puro JS usando el patrón MVC, <code>Proxies</code> de JS y un poco del DOM nativo.</p>
                    
                    <div class="exercise-box" style="border-color: #61dafb; background: rgba(97, 218, 251, 0.05);">
                        <h3 style="color: #61dafb; margin-top:0">⚛️ Reactive JS Counter</h3>
                        <p style="color: var(--text-secondary); margin-bottom: 20px;">Este número está suscrito a un Proxy global de "Estado". Si el "Estado" cambia en la memoria RAM, el HTML se repinta solo, exactamente como React <code>useState()</code>.</p>
                        
                        <div style="font-size: 3rem; font-weight: 700; text-align: center; margin: 2rem 0; color: white;" id="mvc-view-count">
                            Cargando Estado...
                        </div>
                        
                        <div style="display:flex; gap:10px; justify-content:center;">
                            <button class="btn-primary" id="mvc-btn-sub" style="background:#e11d48; max-width:150px">Restar -1</button>
                            <button class="btn-primary" id="mvc-btn-add" style="background:#22c55e; max-width:150px">Sumar +1</button>
                        </div>
                    </div>

                    <h3>¿Cómo está construido este componente?</h3>
                    <p>1. <strong>El Modelo (State):</strong> Un Objeto que guarda la cuenta literal.</p>
                    <p>2. <strong>El Controlador (Proxy):</strong> Una trampa en la memoria. Cuando detecta que el Modelo cambió, le grita a la Vista que debe actualizarse.</p>
                    <p>3. <strong>La Vista (UI):</strong> Solamente dibuja lo que el Modelo le dice. No tiene lógica de matemáticas en sus botones, sus botones solo ordenan cambios al Estado Global.</p>
                `,
                initScript: () => {
                    const btnAdd = document.getElementById("mvc-btn-add");
                    const btnSub = document.getElementById("mvc-btn-sub");
                    const viewEl = document.getElementById("mvc-view-count");

                    if (btnAdd && btnSub && viewEl) {
                        // 1. EL MODELO DE DATOS INICIAL
                        const dataStore = { counter: 0 };

                        // 2. FUNCIÓN DE RENDERIZADO (Se llama al cambiar el estado)
                        const renderView = () => {
                            viewEl.textContent = state.counter;
                            // Animación de repintado React-style
                            viewEl.style.transform = "scale(1.2)";
                            viewEl.style.color = "#61dafb";
                            setTimeout(() => {
                                viewEl.style.transform = "scale(1)";
                                viewEl.style.color = "white";
                            }, 150);
                        };

                        // 3. EL PROXY (Traductor reactivo que detecta cambios - ESTO HACE VUE.JS por debajo)
                        const state = new Proxy(dataStore, {
                            set(target, property, value) {
                                target[property] = value; // 1. Cambiar valor en RAM
                                renderView();             // 2. Disparar el Repintado Automático de UI
                                return true;
                            }
                        });

                        // Arrancar Primera Vez
                        renderView();

                        // 4. EL CONTROLADOR (Solo interactúa mandando comandos al Proxy State)
                        btnAdd.onclick = () => { state.counter++; };
                        btnSub.onclick = () => { state.counter--; };
                    }
                }
            },
            {
                id: "project_api_dashboard",
                shortTitle: "Dashboard API en Vanilla JS",
                title: "Proyecto: Dashboard SPA de Usuarios",
                content: `
                    <h2>Consumiendo APIs y Renderizando a Gran Escala</h2>
                    <p>Vamos a unir todo lo aprendido: <code>fetch</code>, promesas <code>async/await</code>, eventos y DOM Avanzado (DocumentFragment), con una UI arquitecturada en Glassmorphism usando CSS Flexbox/Grid. Esta es la base de cómo funciona cualquier panel de administración moderno.</p>
                    
                    <div class="app-dashboard-demo glass-panel" style="padding: 1.5rem; margin: 2rem 0;">
                        <div style="display: flex; gap: 1rem; margin-bottom: 1.5rem; flex-wrap: wrap;">
                            <input type="text" id="dash-search" placeholder="Buscar por nombre..." style="flex: 1; padding: 0.8rem 1rem; border-radius: 8px; border: 1px solid var(--glass-border); background: rgba(0,0,0,0.3); color: white; min-width: 200px;">
                            <select id="dash-filter" style="padding: 0.8rem 1rem; border-radius: 8px; border: 1px solid var(--glass-border); background: rgba(0,0,0,0.3); color: white;">
                                <option value="all">Todos los roles</option>
                                <option value="admin">Administrador</option>
                                <option value="user">Usuario normal</option>
                            </select>
                            <button id="dash-refresh-btn" class="btn-primary" style="margin: 0; padding: 0.8rem 1.5rem;">Cargar API</button>
                        </div>

                        <div id="dash-loader" style="display: none; text-align: center; padding: 2rem; color: var(--accent-primary);">
                            <div style="width: 40px; height: 40px; border: 4px solid var(--accent-primary); border-top-color: transparent; border-radius: 50%; animation: dashSpin 1s linear infinite; margin: 0 auto 1rem;"></div>
                            Descargando base de datos segura...
                        </div>

                        <div id="dash-error" style="display: none; color: #ef4444; background: rgba(239,68,68,0.1); padding: 1rem; border-radius: 8px; text-align: center;"></div>

                        <div id="dash-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 1rem;">
                            <!-- Las tarjetas se inyectan del lado del cliente aquí -->
                        </div>
                    </div>

                    <style>
                        @keyframes dashSpin { to { transform: rotate(360deg); } }
                        .dash-card {
                            background: rgba(255,255,255,0.03);
                            border: 1px solid rgba(255,255,255,0.08);
                            border-radius: 12px;
                            padding: 1.25rem;
                            transition: transform 0.3s ease, background 0.3s ease;
                            display: flex;
                            align-items: center;
                            gap: 1rem;
                        }
                        .dash-card:hover {
                            transform: translateY(-5px);
                            background: rgba(139,92,246,0.1);
                            border-color: rgba(139,92,246,0.3);
                        }
                        .dash-avatar {
                            width: 50px;
                            height: 50px;
                            border-radius: 50%;
                            background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
                            display: flex;
                            align-items: center;
                            justify-content: center;
                            font-weight: bold;
                            font-size: 1.2rem;
                            color: white;
                            flex-shrink: 0;
                            box-shadow: 0 4px 10px rgba(0,0,0,0.2);
                        }
                        .dash-info { overflow: hidden; }
                        .dash-info h4 { margin: 0 0 0.2rem 0; font-size: 1.05rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
                        .dash-info p { margin: 0; font-size: 0.85rem; color: var(--text-secondary); line-height: 1.2; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
                        .dash-badge { 
                            display: inline-block; 
                            padding: 0.2rem 0.5rem; 
                            border-radius: 99px; 
                            font-size: 0.7rem; 
                            font-weight: bold; 
                            margin-top: 0.5rem; 
                        }
                        .badge-admin { background: rgba(239,68,68,0.2); color: #fca5a5; border: 1px solid rgba(239,68,68,0.3); }
                        .badge-user { background: rgba(59,130,246,0.2); color: #93c5fd; border: 1px solid rgba(59,130,246,0.3); }
                    </style>
                `,
                initScript: () => {
                    const btnRefresh = document.getElementById("dash-refresh-btn");
                    const grid = document.getElementById("dash-grid");
                    const loader = document.getElementById("dash-loader");
                    const errorBox = document.getElementById("dash-error");
                    const inputSearch = document.getElementById("dash-search");
                    const selectFilter = document.getElementById("dash-filter");

                    if (!btnRefresh || !grid) return;

                    let usersData = [];

                    // Array mockeado extenso de Usuarios API simulada
                    const MOCK_API = [
                        { id: 1, name: "Ana Torres", email: "ana.torres@empresa.com", role: "admin" },
                        { id: 2, name: "Carlos Ruiz", email: "cruiz@empresa.com", role: "user" },
                        { id: 3, name: "Elena Gómez", email: "elena@empresa.com", role: "user" },
                        { id: 4, name: "Fernando Salas", email: "fsalas.dev@empresa.com", role: "admin" },
                        { id: 5, name: "Maria Nuñez", email: "maria99@empresa.com", role: "user" },
                        { id: 6, name: "Roberto Peña", email: "roberto@empresa.com", role: "user" },
                        { id: 7, name: "Patricia Vega", email: "pvega@empresa.com", role: "admin" },
                        { id: 8, name: "Luis Jiménez", email: "ljimenez@empresa.com", role: "user" },
                    ];

                    // Función central fetch (simulada con delay)
                    const fetchUsers = () => {
                        return new Promise((resolve) => {
                            setTimeout(() => resolve(MOCK_API), 800);
                        });
                    };

                    const renderUsers = (users) => {
                        grid.innerHTML = "";
                        if (users.length === 0) {
                            grid.innerHTML = "<p style='grid-column: 1/-1; text-align: center; color: var(--text-secondary); padding: 2rem 0;'>No hay resultados para la búsqueda.</p>";
                            return;
                        }

                        // Uso de DocumentFragment para alta performance en DOM (Módulo 4)
                        const fragment = document.createDocumentFragment();

                        users.forEach(user => {
                            const card = document.createElement("div");
                            card.className = "dash-card";
                            const initials = user.name.split(" ").map(n => n[0]).join("");

                            card.innerHTML = `
                                <div class="dash-avatar">${initials}</div>
                                <div class="dash-info">
                                    <h4>${user.name}</h4>
                                    <p>${user.email}</p>
                                    <span class="dash-badge ${user.role === 'admin' ? 'badge-admin' : 'badge-user'}">
                                        ${user.role.toUpperCase()}
                                    </span>
                                </div>
                            `;
                            fragment.appendChild(card);
                        });
                        grid.appendChild(fragment);
                    };

                    const loadDashboard = async () => {
                        grid.innerHTML = "";
                        errorBox.style.display = "none";
                        loader.style.display = "block";

                        try {
                            const data = await fetchUsers();
                            usersData = data;
                            // Pre-aplicar los filtros existentes
                            filterDashboard();
                        } catch (err) {
                            errorBox.textContent = "Error de red al cargar los usuarios.";
                            errorBox.style.display = "block";
                        } finally {
                            loader.style.display = "none";
                        }
                    };

                    const filterDashboard = () => {
                        const term = inputSearch.value.toLowerCase();
                        const role = selectFilter.value;

                        const filtered = usersData.filter(user => {
                            const matchName = user.name.toLowerCase().includes(term);
                            const matchRole = role === "all" ? true : user.role === role;
                            return matchName && matchRole;
                        });

                        renderUsers(filtered);
                    };

                    btnRefresh.addEventListener("click", loadDashboard);
                    inputSearch.addEventListener("input", filterDashboard);
                    selectFilter.addEventListener("change", filterDashboard);

                    // Inicialización auto
                    loadDashboard();
                }
            }
        ]
    },
    {
        category: "Módulo 9: Jinja — Motor de Plantillas",
        items: [
            {
                id: "jinja_intro",
                shortTitle: "¿Qué es Jinja?",
                title: "Jinja2: El Motor de Plantillas de Python",
                content: `
                    <div class="summary-box">
                        <h4>En esta lección aprenderás</h4>
                        <ul>
                            <li>Qué es un motor de plantillas y por qué existen.</li>
                            <li>Cómo Jinja2 conecta el Backend (Python/Flask) con el HTML del Frontend.</li>
                            <li>La diferencia entre renderizado en servidor vs cliente.</li>
                            <li>Los 3 tipos de delimitadores de Jinja: <span class="jinja-var">{{ }}</span>, <span class="jinja-tag">{% %}</span>, <span class="jinja-comment">{# #}</span>.</li>
                        </ul>
                        <div class="lesson-meta">
                            <span class="difficulty-badge advanced">Avanzado</span>
                            <span>⏱ 15 min</span>
                        </div>
                    </div>

                    <h2>¿Qué es un Motor de Plantillas?</h2>
                    <p>Imagina que tienes una tienda online con 500 productos. <strong>No vas a crear 500 archivos HTML</strong> idénticos cambiando solo el nombre y precio. Un <strong>motor de plantillas</strong> es un programa que toma un "molde" HTML y lo rellena automáticamente con datos dinámicos del servidor.</p>

                    <div class="analogy-box">
                        <p class="box-title">Analogía: La Carta Personalizada</p>
                        <p>Jinja funciona como las cartas de correo masivo: escribes UNA carta con huecos <code>{{ nombre }}</code> y <code>{{ ciudad }}</code>, y el sistema genera 1000 cartas distintas rellenando cada hueco con datos de tu base de datos.</p>
                    </div>

                    <h2>¿Por qué Jinja2 específicamente?</h2>
                    <p><strong>Jinja2</strong> es el motor de plantillas estándar del ecosistema Python. Es usado por:</p>
                    <ul>
                        <li><strong>Flask</strong> — El microframework web más popular de Python.</li>
                        <li><strong>Django</strong> — Usa su propio motor inspirado en Jinja (Django Template Language).</li>
                        <li><strong>Ansible</strong> — Herramienta de automatización DevOps.</li>
                        <li><strong>FastAPI</strong> — Puede integrarlo opcionalmente para renderizar HTML.</li>
                    </ul>

                    <h2>Servidor vs Cliente: ¿Dónde se renderiza?</h2>
                    <p>Con JavaScript (React, Vue), el HTML se construye <strong>en el navegador del usuario</strong> (Client-Side Rendering). Con Jinja, el HTML se construye <strong>en el servidor</strong> (Server-Side Rendering) antes de enviarse al navegador.</p>

                    <div class="info-box">
                        <p class="box-title">💡 Concepto Clave</p>
                        <p>El usuario NUNCA ve el código Jinja. El servidor ejecuta Jinja, produce HTML puro, y ESO es lo que el navegador recibe. Es invisible para el cliente.</p>
                    </div>

                    <h2>Los 3 Delimitadores de Jinja</h2>
                    <table class="reference-table">
                        <thead>
                            <tr><th>Delimitador</th><th>Propósito</th><th>Ejemplo</th></tr>
                        </thead>
                        <tbody>
                            <tr><td><span class="jinja-var">{{ }}</span></td><td>Imprimir una variable o expresión</td><td><code>{{ usuario.nombre }}</code></td></tr>
                            <tr><td><span class="jinja-tag">{% %}</span></td><td>Ejecutar lógica (if, for, block)</td><td><code>{% if activo %}</code></td></tr>
                            <tr><td><span class="jinja-comment">{# #}</span></td><td>Comentario (invisible en output)</td><td><code>{# TODO: arreglar esto #}</code></td></tr>
                        </tbody>
                    </table>

                    <pre><code>{# Esto es un comentario Jinja — NO aparece en el HTML final #}

&lt;h1&gt;{{ titulo }}&lt;/h1&gt;

{% else %}
    &lt;p&gt;No hay productos disponibles.&lt;/p&gt;
{% endif %}</code></pre>

                    <div class="tip-box">
                        <p class="box-title">🚀 Cómo probar Jinja2</p>
                        <ol>
                            <li>A diferencia del HTML/JS normal, Jinja necesita un servidor <strong>Python</strong>.</li>
                            <li>Instala Flask: <code>pip install flask</code>.</li>
                            <li>Crea un archivo <code>app.py</code> con una ruta que use <code>render_template</code>.</li>
                            <li>Guarda tu HTML con Jinja en una carpeta llamada <code>templates/</code>.</li>
                            <li>Ejecuta <code>python app.py</code> y visita <code>localhost:5000</code>.</li>
                        </ol>
                    </div>

                    <div class="quiz-container" id="quizContainer"></div>
                `,
                quiz: [
                    {
                        question: "¿Cuál es la diferencia fundamental entre Jinja (Server-Side) y React (Client-Side)?",
                        options: [
                            "No hay diferencia, ambos generan HTML igual",
                            "Jinja genera el HTML en el servidor ANTES de enviarlo al navegador; React lo construye en el navegador del usuario",
                            "React es para Python y Jinja es para JavaScript",
                            "Jinja solo funciona con bases de datos SQL"
                        ],
                        correct: 1,
                        explanation: "Jinja procesa las plantillas en el servidor (Python) y envía HTML puro al navegador. El usuario nunca ve código Jinja. React, en cambio, envía JavaScript al navegador y construye el HTML dinámicamente en el cliente."
                    },
                    {
                        question: "¿Qué delimitador de Jinja se usa para IMPRIMIR el valor de una variable en el HTML?",
                        options: [
                            "{% variable %}",
                            "{{ variable }}",
                            "{# variable #}",
                            "<%= variable %>"
                        ],
                        correct: 1,
                        explanation: "Las dobles llaves {{ }} son el delimitador de expresiones en Jinja. Todo lo que pongas dentro se evalúa y se imprime como texto en el HTML resultante."
                    },
                    {
                        question: "¿Qué pasa con el contenido dentro de {# ... #} en Jinja?",
                        options: [
                            "Se muestra como un comentario HTML visible en el código fuente",
                            "Se ejecuta como código Python en el servidor",
                            "Se elimina completamente — no aparece ni en el HTML ni en el código fuente del navegador",
                            "Se convierte en un console.log() de JavaScript"
                        ],
                        correct: 2,
                        explanation: "Los comentarios Jinja {# #} son completamente eliminados durante el renderizado. A diferencia de <!-- comentarios HTML -->, NO aparecen en el código fuente que el navegador recibe."
                    }
                ]
            },
            {
                id: "jinja_variables",
                shortTitle: "Variables y Expresiones {{ }}",
                title: "Renderizado de Variables en Jinja",
                content: `
                    <div class="summary-box">
                        <h4>En esta lección aprenderás</h4>
                        <ul>
                            <li>Cómo renderizar variables simples y propiedades de objetos.</li>
                            <li>Acceso a diccionarios y listas desde plantillas.</li>
                            <li>Expresiones matemáticas y concatenación dentro de <span class="jinja-var">{{ }}</span>.</li>
                        </ul>
                        <div class="lesson-meta">
                            <span class="difficulty-badge advanced">Avanzado</span>
                            <span>⏱ 15 min</span>
                        </div>
                    </div>

                    <h2>Variables simples</h2>
                    <p>En Flask, pasas variables desde Python a la plantilla con <code>render_template()</code>. Jinja las recibe y las imprime con <span class="jinja-var">{{ }}</span>.</p>

                    <div class="context-panel">
                        <pre><code># Python (Flask) — El backend envía estos datos:
@app.route('/')
def index():
    return render_template('index.html',
        nombre="Miguel",
        edad=32,
        activo=True
    )</code></pre>
                    </div>

                    <pre><code>{# Plantilla Jinja (index.html) #}
&lt;h1&gt;Hola, {{ nombre }}&lt;/h1&gt;
&lt;p&gt;Tienes {{ edad }} años.&lt;/p&gt;
&lt;p&gt;Estado: {{ "Activo" if activo else "Inactivo" }}&lt;/p&gt;</code></pre>

                    <div class="jinja-preview">
                        <div class="jinja-preview-output">&lt;h1&gt;Hola, Miguel&lt;/h1&gt;
&lt;p&gt;Tienes 32 años.&lt;/p&gt;
&lt;p&gt;Estado: Activo&lt;/p&gt;</div>
                    </div>

                    <h2>Acceso a objetos y diccionarios</h2>
                    <p>Jinja permite acceder a propiedades de objetos con <strong>punto</strong> (<code>.</code>) o <strong>corchetes</strong> (<code>[]</code>). Ambos son equivalentes.</p>

                    <pre><code>{# Si el backend envía: usuario = {"nombre": "Ana", "rol": "admin"} #}

{{ usuario.nombre }}      → Ana
{{ usuario["nombre"] }}   → Ana (equivalente)
{{ usuario.rol|upper }}   → ADMIN</code></pre>

                    <h2>Expresiones dentro de {{ }}</h2>
                    <p>Puedes hacer matemáticas, concatenación y operaciones ternarias directamente:</p>
                    <pre><code>{{ precio * 1.19 }}                  → Precio con IVA
{{ "Sr." ~ " " ~ nombre }}           → Concatenación con ~
{{ items|length }} productos         → Cantidad de elementos
{{ edad >= 18 }}                     → True o False</code></pre>

                    <div class="exercise-box">
                        <h3>🧪 Playground Jinja en Vivo</h3>
                        <p>Escribe una plantilla Jinja y observa cómo se renderiza con el contexto dado.</p>
                        <div class="context-panel">
                            <pre><code>nombre = "Miguel", ciudad = "Bogotá", edad = 32</code></pre>
                        </div>
                        <div class="jinja-playground">
                            <div class="jinja-playground-input">
                                <div class="jinja-playground-label">📝 Plantilla Jinja</div>
                                <textarea id="jinjaPlayground1">Hola {{ nombre|upper }}, bienvenido a {{ ciudad }}.
Tienes {{ edad }} años.</textarea>
                            </div>
                            <div class="jinja-playground-output">
                                <div class="jinja-playground-label">⚡ Output Renderizado</div>
                                <div class="jinja-playground-result" id="jinjaResult1">Haz clic en Renderizar...</div>
                            </div>
                        </div>
                        <button class="btn-primary" id="jinjaRenderBtn1">Renderizar Plantilla</button>
                    </div>

                    <div class="quiz-container" id="quizContainer"></div>
                `,
                initScript: () => {
                    const btn = document.getElementById('jinjaRenderBtn1');
                    const input = document.getElementById('jinjaPlayground1');
                    const output = document.getElementById('jinjaResult1');
                    if (btn && input && output) {
                        const ctx = { nombre: "Miguel", ciudad: "Bogotá", edad: 32 };
                        const render = () => {
                            try {
                                output.textContent = window.simpleJinjaRender(input.value, { ...ctx });
                            } catch (e) { output.textContent = "Error: " + e.message; }
                        };
                        btn.onclick = render;
                        render();
                    }
                },
                quiz: [
                    {
                        question: "¿Cuál es la forma correcta de acceder a la propiedad 'email' de un objeto 'usuario' en Jinja?",
                        options: [
                            "{% usuario.email %}",
                            "{{ usuario.email }}",
                            "${usuario.email}",
                            "<%= usuario.email %>"
                        ],
                        correct: 1,
                        explanation: "Se usan las dobles llaves {{ }} para imprimir valores. El acceso a propiedades se hace con punto (.) igual que en Python o JavaScript."
                    },
                    {
                        question: "¿Qué operador usa Jinja para concatenar strings dentro de {{ }}?",
                        options: [
                            "El operador + como en JavaScript",
                            "El operador ~ (tilde)",
                            "La función concat()",
                            "No se puede concatenar en Jinja"
                        ],
                        correct: 1,
                        explanation: "En Jinja, el operador ~ concatena strings. Aunque + también funciona con strings, ~ es el operador oficial de concatenación que convierte automáticamente a string."
                    }
                ]
            },
            {
                id: "jinja_filters",
                shortTitle: "Filtros Built-in",
                title: "Filtros Jinja: Transformar Datos en Plantilla",
                content: `
                    <div class="summary-box">
                        <h4>En esta lección aprenderás</h4>
                        <ul>
                            <li>Qué son los filtros y cómo se aplican con el pipe <code>|</code>.</li>
                            <li>Los filtros más usados: upper, lower, default, length, join, safe, truncate.</li>
                            <li>Encadenar múltiples filtros.</li>
                        </ul>
                        <div class="lesson-meta">
                            <span class="difficulty-badge advanced">Avanzado</span>
                            <span>⏱ 12 min</span>
                        </div>
                    </div>

                    <h2>¿Qué son los Filtros?</h2>
                    <p>Los filtros transforman el valor de una variable <strong>antes de imprimirlo</strong>. Se aplican con el símbolo pipe <code>|</code> (como en la terminal de Linux). Algunos aceptan argumentos entre paréntesis.</p>

                    <div class="analogy-box">
                        <p class="box-title">Analogía: La línea de montaje</p>
                        <p>Imagina una fábrica: el dato entra por un lado y pasa por "estaciones de filtrado" (|upper → |truncate → |default). Cada estación lo transforma y lo pasa a la siguiente. Al final sale el producto terminado al HTML.</p>
                    </div>

                    <h2>Tabla de Filtros Esenciales</h2>
                    <table class="reference-table">
                        <thead><tr><th>Filtro</th><th>Función</th><th>Ejemplo</th><th>Resultado</th></tr></thead>
                        <tbody>
                            <tr><td><code>upper</code></td><td>Mayúsculas</td><td><code>{{ "hola"|upper }}</code></td><td>HOLA</td></tr>
                            <tr><td><code>lower</code></td><td>Minúsculas</td><td><code>{{ "MUNDO"|lower }}</code></td><td>mundo</td></tr>
                            <tr><td><code>capitalize</code></td><td>Primera letra mayúscula</td><td><code>{{ "python"|capitalize }}</code></td><td>Python</td></tr>
                            <tr><td><code>title</code></td><td>Cada palabra capitalizada</td><td><code>{{ "hola mundo"|title }}</code></td><td>Hola Mundo</td></tr>
                            <tr><td><code>default('x')</code></td><td>Valor si es vacío/null</td><td><code>{{ bio|default('Sin bio') }}</code></td><td>Sin bio</td></tr>
                            <tr><td><code>length</code></td><td>Cantidad de elementos</td><td><code>{{ lista|length }}</code></td><td>5</td></tr>
                            <tr><td><code>join(', ')</code></td><td>Unir lista en string</td><td><code>{{ tags|join(', ') }}</code></td><td>py, js, css</td></tr>
                            <tr><td><code>truncate(20)</code></td><td>Cortar texto largo</td><td><code>{{ desc|truncate(20) }}</code></td><td>Este es un texto m...</td></tr>
                            <tr><td><code>safe</code></td><td>No escapar HTML</td><td><code>{{ html_raw|safe }}</code></td><td>Renderiza HTML directo</td></tr>
                            <tr><td><code>reverse</code></td><td>Invertir string/lista</td><td><code>{{ "abc"|reverse }}</code></td><td>cba</td></tr>
                        </tbody>
                    </table>

                    <h2>Encadenamiento de Filtros</h2>
                    <p>Puedes aplicar varios filtros en secuencia, cada uno transforma la salida del anterior:</p>
                    <pre><code>{{ nombre|lower|capitalize }}     → "miguel" → "Miguel"
{{ descripcion|truncate(50)|safe }}
{{ tags|sort|join(' · ') }}</code></pre>

                    <div class="warning-box">
                        <p class="box-title">⚠ Cuidado con safe</p>
                        <p>El filtro <code>|safe</code> desactiva el auto-escape de Jinja. Si la variable contiene HTML del USUARIO (input no sanitizado), podrías abrir una vulnerabilidad XSS. Solo usa <code>|safe</code> con contenido que TÚ controlas.</p>
                    </div>

                    <div class="exercise-box">
                        <h3>🧪 Playground de Filtros</h3>
                        <p>Prueba diferentes filtros con estas variables:</p>
                        <div class="context-panel">
                            <pre><code>texto = "desarrollo web moderno", tags = ["html","css","js","jinja"]</code></pre>
                        </div>
                        <div class="jinja-playground">
                            <div class="jinja-playground-input">
                                <div class="jinja-playground-label">📝 Plantilla</div>
                                <textarea id="jinjaPlayground2">Título: {{ texto|title }}
Tags: {{ tags|join(' · ') }}
Total: {{ tags|length }} tecnologías
Rev: {{ texto|reverse }}</textarea>
                            </div>
                            <div class="jinja-playground-output">
                                <div class="jinja-playground-label">⚡ Output</div>
                                <div class="jinja-playground-result" id="jinjaResult2"></div>
                            </div>
                        </div>
                        <button class="btn-primary" id="jinjaRenderBtn2">Renderizar</button>
                    </div>

                    <div class="quiz-container" id="quizContainer"></div>
                `,
                initScript: () => {
                    const btn = document.getElementById('jinjaRenderBtn2');
                    const input = document.getElementById('jinjaPlayground2');
                    const output = document.getElementById('jinjaResult2');
                    if (btn && input && output) {
                        const ctx = { texto: "desarrollo web moderno", tags: ["html", "css", "js", "jinja"] };
                        const render = () => {
                            try { output.textContent = window.simpleJinjaRender(input.value, { ...ctx, tags: [...ctx.tags] }); }
                            catch (e) { output.textContent = "Error: " + e.message; }
                        };
                        btn.onclick = render;
                        render();
                    }
                },
                quiz: [
                    {
                        question: "¿Cuál es el símbolo que Jinja usa para aplicar un filtro a una variable?",
                        options: [
                            "El punto (.)",
                            "El pipe (|)",
                            "El arroba (@)",
                            "Los dos puntos (:)"
                        ],
                        correct: 1,
                        explanation: "El pipe | se usa para aplicar filtros: {{ variable|filtro }}. Es la misma convención que Unix/Linux para encadenar comandos."
                    },
                    {
                        question: "¿Qué riesgo tiene usar el filtro |safe con datos del usuario?",
                        options: [
                            "Hace la página más lenta",
                            "Puede provocar ataques XSS al renderizar HTML no sanitizado",
                            "No tiene ningún riesgo",
                            "Solo funciona en navegadores modernos"
                        ],
                        correct: 1,
                        explanation: "Jinja auto-escapa HTML por seguridad (< se convierte en &lt;). El filtro |safe desactiva eso, lo que puede ser peligroso si la variable contiene código malicioso inyectado por un usuario."
                    }
                ]
            },
            {
                id: "jinja_control",
                shortTitle: "Control de Flujo {% %}",
                title: "Estructuras de Control en Jinja",
                content: `
                    <div class="summary-box">
                        <h4>En esta lección aprenderás</h4>
                        <ul>
                            <li>Condicionales: <span class="jinja-tag">{% if %}</span>, <span class="jinja-tag">{% elif %}</span>, <span class="jinja-tag">{% else %}</span>.</li>
                            <li>Bucles: <span class="jinja-tag">{% for %}</span> con el objeto <code>loop</code>.</li>
                            <li>Variables locales con <span class="jinja-tag">{% set %}</span>.</li>
                        </ul>
                        <div class="lesson-meta">
                            <span class="difficulty-badge advanced">Avanzado</span>
                            <span>⏱ 18 min</span>
                        </div>
                    </div>

                    <h2>Condicionales: {% if %}</h2>
                    <p>Funcionan igual que en Python. Puedes usar <code>and</code>, <code>or</code>, <code>not</code>, comparadores y tests:</p>
                    <pre><code>{% if usuario.rol == "admin" %}
    &lt;span class="badge-admin"&gt;Administrador&lt;/span&gt;
{% elif usuario.rol == "editor" %}
    &lt;span class="badge-editor"&gt;Editor&lt;/span&gt;
{% else %}
    &lt;span class="badge-user"&gt;Usuario&lt;/span&gt;
{% endif %}

{# Tests útiles #}
{% if nombre is defined %}...{% endif %}
{% if lista is iterable %}...{% endif %}
{% if texto is none %}...{% endif %}</code></pre>

                    <h2>Bucles: {% for %}</h2>
                    <p>El <code>for</code> de Jinja itera sobre listas, diccionarios y cualquier iterable. Además, provee un objeto especial <code>loop</code> con metadata del bucle.</p>
                    <pre><code>{% for producto in productos %}
    &lt;div class="card"&gt;
        &lt;span&gt;#{{ loop.index }}&lt;/span&gt;
        &lt;h3&gt;{{ producto.nombre }}&lt;/h3&gt;
        &lt;p&gt;$\{{ producto.precio }}&lt;/p&gt;
        {% if loop.last %}&lt;hr&gt;{% endif %}
    &lt;/div&gt;
{% endfor %}</code></pre>

                    <h3>Propiedades del objeto loop</h3>
                    <table class="reference-table">
                        <thead><tr><th>Propiedad</th><th>Descripción</th></tr></thead>
                        <tbody>
                            <tr><td><code>loop.index</code></td><td>Iteración actual (empieza en 1)</td></tr>
                            <tr><td><code>loop.index0</code></td><td>Iteración actual (empieza en 0)</td></tr>
                            <tr><td><code>loop.first</code></td><td>True si es la primera iteración</td></tr>
                            <tr><td><code>loop.last</code></td><td>True si es la última iteración</td></tr>
                            <tr><td><code>loop.length</code></td><td>Número total de items</td></tr>
                        </tbody>
                    </table>

                    <h2>Variables locales: {% set %}</h2>
                    <pre><code>{% set total = productos|length %}
{% set titulo_pagina = "Catálogo (" ~ total ~ " items)" %}
&lt;h1&gt;{{ titulo_pagina }}&lt;/h1&gt;</code></pre>

                    <div class="exercise-box">
                        <h3>🧪 Playground: Bucle For</h3>
                        <div class="context-panel">
                            <pre><code>frutas = ["Mango", "Papaya", "Guayaba", "Maracuyá"]</code></pre>
                        </div>
                        <div class="jinja-playground">
                            <div class="jinja-playground-input">
                                <div class="jinja-playground-label">📝 Plantilla</div>
                                <textarea id="jinjaPlayground3">Lista de frutas:
{% for fruta in frutas %}
{{ loop.index }}. {{ fruta|upper }}
{% endfor %}</textarea>
                            </div>
                            <div class="jinja-playground-output">
                                <div class="jinja-playground-label">⚡ Output</div>
                                <div class="jinja-playground-result" id="jinjaResult3"></div>
                            </div>
                        </div>
                        <button class="btn-primary" id="jinjaRenderBtn3">Renderizar</button>
                    </div>

                    <div class="quiz-container" id="quizContainer"></div>
                `,
                initScript: () => {
                    const btn = document.getElementById('jinjaRenderBtn3');
                    const input = document.getElementById('jinjaPlayground3');
                    const output = document.getElementById('jinjaResult3');
                    if (btn && input && output) {
                        const ctx = { frutas: ["Mango", "Papaya", "Guayaba", "Maracuyá"] };
                        const render = () => {
                            try { output.textContent = window.simpleJinjaRender(input.value, { ...ctx, frutas: [...ctx.frutas] }); }
                            catch (e) { output.textContent = "Error: " + e.message; }
                        };
                        btn.onclick = render;
                        render();
                    }
                },
                quiz: [
                    {
                        question: "¿Qué devuelve loop.index en la PRIMERA iteración de un {% for %}?",
                        options: ["0", "1", "null", "true"],
                        correct: 1,
                        explanation: "loop.index empieza en 1 (human-friendly). Si necesitas que empiece en 0 (como en JS), usa loop.index0."
                    },
                    {
                        question: "¿Cómo verificas si una variable existe en Jinja?",
                        options: [
                            "{% if variable != null %}",
                            "{% if variable is defined %}",
                            "{% if typeof variable !== 'undefined' %}",
                            "{% if variable.exists() %}"
                        ],
                        correct: 1,
                        explanation: "Jinja usa tests con 'is': 'is defined', 'is none', 'is iterable'. El test 'is defined' verifica si la variable fue pasada al contexto de la plantilla."
                    }
                ]
            },
            {
                id: "jinja_inheritance",
                shortTitle: "Herencia de Plantillas",
                title: "Template Inheritance: extends y block",
                content: `
                    <div class="summary-box">
                        <h4>En esta lección aprenderás</h4>
                        <ul>
                            <li>El concepto de herencia de plantillas: una base.html que todas heredan.</li>
                            <li><span class="jinja-tag">{% extends %}</span> y <span class="jinja-tag">{% block %}</span>.</li>
                            <li>Cómo reutilizar con <code>{{ super() }}</code>.</li>
                        </ul>
                        <div class="lesson-meta">
                            <span class="difficulty-badge advanced">Avanzado</span>
                            <span>⏱ 18 min</span>
                        </div>
                    </div>

                    <h2>¿Por qué herencia de plantillas?</h2>
                    <p>Toda web tiene elementos repetidos: el <code>&lt;head&gt;</code>, el navbar, el footer. Sin herencia, copiarías ese HTML en CADA página. Con herencia, defines un <strong>esqueleto base</strong> (base.html) y cada página solo rellena las secciones que cambian.</p>

                    <div class="analogy-box">
                        <p class="box-title">Analogía: El plano del edificio</p>
                        <p>Piensa en <code>base.html</code> como los planos de un edificio: define la estructura (paredes, techo, puertas). Cada apartamento (<code>home.html</code>, <code>about.html</code>) hereda la estructura pero decora su interior diferente. No reconstruyes el edificio por cada apartamento.</p>
                    </div>

                    <h3>1. La plantilla base (base.html)</h3>
                    <pre><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
    &lt;title&gt;{% block title %}Mi Sitio{% endblock %}&lt;/title&gt;
    &lt;link rel="stylesheet" href="/css/style.css"&gt;
    {% block extra_css %}{% endblock %}
&lt;/head&gt;
&lt;body&gt;
    &lt;nav&gt;...menú compartido...&lt;/nav&gt;

    &lt;main&gt;
        {% block content %}
            &lt;p&gt;Contenido por defecto&lt;/p&gt;
        {% endblock %}
    &lt;/main&gt;

    &lt;footer&gt;...pie compartido...&lt;/footer&gt;
    {% block scripts %}{% endblock %}
&lt;/body&gt;
&lt;/html&gt;</code></pre>

                    <h3>2. Una página hija (home.html)</h3>
                    <pre><code>{% extends "base.html" %}

{% block title %}Inicio — Mi Sitio{% endblock %}

{% block content %}
    &lt;h1&gt;Bienvenido, {{ usuario.nombre }}&lt;/h1&gt;
    &lt;p&gt;Esta es la página de inicio personalizada.&lt;/p&gt;
{% endblock %}

{% block scripts %}
    &lt;script src="/js/home.js"&gt;&lt;/script&gt;
{% endblock %}</code></pre>

                    <div class="tip-box">
                        <p class="box-title">💡 super() — Extender en vez de reemplazar</p>
                        <p>Si un bloque ya tiene contenido en base.html y quieres AÑADIR más (no reemplazar), usa <code>{{ super() }}</code> para incluir el contenido original del padre.</p>
                    </div>

                    <pre><code>{# En base.html: block scripts tiene jQuery #}
{% block scripts %}
    {{ super() }}  {# Mantiene jQuery del padre #}
    &lt;script src="/js/extra.js"&gt;&lt;/script&gt;  {# Añade esto #}
{% endblock %}</code></pre>

                    <div class="quiz-container" id="quizContainer"></div>
                `,
                quiz: [
                    {
                        question: "¿Cuál es el propósito de {% extends 'base.html' %} en una plantilla hija?",
                        options: [
                            "Importar funciones de base.html",
                            "Indicar que esta plantilla hereda la estructura de base.html y solo sobreescribe los bloques definidos",
                            "Copiar todo el contenido de base.html al inicio",
                            "Crear un enlace simbólico entre archivos"
                        ],
                        correct: 1,
                        explanation: "extends establece la relación de herencia. La plantilla hija hereda TODO de la base y solo puede personalizar las secciones marcadas con {% block %}. El resto del HTML de la base se mantiene intacto."
                    },
                    {
                        question: "¿Qué hace {{ super() }} dentro de un bloque de una plantilla hija?",
                        options: [
                            "Llama al constructor del padre como en POO de JavaScript",
                            "Incluye el contenido original del bloque padre, permitiendo añadir contenido sin reemplazar",
                            "Salta al siguiente bloque definido",
                            "Elimina todo el contenido del bloque"
                        ],
                        correct: 1,
                        explanation: "super() es análogo al super() de clases JS. Inserta el contenido que el bloque tenía en la plantilla base, permitiéndote extenderlo en lugar de reemplazarlo completamente."
                    }
                ]
            },
            {
                id: "jinja_includes_macros",
                shortTitle: "Includes y Macros",
                title: "Componentes Reutilizables en Jinja",
                content: `
                    <div class="summary-box">
                        <h4>En esta lección aprenderás</h4>
                        <ul>
                            <li><span class="jinja-tag">{% include %}</span> — Insertar fragmentos de HTML.</li>
                            <li><span class="jinja-tag">{% macro %}</span> — Funciones de plantilla reutilizables.</li>
                            <li><span class="jinja-tag">{% from ... import %}</span> — Importar macros de otros archivos.</li>
                        </ul>
                        <div class="lesson-meta">
                            <span class="difficulty-badge advanced">Avanzado</span>
                            <span>⏱ 15 min</span>
                        </div>
                    </div>

                    <h2>{% include %}: Insertar fragmentos</h2>
                    <p>Include es como "copiar y pegar" un archivo HTML dentro de otro en tiempo de renderizado. Perfecto para componentes que NO necesitan parámetros personalizados.</p>
                    <pre><code>{# base.html #}
&lt;body&gt;
    {% include "partials/navbar.html" %}

    {% block content %}{% endblock %}

    {% include "partials/footer.html" %}
&lt;/body&gt;</code></pre>

                    <div class="info-box">
                        <p class="box-title">💡 Herencia vs Include</p>
                        <p><strong>extends</strong> = La página hija "llena" los huecos de la base (top-down). <strong>include</strong> = Insertar trozos dentro de cualquier plantilla (bottom-up). Úsalos juntos: la base usa includes para navbar/footer, las hijas usan extends para heredar la base.</p>
                    </div>

                    <h2>{% macro %}: Funciones de plantilla</h2>
                    <p>Los macros son el equivalente a las <strong>funciones</strong> de JavaScript pero en el mundo de las plantillas. Reciben parámetros y devuelven HTML renderizado. Son la base de los componentes reutilizables.</p>

                    <pre><code>{# macros/forms.html #}
{% macro input_field(name, label, type="text", required=false) %}
    &lt;div class="form-group"&gt;
        &lt;label for="{{ name }}"&gt;{{ label }}&lt;/label&gt;
        &lt;input type="{{ type }}" name="{{ name }}" id="{{ name }}"
               {{ "required" if required }}&gt;
    &lt;/div&gt;
{% endmacro %}

{% macro button(text, variant="primary") %}
    &lt;button class="btn btn--{{ variant }}"&gt;{{ text }}&lt;/button&gt;
{% endmacro %}</code></pre>

                    <h3>Usando macros desde otro archivo</h3>
                    <pre><code>{# contact.html #}
{% from "macros/forms.html" import input_field, button %}

&lt;form method="POST"&gt;
    {{ input_field("nombre", "Tu nombre", required=true) }}
    {{ input_field("email", "Correo", type="email", required=true) }}
    {{ input_field("tel", "Teléfono (opcional)") }}
    {{ button("Enviar mensaje", "success") }}
&lt;/form&gt;</code></pre>

                    <div class="jinja-preview">
                        <div class="jinja-preview-output">&lt;form method="POST"&gt;
    &lt;div class="form-group"&gt;
        &lt;label for="nombre"&gt;Tu nombre&lt;/label&gt;
        &lt;input type="text" name="nombre" id="nombre" required&gt;
    &lt;/div&gt;
    &lt;div class="form-group"&gt;
        &lt;label for="email"&gt;Correo&lt;/label&gt;
        &lt;input type="email" name="email" id="email" required&gt;
    &lt;/div&gt;
    &lt;div class="form-group"&gt;
        &lt;label for="tel"&gt;Teléfono (opcional)&lt;/label&gt;
        &lt;input type="text" name="tel" id="tel"&gt;
    &lt;/div&gt;
    &lt;button class="btn btn--success"&gt;Enviar mensaje&lt;/button&gt;
&lt;/form&gt;</div>
                    </div>

                    <div class="tip-box">
                        <p class="box-title">💡 Macro = Componente</p>
                        <p>Un macro de Jinja es exactamente lo que React llama un "Componente funcional": una función que recibe props (parámetros) y devuelve JSX (HTML). La diferencia: el macro se ejecuta en el servidor, el componente React en el cliente.</p>
                    </div>

                    <div class="quiz-container" id="quizContainer"></div>
                `,
                quiz: [
                    {
                        question: "¿Cuál es la diferencia entre {% include %} y {% macro %} en Jinja?",
                        options: [
                            "Son lo mismo, solo cambia la sintaxis",
                            "include inserta un archivo completo tal cual; macro es una función con parámetros que genera HTML dinámico",
                            "macro solo funciona con formularios",
                            "include puede recibir parámetros, macro no"
                        ],
                        correct: 1,
                        explanation: "Include es un 'copy-paste' de un archivo HTML. Macro es una función que acepta parámetros y genera HTML personalizado según esos parámetros. Los macros son mucho más flexibles para crear componentes reutilizables."
                    },
                    {
                        question: "¿Cómo importas un macro definido en otro archivo?",
                        options: [
                            "{% include 'macros.html' %}",
                            "{% from 'macros.html' import mi_macro %}",
                            "{% require 'macros.html' %}",
                            "{{ import mi_macro }}"
                        ],
                        correct: 1,
                        explanation: "La sintaxis es {% from 'archivo.html' import nombre_macro %}. Es similar al import de los ES Modules de JavaScript: from './utils.js' import { sumar }."
                    }
                ]
            }
        ]
    },
    {
        category: "Módulo 10: Patrón de Componentes Jinja",
        items: [
            {
                id: "jinja_atomic_design",
                shortTitle: "Atomic Design + Jinja",
                title: "Design Pattern: Atomic Design con Jinja",
                content: `
                    <div class="summary-box">
                        <h4>En esta lección aprenderás</h4>
                        <ul>
                            <li>El patrón Atomic Design y cómo mapearlo a Jinja.</li>
                            <li>Átomos → Moléculas → Organismos → Templates → Páginas.</li>
                            <li>Cómo organizar los archivos de plantillas para máxima escalabilidad.</li>
                        </ul>
                        <div class="lesson-meta">
                            <span class="difficulty-badge advanced">Avanzado</span>
                            <span>⏱ 20 min</span>
                        </div>
                    </div>

                    <h2>¿Qué es Atomic Design?</h2>
                    <p>Es una metodología creada por Brad Frost que organiza la UI en 5 niveles jerárquicos, desde los elementos más simples hasta las páginas completas. En React se implementa con componentes; en Jinja se implementa con <strong>macros, includes y extends</strong>.</p>

                    <table class="reference-table">
                        <thead><tr><th>Nivel</th><th>Definición</th><th>En Jinja</th><th>Ejemplo</th></tr></thead>
                        <tbody>
                            <tr><td><strong>Átomo</strong></td><td>Elemento HTML indivisible</td><td><code>{% macro %}</code></td><td>Botón, Input, Badge</td></tr>
                            <tr><td><strong>Molécula</strong></td><td>Grupo de átomos</td><td><code>{% macro %}</code> usando otros macros</td><td>Campo de búsqueda (input + botón)</td></tr>
                            <tr><td><strong>Organismo</strong></td><td>Sección completa</td><td><code>{% include %}</code></td><td>Navbar, Card product, Footer</td></tr>
                            <tr><td><strong>Template</strong></td><td>Esqueleto de página</td><td><code>{% extends %}</code> base.html</td><td>Layout con sidebar</td></tr>
                            <tr><td><strong>Página</strong></td><td>Template + datos reales</td><td>Vista Flask + <code>render_template()</code></td><td>home.html con datos</td></tr>
                        </tbody>
                    </table>

                    <h2>Estructura de Archivos</h2>
                    <pre><code>templates/
├── base.html                    ← Template (esqueleto)
├── pages/
│   ├── home.html               ← Página (extends base)
│   └── products.html           ← Página
├── components/
│   ├── organisms/
│   │   ├── navbar.html         ← Organismo (include)
│   │   ├── product_card.html   ← Organismo (include)
│   │   └── footer.html         ← Organismo
│   └── macros/
│       ├── atoms.html          ← Átomos (button, badge, avatar)
│       └── molecules.html      ← Moléculas (search_bar, form_field)</code></pre>

                    <h2>Ejemplo Completo: Sistema de Tarjetas</h2>
                    <h3>Paso 1: Átomos (macros/atoms.html)</h3>
                    <pre><code>{% macro badge(text, color="blue") %}
    &lt;span class="badge badge--{{ color }}"&gt;{{ text }}&lt;/span&gt;
{% endmacro %}

{% macro price(amount, currency="$") %}
    &lt;span class="price"&gt;{{ currency }}{{ "%.2f"|format(amount) }}&lt;/span&gt;
{% endmacro %}

{% macro avatar(url, alt="Avatar", size="md") %}
    &lt;img class="avatar avatar--{{ size }}" src="{{ url }}" alt="{{ alt }}"&gt;
{% endmacro %}</code></pre>

                    <h3>Paso 2: Organismo (organisms/product_card.html)</h3>
                    <pre><code>{% from "components/macros/atoms.html" import badge, price %}

&lt;article class="product-card"&gt;
    &lt;img src="{{ product.image }}" alt="{{ product.name }}"&gt;
    &lt;div class="product-card__body"&gt;
        &lt;h3&gt;{{ product.name }}&lt;/h3&gt;
        {% if product.is_new %}
            {{ badge("Nuevo", "green") }}
        {% endif %}
        {{ price(product.price) }}
    &lt;/div&gt;
&lt;/article&gt;</code></pre>

                    <h3>Paso 3: Página (pages/products.html)</h3>
                    <pre><code>{% extends "base.html" %}

{% block title %}Productos — Mi Tienda{% endblock %}

{% block content %}
    &lt;h1&gt;Nuestros Productos&lt;/h1&gt;
    &lt;div class="product-grid"&gt;
        {% for product in products %}
            {% include "components/organisms/product_card.html" %}
        {% endfor %}
    &lt;/div&gt;
{% endblock %}</code></pre>

                    <div class="info-box">
                        <p class="box-title">💡 Escalabilidad</p>
                        <p>Este patrón permite que un equipo trabaje en paralelo: un dev crea átomos, otro arma organismos, otro diseña páginas. Cada nivel se testea independientemente y se compone como LEGO.</p>
                    </div>

                    <div class="quiz-container" id="quizContainer"></div>
                `,
                quiz: [
                    {
                        question: "En Atomic Design con Jinja, ¿qué herramienta usarías para crear un 'átomo' (componente simple como un botón)?",
                        options: [
                            "{% extends %}",
                            "{% include %}",
                            "{% macro %}",
                            "{% block %}"
                        ],
                        correct: 2,
                        explanation: "Los átomos son componentes simples con parámetros (color, texto, tamaño), lo cual mapea perfectamente a {% macro %} que recibe argumentos y genera HTML parametrizado."
                    },
                    {
                        question: "¿Cuál es el orden correcto de composición en Atomic Design?",
                        options: [
                            "Páginas → Templates → Organismos → Moléculas → Átomos",
                            "Átomos → Moléculas → Organismos → Templates → Páginas",
                            "Templates → Páginas → Organismos → Átomos → Moléculas",
                            "Organismos → Átomos → Páginas → Templates → Moléculas"
                        ],
                        correct: 1,
                        explanation: "Se construye de abajo hacia arriba: primero los elementos más simples (átomos), se combinan en moléculas, éstas forman organismos, los organismos se colocan en templates, y los templates con datos reales son páginas."
                    }
                ]
            },
            {
                id: "jinja_project",
                shortTitle: "Proyecto Integrador",
                title: "Proyecto: Dashboard con Jinja",
                content: `
                    <div class="summary-box">
                        <h4>En este proyecto construirás</h4>
                        <ul>
                            <li>Un dashboard completo usando el patrón Atomic Design.</li>
                            <li>Base template con herencia, macros de componentes, bucles con datos dinámicos.</li>
                            <li>Ejercicio interactivo con el motor Jinja simulado.</li>
                        </ul>
                        <div class="lesson-meta">
                            <span class="difficulty-badge advanced">Avanzado</span>
                            <span>⏱ 25 min</span>
                        </div>
                    </div>

                    <h2>Arquitectura del Proyecto</h2>
                    <p>Vamos a construir un <strong>Dashboard de métricas</strong> usando todos los conceptos aprendidos. El backend Flask envía datos de usuarios, métricas y notificaciones; Jinja renderiza todo usando el patrón de componentes.</p>

                    <h3>Los datos del Backend (Python)</h3>
                    <div class="context-panel">
                        <pre><code>context = {
    "page_title": "Dashboard",
    "user": {"name": "Miguel", "role": "Admin"},
    "metrics": [
        {"label": "Usuarios", "value": 1250, "icon": "👥"},
        {"label": "Ventas", "value": 342, "icon": "💰"},
        {"label": "Pedidos", "value": 89, "icon": "📦"}
    ],
    "notifications": [
        {"text": "Nuevo usuario registrado", "type": "info"},
        {"text": "Pago procesado correctamente", "type": "success"},
        {"text": "Stock bajo en 3 productos", "type": "warning"}
    ]
}</code></pre>
                    </div>

                    <h3>Macro: stat_card (Átomo)</h3>
                    <pre><code>{% macro stat_card(icon, label, value) %}
&lt;div class="stat-card"&gt;
    &lt;span class="stat-icon"&gt;{{ icon }}&lt;/span&gt;
    &lt;div&gt;
        &lt;h3&gt;{{ value }}&lt;/h3&gt;
        &lt;p&gt;{{ label }}&lt;/p&gt;
    &lt;/div&gt;
&lt;/div&gt;
{% endmacro %}</code></pre>

                    <h3>Macro: alert_box (Átomo)</h3>
                    <pre><code>{% macro alert_box(text, type="info") %}
&lt;div class="alert alert--{{ type }}"&gt;
    {{ text }}
&lt;/div&gt;
{% endmacro %}</code></pre>

                    <h3>Plantilla final del Dashboard</h3>
                    <pre><code>&lt;h1&gt;Bienvenido, {{ user.name|title }}&lt;/h1&gt;
&lt;p&gt;Rol: {{ user.role }}&lt;/p&gt;

&lt;div class="metrics-grid"&gt;
{% for m in metrics %}
    &lt;div class="stat-card"&gt;
        &lt;span&gt;{{ m.icon }}&lt;/span&gt;
        &lt;h3&gt;{{ m.value }}&lt;/h3&gt;
        &lt;p&gt;{{ m.label }}&lt;/p&gt;
    &lt;/div&gt;
{% endfor %}
&lt;/div&gt;

&lt;h2&gt;Notificaciones ({{ notifications|length }})&lt;/h2&gt;
{% for n in notifications %}
    &lt;div class="alert alert--{{ n.type }}"&gt;
        #{{ loop.index }}: {{ n.text }}
    &lt;/div&gt;
{% endfor %}</code></pre>

                    <div class="exercise-box">
                        <h3>🧪 Renderiza el Dashboard</h3>
                        <p>Escribe o modifica la plantilla y observa el resultado renderizado con los datos del contexto.</p>
                        <div class="jinja-playground">
                            <div class="jinja-playground-input">
                                <div class="jinja-playground-label">📝 Plantilla del Dashboard</div>
                                <textarea id="jinjaPlaygroundProject">=== DASHBOARD ===
Bienvenido, {{ user_name|upper }}

{% for m in metrics %}
{{ m.icon }} {{ m.label }}: {{ m.value }}
{% endfor %}

--- Notificaciones ({{ notifications|length }}) ---
{% for n in notifications %}
[{{ n.type|upper }}] {{ n.text }}
{% endfor %}</textarea>
                            </div>
                            <div class="jinja-playground-output">
                                <div class="jinja-playground-label">⚡ Dashboard Renderizado</div>
                                <div class="jinja-playground-result" id="jinjaResultProject"></div>
                            </div>
                        </div>
                        <button class="btn-primary" id="jinjaRenderBtnProject">Renderizar Dashboard</button>
                    </div>

                    <div class="tip-box">
                        <p class="box-title">🎯 Próximos pasos</p>
                        <p>Ahora que dominas Jinja, puedes:</p>
                        <ul>
                            <li>Crear un proyecto real con <strong>Flask + Jinja</strong>.</li>
                            <li>Implementar autenticación con templates de login/register.</li>
                            <li>Construir un sistema de blog con herencia y macros.</li>
                            <li>Explorar <strong>WTForms + Jinja</strong> para formularios avanzados.</li>
                        </ul>
                    </div>

                    <div class="quiz-container" id="quizContainer"></div>
                `,
                initScript: () => {
                    const btn = document.getElementById('jinjaRenderBtnProject');
                    const input = document.getElementById('jinjaPlaygroundProject');
                    const output = document.getElementById('jinjaResultProject');
                    if (btn && input && output) {
                        const ctx = {
                            user_name: "Miguel",
                            metrics: [
                                { label: "Usuarios", value: 1250, icon: "👥" },
                                { label: "Ventas", value: 342, icon: "💰" },
                                { label: "Pedidos", value: 89, icon: "📦" }
                            ],
                            notifications: [
                                { text: "Nuevo usuario registrado", type: "info" },
                                { text: "Pago procesado correctamente", type: "success" },
                                { text: "Stock bajo en 3 productos", type: "warning" }
                            ]
                        };

                        const render = () => {
                            try {
                                const ctxCopy = JSON.parse(JSON.stringify(ctx));
                                output.textContent = window.simpleJinjaRender(input.value, ctxCopy);
                            } catch (e) { output.textContent = "Error: " + e.message; }
                        };
                        btn.onclick = render;
                        render();
                    }
                },
                quiz: [
                    {
                        question: "En el proyecto Dashboard, ¿qué combinación de características Jinja se usa?",
                        options: [
                            "Solo variables {{ }}",
                            "Variables {{ }}, filtros (|upper, |length), bucles {% for %}, y acceso a propiedades de objetos",
                            "Solo bucles {% for %}",
                            "Solo herencia {% extends %}"
                        ],
                        correct: 1,
                        explanation: "El dashboard combina múltiples características: variables para datos simples, filtros para transformar texto, bucles for para iterar métricas y notificaciones, y acceso a propiedades de objetos con punto (.label, .value, .type)."
                    },
                    {
                        question: "¿Cuál es la ventaja principal de usar macros como stat_card y alert_box en vez de repetir HTML?",
                        options: [
                            "El código se ejecuta más rápido",
                            "Permite cambiar el diseño de TODAS las tarjetas/alertas editando UN solo archivo en vez de buscar en cada página",
                            "Los macros son obligatorios en Flask",
                            "No hay ninguna ventaja, es solo preferencia"
                        ],
                        correct: 1,
                        explanation: "La reutilización es la ventaja principal. Si mañana quieres añadir un icono a todas las alertas, editas el macro UNA vez y el cambio se propaga a todas las páginas que lo usan. Es el principio DRY (Don't Repeat Yourself)."
                    }
                ]
            },
        ]
    }
];
