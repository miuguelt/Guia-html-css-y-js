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
                    instructions: "Clasifica estos atributos según su importancia.",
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
