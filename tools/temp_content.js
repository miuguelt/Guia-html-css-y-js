module.exports = [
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
                id: "html_what_is",
                shortTitle: "¿Qué es HTML?",
                title: "HTML: La Base de Toda Página Web",
                content: `
                    <div class="motivational-quote-card spotlight-target">
                        <div class="quote-icon">🌐</div>
                        <div class="quote-text">"Todo gran edificio comienza con una base sólida. HTML es tu cemento digital."</div>
                    </div>
                    <h2>¿Qué es HTML y para qué sirve?</h2>
                    <p>HTML significa <strong>HyperText Markup Language</strong> (Lenguaje de Marcado de Hipertexto). No es un lenguaje de programación — es un lenguaje de <strong>estructura</strong>. Le dice al navegador qué hay en la página: un título, un párrafo, una imagen, un botón.</p>

                    <div class="analogy-box">
                        <p class="box-title">🏠 Analogía</p>
                        <p>Imagina construir una casa. HTML es la <strong>estructura</strong> (paredes, techo, puertas). CSS es la <strong>decoración</strong> (pintura, muebles). JavaScript es la <strong>electricidad e interactividad</strong> (luces, enchufes, timbres).</p>
                    </div>

                    <h2>¿Cómo funciona la Web?</h2>
                    <ol>
                        <li>Escribes una URL en el navegador (ej: <code>google.com</code>).</li>
                        <li>Tu navegador le pregunta a un servidor: "¿Tienes ese archivo?"</li>
                        <li>El servidor envía un archivo <code>.html</code>.</li>
                        <li>El navegador <strong>interpreta</strong> ese archivo y muestra la página.</li>
                    </ol>

                    <h2>¿Qué es una etiqueta HTML?</h2>
                    <p>Las etiquetas son la sintaxis de HTML. Se escriben entre <code>&lt;</code> y <code>&gt;</code> y casi siempre vienen en pares: una de apertura y una de cierre.</p>
                    <pre class="language-html"><code>&lt;!-- Estructura básica de una etiqueta --&gt;
&lt;etiqueta&gt; Contenido &lt;/etiqueta&gt;

&lt;!-- Ejemplos reales --&gt;
&lt;h1&gt;Hola Mundo&lt;/h1&gt;
&lt;p&gt;Esto es un párrafo.&lt;/p&gt;
&lt;strong&gt;Texto en negrita&lt;/strong&gt;</code></pre>

                    <div class="info-box">
                        <p class="box-title">💡 Etiquetas vacías</p>
                        <p>Algunas etiquetas no necesitan cierre porque no contienen texto. Se llaman <strong>etiquetas vacías</strong>: <code>&lt;img&gt;</code>, <code>&lt;br&gt;</code>, <code>&lt;hr&gt;</code>, <code>&lt;input&gt;</code>.</p>
                    </div>

                    <h2>Tu primer archivo HTML</h2>
                    <pre class="language-html"><code>&lt;!DOCTYPE html&gt;
&lt;html lang="es"&gt;
&lt;head&gt;
    &lt;meta charset="UTF-8"&gt;
    &lt;title&gt;Mi Primera Página&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
    &lt;h1&gt;¡Hola Mundo!&lt;/h1&gt;
    &lt;p&gt;Esta es mi primera página web.&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>

                    <div class="summary-box">
                        <h4>Partes del Boilerplate</h4>
                        <ul>
                            <li><code>&lt;!DOCTYPE html&gt;</code> — Le dice al navegador que es HTML5 moderno.</li>
                            <li><code>&lt;html lang="es"&gt;</code> — Contenedor raíz. El idioma ayuda al SEO y accesibilidad.</li>
                            <li><code>&lt;head&gt;</code> — Información invisible: título, estilos, configuración.</li>
                            <li><code>&lt;body&gt;</code> — Todo lo <strong>visible</strong> para el usuario va aquí.</li>
                        </ul>
                    </div>
                `,
                guidedExercise: `
                    <h4>Ejercicio: Tu primera página web</h4>
                    <ol>
                        <li>Abre <strong>Visual Studio Code</strong> (si no lo tienes, descárgalo en <a href="https://code.visualstudio.com" target="_blank">code.visualstudio.com</a>).</li>
                        <li>Crea una carpeta llamada <code>mi-primera-web</code> en el Escritorio.</li>
                        <li>Arrastra la carpeta a VS Code.</li>
                        <li>Crea un archivo nuevo llamado <code>index.html</code>.</li>
                        <li>Escribe <code>!</code> y presiona <strong>Tab</strong> — VS Code generará el boilerplate automáticamente.</li>
                        <li>Dentro del <code>&lt;body&gt;</code>, escribe: <code>&lt;h1&gt;Hola, soy [tu nombre]&lt;/h1&gt;</code>.</li>
                        <li>Guarda con <code>Ctrl+S</code> y abre el archivo con el explorador de archivos (doble clic).</li>
                    </ol>
                    <p><strong>Resultado esperado:</strong> Tu nombre como título grande en el navegador. ¡Acabas de crear tu primera página web!</p>
                `,
                testingSteps: `
                    <ul>
                        <li><strong>✅ ¿Ves un título grande?</strong> El <code>&lt;h1&gt;</code> funcionó.</li>
                        <li><strong>🔍 Inspecciona:</strong> Clic derecho en la página → "Inspeccionar" → verás el HTML en vivo.</li>
                        <li><strong>⚠️ No funciona:</strong> Asegúrate de que el archivo tenga extensión <code>.html</code> (no <code>.txt</code>).</li>
                    </ul>
                `,
                didacticGame: {
                    type: "matching",
                    title: "¿Cuál es cuál?",
                    instructions: "Relaciona cada parte del boilerplate con su función.",
                    pairs: [
                        { tag: "<!DOCTYPE html>", function: "Indica que es HTML5 moderno" },
                        { tag: "<head>", function: "Contiene info invisible (título, estilos)" },
                        { tag: "<body>", function: "Todo lo visible para el usuario" },
                        { tag: "lang='es'", function: "Define el idioma para SEO y accesibilidad" }
                    ]
                },
                deliverables: [
                    "Crear index.html con estructura boilerplate completa.",
                    "Agregar al menos un h1, un p y un comentario HTML.",
                    "Abrir el archivo en el navegador y verificar que se ve correctamente."
                ],
                quiz: [
                    {
                        question: "¿Qué significa HTML?",
                        options: ["High Text Markup Language", "HyperText Markup Language", "HyperText Modern Language"],
                        correct: 1,
                        explanation: "HTML = HyperText Markup Language. 'HyperText' porque puede enlazar documentos, 'Markup' porque usa etiquetas para marcar el contenido."
                    },
                    {
                        question: "¿Dónde va todo el contenido visible de una página HTML?",
                        options: ["En el <head>", "En el <html>", "En el <body>"],
                        correct: 2,
                        explanation: "El <body> contiene todo lo que el usuario verá: textos, imágenes, botones, etc. El <head> tiene meta-información que el navegador usa internamente."
                    }
                ]
            },
            {
                id: "html_text_format",
                shortTitle: "Texto y Formato",
                title: "Etiquetas de Texto: Encabezados, Párrafos y Énfasis",
                content: `
                    <div class="motivational-quote-card spotlight-target">
                        <div class="quote-icon">✍️</div>
                        <div class="quote-text">"El texto bien estructurado es el primer paso hacia una web profesional y accesible."</div>
                    </div>
                    <h2>Encabezados: La Jerarquía del Contenido</h2>
                    <p>HTML tiene 6 niveles de encabezados (<code>&lt;h1&gt;</code> al <code>&lt;h6&gt;</code>). El <code>&lt;h1&gt;</code> es el más importante — solo debe haber <strong>uno por página</strong> (es crítico para SEO).</p>
                    <pre class="language-html"><code>&lt;h1&gt;Título Principal (uno por página)&lt;/h1&gt;
&lt;h2&gt;Sección Principal&lt;/h2&gt;
&lt;h3&gt;Subsección&lt;/h3&gt;
&lt;h4&gt;Sub-subsección&lt;/h4&gt;</code></pre>

                    <div class="warning-box">
                        <p class="box-title">⚠️ Error Común</p>
                        <p>No uses encabezados para hacer texto grande o negrita. Usa encabezados solo para <strong>estructura y jerarquía</strong>. Para estilo visual, usa CSS.</p>
                    </div>

                    <h2>Párrafos, Saltos y Separadores</h2>
                    <pre class="language-html"><code>&lt;p&gt;Esto es un párrafo. HTML ignora los saltos de línea del código.&lt;/p&gt;
&lt;p&gt;Para separar párrafos, usa la etiqueta p, no la tecla Enter.&lt;/p&gt;

&lt;!-- Salto de línea dentro de un párrafo --&gt;
&lt;p&gt;Línea 1&lt;br&gt;Línea 2 (mismo párrafo)&lt;/p&gt;

&lt;!-- Separador horizontal (línea divisoria) --&gt;
&lt;hr&gt;</code></pre>

                    <h2>Énfasis e Importancia</h2>
                    <pre class="language-html"><code>&lt;strong&gt;Texto importante (negrita semántica)&lt;/strong&gt;
&lt;em&gt;Texto enfatizado (cursiva semántica)&lt;/em&gt;
&lt;mark&gt;Texto resaltado en amarillo&lt;/mark&gt;
&lt;del&gt;Texto tachado (eliminado)&lt;/del&gt;
&lt;ins&gt;Texto insertado (subrayado)&lt;/ins&gt;
&lt;sub&gt;Subíndice&lt;/sub&gt; y &lt;sup&gt;Superíndice&lt;/sup&gt;
&lt;code&gt;Código en línea&lt;/code&gt;</code></pre>

                    <div class="info-box">
                        <p class="box-title">💡 Semántica vs Estilo Visual</p>
                        <p><code>&lt;strong&gt;</code> significa "importante" (no solo negrita). Los lectores de pantalla lo pronuncian con énfasis. <code>&lt;b&gt;</code> solo es visual. Usa siempre la versión semántica.</p>
                    </div>

                    <h2>Contenedores Genéricos: div y span</h2>
                    <pre class="language-html"><code>&lt;!-- div: contenedor de bloque (ocupa toda la línea) --&gt;
&lt;div class="tarjeta"&gt;
    &lt;h2&gt;Título de Tarjeta&lt;/h2&gt;
    &lt;p&gt;Contenido de la tarjeta.&lt;/p&gt;
&lt;/div&gt;

&lt;!-- span: contenedor en línea (solo ocupa su contenido) --&gt;
&lt;p&gt;El precio es &lt;span class="precio"&gt;$50.000&lt;/span&gt; COP.&lt;/p&gt;</code></pre>
                `,
                guidedExercise: `
                    <h4>Ejercicio: Página de Presentación Personal</h4>
                    <ol>
                        <li>Abre tu <code>index.html</code> del ejercicio anterior.</li>
                        <li>Agrega tu nombre en un <code>&lt;h1&gt;</code>.</li>
                        <li>Agrega "Sobre mí" en un <code>&lt;h2&gt;</code>.</li>
                        <li>Escribe un párrafo <code>&lt;p&gt;</code> con tu descripción.</li>
                        <li>Usa <code>&lt;strong&gt;</code> para resaltar tu habilidad más importante.</li>
                        <li>Agrega una sección "Mis habilidades" con otro <code>&lt;h2&gt;</code>.</li>
                    </ol>
                    <p><strong>Resultado esperado:</strong> Una página personal básica con jerarquía clara de encabezados y texto formateado.</p>
                `,
                testingSteps: `
                    <ul>
                        <li><strong>Paso 1:</strong> Abre el archivo en el navegador.</li>
                        <li><strong>Paso 2:</strong> El <code>&lt;h1&gt;</code> debe ser el texto más grande.</li>
                        <li><strong>Paso 3:</strong> Clic derecho → Inspeccionar → verifica la jerarquía en el panel Elements.</li>
                        <li><strong>Paso 4:</strong> Verifica que <code>&lt;strong&gt;</code> aparezca en negrita.</li>
                    </ul>
                `,
                didacticGame: {
                    type: "matching",
                    title: "Etiqueta Correcta",
                    instructions: "¿Cuál etiqueta usarías para cada situación?",
                    pairs: [
                        { tag: "<h1>", function: "Título más importante de la página" },
                        { tag: "<p>", function: "Bloque de texto / párrafo" },
                        { tag: "<strong>", function: "Palabra clave con importancia semántica" },
                        { tag: "<span>", function: "Dar estilo a parte de un texto en línea" }
                    ]
                },
                deliverables: [
                    "Crear una página de presentación personal con h1, h2, h3 y párrafos.",
                    "Usar strong y em al menos una vez cada uno con sentido semántico.",
                    "Usar al menos un div como contenedor y un span para estilo puntual."
                ],
                quiz: [
                    {
                        question: "¿Cuántos <h1> debe tener una página web idealmente?",
                        options: ["Tantos como necesites", "Exactamente uno", "Máximo tres"],
                        correct: 1,
                        explanation: "Solo debe haber UN <h1> por página. Es el título principal y los motores de búsqueda (Google) lo usan para entender el tema de la página. Tener varios confunde al SEO."
                    },
                    {
                        question: "¿Cuál es la diferencia entre <div> y <span>?",
                        options: [
                            "div es para HTML antiguo, span es moderno",
                            "div es un contenedor de bloque, span es de línea",
                            "Son exactamente iguales"
                        ],
                        correct: 1,
                        explanation: "<div> es un elemento de bloque: ocupa todo el ancho disponible y empieza en nueva línea. <span> es de línea: solo ocupa el espacio de su contenido, útil para estilizar palabras dentro de un párrafo."
                    }
                ]
            },
            {
                id: "html_images_deep",
                shortTitle: "Imágenes a Fondo",
                title: "Imágenes: figure, picture y Optimización",
                content: `
                    <div class="motivational-quote-card spotlight-target">
                        <div class="quote-icon">🖼️</div>
                        <div class="quote-text">"Una imagen vale más que mil palabras, pero solo si está bien implementada."</div>
                    </div>
                    <h2>La etiqueta img básica</h2>
                    <pre class="language-html"><code>&lt;!-- Imagen local --&gt;
&lt;img src="foto.jpg" alt="Descripción de la foto"&gt;

&lt;!-- Imagen de internet --&gt;
&lt;img src="https://ejemplo.com/logo.png" alt="Logo de la empresa"&gt;</code></pre>

                    <div class="warning-box">
                        <p class="box-title">⚠️ El atributo alt es OBLIGATORIO</p>
                        <p>El <code>alt</code> describe la imagen para lectores de pantalla (personas ciegas) y aparece si la imagen no carga. Nunca lo omitas. Si la imagen es solo decorativa, usa <code>alt=""</code>.</p>
                    </div>

                    <h2>Optimización: loading lazy y formatos modernos</h2>
                    <pre class="language-html"><code>&lt;!-- lazy: la imagen solo carga cuando el usuario la ve --&gt;
&lt;img src="foto.webp" alt="Foto del producto" loading="lazy"&gt;

&lt;!-- width y height previenen el "salto" de contenido al cargar --&gt;
&lt;img src="hero.jpg" alt="Banner principal" width="800" height="400" loading="lazy"&gt;</code></pre>

                    <h2>figure y figcaption: Imagen Semántica</h2>
                    <pre class="language-html"><code>&lt;!-- figure agrupa imagen + pie de foto de forma semántica --&gt;
&lt;figure&gt;
    &lt;img src="grafica.png" alt="Gráfica de ventas 2025"&gt;
    &lt;figcaption&gt;Fig. 1 — Ventas mensuales del primer trimestre.&lt;/figcaption&gt;
&lt;/figure&gt;</code></pre>

                    <h2>picture: Imágenes Responsivas (Avanzado)</h2>
                    <p>Muestra diferentes imágenes según el tamaño de pantalla o soporte del navegador:</p>
                    <pre class="language-html"><code>&lt;picture&gt;
    &lt;!-- En pantallas grandes, usa la imagen horizontal --&gt;
    &lt;source media="(min-width: 768px)" srcset="hero-desktop.webp"&gt;
    &lt;!-- Fallback para todos --&gt;
    &lt;img src="hero-mobile.webp" alt="Imagen de bienvenida"&gt;
&lt;/picture&gt;</code></pre>

                    <div class="info-box">
                        <p class="box-title">💡 Formatos de imagen recomendados</p>
                        <ul>
                            <li><strong>WebP:</strong> El mejor para fotos en la web. Hasta 30% más pequeño que JPG.</li>
                            <li><strong>SVG:</strong> Para íconos y logos. Se escala sin perder calidad.</li>
                            <li><strong>PNG:</strong> Para imágenes con transparencia.</li>
                            <li><strong>JPG:</strong> Para fotos cuando no puedes usar WebP.</li>
                        </ul>
                    </div>
                `,
                guidedExercise: `
                    <h4>Ejercicio: Galería de Fotos Semántica</h4>
                    <ol>
                        <li>Descarga 3 imágenes o usa URLs de internet (ej: <code>https://picsum.photos/400/300</code>).</li>
                        <li>Crea una sección: <code>&lt;section class="galeria"&gt;</code>.</li>
                        <li>Dentro, añade 3 bloques <code>&lt;figure&gt;</code>, cada uno con su <code>&lt;img&gt;</code> y <code>&lt;figcaption&gt;</code>.</li>
                        <li>Añade el atributo <code>loading="lazy"</code> a todas las imágenes.</li>
                        <li>Asegúrate de que cada imagen tenga un <code>alt</code> descriptivo.</li>
                    </ol>
                    <p><strong>Tip:</strong> Usa <code>https://picsum.photos/400/300?random=1</code>, <code>?random=2</code>, <code>?random=3</code> para obtener fotos diferentes.</p>
                `,
                testingSteps: `
                    <ul>
                        <li><strong>Paso 1:</strong> Abre en el navegador y verifica que las 3 imágenes se ven.</li>
                        <li><strong>Paso 2:</strong> Abre DevTools (F12) → pestaña Network → filtra por "Img". Al recargar, verifica que las imágenes con <code>loading="lazy"</code> no cargan hasta hacerles scroll.</li>
                        <li><strong>Paso 3:</strong> Inspecciona una imagen. El <code>alt</code> debe aparecer en el panel Elements.</li>
                        <li><strong>Paso 4:</strong> Elimina temporalmente el <code>src</code> de una imagen y verifica que el <code>alt</code> aparece como texto.</li>
                    </ul>
                `,
                didacticGame: {
                    type: "sort",
                    title: "Atributos de Imagen",
                    instructions: "Clasifica estos atributos: ¿son obligatorios o recomendados?",
                    categories: [
                        { label: "Obligatorios", attributes: ["src", "alt"] },
                        { label: "Recomendados", attributes: ["loading", "width", "height"] }
                    ]
                },
                deliverables: [
                    "Crear una galería de 3 imágenes usando etiquetas figure y figcaption.",
                    "Aplicar loading='lazy' a todas las imágenes.",
                    "Usar al menos una etiqueta picture con source para diseño responsivo."
                ],
                quiz: [
                    {
                        question: "¿Para qué sirve el atributo 'alt' en una imagen?",
                        options: [
                            "Para darle un nombre al archivo de imagen",
                            "Para describir la imagen a lectores de pantalla y cuando no carga",
                            "Es solo decorativo, no tiene función real"
                        ],
                        correct: 1,
                        explanation: "El 'alt' cumple dos funciones clave: accesibilidad (lectores de pantalla para personas con discapacidad visual) y fallback (texto que aparece si la imagen falla al cargar). También lo usa Google para indexar imágenes (SEO)."
                    },
                    {
                        question: "¿Qué hace loading='lazy' en una imagen?",
                        options: [
                            "Hace la imagen más pequeña",
                            "Carga la imagen solo cuando entra en el campo visual del usuario",
                            "Deshabilita la imagen"
                        ],
                        correct: 1,
                        explanation: "lazy loading es una técnica de optimización: las imágenes no se descargan al cargar la página, sino cuando el usuario las va a ver (hace scroll). Mejora drásticamente el tiempo de carga inicial."
                    }
                ]
            },
            {
                id: "html_forms_basic",
                shortTitle: "Formularios desde Cero",
                title: "Formularios HTML: Captura de Datos Paso a Paso",
                content: `
                    <div class="motivational-quote-card spotlight-target">
                        <div class="quote-icon">📝</div>
                        <div class="quote-text">"Los formularios son el puente entre el usuario y tu aplicación. Construye ese puente con cuidado."</div>
                    </div>
                    <h2>Anatomía de un Formulario</h2>
                    <pre class="language-html"><code>&lt;form action="/enviar" method="post"&gt;
    &lt;!-- action: dónde se envían los datos --&gt;
    &lt;!-- method: "get" (URL) o "post" (oculto, para datos sensibles) --&gt;

    &lt;label for="nombre"&gt;Tu nombre:&lt;/label&gt;
    &lt;input type="text" id="nombre" name="nombre" placeholder="Ej: Miguel"&gt;

    &lt;button type="submit"&gt;Enviar&lt;/button&gt;
&lt;/form&gt;</code></pre>

                    <div class="info-box">
                        <p class="box-title">💡 La dupla label + input</p>
                        <p>El <code>for</code> del <code>&lt;label&gt;</code> debe coincidir con el <code>id</code> del <code>&lt;input&gt;</code>. Esto hace que al hacer clic en el label, el cursor salte al input — mejora la accesibilidad enormemente.</p>
                    </div>

                    <h2>Tipos de Input más Usados</h2>
                    <pre class="language-html"><code>&lt;input type="text"&gt;       &lt;!-- Texto libre --&gt;
&lt;input type="email"&gt;      &lt;!-- Valida formato de email --&gt;
&lt;input type="password"&gt;   &lt;!-- Oculta caracteres --&gt;
&lt;input type="number"&gt;     &lt;!-- Solo números --&gt;
&lt;input type="date"&gt;       &lt;!-- Selector de fecha nativo --&gt;
&lt;input type="checkbox"&gt;   &lt;!-- Casilla de verificación --&gt;
&lt;input type="radio"&gt;      &lt;!-- Opción única del grupo --&gt;
&lt;input type="file"&gt;       &lt;!-- Subir archivos --&gt;
&lt;input type="range"&gt;      &lt;!-- Slider numérico --&gt;
&lt;input type="color"&gt;      &lt;!-- Selector de color nativo --&gt;</code></pre>

                    <h2>Validación Nativa (sin JavaScript)</h2>
                    <pre class="language-html"><code>&lt;form&gt;
    &lt;!-- required: campo obligatorio --&gt;
    &lt;input type="text" name="nombre" required&gt;

    &lt;!-- minlength/maxlength: longitud mínima/máxima --&gt;
    &lt;input type="password" minlength="8" maxlength="20" required&gt;

    &lt;!-- min/max para números --&gt;
    &lt;input type="number" min="1" max="100" value="18"&gt;

    &lt;!-- pattern: expresión regular personalizada --&gt;
    &lt;input type="text" pattern="[A-Za-z]{3,}" title="Solo letras, mínimo 3"&gt;

    &lt;button type="submit"&gt;Validar&lt;/button&gt;
&lt;/form&gt;</code></pre>

                    <h2>Select, Textarea y Fieldset</h2>
                    <pre class="language-html"><code>&lt;!-- Lista desplegable --&gt;
&lt;select name="ciudad"&gt;
    &lt;option value=""&gt;Selecciona una ciudad&lt;/option&gt;
    &lt;option value="bog"&gt;Bogotá&lt;/option&gt;
    &lt;option value="med"&gt;Medellín&lt;/option&gt;
&lt;/select&gt;

&lt;!-- Área de texto multilínea --&gt;
&lt;textarea name="comentario" rows="4" cols="50"&gt;&lt;/textarea&gt;

&lt;!-- Fieldset agrupa campos relacionados --&gt;
&lt;fieldset&gt;
    &lt;legend&gt;Información Personal&lt;/legend&gt;
    &lt;input type="text" placeholder="Nombre"&gt;
    &lt;input type="text" placeholder="Apellido"&gt;
&lt;/fieldset&gt;</code></pre>
                `,
                guidedExercise: `
                    <h4>Ejercicio: Formulario de Registro SENA</h4>
                    <ol>
                        <li>Crea un <code>&lt;form&gt;</code> con <code>action="#"</code> (por ahora no enviamos a ningún lado).</li>
                        <li>Agrega un <code>&lt;fieldset&gt;</code> con <code>&lt;legend&gt;Datos Personales&lt;/legend&gt;</code>.</li>
                        <li>Dentro agrega: nombre (text, required), email (email, required), y teléfono (tel).</li>
                        <li>Agrega un segundo fieldset para "Programa" con un <code>&lt;select&gt;</code> de 3 opciones de programas SENA.</li>
                        <li>Agrega un <code>&lt;textarea&gt;</code> para "¿Por qué quieres aprender?".</li>
                        <li>Cierra con un <code>&lt;button type="submit"&gt;Inscribirme&lt;/button&gt;</code>.</li>
                    </ol>
                `,
                testingSteps: `
                    <ul>
                        <li><strong>Paso 1:</strong> Intenta enviar el formulario sin llenar nada. Los campos <code>required</code> deben mostrar mensajes de validación nativos.</li>
                        <li><strong>Paso 2:</strong> Escribe un email sin formato correcto (ej: "hola"). El navegador debe alertar que el formato es incorrecto.</li>
                        <li><strong>Paso 3:</strong> Haz clic en el label de un campo. El cursor debe saltar al input correspondiente.</li>
                    </ul>
                `,
                didacticGame: {
                    type: "matching",
                    title: "Input Correcto",
                    instructions: "¿Qué tipo de input usarías para cada campo de un formulario?",
                    pairs: [
                        { tag: "type='email'", function: "Campo de correo electrónico con validación" },
                        { tag: "type='password'", function: "Contraseña con caracteres ocultos" },
                        { tag: "type='date'", function: "Fecha de nacimiento con calendario nativo" },
                        { tag: "type='checkbox'", function: "Aceptar términos y condiciones" }
                    ]
                },
                deliverables: [
                    "Crear un formulario de registro con al menos 5 tipos de input diferentes.",
                    "Implementar validación nativa con required, minlength y pattern.",
                    "Agrupar los campos con fieldset y legend de forma lógica."
                ],
                quiz: [
                    {
                        question: "¿Por qué conectamos el 'for' del label con el 'id' del input?",
                        options: [
                            "Es solo una convención estética sin efecto real",
                            "Hace que el clic en el label active el input, mejorando la accesibilidad",
                            "Es obligatorio para que el formulario funcione"
                        ],
                        correct: 1,
                        explanation: "La conexión label-input mejora la usabilidad: al hacer clic en el texto del label, el cursor salta al campo. Crucial en dispositivos móviles y para personas con dificultades motoras."
                    },
                    {
                        question: "¿Cuál es la diferencia entre method='get' y method='post' en un form?",
                        options: [
                            "get es para formularios cortos, post para largos",
                            "get agrega los datos a la URL (visible), post los envía de forma oculta (seguro para datos privados)",
                            "Son idénticos, solo cambia la velocidad de envío"
                        ],
                        correct: 1,
                        explanation: "get: Los datos aparecen en la URL (ej: ?nombre=Miguel). Útil para búsquedas. post: Los datos van en el cuerpo de la solicitud (ocultos en la URL). Obligatorio para contraseñas, datos bancarios, etc."
                    }
                ]
            },
            {
                id: "html_meta_seo",
                shortTitle: "Meta-Etiquetas y SEO",
                title: "SEO y Meta-Etiquetas: Cómo te encuentra Google",
                content: `
                    <div class="motivational-quote-card spotlight-target">
                        <div class="quote-icon">🔍</div>
                        <div class="quote-text">"El mejor código es aquel que Google, los navegadores y los usuarios entenden perfectamente."</div>
                    </div>
                    <h2>¿Qué son las meta-etiquetas?</h2>
                    <p>Las etiquetas <code>&lt;meta&gt;</code> van en el <code>&lt;head&gt;</code> y contienen información <strong>para el navegador y los motores de búsqueda</strong>, no visible para el usuario normal.</p>
                    <pre class="language-html"><code>&lt;head&gt;
    &lt;meta charset="UTF-8"&gt;
    &lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;
    &lt;title&gt;Guía HTML | Aprende desde Cero&lt;/title&gt;

    &lt;!-- SEO Básico --&gt;
    &lt;meta name="description" content="Aprende HTML, CSS y JavaScript desde cero con ejemplos prácticos."&gt;
    &lt;meta name="keywords" content="HTML, CSS, JavaScript, aprender programación"&gt;
    &lt;meta name="author" content="Sena"&gt;
&lt;/head&gt;</code></pre>

                    <div class="info-box">
                        <p class="box-title">💡 El título es lo más importante</p>
                        <p>El <code>&lt;title&gt;</code> aparece en la pestaña del navegador Y en los resultados de Google. Debe ser descriptivo, único y tener entre 50-60 caracteres.</p>
                    </div>

                    <h2>Open Graph: Cómo se ve al compartir en redes</h2>
                    <pre class="language-html"><code>&lt;!-- Estas etiquetas controlan la "tarjeta" que aparece al compartir el link --&gt;
&lt;meta property="og:title" content="Guía HTML desde Cero"&gt;
&lt;meta property="og:description" content="La guía más completa para aprender HTML."&gt;
&lt;meta property="og:image" content="https://tusitioweb.com/preview.jpg"&gt;
&lt;meta property="og:url" content="https://tusitioweb.com"&gt;
&lt;meta property="og:type" content="website"&gt;</code></pre>

                    <h2>Meta de Viewport (Diseño Responsivo)</h2>
                    <pre class="language-html"><code>&lt;!-- Sin esta etiqueta, los móviles muestran la página en zoom lejano --&gt;
&lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;</code></pre>

                    <div class="summary-box">
                        <h4>Checklist de SEO Básico</h4>
                        <ul>
                            <li>✅ <code>&lt;title&gt;</code> único y descriptivo (50-60 caracteres).</li>
                            <li>✅ <code>meta description</code> convincente (150-160 caracteres).</li>
                            <li>✅ Un solo <code>&lt;h1&gt;</code> por página.</li>
                            <li>✅ <code>alt</code> en todas las imágenes.</li>
                            <li>✅ <code>lang</code> en la etiqueta <code>&lt;html&gt;</code>.</li>
                            <li>✅ <code>meta viewport</code> para móviles.</li>
                        </ul>
                    </div>
                `,
                guidedExercise: `
                    <h4>Ejercicio: Optimizar tu página personal para Google</h4>
                    <ol>
                        <li>Abre tu <code>index.html</code> del ejercicio anterior.</li>
                        <li>En el <code>&lt;head&gt;</code>, verifica que tienes: charset, viewport y title.</li>
                        <li>Agrega un <code>meta name="description"</code> describiendo tu página personal en 1-2 oraciones.</li>
                        <li>Agrega las 5 etiquetas Open Graph (og:title, og:description, og:image, og:url, og:type).</li>
                        <li>Verifica con la herramienta online <a href="https://metatags.io" target="_blank">metatags.io</a> cómo se vería al compartirse.</li>
                    </ol>
                `,
                testingSteps: `
                    <ul>
                        <li><strong>Paso 1:</strong> Abre DevTools (F12) → pestaña Elements → busca el <code>&lt;head&gt;</code>.</li>
                        <li><strong>Paso 2:</strong> Verifica que el title de la pestaña del navegador muestra tu título personalizado.</li>
                        <li><strong>Paso 3:</strong> Entra a <a href="https://metatags.io" target="_blank">metatags.io</a> y pega la URL de tu proyecto en GitHub Pages (si tienes) o pega el código HTML para ver la previsualización.</li>
                    </ul>
                `,
                didacticGame: {
                    type: "matching",
                    title: "Meta Quiz",
                    instructions: "Relaciona cada meta-etiqueta con su propósito real.",
                    pairs: [
                        { tag: "og:image", function: "Imagen que aparece al compartir en WhatsApp/Twitter" },
                        { tag: "meta viewport", function: "Ajusta la escala en pantallas móviles" },
                        { tag: "meta description", function: "Texto que aparece bajo el título en Google" },
                        { tag: "lang='es'", function: "Idioma del contenido para SEO y accesibilidad" }
                    ]
                },
                deliverables: [
                    "Añadir meta description, keywords y author a tu página personal.",
                    "Implementar las 5 etiquetas Open Graph correctamente.",
                    "Validar el HTML con el validador oficial del W3C (validator.w3.org)."
                ],
                quiz: [
                    {
                        question: "¿Para qué sirve la meta etiqueta 'viewport'?",
                        options: [
                            "Para definir el tamaño de la ventana del navegador en desktop",
                            "Para que la página se adapte correctamente al ancho de dispositivos móviles",
                            "Es obligatoria solo para sitios con videos"
                        ],
                        correct: 1,
                        explanation: "Sin el meta viewport, los celulares muestran la página como si fuera un escritorio (zoomed out, texto muy pequeño). Con ella, el contenido se ajusta al ancho real del teléfono."
                    }
                ]
            },
            {
                id: "html_semantic_layout",
                shortTitle: "Layout Semántico Completo",
                title: "Estructura Semántica: Construye tu Primera App Web",
                content: `
                    <div class="motivational-quote-card spotlight-target">
                        <div class="quote-icon">🏗️</div>
                        <div class="quote-text">"Una buena arquitectura semántica es el secreto detrás de cada sitio web profesional."</div>
                    </div>
                    <h2>Las Etiquetas Semánticas de Layout</h2>
                    <p>Antes de HTML5 todo era <code>&lt;div&gt;</code>. Ahora tenemos etiquetas con significado propio que ayudan a SEO, accesibilidad y mantenibilidad del código.</p>

                    <div class="info-grid">
                        <div class="info-item glass-card">
                            <i class="fas fa-heading"></i>
                            <span><strong>&lt;header&gt;</strong> — Cabecera de la página o sección. Logo, título, nav principal.</span>
                        </div>
                        <div class="info-item glass-card">
                            <i class="fas fa-bars"></i>
                            <span><strong>&lt;nav&gt;</strong> — Bloque de navegación (menú, breadcrumbs, paginación).</span>
                        </div>
                        <div class="info-item glass-card">
                            <i class="fas fa-file-alt"></i>
                            <span><strong>&lt;main&gt;</strong> — Contenido principal. Solo uno por página.</span>
                        </div>
                        <div class="info-item glass-card">
                            <i class="fas fa-newspaper"></i>
                            <span><strong>&lt;article&gt;</strong> — Contenido independiente (post, noticia, tarjeta).</span>
                        </div>
                        <div class="info-item glass-card">
                            <i class="fas fa-tag"></i>
                            <span><strong>&lt;section&gt;</strong> — Agrupa contenido temáticamente relacionado.</span>
                        </div>
                        <div class="info-item glass-card">
                            <i class="fas fa-align-right"></i>
                            <span><strong>&lt;aside&gt;</strong> — Contenido lateral: widgets, anuncios, info relacionada.</span>
                        </div>
                        <div class="info-item glass-card">
                            <i class="fas fa-shoe-prints"></i>
                            <span><strong>&lt;footer&gt;</strong> — Pie de página. Derechos, links, contacto.</span>
                        </div>
                    </div>

                    <h2>Estructura Real de una App Web Completa</h2>
                    <pre class="language-html"><code>&lt;!DOCTYPE html&gt;
&lt;html lang="es"&gt;
&lt;head&gt;
    &lt;meta charset="UTF-8"&gt;
    &lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;
    &lt;title&gt;Mi App Web&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;

    &lt;header&gt;
        &lt;a href="/"&gt;&lt;img src="logo.svg" alt="Logo"&gt;&lt;/a&gt;
        &lt;nav&gt;
            &lt;ul&gt;
                &lt;li&gt;&lt;a href="/"&gt;Inicio&lt;/a&gt;&lt;/li&gt;
                &lt;li&gt;&lt;a href="/cursos"&gt;Cursos&lt;/a&gt;&lt;/li&gt;
                &lt;li&gt;&lt;a href="/contacto"&gt;Contacto&lt;/a&gt;&lt;/li&gt;
            &lt;/ul&gt;
        &lt;/nav&gt;
    &lt;/header&gt;

    &lt;main&gt;
        &lt;section class="hero"&gt;
            &lt;h1&gt;Aprende a Programar desde Cero&lt;/h1&gt;
            &lt;p&gt;Guía interactiva de HTML, CSS y JavaScript.&lt;/p&gt;
        &lt;/section&gt;

        &lt;section class="cursos"&gt;
            &lt;h2&gt;Nuestros Cursos&lt;/h2&gt;
            &lt;article class="tarjeta-curso"&gt;
                &lt;h3&gt;HTML5 Completo&lt;/h3&gt;
                &lt;p&gt;Aprende la estructura web desde cero.&lt;/p&gt;
            &lt;/article&gt;
            &lt;article class="tarjeta-curso"&gt;
                &lt;h3&gt;CSS Avanzado&lt;/h3&gt;
                &lt;p&gt;Grid, Flexbox y animaciones profesionales.&lt;/p&gt;
            &lt;/article&gt;
        &lt;/section&gt;
    &lt;/main&gt;

    &lt;aside&gt;
        &lt;h2&gt;Recursos Adicionales&lt;/h2&gt;
        &lt;ul&gt;
            &lt;li&gt;&lt;a href="#"&gt;Documentación MDN&lt;/a&gt;&lt;/li&gt;
            &lt;li&gt;&lt;a href="#"&gt;Validador W3C&lt;/a&gt;&lt;/li&gt;
        &lt;/ul&gt;
    &lt;/aside&gt;

    &lt;footer&gt;
        &lt;p&gt;&amp;copy; 2026 Mi App Web. Todos los derechos reservados.&lt;/p&gt;
    &lt;/footer&gt;

&lt;/body&gt;
&lt;/html&gt;</code></pre>

                    <div class="analogy-box">
                        <p class="box-title">🏢 Analogía del Edificio</p>
                        <p><code>&lt;header&gt;</code> = Recepción del edificio. <code>&lt;nav&gt;</code> = Directorio de pisos. <code>&lt;main&gt;</code> = Oficina principal. <code>&lt;aside&gt;</code> = Sala de espera lateral. <code>&lt;footer&gt;</code> = Sótano con servicios generales.</p>
                    </div>
                `,
                guidedExercise: `
                    <h4>Ejercicio: Reconstruye tu página con semántica real</h4>
                    <ol>
                        <li>Toma tu <code>index.html</code> de los ejercicios anteriores.</li>
                        <li>Agrega un <code>&lt;header&gt;</code> con tu nombre como <code>&lt;h1&gt;</code> y un <code>&lt;nav&gt;</code> con 3 links de ancla (<code>href="#sobre"</code>, <code>href="#habilidades"</code>, <code>href="#contacto"</code>).</li>
                        <li>Mueve tu contenido principal a un <code>&lt;main&gt;</code>.</li>
                        <li>Dentro del main, crea secciones: <code>&lt;section id="sobre"&gt;</code> y <code>&lt;section id="habilidades"&gt;</code>.</li>
                        <li>En habilidades, usa 3 <code>&lt;article&gt;</code> para listar cada habilidad con título y descripción.</li>
                        <li>Cierra con un <code>&lt;footer&gt;</code> con tu nombre y año.</li>
                    </ol>
                    <p><strong>Resultado:</strong> Una página de CV/portfolio semánticamente correcta, lista para SEO.</p>
                `,
                testingSteps: `
                    <ul>
                        <li><strong>Paso 1:</strong> Abre el inspector (F12) y usa la pestaña "Elements". Verifica que la estructura sea: body > header > main > footer (con aside si aplica).</li>
                        <li><strong>Paso 2:</strong> Pega tu HTML en <a href="https://validator.w3.org/#validate_by_input" target="_blank">validator.w3.org</a> y verifica que no haya errores estructurales.</li>
                        <li><strong>Paso 3:</strong> Los links del nav con ancla (#sobre, #habilidades) deben hacer scroll suave a su sección al hacer clic.</li>
                    </ul>
                `,
                didacticGame: {
                    type: "matching",
                    title: "Semántica en Acción",
                    instructions: "¿Qué etiqueta semántica usarías para cada caso real?",
                    pairs: [
                        { tag: "<nav>", function: "Menú de navegación principal del sitio" },
                        { tag: "<article>", function: "Un post de blog o tarjeta de producto" },
                        { tag: "<aside>", function: "Widget de redes sociales en la columna lateral" },
                        { tag: "<section>", function: "Agrupar los cursos por categoría temática" }
                    ]
                },
                deliverables: [
                    "Construir la estructura completa de una landing page con header, nav, main, aside y footer.",
                    "Usar section y article correctamente para organizar el contenido.",
                    "Validar la estructura con el validador W3C sin errores."
                ],
                quiz: [
                    {
                        question: "¿Cuál es la diferencia entre <article> y <section>?",
                        options: [
                            "Son idénticos, es solo una cuestión de preferencia personal",
                            "<article> es contenido independiente (puede leerse solo), <section> agrupa contenido temático relacionado",
                            "<article> es para texto, <section> es para imágenes"
                        ],
                        correct: 1,
                        explanation: "<article> representa contenido que tiene sentido por sí solo (una noticia, un post, una tarjeta de producto). <section> agrupa contenido relacionado dentro de la página, como una sección de 'Nuestros Cursos' o 'Testimonios'."
                    },
                    {
                        question: "¿Cuántos elementos <main> puede tener una página?",
                        options: ["Tantos como secciones tenga", "Exactamente uno", "Máximo dos"],
                        correct: 1,
                        explanation: "Solo puede haber UN <main> por página. Representa el contenido dominante y principal. Los lectores de pantalla y herramientas de accesibilidad lo usan para saltar directamente al contenido relevante."
                    }
                ]
            },
            {
                id: "html_basics",
                shortTitle: "Básicos y Semántica",
                title: "HTML5: Bases, Estructura y Semántica Moderna",
                content: `
                    <div class="lesson-card glass">
                        <h3>La Base de Todo (HTML5)</h3>
                        <p>No basta con saber qué etiquetas existen; un desarrollador élite entiende <strong>por qué</strong> usarlas. La semántica no es opcional: es la clave del SEO y la accesibilidad.</p>
                        
                        <div class="info-grid">
                            <div class="info-item glass-card">
                                <i class="fas fa-file-code"></i>
                                <span><strong>Boilerplate:</strong> Estructura mínima vital para que el navegador interprete tu sitio.</span>
                            </div>
                            <div class="info-item glass-card">
                                <i class="fas fa-brain"></i>
                                <span><strong>Semántica:</strong> Darle significado al contenido (aside, main, nav) en lugar de usar divs genéricos.</span>
                            </div>
                        </div>

                        <pre class="language-html"><code>&lt;!DOCTYPE html&gt;
&lt;html lang="es"&gt;
&lt;head&gt;
    &lt;meta charset="UTF-8"&gt;
    &lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;
    &lt;title&gt;Estructura Semántica&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
    &lt;header&gt;
        &lt;nav&gt;&lt;!-- Navegación --&gt;&lt;/nav&gt;
    &lt;/header&gt;
    &lt;main&gt;
        &lt;article&gt;
            &lt;h1&gt;Contenido Principal&lt;/h1&gt;
            &lt;p&gt;Información relevante...&lt;/p&gt;
        &lt;/article&gt;
    &lt;/main&gt;
    &lt;footer&gt;© 2026 Dev Guide&lt;/footer&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
                    </div>
                `,
                didacticGame: {
                    type: "matching",
                    title: "Desafío Semántico",
                    instructions: "Relaciona la etiqueta con su función correcta en un dashboard profesional.",
                    pairs: [
                        { tag: "<aside>", function: "Menú lateral de navegación" },
                        { tag: "<main>", function: "Área de contenido principal" },
                        { tag: "<header>", function: "Barra superior y logo" },
                        { tag: "<footer>", function: "Barra de estado e información legal" }
                    ]
                },
                deliverables: [
                    "Crear un archivo index.html con estructura base válida.",
                    "Implementar un esquema de dashboard usando exclusivamente etiquetas semánticas.",
                    "Validar el documento con el W3C Validator."
                ],
                quiz: [
                    {
                        question: "¿Por qué es mejor usar <main> que <div id='main'>?",
                        options: ["Porque CSS solo detecta etiquetas HTML5", "Porque ayuda a lectores de pantalla y buscadores a entender el núcleo del sitio", "Porque carga más rápido"],
                        correct: 1,
                        explanation: "Las etiquetas semánticas proporcionan contexto nativo a navegadores y herramientas de asistencia."
                    }
                ]
            },
            {
                id: "html_media",
                shortTitle: "Listas, Enlaces y Multimedia",
                title: "Navegación y Contenido Enriquecido",
                content: `
                    <div class="lesson-card glass">
                        <h3>Conectando la Web</h3>
                        <p>Los enlaces (<code>&lt;a&gt;</code>) y las listas (<code>&lt;ul&gt;</code>, <code>&lt;ol&gt;</code>) son la esencia de la navegación. Junto con el contenido multimedia, hacen que la web sea vibrante.</p>
                        
                        <h4>Tipos de Listas</h4>
                        <ul>
                            <li><strong>Desordenadas (ul):</strong> Para menús y bullets.</li>
                            <li><strong>Ordenadas (ol):</strong> Para pasos o rankings.</li>
                        </ul>

                        <h4>Imágenes y Video Pro</h4>
                        <p>Usa <code>srcset</code> para imágenes responsivas y <code>controlslist</code> para restringir acciones en videos.</p>
                        <pre class="language-html"><code>&lt;!-- Enlace Externo Seguro --&gt;
&lt;a href="https://github.com" target="_blank" rel="noopener"&gt;GitHub&lt;/a&gt;

&lt;!-- Imagen Accesible --&gt;
&lt;img src="hero.webp" alt="Dashboard en modo oscuro" loading="lazy"&gt;

&lt;!-- Video Nativo --&gt;
&lt;video controls poster="preview.jpg" width="100%"&gt;
    &lt;source src="demo.mp4" type="video/mp4"&gt;
    Tu navegador no soporta video.
&lt;/video&gt;</code></pre>
                    </div>
                `,
                didacticGame: {
                    type: "sort",
                    title: "Maestro de Atributos",
                    instructions: "Identifica qué atributo pertenece a cada etiqueta para que funcionen correctamente.",
                    categories: [
                        { label: "<a>", attributes: ["href", "target", "rel"] },
                        { label: "<img>", attributes: ["src", "alt", "loading"] },
                        { label: "<video>", attributes: ["controls", "autoplay", "poster"] }
                    ]
                },
                deliverables: [
                    "Crear una galería de imágenes usando el atributo loading='lazy'.",
                    "Construir un menú de navegación mediante una lista desordenada.",
                    "Insertar un video que incluya poster y controles nativos."
                ],
                quiz: [
                    {
                        question: "¿Qué atributo previene problemas de seguridad al abrir enlaces en pestañas nuevas?",
                        options: ["target='_blank'", "rel='noopener'", "href='#'"],
                        correct: 1,
                        explanation: "rel='noopener' evita que la nueva pestaña acceda a la ventana de origen por JavaScript."
                    }
                ]
            },
            {
                id: "html_forms_advanced",
                shortTitle: "Formularios y Tablas",
                title: "Captura de Datos y Visualización de Información",
                content: `
                    <div class="lesson-card glass">
                        <h3>Interactividad de Datos</h3>
                        <p>Los formularios modernos aprovechan la validación nativa del navegador. Las tablas, por su parte, deben ser estructuradas correctamente para no perder datos en pantallas pequeñas.</p>
                        
                        <h4>Anatomía de una Tabla Pro</h4>
                        <pre class="language-html"><code>&lt;table&gt;
    &lt;thead&gt;
        &lt;tr&gt;&lt;th&gt;Usuario&lt;/th&gt;&lt;th&gt;Estado&lt;/th&gt;&lt;/tr&gt;
    &lt;/thead&gt;
    &lt;tbody&gt;
        &lt;tr&gt;&lt;td&gt;Miguel&lt;/td&gt;&lt;td&gt;Online&lt;/td&gt;&lt;/tr&gt;
    &lt;/tbody&gt;
&lt;/table&gt;</code></pre>

                        <h4>Inputs de Nueva Generación</h4>
                        <p>Usa <code>type="date"</code>, <code>type="color"</code> o <code>type="range"</code> para mejorar la UX sin librerías pesadas.</p>
                    </div>
                `,
                didacticGame: {
                    type: "validation-quest",
                    title: "Inspector de Formularios",
                    instructions: "Añade los atributos de validación necesarios (required, minlength, pattern) a un formulario hipotético."
                },
                deliverables: [
                    "Crear un formulario de registro con validación nativa de patrones (Regex).",
                    "Implementar una tabla de usuarios con cabeceras (thead) y cuerpo (tbody) bien definidos.",
                    "Diseñar un filtro de búsqueda para la tabla usando un input de tipo search."
                ],
                quiz: [
                    {
                        question: "¿Cuál es la etiqueta correcta para agrupar las filas de encabezado de una tabla?",
                        options: ["<header>", "<thead>", "<h-table>"],
                        correct: 1,
                        explanation: "<thead> especifica el grupo de filas de encabezado en una tabla HTML."
                    }
                ]
            },
            {
                id: "html_a11y_deep",
                shortTitle: "Accesibilidad (A11Y)",
                title: "A11Y: Construyendo para la Diversidad Humana",
                guidedExercise: `
                    <h4>Ejercicio: Auditoría y Mejora A11Y</h4>
                    <p>Convierte un botón inaccesible en un componente profesional.</p>
                    <ol>
                        <li>En tu HTML tienes un botón visual: <code>&lt;div class="btn" onclick="guardar()"&gt;&lt;i class="fa fa-save"&gt;&lt;/i&gt;&lt;/div&gt;</code>. Nota que es un div (no focuseable) y no tiene texto.</li>
                        <li>Cámbialo a una etiqueta semántica: <code>&lt;button class="btn" onclick="guardar()"&gt;</code>.</li>
                        <li>Añade el atributo de texto omitido para lectores de pantalla: <code>aria-label="Guardar cambios"</code>.</li>
                        <li>Verifica el contraste. Si el botón es amarillo brillante (#FFFF00) y el icono blanco (#FFFFFF), cambia el fondo a azul oscuro (#1E3A8A) para cumplir con el ratio WCAG AA.</li>
                    </ol>
                    <p><strong>Resultado:</strong> Un botón que funciona con teclado (Tab y Enter), es descriptivo para VoiceOver/NVDA y tiene un contraste legible.</p>
                `,
                testingSteps: `
                    <ul>
                        <li><strong>Paso 1:</strong> Abre tu <code>index.html</code> en Google Chrome.</li>
                        <li><strong>Paso 2:</strong> Desconecta tu ratón. Intenta navegar por tu formulario y presionar el botón de guardar usando <strong>únicamente la tecla Tab y Enter</strong>.</li>
                        <li><strong>Paso 3:</strong> Abre DevTools (F12) > Elements. Haz clic en el botón de inspección y pasa el cursor sobre tu botón de guardar. Verifica que el panel flotante de Chrome indique un "Contrast Ratio" verde brillante (ej. 4.5+).</li>
                        <li><strong>Paso 4:</strong> En DevTools, ve a la pestaña "Lighthouse" y ejecuta un reporte de Accesibilidad para validar tu página.</li>
                    </ul>
                `,
                content: `
                    <div class="motivational-quote-card spotlight-target">
                        <div class="quote-icon">🤝</div>
                        <div class="quote-text">"La web es fundamentalmente inclusiva. Un código sin accesibilidad es como un edificio público sin rampas: excluye por diseño."</div>
                    </div>
                    
                    <div class="summary-box">
                        <h4>En esta lección aprenderás</h4>
                        <ul>
                            <li>Los 4 pilares de WCAG (Perceptible, Operable, Comprensible, Robusto).</li>
                            <li>Cómo y cuándo utilizar atributos ARIA para enriquecer componentes.</li>
                            <li>Reglas de oro de contraste de colores y tamaños de fuente.</li>
                            <li>Técnicas de navegación por teclado y trampas de foco.</li>
                        </ul>
                        <div class="lesson-meta">
                            <span class="difficulty-badge advanced">Avanzado</span>
                            <span>⏱ 20 min</span>
                        </div>
                    </div>

                    <h2>La mentalidad Shift-Left en A11Y</h2>
                    <p>La accesibilidad no es un "parche" que se aplica al final del proyecto, es una mentalidad que inicia desde el diseño. Un sitio accesible beneficia a personas con discapacidad visual, auditiva, motriz o cognitiva, pero también a usuarios con conexiones lentas, en ambientes ruidosos o bajo la luz del sol.</p>

                    <div class="info-grid">
                        <div class="info-item glass-card">
                            <i class="fas fa-eye"></i>
                            <span><strong>Contraste WCAG 2.1:</strong> Texto normal requiere un ratio de 4.5:1. Textos grandes (18pt+) requieren 3.0:1.</span>
                        </div>
                        <div class="info-item glass-card">
                            <i class="fas fa-keyboard"></i>
                            <span><strong>Tab Index y Foco:</strong> Todo debe ser interactuable con el teclado usando TAB (avanzar) y SHIFT+TAB (retroceder). <code>tabindex="0"</code> hace enfocable a un elemento de forma nativa.</span>
                        </div>
                        <div class="info-item glass-card">
                            <i class="fas fa-image"></i>
                            <span><strong>Textos Alternativos:</strong> Usa <code>alt=""</code> vacío si la imagen es meramente decorativa. Usa una descripción muy concisa en caso de que la imagen aporte información clave y trascendental.</span>
                        </div>
                        <div class="info-item glass-card">
                            <i class="fas fa-language"></i>
                            <span><strong>Atributo Lang:</strong> <code>&lt;html lang="es"&gt;</code> es vital para que el lector de pantalla localice y pronuncie el texto con el acento y reglas del idioma correcto.</span>
                        </div>
                    </div>

                    <h2>Atributos ARIA (Accessible Rich Internet Applications)</h2>
                    <p>Cuando el HTML semántico no es suficiente (por ejemplo, en modales complejos, pestañas o barras de progreso creadas artesanalmente con div), la especificación WAI-ARIA interviene para darle "contexto de operabilidad" a las máquinas como lectores de pantalla.</p>

                    <div class="warning-box">
                        <p class="box-title">🏆 La Primera Regla de ARIA</p>
                        <p>"No uses ARIA si no es estrictamente necesario". Si puedes usar una etiqueta HTML nativa (como usar <code>&lt;button&gt;</code> en lugar de inventar un <code>&lt;div role="button"&gt;</code>), hazlo de inmediato. HTML nativo trae toda la accesibilidad gratis por defecto.</p>
                    </div>

                    <h3>Atributos ARIA esenciales y más usados en la industria:</h3>
                    <ul>
                        <li><code>aria-label="Cerrar ventana emergente"</code>: Le da un nombre invisible a botones que solo tienen iconos y nada de texto dentro de ellos.</li>
                        <li><code>aria-hidden="true"</code>: Oculta elementos puramente visuales a los lectores de pantalla para no atiborrarlos de datos inservibles.</li>
                        <li><code>aria-expanded="true"</code>: Indica si un panel, menú desplegable (accordion) o sección expansible está en estado abierto o no.</li>
                        <li><code>aria-live="polite"</code>: Permite crear "regiones vivas" que avisan mediante audio a los lectores de pantalla sobre cambios dinámicos asíncronos importantes.</li>
                    </ul>

                    <pre class="language-html"><code>&lt;!-- COMPLEMENTE INACCESIBLE: Botón con un DIV y sin ARIA --&gt;
&lt;div class="boton-hamburguesa" onclick="abrirMenu()"&gt;
    &lt;i class="fa fa-bars"&gt;&lt;/i&gt;
&lt;/div&gt;

&lt;!-- 100% PROFESIONAL Y ACCESIBLE: Botón nativo y descriptivo --&gt;
&lt;button 
    class="boton-hamburguesa" 
    onclick="abrirMenu()" 
    aria-label="Menú principal de opciones"
    aria-expanded="false"&gt;
    &lt;i class="fa fa-bars" aria-hidden="true"&gt;&lt;/i&gt;
&lt;/button&gt;</code></pre>

                    <h2>Auditoría de Accesibilidad en 3 Minutos</h2>
                    <p>No necesitas herramientas de pago o agencias externas para una auditoría básica y efectiva. Tu navegador es tu aliado:</p>
                    <ol>
                        <li><strong>Prueba del ratón desconectado:</strong> Usa tu teclado para tabular por toda la pantalla de inicio a fin. Si no ves físicamente dónde está el foco por falta de contraste o contornos, fallaste la métrica.</li>
                        <li><strong>Prueba de zoom a 200%:</strong> Usa el zoom (Ctrl +). Si todo tu sitio se desborda y el texto desaparece, repruébalo inmediatamente.</li>
                        <li><strong>DevTools Color Picker:</strong> Inspecciona colores en el panel CSS. El navegador te dirá con su reporte automático si cumples el estándar AA/AAA y te sugerirá tonos aprobados.</li>
                    </ol>
                `,
                didacticGame: {
                    type: "matching",
                    title: "Escuadrón ARIA: Operaciones Especiales",
                    instructions: "Relaciona de forma analítica el problema de accesibilidad con su contramedida usando atributos ARIA o prácticas estructurales.",
                    pairs: [
                        { tag: 'aria-hidden="true"', function: "Ocultar un icono brillante, animado y decorativo que confunde enormemente a VoiceOver" },
                        { tag: 'aria-label="Aceptar transacción"', function: "Asignar un identificador táctico a un botón de aprobación que solo contiene un emoji de ✔️" },
                        { tag: 'aria-expanded="true"', function: "Desplegar un panel informativo oculto, avisando a los usuarios ciegos de la visualización del nuevo bloque" },
                        { tag: 'aria-live="polite"', function: "Notificar sutilmente que los resultados del motor de búsqueda asíncrono han recibido una actualización" }
                    ]
                },
                deliverables: [
                    "Añadir soporte integral por teclado a todos los inputs interactivos de tu sitio sin perder el estilo de la interfaz.",
                    "Generar y ejecutar un reporte detallado en Lighthouse alcanzando más del 90% en la categoría Accessibility Score.",
                    "Implementar visualmente el pseudo selector ':focus-visible' para que coincida y armonice con tu GlassTheme.",
                    "Hacer una cacería de bugs alt-text. Encuentra 5 imágenes mal etiquetas que sean ambiguas."
                ],
                quiz: [
                    {
                        question: "Si tu aplicación tiene un botón circular minimalista con el ícono de una lupa 🔍 y sin absolutamente nada de texto dentro. ¿Cómo puedes darle un estándar corporativo de accesibilidad?",
                        options: [
                            'Usar libremente un atributo genérico como title="Lupa de búsqueda"',
                            'Insertar por DOM o HTML un texto invisible gestionado por CSS a través de <span class="sr-only"> Buscar </span>',
                            'Incorporar el atributo nativo aria-label="Iniciar la búsqueda general" estrictamente dentro del <button>',
                            "Tanto la estrategia de clase sr-only como el atributo aria-label son soluciones empresariales aceptadas como 100% correctas a nivel global."
                        ],
                        correct: 3,
                        explanation: "Tanto hacer uso del selector `.sr-only` dictado clásicamente para ocultar texto manteniendo su rastro en lectores de pantalla (DOM Virtual) como utilizar con precisión semántica el excelente `aria-label` de la W3C, son altamente avalados. `aria-label` requiere menos código base y CSS."
                    },
                    {
                        question: "¿Cuál es el precepto fundamental o directriz suprema antes de aventurarte a utilizar la inyección de atributos de WAI-ARIA?",
                        options: [
                            "Verificar y codificar todos y cada uno de los <div> o <section> con el atributo aria-hidden",
                            "Exclusivamente utilizar ARIA en bloques de información transaccional como formularios y carritos de compras",
                            "Nunca, bajo ningún pretexto, utilices ARIA si el propio HTML Native provee una etiqueta nativa que por defecto suple un rol perfecto y accesible (ej.: botón vs div)",
                            "No declarar jamás un aria-live por miedo a estropear el ciclo lógico del flujo interno"
                        ],
                        correct: 2,
                        explanation: "La famosa regla principal universal 'First Rule of ARIA Usage' dictada directamente por la W3C. Dice literalmente: 'Si un desarrollador o ingeniero puede implementar características complejas empleando un elemento propio de HTML semántico estándar que resuelva los flujos, no deberá implementar las etiquetas suplementarias complejas llamadas ARIA'."
                    },
                    {
                        question: "Te das cuenta que al pulsar frenéticamente TAB para desplazar el teclado de forma experta en tu propia web... de pronto, nada se resalta. Sabes mediante auditoría que el foco ha caído cautivo en un popup invisible con opacity a 0% el cual está inhabilitando al usuario. ¿Qué harías de forma proactiva para subsanarlo de raíz?",
                        options: [
                            'Neutralizar permanentemente su posición mediante tabindex="-1" o extirparlo lógicamente del flujo estructural apelando a visibility="hidden"',
                            'Inyectar obligatoria y apresuradamente en todo el bloque el atributo aria-hidden="true"',
                            "Detener completamente el evento por defeco provisto internamente dentro de JS: preventDefault sobre la KeyCode Tabuladora"
                        ],
                        correct: 0,
                        explanation: "La visibilidad visual nativa CSS (`opacity: 0`) no destruye los elementos del árbol subyacente de lectura o del flujo de eventos de teclado; continúan reaccionando ahí al 'TAB' provocando un pozo oculto y una terrible trampa de usuario. En cambio, emplear `visibility: hidden`, un `display: none` total, o removerle el index nativo (`tabindex='-1'`) garantiza que el navegador desechará temporal el bloque previniendo su interferencia inadvertida."
                    }
                ]
            },
            {
                id: "html_pro_apis",
                shortTitle: "Nuevas APIs: Dialog y Popover",
                title: "Componentes Nativos de Nueva Generación",
                content: `
                    <div class="lesson-card glass">
                        <h3>Adiós a las Librerías de Modales</h3>
                        <p>El estándar HTML ha evolucionado para manejar ventanas emergentes y modales con rendimiento nativo de GPU, sin necesidad de jQuery o frameworks pesados.</p>
                        
                        <h4>La API de Dialog</h4>
                        <pre class="language-javascript"><code>const modal = document.querySelector('dialog');
modal.showModal(); // Abre con fondo bloqueado
modal.close();     // Cierra de forma nativa</code></pre>

                        <h4>Popover API (Chrome 114+)</h4>
                        <p>Permite crear tooltips y menús flotantes simplemente con atributos HTML como <code>popover</code> y <code>popovertarget</code>.</p>
                    </div>
                `,
                didacticGame: {
                    type: "api-explorer",
                    title: "Selector de APIs",
                    instructions: "¿Cuándo usar Dialog vs Popover? Elige la opción correcta para 3 escenarios."
                },
                deliverables: [
                    "Crear un modal de confirmación con la etiqueta native <dialog>.",
                    "Implementar un botón que active un popover informativo sin usar una sola línea de JS.",
                    "Estilizar el fondo del modal usando el pseudo-elemento ::backdrop."
                ],
                quiz: [
                    {
                        question: "¿Qué pseudo-elemento permite estilizar el fondo desenfocado de un <dialog>?",
                        options: ["::bg-modal", "::backdrop", "::overlay"],
                        correct: 1,
                        explanation: "::backdrop es el pseudo-elemento estándar para el fondo que aparece detrás de diálogos abiertos con showModal()."
                    }
                ]
            }
        ]
    },
    {
        category: "Módulo 2: Estética GlassLearn (CSS)",
        items: [
            {
                id: "css_basic",
                shortTitle: "Selectores y Modelo de Caja",
                title: "Dominando la Apariencia Web",
                guidedExercise: `
                    <h4>Hito: Normalización del Dashboard</h4>
                    <p>Vamos a configurar el "Reset" de nuestro CSS para que todo se vea igual en cualquier navegador.</p>
                    <ol>
                        <li>En tu <code>index.css</code>, añade el selector universal <code>* { box-sizing: border-box; margin: 0; padding: 0; }</code>.</li>
                        <li>Define las fuentes principales para el <code>body</code> usando una variable <code>--font-main</code>.</li>
                    </ol>
                `,
                testingSteps: `
                    <ul>
                        <li><strong>Paso 1:</strong> Crea una caja con <code>width: 300px</code>, <code>padding: 20px</code> y <code>border: 5px solid</code>.</li>
                        <li><strong>Paso 2:</strong> Usa el inspector (F12) para ver el ancho total. Con <code>border-box</code> debe ser exactamente 300px.</li>
                    </ul>
                `,
                content: `
            <div class="motivational-quote-card spotlight-target">
                <div class="quote-icon">🎨</div>
                <div class="quote-text">"El CSS es el alma de tu web. Dale personalidad, color y vida a cada píxel con intención."</div>
            </div>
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
            <div class="motivational-quote-card spotlight-target">
                <div class="quote-icon">↔️</div>
                <div class="quote-text">"Flexbox es la elegancia de la adaptación. Deja que tus elementos fluyan como el agua en cualquier pantalla."</div>
            </div>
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
            <div class="motivational-quote-card spotlight-target">
                <div class="quote-icon">🏁</div>
                <div class="quote-text">"Domina el tablero con CSS Grid. El control total del espacio es la marca de un arquitecto frontend."</div>
            </div>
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
                testingSteps: `
                    <ul>
                        <li><strong>Paso 1:</strong> Abre tu <code>index.html</code> con Live Server.</li>
                        <li><strong>Paso 2:</strong> Asegúrate de que el botón de chat aparece en la esquina inferior derecha.</li>
                        <li><strong>Paso 3:</strong> Haz scroll en la página (si no hay suficiente contenido, agrega unos párrafos de texto de relleno). El botón debe permanecer fijo en su posición.</li>
                        <li><strong>Paso 4:</strong> Abre las herramientas de desarrollador (F12), selecciona el botón y verifica que las propiedades <code>position: fixed</code> y <code>z-index</code> estén aplicadas correctamente.</li>
                    </ul>
                `,
                content: `
            <div class="motivational-quote-card spotlight-target">
                <div class="quote-icon">📍</div>
                <div class="quote-text">"Saber dónde estás es saber a dónde vas. Posiciona tus ideas con precisión quirúrgica."</div>
            </div>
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
                guidedExercise: `
                    <h4>Hito 3: Posicionamiento Maestro</h4>
                    <p>Vamos a hacer que el encabezado se quede fijo arriba y que los elementos "floten" correctamente.</p>
                    <ol>
                        <li>Agrega <code>position: sticky; top: 0; z-index: 1000;</code> a tu selector <code>header</code> en el CSS.</li>
                        <li>Crea una tarjeta con <code>position: relative</code> y un badge (pequeño círculo) con <code>position: absolute</code>.</li>
                    </ol>
                    <p><strong>Reto:</strong> Intenta que el badge salga un poco de la esquina de la tarjeta usando valores negativos en <code>top</code> y <code>right</code>.</p>
                `,
                testingSteps: `
                    <ul>
                        <li><strong>Paso 1:</strong> Agrega mucho texto al final de tu HTML para poder hacer scroll.</li>
                        <li><strong>Paso 2:</strong> Verifica que el <code>header</code> no desaparezca al bajar.</li>
                        <li><strong>Paso 3:</strong> Si el badge se ve cortado, revisa si el padre tiene <code>overflow: hidden</code>.</li>
                    </ul>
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
                guidedExercise: `
                    <h4>Ejercicio: Animando un Corazón</h4>
                    <p>Vamos a hacer que un corazón "palpite" usando keyframes.</p>
                    <ol>
                        <li>En tu HTML, crea un elemento: <code>&lt;div class="corazon"&gt;❤️&lt;/div&gt;</code>.</li>
                        <li>En tu CSS, define la animación:
                            <pre><code>@keyframes latido {
    0%   { transform: scale(1); }
    50%  { transform: scale(1.2); }
    100% { transform: scale(1); }
}</code></pre>
                        </li>
                        <li>Aplica la animación al corazón: <code>.corazon { animation: latido 1s infinite ease-in-out; font-size: 50px; }</code>.</li>
                    </ol>
                    <p><strong>Resultado:</strong> Un corazón que late infinitamente, añadiendo vida a tu interfaz.</p>
                `,
                testingSteps: `
                    <ul>
                        <li><strong>Paso 1:</strong> Abre tu <code>index.html</code> con Live Server.</li>
                        <li><strong>Paso 2:</strong> Verifica que el corazón aparezca y comience a latir.</li>
                        <li><strong>Paso 3:</strong> Experimenta cambiando la duración (<code>1s</code> por <code>0.5s</code>) o el tipo de easing (<code>ease-in-out</code> por <code>linear</code>) para ver cómo afecta la animación.</li>
                        <li><strong>Paso 4:</strong> Abre las herramientas de desarrollador (F12) y en la pestaña "Elements", selecciona el corazón. En la pestaña "Styles", busca la sección "Animations" para inspeccionar la animación.</li>
                    </ul>
                `,
                content: `
            <div class="motivational-quote-card spotlight-target">
                <div class="quote-icon">✨</div>
                <div class="quote-text">"Los detalles hacen la diferencia. Sombras y gradientes son el maquillaje de una experiencia premium."</div>
            </div>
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
                    <h4>Pruébalo en la Consola</h4>
                    <ol>
                        <li>Presiona <strong>F12</strong> y ve a la pestaña <strong>Console</strong>.</li>
                        <li>Escribe <code>let nombre = "Antigravity";</code> y presiona Enter.</li>
                        <li>Escribe <code>const version = 3.0;</code>.</li>
                        <li>Intenta cambiar la versión: <code>version = 4.0;</code> y observa el error.</li>
                    </ol>
                `,
                testingSteps: `
                    <ul>
                        <li><strong>Paso 1:</strong> Abre la consola en esta misma pestaña.</li>
                        <li><strong>Paso 2:</strong> Copia y pega los comandos uno a uno.</li>
                        <li><strong>Paso 3:</strong> Verifica que los mensajes de error te expliquen por qué falló la reasignación de la constante.</li>
                    </ul>
                `,
                content: `
            <div class="motivational-quote-card spotlight-target">
                <div class="quote-icon">💎</div>
                <div class="quote-text">"JS es el motor de la interactividad. Entiende tus variables y dominarás el comportamiento de tu universo digital."</div>
            </div>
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
                    <h4>Lógica en Vivo</h4>
                    <ol>
                        <li>Copia este código en tu consola:
                            <pre><code>let stock = 5;
if (stock > 0) {
    console.log("¡Producto disponible!");
} else {
    console.log("Agotado.");
}</code></pre>
                        </li>
                        <li>Cambia <code>stock = 0</code> y vuelve a ejecutarlo.</li>
                    </ol>
                `,
                testingSteps: `
                    <ul>
                        <li><strong>Paso 1:</strong> Usa la flecha arriba en tu teclado en la consola para recuperar el código anterior rápidamente.</li>
                        <li><strong>Paso 2:</strong> Prueba valores negativos para ver si tu lógica los maneja correctamente.</li>
                    </ul>
                `,
                content: `
            <div class="motivational-quote-card spotlight-target">
                <div class="quote-icon">🚦</div>
                <div class="quote-text">"El flujo de control es la inteligencia de tu script. Programa cada decisión con sabiduría lógica."</div>
            </div>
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
                    <h4>Tu propia Fábrica de Código</h4>
                    <ol>
                        <li>Define esta función: <code>const formatearMoneda = (valor) => "$" + valor.toFixed(2);</code></li>
                        <li>Úsala con diferentes números: <code>formatearMoneda(150.5);</code></li>
                    </ol>
                `,
                testingSteps: `
                    <ul>
                        <li><strong>Paso 1:</strong> Copia la definición en la consola.</li>
                        <li><strong>Paso 2:</strong> Llama a la función pasando un número decimal.</li>
                        <li><strong>Paso 3:</strong> Verifica que el resultado siempre tenga el signo "$" y dos decimales.</li>
                    </ul>
                `,
                content: `
            <div class="motivational-quote-card spotlight-target">
                <div class="quote-icon">🧩</div>
                <div class="quote-text">"Las funciones son los ladrillos de la lógica. Constrúyelas pequeñas, puras y poderosas."</div>
            </div>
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
                    <h4>Manipulación de Listas</h4>
                    <ol>
                        <li>Crea una lista: <code>const apps = ["Slack", "VS Code", "Spotify"];</code></li>
                        <li>Filtra los que tienen más de 5 letras: <code>const largas = apps.filter(a => a.length > 5);</code></li>
                    </ol>
                `,
                testingSteps: `
                    <ul>
                        <li><strong>Paso 1:</strong> Verifica el contenido de <code>largas</code> escribiendo el nombre de la variable en la consola.</li>
                        <li><strong>Paso 2:</strong> Agrega un nuevo elemento con <code>push()</code> y vuelve a filtrar.</li>
                    </ul>
                `,
                content: `
            <div class="motivational-quote-card spotlight-target">
                <div class="quote-icon">📦</div>
                <div class="quote-text">"Los datos son el petróleo de la era digital. Aprende a filtrarlos, mapearlos y transformarlos."</div>
            </div>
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
                    <h4>Hito 5: El Poder de las Clases</h4>
                    <p>Vamos a modelar un sistema de notificaciones para tu dashboard.</p>
                    <ol>
                        <li>Crea una clase <code>Notificacion</code> con un método <code>mostrar()</code>.</li>
                        <li>Crea una subclase <code>NotificacionError</code> que herede de ella y cambie el color a rojo.</li>
                    </ol>
                `,
                testingSteps: `
                    <ul>
                        <li><strong>Paso 1:</strong> Define las clases en la consola.</li>
                        <li><strong>Paso 2:</strong> Crea una instancia: <code>const alerta = new NotificacionError("Fallo de red");</code>.</li>
                        <li><strong>Paso 3:</strong> Llama a <code>alerta.mostrar();</code> y verifica que el mensaje sea el correcto.</li>
                    </ul>
                `,
                content: `
            <div class="motivational-quote-card spotlight-target">
                <div class="quote-icon">🏗️</div>
                <div class="quote-text">"La POO es el arte de modelar la realidad. Crea clases que sean planos maestros de eficiencia."</div>
            </div>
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
                    <h4>Domina el DOM</h4>
                    <ol>
                        <li>Selecciona el título de esta página: <code>const t = document.querySelector('h1');</code>.</li>
                        <li>Cámbialo: <code>t.innerText = "¡He hackeado el DOM!";</code>.</li>
                    </ol>
                `,
                testingSteps: `
                    <ul>
                        <li><strong>Paso 1:</strong> Mira el título principal de la guía antes de ejecutar el código.</li>
                        <li><strong>Paso 2:</strong> Ejecuta el código en la consola y observa el cambio instantáneo sin recargar.</li>
                    </ul>
                `,
                content: `
            <div class="motivational-quote-card spotlight-target">
                <div class="quote-icon">🌳</div>
                <div class="quote-text">"El DOM es el puente entre tu lógica y la vista del usuario. Cruza ese puente con creatividad."</div>
            </div>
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
                    <h4>Interacción Real</h4>
                    <p>Vamos a hacer que la página reaccione a tus clics.</p>
                `,
                testingSteps: `
                    <ul>
                        <li><strong>Paso 1:</strong> Escribe <code>window.addEventListener('click', () => alert('¡Hiciste clic!'));</code> en la consola.</li>
                        <li><strong>Paso 2:</strong> Haz clic en cualquier parte vacía de la pantalla.</li>
                        <li><strong>Paso 3:</strong> Recarga la página para eliminar el mensaje.</li>
                    </ul>
                `,
                content: `
            <div class="motivational-quote-card spotlight-target">
                <div class="quote-icon">🔔</div>
                <div class="quote-text">"Escucha a tus usuarios. Cada evento es una oportunidad para crear una interacción mágica."</div>
            </div>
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
                    <h4>Hito 6: Listas Inteligentes</h4>
                    <p>Usa la delegación para manejar eventos en elementos creados dinámicamente.</p>
                `,
                testingSteps: `
                    <ul>
                        <li><strong>Paso 1:</strong> Identifica un contenedor padre (ej. <code>ul</code>).</li>
                        <li><strong>Paso 2:</strong> Agrega un solo listener al padre que verifique el <code>e.target</code>.</li>
                        <li><strong>Paso 3:</strong> Verifica que funcione incluso si agregas elementos nuevos al padre.</li>
                    </ul>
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
                    <h4>Efectos de Scroll</h4>
                    <p>Activa animaciones solo cuando el usuario vea el contenido.</p>
                `,
                testingSteps: `
                    <ul>
                        <li><strong>Paso 1:</strong> Crea un elemento con <code>opacity: 0</code>.</li>
                        <li><strong>Paso 2:</strong> Configura el <code>IntersectionObserver</code> para cambiar la opacidad a 1 cuando el <code>isIntersecting</code> sea true.</li>
                    </ul>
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
                    <h4>Pausas de Código</h4>
                    <p>Simula una carga de datos asíncrona sin bloquear el navegador.</p>
                `,
                testingSteps: `
                    <ul>
                        <li><strong>Paso 1:</strong> Crea una función que use <code>await</code> con una promesa que resuelva tras 2 segundos.</li>
                        <li><strong>Paso 2:</strong> Observa que el hilo principal sigue libre para otras tareas.</li>
                    </ul>
                `,
                content: `
            <div class="motivational-quote-card spotlight-target">
                <div class="quote-icon">⏳</div>
                <div class="quote-text">"No detengas el mundo mientras esperas. Domina la asincronía y mantén tu app siempre viva."</div>
            </div>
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
            <div class="motivational-quote-card spotlight-target">
                <div class="quote-icon">🏆</div>
                <div class="quote-text">"¡Felicidades por llegar hasta aquí! Aplica todo lo aprendido y construye el futuro de la web."</div>
            </div>
            <h2>LocalStorage Master Class</h2>
                    <p>LocalStorage te permite guardar datos en el navegador que <strong>no se borran al recargar la página</strong>. Es como una pequeña base de datos personal para tu usuario.</p>
                    
                    <div class="ls-master-steps">
                        <div class="step-card">
                            <h4>1. Capturar e Inyectar</h4>
                            <p>Escribe algo y presiona Agregar para ver cómo JS lo inserta en el DOM.</p>
                        </div>
                    </div>

                    <div class="exercise-box" style="border-color: var(--accent-primary); background: rgba(139, 92, 246, 0.05);">
                        <div class="input-group" style="display: flex; gap: 10px; margin-bottom: 0.5rem;">
                            <input type="text" id="nuevaTareaPro" placeholder="Tengo que hacer..." style="flex: 1; margin-bottom: 0;">
                            <button class="btn-primary" id="btnPro" style="margin-top: 0; white-space: nowrap;">Agregar</button>
                        </div>
                        <ul id="listaPro" style="list-style: none; padding: 0; margin-top: 1.5rem;"></ul>
                    </div>

                    <!-- MONITOR VISUAL - EL CORAZÓN DE LA EXPLICACIÓN -->
                    <div class="ls-monitor" id="lsMonitor">
                        <div class="monitor-header">
                            <h4><span style="animation: latido 2s infinite">💾</span> Monitor de Almacenamiento</h4>
                            <div class="monitor-badge">Key: todo_app_data_pro</div>
                        </div>
                        <div class="monitor-body" id="monitorContent">
                            <div class="monitor-empty">// LocalStorage está vacío...</div>
                        </div>
                        <p style="font-size: 0.75rem; color: var(--text-secondary); margin-top: 0.5rem; text-align: right;">
                            JSON.stringify() convierte tu Array en esta cadena de texto.
                        </p>
                    </div>

                    <div class="tip-box" style="margin-top: 2rem;">
                        <p class="box-title">💡 ¿Cómo funciona "bajo el capó"?</p>
                        <ul style="font-size: 0.9rem;">
                            <li><strong>JSON.stringify(lista)</strong>: Convierte objetos/arrays de JS en una <em>String</em> (texto), porque LocalStorage solo entiende texto.</li>
                            <li><strong>localStorage.setItem(key, value)</strong>: Guarda esa String en el disco duro del navegador.</li>
                            <li><strong>JSON.parse(texto)</strong>: Al recargar, convierte el texto guardado de nuevo en un Array de JS.</li>
                        </ul>
                    </div>
                `,
                initScript: () => {
                    const input = document.getElementById('nuevaTareaPro');
                    const btn = document.getElementById('btnPro');
                    const lista = document.getElementById('listaPro');
                    const monitor = document.getElementById('monitorContent');
                    const monitorContainer = document.getElementById('lsMonitor');
                    const LS_KEY = 'todo_app_data_pro';

                    if (btn && input && lista && monitor) {
                        const actualizarMonitor = (data) => {
                            monitorContainer.classList.add('updating');
                            monitor.classList.add('pulse-update');

                            if (!data || data === '[]') {
                                monitor.innerHTML = '<div class="monitor-empty">// LocalStorage está vacío...</div>';
                            } else {
                                // Embellecer el JSON para el monitor
                                const formatted = JSON.stringify(JSON.parse(data), null, 2);
                                monitor.innerHTML = `<pre style="margin:0; color:#a78bfa;">${formatted}</pre>`;
                            }

                            setTimeout(() => {
                                monitorContainer.classList.remove('updating');
                                monitor.classList.remove('pulse-update');
                            }, 600);
                        };

                        const guardarTareas = () => {
                            const tareas = [];
                            lista.querySelectorAll('li span').forEach(s => tareas.push(s.textContent));
                            const jsonContent = JSON.stringify(tareas);
                            localStorage.setItem(LS_KEY, jsonContent);
                            actualizarMonitor(jsonContent);
                        };

                        const crearElemento = (texto, animar = true) => {
                            if (!texto) return;
                            const li = document.createElement('li');
                            li.className = 'glass-panel';
                            li.style.display = 'flex'; li.style.justifyContent = 'space-between';
                            li.style.alignItems = 'center'; li.style.padding = '0.75rem';
                            li.style.marginBottom = '0.75rem'; li.style.background = 'rgba(255,255,255,0.03)';

                            const span = document.createElement('span');
                            span.textContent = texto; span.style.color = "var(--text-primary)";

                            const borrarBtn = document.createElement('button');
                            borrarBtn.innerHTML = '✕'; borrarBtn.style.background = 'rgba(248, 113, 113, 0.1)';
                            borrarBtn.style.color = 'var(--color-error)';
                            borrarBtn.style.border = '1px solid rgba(248, 113, 113, 0.2)';
                            borrarBtn.style.borderRadius = '4px'; borrarBtn.style.cursor = 'pointer';
                            borrarBtn.style.padding = '2px 8px';

                            borrarBtn.onclick = () => {
                                li.style.transform = 'translateX(20px)'; li.style.opacity = '0';
                                setTimeout(() => { lista.removeChild(li); guardarTareas(); }, 300);
                            };

                            li.appendChild(span); li.appendChild(borrarBtn);
                            if (animar) { li.style.opacity = '0'; li.style.transform = 'translateY(-10px)'; li.style.transition = 'all 0.3s'; }
                            lista.appendChild(li);
                            if (animar) { li.offsetHeight; li.style.opacity = '1'; li.style.transform = 'translateY(0)'; }
                        };

                        const cargar = () => {
                            const rawData = localStorage.getItem(LS_KEY) || '[]';
                            const tareas = JSON.parse(rawData);
                            tareas.forEach(t => crearElemento(t, false));
                            actualizarMonitor(rawData);
                        };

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
        category: "Módulo 5: CSS Avanzado y Arquitectura",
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
                `,
                guidedExercise: `
                    <h4>Hito: Componentes Reutilizables con BEM</h4>
                    <p>Vamos a nombrar los elementos de nuestro Dashboard como profesionales.</p>
                    <ol>
                        <li>Identifica tu barra lateral y nómbrala <code>.sidebar</code>.</li>
                        <li>Nombra a sus links como <code>.sidebar__link</code>.</li>
                        <li>Si un link está activo, añade la clase <code>.sidebar__link--active</code>.</li>
                    </ol>
                `,
                testingSteps: `
                    <ul>
                        <li><strong>Paso 1:</strong> Revisa tu CSS. ¿Tienes selectores como <code>.sidebar a.activo</code>? Cámbialos por <code>.sidebar__link--active</code>.</li>
                        <li><strong>Paso 2:</strong> Verifica que al leer el nombre de la clase, sepas exactamente qué elemento es y a qué bloque pertenece.</li>
                    </ul>
                `,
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
                `,
                guidedExercise: `
                    <h4>Hito: Tipografía Fluida</h4>
                    <p>Haz que el título de tu Dashboard se adapte a cualquier pantalla sin usar media queries.</p>
                    <ol>
                        <li>En tu CSS, selecciona el <code>h1</code>.</li>
                        <li>Usa: <code>font-size: clamp(1.8rem, 4vw, 3rem);</code>.</li>
                    </ol>
                `,
                testingSteps: `
                    <ul>
                        <li><strong>Paso 1:</strong> Cambia el tamaño de la ventana del navegador lentamente.</li>
                        <li><strong>Paso 2:</strong> Verifica que el texto no se haga "gigante" en monitores 4K ni "diminuto" en móviles.</li>
                    </ul>
                `,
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
                `,
                guidedExercise: `
                    <h4>Hito: Componentes Adaptativos</h4>
                    <p>Haz que un componente cambie su layout según el espacio disponible, no el tamaño de la pantalla.</p>
                    <ol>
                        <li>Crea un <code>div</code> padre con <code>container-type: inline-size;</code>.</li>
                        <li>Dentro, un <code>div</code> hijo con un diseño por defecto.</li>
                        <li>Usa <code>@container (min-width: 400px) { ... }</code> para aplicar un layout diferente al hijo.</li>
                    </ol>
                `,
                testingSteps: `
                    <ul>
                        <li><strong>Paso 1:</strong> Reduce el ancho del <code>div</code> padre.</li>
                        <li><strong>Paso 2:</strong> Observa cómo el componente hijo cambia su diseño al cruzar el umbral de 400px.</li>
                        <li><strong>Paso 3:</strong> Verifica que el cambio ocurre independientemente del tamaño total de la ventana.</li>
                    </ul>
                `,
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
                `,
                guidedExercise: `
                    <h4>Hito 7: El Motor V8</h4>
                    <p>Entiende cómo JS gestiona la memoria y el Hoisting.</p>
                `,
                testingSteps: `
                    <ul>
                        <li><strong>Paso 1:</strong> Intenta llamar a una función declarada con <code>function</code> antes de su definición.</li>
                        <li><strong>Paso 2:</strong> Intenta hacer lo mismo con una <code>const</code> arrow function.</li>
                        <li><strong>Paso 3:</strong> Analiza por qué una funciona y la otra lanza error.</li>
                    </ul>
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
                    <div class="motivational-quote-card spotlight-target">
                        <div class="quote-icon">🧠</div>
                        <div class="quote-text">"El contexto es todo. En la vida y en el código, saber dónde estás parado es la clave del dominio."</div>
                    </div>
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
                `,
                guidedExercise: `
                    <h4>Hito: Dominando el Contexto</h4>
                    <p>Aprende a controlar el valor de <code>this</code> en diferentes situaciones.</p>
                    <ol>
                        <li>Define un objeto con un método que use <code>this.name</code>.</li>
                        <li>Intenta ejecutarlo desde una variable externa y observa el error.</li>
                        <li>Usa <code>.bind()</code> para "arreglar" la función.</li>
                    </ol>
                `,
                testingSteps: `
                    <ul>
                        <li><strong>Paso 1:</strong> Crea el objeto en la consola.</li>
                        <li><strong>Paso 2:</strong> Verifica que al usar <code>.bind(user)</code>, la función siempre reconozca a Alex.</li>
                    </ul>
                `
            },
            {
                id: "js_expert_eventloop",
                shortTitle: "Event Loop y Asincronía",
                title: "El Motor de JavaScript: Event Loop",
                content: `
                    <h2>El Corazón de NodeJS y el Navegador</h2>
                    <p>JavaScript tiene un solo hilo de ejecución (Call Stack). Las Web APIs del navegador manejan las tareas lentas y las devuelven al Call Stack usando Microtasks y Macrotasks.</p>
                `,
                guidedExercise: `
                    <h4>Hito: Prioridad del Motor</h4>
                    <p>Predice qué mensaje saldrá primero antes de ejecutar este código en la consola.</p>
                    <pre><code>console.log("1. Síncrono");
setTimeout(() => console.log("2. Macrotask (setTimeout)"), 0);
Promise.resolve().then(() => console.log("3. Microtask (Promise)"));
console.log("4. Síncrono final");</code></pre>
                `,
                testingSteps: `
                    <ul>
                        <li><strong>Paso 1:</strong> Copia el código en la consola.</li>
                        <li><strong>Paso 2:</strong> Verifica que el orden es 1, 4, 3, 2.</li>
                        <li><strong>Paso 3:</strong> Entiende por qué la Promesa (Microtask) se ejecuta antes que el setTimeout (Macrotask).</li>
                    </ul>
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
                title: "Comunicación Desacoplada: PubSub",
                content: `
                    <h2>Arquitectura Desacoplada</h2>
                    <p>El patrón Observer permite que partes de tu aplicación se comuniquen sin conocerse directamente, ideal para estados globales.</p>
                `,
                guidedExercise: `
                    <h4>Hito: Eventos Personalizados</h4>
                    <p>Crea un sistema de "Alertas" para tu Dashboard que no dependa de otras funciones.</p>
                `,
                testingSteps: `
                    <ul>
                        <li><strong>Paso 1:</strong> Crea el objeto Chat/Alertas en la consola.</li>
                        <li><strong>Paso 2:</strong> Suscríbete para recibir mensajes.</li>
                        <li><strong>Paso 3:</strong> Emite un "Evento" y mira cómo todos los suscriptores reaccionan al mismo tiempo.</li>
                    </ul>
                `,
            },
            {
                id: "js_web_components",
                shortTitle: "Web Components",
                title: "Custom Elements y Shadow DOM",
                content: `
                    <div class="motivational-quote-card spotlight-target">
                        <div class="quote-icon">🏗️</div>
                        <div class="quote-text">"No solo construyas páginas, construye tus propias herramientas. Los Web Components son tu superpoder de arquitectura."</div>
                    </div>
                    <h2>Tus propias etiquetas HTML</h2>
                    <p>Crea componentes reutilizables y encapsulados que funcionen en cualquier sitio sin librerías externas.</p>
                `,
                guidedExercise: `
                    <h4>Hito: Tu primer Custom Element</h4>
                    <p>Vamos a crear una etiqueta <code>&lt;mi-dashboard-card&gt;</code> personalizada.</p>
                    <pre><code>class MiCard extends HTMLElement {
    constructor() {
        super();
        this.innerHTML = "&lt;p&gt;Soy un componente nativo&lt;/p&gt;";
    }
}
customElements.define('mi-dashboard-card', MiCard);</code></pre>
                `,
                testingSteps: `
                    <ul>
                        <li><strong>Paso 1:</strong> Copia la clase en la consola.</li>
                        <li><strong>Paso 2:</strong> Escribe en tu HTML <code>&lt;mi-dashboard-card&gt;&lt;/mi-dashboard-card&gt;</code>.</li>
                        <li><strong>Paso 3:</strong> Verifica que el navegador renderice el contenido del constructor.</li>
                    </ul>
                `
            },
            {
                id: "js_expert_modern",
                shortTitle: "JS Moderno: ?? y ?.",
                title: "ES2020+: Sintaxis de Seguridad",
                content: `
                    <h2>Código Defensivo</h2>
                    <p>Usa <code>Optional Chaining</code> y <code>Nullish Coalescing</code> para evitar errores de tipo 'undefined'.</p>
                `,
                guidedExercise: `
                    <h3>Ejercicio: Objetos Inseguros</h3>
                    <pre><code>const local = { config: { volume: 0 } };
console.log(local.user?.name); // undefined (No rompe)
console.log(local.config.volume ?? 50); // 0 (Distingue 0 de null)</code></pre>
                `,
                testingSteps: [
                    "Prueba a acceder a propiedades inexistentes usando ?.",
                    "Compara la diferencia entre || y ?? con el valor 0."
                ]
            },
            {
                id: "js_api_indexeddb",
                shortTitle: "IndexedDB",
                title: "Base de Datos en el Browser",
                content: `
                    <h2>Almacenamiento Estructurado</h2>
                    <p>IndexedDB es una base de datos NoSQL asíncrona dentro del navegador para grandes volúmenes de datos.</p>
                `,
                guidedExercise: `
                    <h3>Ejercicio: Abrir Conexión</h3>
                    <pre><code>const dbReq = indexedDB.open("TestDB", 1);
dbReq.onsuccess = () => console.log("DB abierta");</code></pre>
                `,
                testingSteps: [
                    "Ejecuta el código de apertura.",
                    "Revisa la pestaña 'Application' -> 'IndexedDB' en DevTools.",
                    "Verifica que 'TestDB' aparezca en la lista."
                ]
            }
        ]
    },
    {
        category: "Módulo 8: Rendimiento y Arquitecturas",
        items: [
            {
                id: "perf_web_vitals",
                shortTitle: "Core Web Vitals",
                title: "Métricas de Experiencia de Usuario",
                content: `
                    <h2>LCP, CLS e INP</h2>
                    <p>Google mide la calidad de tu web basándose en la velocidad de carga (LCP), la estabilidad visual (CLS) y la respuesta al interactuar (INP).</p>
                `,
                guidedExercise: `
                    <h3>Ejercicio: Auditoría con Lighthouse</h3>
                    <ol>
                        <li>F12 -> Pestaña <strong>Lighthouse</strong>.</li>
                        <li>Elige "Navigation" y "Desktop".</li>
                        <li>Pulsa "Analyze page load".</li>
                    </ol>
                `,
                testingSteps: [
                    "Observa los tres Core Web Vitals en el reporte.",
                    "Identifica qué imágenes no tienen width/height causando CLS.",
                    "Busca el tiempo de LCP y compáralo con el límite de 2.5s."
                ]
            },
            {
                id: "perf_web_workers",
                shortTitle: "Web Workers",
                title: "Computación Multihilo en JS",
                content: `
                    <h2>Hilos Paralelos</h2>
                    <p>Los Web Workers ejecutan JS en un hilo separado, permitiendo cálculos pesados sin congelar la interfaz de usuario.</p>
                `,
                guidedExercise: `
                    <h3>Ejercicio: Worker al vuelo</h3>
                    <pre><code>const code = "onmessage = e => postMessage(e.data * 2)";
const blob = new Blob([code], {type: 'application/javascript'});
const worker = new Worker(URL.createObjectURL(blob));
worker.onmessage = e => alert('Resultado: ' + e.data);
worker.postMessage(5);</code></pre>
                `,
                testingSteps: [
                    "Envía datos al worker y recibe la respuesta.",
                    "Nota cómo el hilo principal no se bloquea.",
                    "Verifica el alert con el resultado calculado paralelamente."
                ]
            },
            {
                id: "perf_lazy_loading",
                shortTitle: "Lazy Loading",
                title: "Carga Diferida de Recursos",
                content: `
                    <h2>Eficiencia al Scroll</h2>
                    <p>Carga imágenes e iframes solo cuando entran en el área visible (viewport) usando <code>loading="lazy"</code>.</p>
                `,
                guidedExercise: `
                    <h3>Ejercicio: Imágenes Inteligentes</h3>
                    <pre><code>&lt;img src="foto.jpg" loading="lazy" width="800" height="600" /&gt;</code></pre>
                `,
                testingSteps: [
                    "Revisa la pestaña 'Network' al cargar la página.",
                    "Haz scroll hacia abajo y observa cómo aparecen nuevas peticiones de imágenes.",
                    "Verifica que LCP mejora al no cargar todo al inicio."
                ]
            },
            {
                id: "js_async_await",
                shortTitle: "Async/Await Profundo",
                title: "Arquitecturas de Red Asíncronas",
                content: `
                    <h2>Promesas Modernas</h2>
                    <p><code>async/await</code> permite escribir código asíncrono que se lee como síncrono, facilitando el manejo de errores con try/catch.</p>
                `,
                guidedExercise: `
                    <h3>Ejercicio: Fetch con Seguridad</h3>
                    <pre><code>async function getAPI() {
    try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users/1');
        const data = await res.json();
        console.log("Usuario:", data.name);
    } catch (err) {
        console.error("Error en la red:", err);
    }
}
getAPI();</code></pre>
                `,
                testingSteps: [
                    "Ejecuta la función getAPI en la consola.",
                    "Verifica que el nombre del usuario aparezca en los logs.",
                    "Prueba desconectar tu internet para ver el manejo de errores (catch)."
                ]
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
