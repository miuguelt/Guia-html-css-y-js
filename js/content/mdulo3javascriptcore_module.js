// Auto-generado para preservar el 100% del contenido original
export const mdulo3javascriptcoreModule = {
    "category": "Módulo 3: JavaScript Core",
    "title": "Módulo 3: JavaScript Core",
    "levels": [
        {
            "id": "js_html_css_bridge",
            "shortTitle": "🔌 JS + HTML + CSS + Usuario",
            "title": "JavaScript: Las 3 Conexiones Fundamentales",
            "content": `
                <div class="gl-card spotlight-target">
                    <div class="quote-icon">⚡</div>
                    <div class="quote-text">"HTML construye, CSS embellece, JavaScript da vida. Juntos son el tridente del desarrollo web."</div>
                </div>

                <div class="gl-card mt-3">
                    <h3>📎 Las 4 Formas de Vincular JavaScript a HTML</h3>
                    <p>Al igual que CSS, JavaScript necesita ser <strong>conectado</strong> a un documento HTML para poder ejecutarse. Existen 4 métodos:</p>

                    <h4 style="margin-top:16px; color: var(--accent-primary, #6d5dfc);">① JS en Línea — ⚠️ Evitar en producción</h4>
                    <p>Se escribe directamente en un atributo HTML como <code>onclick=""</code>. Solo para pruebas rapidísimas.</p>
                    <pre class="language-html"><code>&lt;!-- El JS está incrustado en el atributo del elemento HTML --&gt;
&lt;button onclick="alert('¡Hola desde JS en línea!')"&gt;
    Haz clic aquí
&lt;/button&gt;

&lt;!-- Problema: mezcla HTML con lógica, difícil de mantener --&gt;</code></pre>

                    <h4 style="margin-top:16px; color: var(--accent-primary, #6d5dfc);">② JS Interno — 🔧 Para prototipos</h4>
                    <p>Se escribe dentro de una etiqueta <code>&lt;script&gt;</code> en el mismo archivo HTML. Va al final del <code>&lt;body&gt;</code> para que el HTML cargue primero.</p>
                    <pre class="language-html"><code>&lt;!DOCTYPE html&gt;
&lt;html lang="es"&gt;
&lt;head&gt;
    &lt;meta charset="UTF-8"&gt;
    &lt;title&gt;Mi Página&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
    &lt;h1 id="titulo"&gt;Hola Mundo&lt;/h1&gt;
    &lt;button id="btn"&gt;Cambiar Título&lt;/button&gt;

    &lt;!-- El &lt;script&gt; va AQUÍ, al final del body --&gt;
    &lt;script&gt;
        const btn = document.getElementById('btn');
        btn.onclick = () =&gt; {
            document.getElementById('titulo').textContent = '¡Título cambiado!';
        };
    &lt;/script&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
                    <div class="gl-card border-accent mt-2">
                        <p>⚠️ <strong>¿Por qué al final del body?</strong> Si el <code>&lt;script&gt;</code> está en el <code>&lt;head&gt;</code>, el JS se ejecuta antes de que existan los elementos HTML en la página, causando errores como <code>Cannot read property of null</code>. Al ir al final del body, todo el HTML ya existe cuando el JS se ejecuta.</p>
                    </div>

                    <h4 style="margin-top:16px; color: var(--accent-primary, #6d5dfc);">③ JS Externo — ⭐ El estándar profesional</h4>
                    <p>Se escribe en un archivo <code>.js</code> separado y se enlaza con la etiqueta <code>&lt;script src=""&gt;</code>.</p>
                    <pre class="language-html"><code>&lt;!-- En tu archivo index.html --&gt;
&lt;body&gt;
    &lt;h1 id="titulo"&gt;Bienvenido&lt;/h1&gt;
    &lt;button id="btn-saludar"&gt;Saludar&lt;/button&gt;

    &lt;!-- Los atributos defer y async controlan cuándo se ejecuta --&gt;
    &lt;script src="app.js" defer&gt;&lt;/script&gt;
&lt;/body&gt;</code></pre>
                    <pre class="language-javascript"><code>// En tu archivo app.js
// Con defer, este código se ejecuta DESPUÉS de que todo el HTML cargue
const btn = document.getElementById('btn-saludar');
btn.addEventListener('click', () =&gt; {
    console.log('¡Botón clickeado!');
});</code></pre>
                    <div class="gl-card border-accent mt-2">
                        <p>📌 <strong>defer vs async:</strong></p>
                        <ul>
                            <li><code>defer</code>: Descarga el JS en paralelo pero lo <em>ejecuta al final</em>, después del HTML. ✅ Usar siempre.</li>
                            <li><code>async</code>: Descarga Y ejecuta en paralelo, sin esperar al HTML. Solo para scripts independientes (ej. analytics).</li>
                        </ul>
                    </div>

                    <h4 style="margin-top:16px; color: var(--accent-primary, #6d5dfc);">④ JS como Módulo ES6 — 🚀 El futuro</h4>
                    <pre class="language-html"><code>&lt;!-- type="module" activa el sistema de import/export --&gt;
&lt;script type="module" src="main.js"&gt;&lt;/script&gt;</code></pre>
                    <pre class="language-javascript"><code>// utils.js — exporta funciones
export const saludar = (nombre) =&gt; \`Hola, \${nombre}!\`;

// main.js — importa y usa
import { saludar } from './utils.js';
console.log(saludar('Miguel')); // "Hola, Miguel!"</code></pre>
                </div>

                <div class="gl-card mt-3">
                    <h3>🌐 Interacción 1: JavaScript ↔ HTML (El DOM)</h3>
                    <p>El <strong>DOM</strong> (Document Object Model — Modelo de Objetos del Documento) es la representación en JavaScript de todos los elementos HTML de una página. Imagínalo como un árbol de nodos donde cada etiqueta HTML es un objeto que puedes <strong>leer, modificar, crear o eliminar</strong> con JS.</p>
                    <pre class="language-html"><code>&lt;!-- HTML base --&gt;
&lt;div id="app"&gt;
    &lt;h1 class="titulo"&gt;Panel de Control&lt;/h1&gt;
    &lt;p class="descripcion"&gt;Sin datos aún.&lt;/p&gt;
    &lt;ul id="lista"&gt;&lt;/ul&gt;
&lt;/div&gt;</code></pre>
                    <pre class="language-javascript"><code>// ① LEER un elemento del HTML
const titulo = document.getElementById('titulo');      // Por ID
const desc   = document.querySelector('.descripcion'); // Por selector CSS
const todos  = document.querySelectorAll('li');        // Lista de todos los li

// ② MODIFICAR el contenido de un elemento HTML
titulo.textContent = 'Panel de Control ACTIVO';   // Solo texto
desc.innerHTML = '&lt;strong&gt;Datos cargados ✅&lt;/strong&gt;'; // Permite HTML adentro

// ③ CREAR un nuevo elemento HTML desde JavaScript
const nuevaLi = document.createElement('li');      // Crea &lt;li&gt;
nuevaLi.textContent = 'Elemento creado con JS';    // Le añade texto
document.getElementById('lista').appendChild(nuevaLi); // Lo inserta en el DOM

// ④ ELIMINAR un elemento existente
const elementoABorrar = document.querySelector('.descripcion');
elementoABorrar.remove(); // Lo elimina del HTML completamente

// ⑤ LEER / CAMBIAR atributos HTML
const img = document.querySelector('img');
console.log(img.getAttribute('src'));              // Lee el atributo src
img.setAttribute('alt', 'Foto de perfil');        // Cambia el atributo alt</code></pre>
                </div>

                <div class="gl-card mt-3">
                    <h3>🎨 Interacción 2: JavaScript ↔ CSS (Estilos Dinámicos)</h3>
                    <p>JavaScript puede modificar el aspecto visual de los elementos HTML en tiempo real, ya sea cambiando estilos directamente o manipulando clases CSS.</p>
                    <pre class="language-html"><code>&lt;!-- HTML con clase CSS predefinida --&gt;
&lt;div id="tarjeta" class="tarjeta"&gt;Contenido&lt;/div&gt;
&lt;button id="btn-tema"&gt;Cambiar Tema&lt;/button&gt;</code></pre>
                    <pre class="language-css"><code>/* estilos.css */
.tarjeta { background: white; color: black; padding: 20px; }
.tarjeta.oscuro { background: #0d1117; color: white; }
.tarjeta.destacado { border: 2px solid #6d5dfc; transform: scale(1.05); }</code></pre>
                    <pre class="language-javascript"><code>const tarjeta = document.getElementById('tarjeta');
const btn = document.getElementById('btn-tema');

// MÉTODO 1: Estilos inline directos (útil para valores dinámicos)
tarjeta.style.backgroundColor = 'rgba(109, 93, 252, 0.2)';
tarjeta.style.borderRadius = '16px';
tarjeta.style.transition = 'all 0.3s ease'; // ¡Puedes añadir transiciones CSS!
tarjeta.style.setProperty('--glass-blur', '20px'); // ¡Variables CSS también!

// MÉTODO 2: classList — Toggling de clases CSS (RECOMENDADO)
btn.addEventListener('click', () =&gt; {
    tarjeta.classList.toggle('oscuro');     // Añade si no está, quita si está
});
tarjeta.classList.add('destacado');        // Siempre añade
tarjeta.classList.remove('destacado');     // Siempre quita
tarjeta.classList.contains('oscuro');      // Retorna true/false
tarjeta.classList.replace('oscuro', 'claro'); // Reemplaza una clase

// MÉTODO 3: Leer estilos computados (los que el navegador calcula finalmente)
const estilos = window.getComputedStyle(tarjeta);
console.log(estilos.getPropertyValue('background-color')); // El valor real CSS</code></pre>
                    <div class="gl-card border-accent mt-2">
                        <p>💡 <strong>Buena práctica:</strong> Prefiere siempre <code>classList</code> sobre estilos inline. Las clases CSS se pueden reutilizar, transicionar y son más fáciles de mantener. Los estilos inline tienen la mayor especificidad y dificultan el mantenimiento.</p>
                    </div>
                </div>

                <div class="gl-card mt-3">
                    <h3>👤 Interacción 3: JavaScript ↔ Usuario (Eventos)</h3>
                    <p>Los <strong>eventos</strong> son acciones del usuario (clic, tecla, movimiento del mouse) o del navegador (carga, scroll) que disparan funciones JavaScript. Esta es la base de toda interactividad.</p>
                    <pre class="language-javascript"><code>// addEventListener(tipo, función) — LA forma correcta de escuchar eventos

// ① Click en un botón
document.getElementById('btn').addEventListener('click', (evento) =&gt; {
    console.log('Clickeaste en:', evento.target); // evento.target = el elemento clickeado
});

// ② Entrada de texto en un input
document.getElementById('buscador').addEventListener('input', (e) =&gt; {
    console.log('Escribiste:', e.target.value); // El valor actual del input
});

// ③ Envío de formulario (y cómo prevenir la recarga de página)
document.getElementById('mi-form').addEventListener('submit', (e) =&gt; {
    e.preventDefault(); // CRÍTICO: evita que el formulario recargue la página
    const nombre = document.getElementById('nombre').value;
    console.log('Formulario enviado con nombre:', nombre);
});

// ④ Mouse hover
const tarjeta = document.querySelector('.tarjeta');
tarjeta.addEventListener('mouseenter', () =&gt; tarjeta.classList.add('destacado'));
tarjeta.addEventListener('mouseleave', () =&gt; tarjeta.classList.remove('destacado'));

// ⑤ Tecla presionada
document.addEventListener('keydown', (e) =&gt; {
    if (e.key === 'Escape') console.log('¡Cerrando modal!');
    if (e.ctrlKey &amp;&amp; e.key === 's') { e.preventDefault(); guardar(); }
});

// ⑥ Scroll de la página
window.addEventListener('scroll', () =&gt; {
    const scrollY = window.scrollY; // Cuántos px se ha scrolleado
    if (scrollY &gt; 100) document.querySelector('nav').classList.add('scrolled');
});</code></pre>
                </div>

                <div class="gl-card mt-3">
                    <h3>🖥️ La Consola del Navegador: Tu Laboratorio de JS</h3>
                    <p>La consola del navegador es la herramienta más poderosa para aprender, depurar y experimentar con JavaScript. <strong>Abre DevTools con F12</strong> y ve a la pestaña <strong>Console</strong>.</p>

                    <h4 style="margin-top:14px;">Comandos de consola que debes dominar:</h4>
                    <pre class="language-javascript"><code>// ① console.log() — El más básico: imprime cualquier valor
console.log('Hola Mundo');
console.log(42);
console.log([1, 2, 3]);
console.log({ nombre: 'Miguel', rol: 'Dev' });

// ② console.log() con múltiples valores y estilos
console.log('Nombre:', 'Miguel', '| Edad:', 25);
console.log('%cTexto en rojo y grande', 'color:red; font-size:20px');

// ③ console.table() — Para visualizar arrays y objetos como tabla
const usuarios = [
    { nombre: 'Ana', rol: 'Admin' },
    { nombre: 'Luis', rol: 'Dev' }
];
console.table(usuarios); // ¡Muestra una tabla bonita en la consola!

// ④ console.warn() y console.error() — Para alertas y errores
console.warn('⚠️ Esta función está deprecada');
console.error('❌ Conexión fallida con el servidor');

// ⑤ console.group() — Para agrupar mensajes relacionados
console.group('📦 Datos del Usuario');
console.log('Nombre: Miguel');
console.log('Módulo: JavaScript Core');
console.groupEnd();

// ⑥ console.time() — Para medir cuánto tarda algo
console.time('Operación');
// ... código que quieres medir ...
for(let i = 0; i &lt; 1000000; i++) {}
console.timeEnd('Operación'); // "Operación: 5.230ms"

// ⑦ Experimentar directamente con el HTML de esta página en la consola:
// Pega esto en la consola ahora mismo:
document.body.style.background = 'linear-gradient(45deg, #6d5dfc, #00d4b4)';
document.querySelector('h1')?.style.setProperty('color', 'white');</code></pre>

                    <h4 style="margin-top:16px;">Trucos avanzados de la consola:</h4>
                    <pre class="language-javascript"><code>// ① Flecha ↑ en la consola: recupera el comando anterior
// ② Ctrl+L: limpiar la consola
// ③ Escribir $ en la consola: es un alias de document.querySelector()
$('#titulo');         // Equivale a document.querySelector('#titulo')
$$('.gl-card');       // Equivale a document.querySelectorAll('.gl-card')

// ④ Inspeccionar cualquier elemento desde la consola
inspect(document.querySelector('.btn')); // Salta al elemento en el panel Elements

// ⑤ Usar la consola para probar código de tu archivo ANTES de escribirlo
// Escribe aquí y prueba: ¿funciona? Entonces lo llevas al archivo .js

// ⑥ copy() — Copia al portapapeles
const datos = { a: 1, b: 2, c: 3 };
copy(JSON.stringify(datos)); // Copia el JSON al portapapeles</code></pre>

                    <div class="gl-card border-accent mt-3">
                        <h4>🔬 Flujo de trabajo recomendado para aprender JS:</h4>
                        <ol>
                            <li><strong>Experimenta en la Consola:</strong> Prueba conceptos nuevos directamente en la consola del navegador. Es inmediato y no necesitas guardar archivos.</li>
                            <li><strong>Valida en un archivo HTML:</strong> Cuando el código funcione, muévelo a un <code>script</code> interno en un <code>.html</code> de prueba para verlo con elementos reales.</li>
                            <li><strong>Refactoriza a archivo externo:</strong> Si el código crece o lo vas a reutilizar, muévelo a un <code>app.js</code> externo y enlázalo con <code>&lt;script src="app.js" defer&gt;</code>.</li>
                            <li><strong>Usa módulos ES6:</strong> Para proyectos grandes, separa en múltiples archivos y usa <code>import/export</code>.</li>
                        </ol>
                    </div>
                </div>

                <div class="gl-card mt-3">
                    <h3>🧠 El "Motor" bajo el capó: Event Loop y Ciclo de Vida</h3>
                    <p>Para ser un profesional, no basta con saber qué hace el código, sino <strong>cómo se ejecuta</strong>. JavaScript es un lenguaje de un solo hilo (hace una cosa a la vez), pero gracias al <strong>Event Loop</strong>, puede manejar tareas pesadas sin congelar la pantalla.</p>

                    <h4 style="margin-top:16px;">⏱️ El Event Loop para humanos</h4>
                    <ul>
                        <li><strong>Call Stack:</strong> Donde se ejecutan tus funciones (una por una).</li>
                        <li><strong>Web APIs:</strong> Donde el navegador se encarga de lo lento (Temporizadores, Peticiones HTTP, Eventos).</li>
                        <li><strong>Task Queue:</strong> La fila de espera. Cuando la Call Stack está vacía, el Event Loop saca una tarea de aquí y la ejecuta.</li>
                    </ul>
                    <pre class="language-javascript"><code>console.log("1. Inicio"); 

setTimeout(() => {
    console.log("2. Esto va a la cola de tareas");
}, 0); // Aunque sea 0ms, debe pasar por la fila de espera

console.log("3. Fin");

// Resultado: 1, 3, 2. ¡El código no se detiene a esperar!</code></pre>

                    <h4 style="margin-top:16px;">📂 Eventos de Carga: ¿Cuándo está listo mi HTML?</h4>
                    <p>Si intentas manipular el DOM antes de que el navegador termine de leer el HTML, tu script fallará. Existen dos momentos clave:</p>
                    <ul>
                        <li><strong>DOMContentLoaded:</strong> El HTML está listo y el árbol DOM construido. ¡Es el momento ideal para ejecutar tu JS!</li>
                        <li><strong>load:</strong> Todo está listo: HTML, imágenes, estilos y scripts. Es más lento.</li>
                    </ul>
                    <pre class="language-javascript"><code>// La forma más segura de iniciar tu aplicación
document.addEventListener('DOMContentLoaded', () => {
    console.log('¡DOM cargado! Es seguro manipular elementos ahora.');
    iniciarApp();
});</code></pre>
                </div>

                <div class="gl-card mt-3">
                    <h3>🚀 Ejemplo Completo: HTML + CSS + JS Integrados</h3>
                    <p>Este ejemplo muestra las 3 interacciones funcionando juntas en un archivo real:</p>
                    <pre class="language-html"><code>&lt;!DOCTYPE html&gt;
&lt;html lang="es"&gt;
&lt;head&gt;
    &lt;meta charset="UTF-8"&gt;
    &lt;title&gt;Mis 3 Interacciones JS&lt;/title&gt;
    &lt;style&gt;
        body { background: #0d1117; color: white; font-family: 'Inter', sans-serif; padding: 40px; }
        .tarjeta {
            background: rgba(255,255,255,0.05);
            border: 1px solid rgba(255,255,255,0.1);
            border-radius: 16px;
            padding: 24px;
            transition: all 0.3s ease;   /* ← CSS: será animada por JS */
            max-width: 400px;
        }
        .tarjeta.activa {               /* ← Esta clase la añade JavaScript */
            border-color: #6d5dfc;
            box-shadow: 0 0 30px rgba(109,93,252,0.4);
            transform: scale(1.02);
        }
        #contador { font-size: 3rem; font-weight: 800; color: #6d5dfc; }
    &lt;/style&gt;
&lt;/head&gt;
&lt;body&gt;

    &lt;!-- HTML: Estructura --&gt;
    &lt;div class="tarjeta" id="mi-tarjeta"&gt;
        &lt;p&gt;Clicks realizados:&lt;/p&gt;
        &lt;div id="contador"&gt;0&lt;/div&gt;
        &lt;button id="btn-click" style="margin-top:16px; padding:10px 24px; cursor:pointer;"&gt;
            ¡Hacer Click!
        &lt;/button&gt;
    &lt;/div&gt;

    &lt;script&gt;
        // JavaScript: Da vida al HTML y controla el CSS
        let clicks = 0;
        const tarjeta  = document.getElementById('mi-tarjeta');   // ← JS lee HTML
        const contador = document.getElementById('contador');     // ← JS lee HTML
        const btn      = document.getElementById('btn-click');    // ← JS lee HTML

        btn.addEventListener('click', () =&gt; {       // ← JS escucha al usuario
            clicks++;
            contador.textContent = clicks;           // ← JS modifica HTML

            // CSS reactivo: activa clases según lógica JS
            if (clicks % 5 === 0) {
                tarjeta.classList.add('activa');      // ← JS controla CSS
                setTimeout(() =&gt; tarjeta.classList.remove('activa'), 1000);
            }

            console.log(\`Click #\${clicks} registrado\`); // ← Debug en consola
        });
    &lt;/script&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
                </div>
            `,
            "guidedExercise": `
                    <h4>Ejercicio: Tus Primeras 3 Interacciones</h4>
                    <p>Crea <code>mi_js.html</code> y construye paso a paso:</p>
                    <ol>
                        <li>Crea un <code>&lt;h1 id="titulo"&gt;</code> y un <code>&lt;input id="nombre" type="text"&gt;</code> en el HTML.</li>
                        <li>Agrega un <code>&lt;script&gt;</code> al final del body.</li>
                        <li>Con JS, escucha el evento <code>input</code> del input.</li>
                        <li>Cada vez que el usuario escriba, actualiza el texto del <code>&lt;h1&gt;</code> con el valor del input.</li>
                        <li>Cuando el texto tenga más de 5 caracteres, cambia el color del título a verde usando <code>style.color</code>.</li>
                    </ol>
                    <div class="gl-card bg-opacity-10 mt-3">
                        <p class="font-bold mb-1">📋 Resultado esperado:</p>
                        <pre class="language-html"><code>&lt;body&gt;
    &lt;h1 id="titulo"&gt;Escribe tu nombre&lt;/h1&gt;
    &lt;input id="nombre" type="text" placeholder="Tu nombre..."&gt;

    &lt;script&gt;
        const input  = document.getElementById('nombre');
        const titulo = document.getElementById('titulo');

        input.addEventListener('input', (e) =&gt; {
            const val = e.target.value;
            titulo.textContent = val || 'Escribe tu nombre';
            titulo.style.color = val.length &gt; 5 ? '#00d4b4' : 'white';
        });
    &lt;/script&gt;
&lt;/body&gt;</code></pre>
                    </div>
                `,
            "testingSteps": [
                "Abre la Consola (F12) y escribe: document.getElementById('titulo').textContent = '¡Hola desde la Consola!'",
                "Verifica que el H1 cambia en tiempo real.",
                "Prueba: document.body.style.background = 'linear-gradient(135deg, #6d5dfc, #00d4b4)'"
            ],
            "deliverables": [
                "mi_js.html (Archivo con estructura base conectada a script que manipula el DOM en tiempo real)",
                "Evidencia de interacción: Captura de pantalla o video del input actualizando el H1 dinámicamente"
            ],
            "quiz": [
                {
                    "question": "¿Cuál es la forma RECOMENDADA de vincular un archivo JS externo a HTML para asegurar que el HTML cargue antes que el JS?",
                    "options": [
                        "&lt;script src='app.js'&gt; en el &lt;head&gt; sin atributos",
                        "&lt;script src='app.js' defer&gt; en el &lt;head&gt; o al final del body",
                        "Escribir JavaScript dentro del atributo onclick de cada elemento"
                    ],
                    "correct": 1,
                    "explanation": "El atributo 'defer' hace que el script se descargue en paralelo pero se ejecute solo después de que el HTML esté completamente parseado. Esto garantiza que document.getElementById() encuentre los elementos sin errores. El &lt;script&gt; sin defer en el &lt;head&gt; se ejecuta antes del HTML, causando errores de 'elemento no encontrado'."
                },
                {
                    "question": "¿Cuál es la diferencia entre .textContent y .innerHTML al modificar un elemento HTML con JavaScript?",
                    "options": [
                        "Son idénticos, solo cambia el nombre",
                        ".textContent inserta solo texto plano (seguro contra XSS); .innerHTML parsea e inserta HTML completo (riesgo si el contenido viene del usuario)",
                        ".innerHTML es más lento pero más seguro"
                    ],
                    "correct": 1,
                    "explanation": ".textContent trata todo como texto literal, incluso si pasas '&lt;b&gt;negrita&lt;/b&gt;' lo mostrará como texto. .innerHTML lo interpretará como HTML real. Usar .innerHTML con datos del usuario puede causar ataques XSS (Cross-Site Scripting), por eso .textContent es preferido cuando el contenido es externo."
                },
                {
                    "question": "¿Por qué se prefiere classList.toggle/add/remove sobre modificar element.style directamente?",
                    "options": [
                        "classList es más moderno pero más difícil de usar",
                        "Los estilos inline tienen la mayor especificidad CSS, son difíciles de anular con hojas de estilo, y mezclan lógica JS con diseño. classList mantiene los estilos en CSS donde pertenecen",
                        "No hay diferencia real, es solo preferencia personal"
                    ],
                    "correct": 1,
                    "explanation": "Los estilos inline (element.style) tienen especificidad 1000, lo más alto posible, haciéndolos casi inalterables desde CSS externo. También dificultan la separación de responsabilidades. classList permite que CSS maneje la presentación y JS solo active/desactive estados, siguiendo el principio de Single Responsibility."
                }
            ]
        },
        {
            "id": "js_debugging_errors",
            "shortTitle": "🛡️ Errores y Debugging",
            "title": "Manejo de Errores y Depuración Profesional",
            "content": `
                <div class="gl-card spotlight-target">
                    <div class="quote-icon">🛡️</div>
                    <div class="quote-text">"El mejor código no es el que no tiene errores, sino el que sabe qué hacer cuando algo sale mal."</div>
                </div>

                <div class="gl-card mt-3">
                    <h3>🛡️ Manejo de Errores: Try / Catch / Finally</h3>
                    <p>En el mundo real, las cosas fallan: el servidor no responde, el usuario sube un archivo corrupto, etc. Para evitar que tu aplicación se "rompa" por completo, usamos bloques de control de errores.</p>
                    <pre class="language-javascript"><code>try {
    // 1. Intentamos ejecutar este código
    const datos = JSON.parse('{"nombre": "Miguel"}');
    console.log(datos.nombre);

    // Forzamos un error para probar
    const resultado = operacionRiesgosa(); 
} catch (error) {
    // 2. Si ALGO falla en el try, saltamos aquí inmediatamente
    console.error('❌ Error capturado:', error.message);
} finally {
    // 3. Este bloque se ejecuta SIEMPRE (haya error o no)
    // Útil para cerrar conexiones o detener loaders de carga
    console.log('🏁 Proceso finalizado.');
}</code></pre>
                </div>

                <div class="gl-card mt-3">
                    <h3>🔬 Depuración Real: El Panel 'Sources'</h3>
                    <p>Aunque <code>console.log</code> es útil, los profesionales usan los <strong>Puntos de Interrupción (Breakpoints)</strong> en las DevTools para pausar la ejecución del código y examinar el estado de la memoria en ese instante preciso.</p>
                    
                    <h4 style="margin-top:16px; color: var(--accent-primary);">Pasos para Debuguear como un Pro:</h4>
                    <ol>
                        <li>Abre DevTools (F12) y ve a la pestaña <strong>Sources</strong>.</li>
                        <li>Busca tu archivo <code>.js</code> en el panel izquierdo.</li>
                        <li>Haz clic en el <strong>número de línea</strong> donde quieras pausar el código. Verás una marca azul.</li>
                        <li>Recarga la página o dispara el evento. ¡El código se detendrá ahí!</li>
                        <li>Ahora puedes ver el valor de cada variable simplemente pasando el ratón por encima en el código.</li>
                    </ol>

                    <h4 style="margin-top:16px;">Palabra clave debugger:</h4>
                    <p>También puedes forzar una pausa escribiendo <code>debugger;</code> directamente en tu código. El navegador se detendrá automáticamente en esa línea si las DevTools están abiertas.</p>
                    <pre class="language-javascript"><code>function calcularTotal(precio, cantidad) {
    const total = precio * cantidad;
    debugger; // ← El navegador se detendrá AQUÍ
    return total;
}</code></pre>
                </div>
            `,
            "guidedExercise": `
                <h4>Reto: Atrapando el Error</h4>
                <p>Copia este código en tu consola y arréglalo para que no lance un error fatal.</p>
                <div class="exercise-box">
                    <pre class="language-javascript"><code>// Código inicial (Roto)
const user = null;
console.log(user.name); // ¡Crash!</code></pre>

                    <h5>Tu Solución Sugerida:</h5>
                    <pre class="language-javascript"><code>try {
    const user = null;
    if(!user) throw new Error("¡El usuario ya no existe!");
    console.log(user.name);
} catch (e) {
    console.warn("Recuperación activa:", e.message);
}</code></pre>
                </div>
            `,
            "deliverables": [
                "Script de manejo de excepciones (Código JS con bloque try-catch y throw new Error validando entrada de datos)",
                "Informe de Debugging (Documento o comentarios en código explicando el uso de breakpoints en el panel Sources)"
            ],
            "quiz": [
                {
                    "question": "¿En qué caso se ejecuta el bloque 'finally'?",
                    "options": [
                        "Solo si hubo un error en el try",
                        "Solo si NO hubo errores",
                        "Siempre, sin importar si hubo error o no"
                    ],
                    "correct": 2,
                    "explanation": "El bloque 'finally' es ideal para tareas de limpieza (como ocultar un spinner de carga) que deben ocurrir independientemente de si la operación tuvo éxito o falló."
                },
                {
                    "question": "¿Para qué sirve el panel 'Sources' en las DevTools?",
                    "options": [
                        "Para ver el diseño CSS",
                        "Para inspeccionar archivos de red",
                        "Para depurar el código JS línea a línea usando breakpoints"
                    ],
                    "correct": 2,
                    "explanation": "Sources es el 'debugger' real del navegador. Te permite pausar el tiempo, ver el historial de llamadas y modificar variables en vivo."
                }
            ]
        },
        {
            "id": "js_basic",
            "shortTitle": "Fundamentos JS",
            "title": "JavaScript: Variables y Tipos",
            "guidedExercise": `
                    <h4>Pruébalo en la Consola</h4>
                    <ol>
                        <li>Presiona <strong>F12</strong> y ve a la pestaña <strong>Console</strong>.</li>
                        <li>Escribe <code>let nombre = "Antigravity";</code>.</li>
                        <li>Escribe <code>const version = 3.0;</code>.</li>
                        <li>Intenta cambiar la versión: <code>version = 4.0;</code>.</li>
                    </ol>
                    <div class="gl-card bg-opacity-10 mt-3">
                        <p class="font-bold mb-1">📋 Resultado esperado:</p>
                        <p class="text-sm">Deberías ver un error en rojo: <code>Uncaught TypeError: Assignment to constant variable</code>. Esto confirma que 'const' protege tus datos.</p>
                    </div>
                `,
            "testingSteps": "\n                    <ul>\n                        <li><strong>Paso 1:</strong> Abre la consola en esta misma pestaña.</li>\n                        <li><strong>Paso 2:</strong> Copia y pega los comandos uno a uno.</li>\n                        <li><strong>Paso 3:</strong> Verifica que los mensajes de error te expliquen por qué falló la reasignación de la constante.</li>\n                    </ul>\n                ",
            "content": "\n            <div class=\"motivational-quote-card spotlight-target\">\n                <div class=\"quote-icon\">💎</div>\n                <div class=\"quote-text\">\"JS es el motor de la interactividad. Entiende tus variables y dominarás el comportamiento de tu universo digital.\"</div>\n            </div>\n            <h2>Variables en JS Moderno</h2>\n                    <p>Antiguamente se usaba <code>var</code> (¡no lo uses!). Hoy usamos <code>let</code> para lo que cambiará y <code>const</code> para constantes.</p>\n                    <pre><code>let puntaje = 0;\npuntaje = puntaje + 10; // Vale 10\n\nconst BURL = \"https://api.com\";\n// BURL = \"otra\"; // Error: No se puede reasignar</code></pre>\n\n                    <h2>Tipos de Datos</h2>\n                    <ul>\n                        <li><strong>String:</strong> \"Hola Mundo\" (Texto)</li>\n                        <li><strong>Number:</strong> 42, 3.14 (Enteros o decimales)</li>\n                        <li><strong>Boolean:</strong> true, false</li>\n                        <li><strong>Null / Undefined:</strong> Valor ausente intencional / Valor no definido aún.</li>\n                    </ul>\n\n                    <div class=\"quiz-container\" id=\"quizContainer\"></div>\n                ",
            "deliverables": [
                "Bitácora de consola (Captura o archivo .js con declaración de variables let/const y demostración de tipos de datos)",
                "Prueba de inmutabilidad (Código que demuestre el error al reasignar una constante)"
            ],
            "quiz": [
                {
                    "question": "¿Cuál es la diferencia principal entre 'let' y 'const'?",
                    "options": [
                        "No hay diferencia, son intercambiables.",
                        "'let' permite reasignación, 'const' crea una referencia inmutable.",
                        "'const' es más rápido que 'let'.",
                        "'let' solo funciona dentro de funciones."
                    ],
                    "correct": 1,
                    "explanation": "¡Correcto! Usar 'const' por defecto es una buena práctica de Clean Code para evitar cambios accidentales en tus datos."
                },
                {
                    "question": "¿Qué devuelve 'typeof null' en JavaScript?",
                    "options": ["'null'", "'undefined'", "'object'", "'number'"],
                    "correct": 2,
                    "explanation": "¡Sorpresa! Es un error histórico de JavaScript que se mantiene por compatibilidad. 'null' devuelve 'object'."
                },
                {
                    "question": "¿Por qué se recomienda NO usar 'var' en JavaScript moderno?",
                    "options": [
                        "var es más lento que let y const",
                        "var tiene scope de función (no de bloque) y sufre de 'hoisting', lo que crea bugs difíciles de rastrear",
                        "var solo funciona en versiones antiguas del navegador",
                        "var no puede almacenar strings, solo números"
                    ],
                    "correct": 1,
                    "explanation": "var tiene scope de función, no de bloque (if, for). Además se 'eleva' (hoisting) al inicio de la función como undefined. Esto significa que puedes usarla antes de declararla sin error, lo que causa bugs sutiles. let y const tienen scope de bloque y comportamiento más predecible."
                }
            ]
        },
        {
            "id": "js_flow",
            "shortTitle": "Control de Flujo",
            "title": "Controlando las Decisiones del Código",
            "guidedExercise": `
                    <h4>Lógica en Vivo</h4>
                    <ol>
                        <li>Escribe en consola: <code>let stock = 5;</code></li>
                        <li>Copia y pega: <code>if (stock > 0) { console.log("¡Disponible!"); } else { console.log("Agotado"); }</code></li>
                        <li>Cambia <code>stock = 0</code> y presiona la flecha arriba para repetir el código anterior.</li>
                    </ol>
                    <div class="gl-card bg-opacity-10 mt-3">
                        <p class="font-bold mb-1">📋 Resultado esperado:</p>
                        <p class="text-sm">Primero verás "¡Disponible!" y luego "Agotado" al cambiar el valor de la variable.</p>
                    </div>
                `,
            "testingSteps": "\n                    <ul>\n                        <li><strong>Paso 1:</strong> Usa la flecha arriba en tu teclado en la consola para recuperar el código anterior rápidamente.</li>\n                        <li><strong>Paso 2:</strong> Prueba valores negativos para ver si tu lógica los maneja correctamente.</li>\n                    </ul>\n                ",
            "content": "\n            <div class=\"motivational-quote-card spotlight-target\">\n                <div class=\"quote-icon\">🚦</div>\n                <div class=\"quote-text\">\"El flujo de control es la inteligencia de tu script. Programa cada decisión con sabiduría lógica.\"</div>\n            </div>\n            <h2>Condicionales (If / Else)</h2>\n                    <p>Permiten que el código tome ramificaciones lógicas dependiendo de comparaciones (<code>===, !==, >, <, &&, ||</code>).</p>\n                    <pre><code>const edad = 20;\nconst tienePermiso = true;\n\nif (edad >= 18 && tienePermiso) {\n    console.log(\"Puedes Entrar\");\n} else if (edad < 18) {\n    console.log(\"Eres menor\");\n} else {\n    console.log(\"No tienes permiso\");\n}</code></pre>\n\n                    <h2>Bucles (Loops)</h2>\n                    <p>Repiten código múltiples veces. <code>for</code> se usa cuando sabes la cantidad de veces, <code>while</code> si depende de una condición dinámica.</p>\n                    <pre><code>// Imprime números del 1 al 5\nfor (let i = 1; i <= 5; i++) {\n    console.log(i);\n}</code></pre>\n                ",
            "deliverables": [
                "Algoritmo de Stock (Script con lógica if/else anidada para control de inventario)",
                "Iterador de Datos (Bucle for/while que recorra una serie de elementos en consola)"
            ],
            "quiz": [
                {
                    "question": "¿Qué sucede si no pones 'break' en un 'switch'?",
                    "options": [
                        "Se detiene automáticamente.",
                        "Lanza un error de sintaxis.",
                        "Continúa ejecutando el siguiente 'case' (fall-through).",
                        "El programa se reinicia."
                    ],
                    "correct": 2,
                    "explanation": "Exacto. Se llama 'fall-through'. A veces es útil, pero suele ser fuente de bugs si se olvida por error."
                },
                {
                    "question": "¿Cuál es la diferencia entre == y ===?",
                    "options": [
                        "No hay diferencia.",
                        "== compara valor, === compara valor y tipo de dato.",
                        "=== es para strings solamente.",
                        "== es más moderno."
                    ],
                    "correct": 1,
                    "explanation": "¡Importante! En JavaScript Pro siempre preferimos === para evitar comportamientos extraños por conversión de tipos."
                }
            ]
        },
        {
            "id": "js_functions",
            "shortTitle": "Funciones y Closures",
            "title": "Funciones: De Arrow a Closures y Currying",
            "guidedExercise": `
                    <h4>El Poder del Ámbito (Scope)</h4>
                    <ol>
                        <li>Crea un contador: <code>const crearContador = () => { let c = 0; return () => ++c; };</code></li>
                        <li>Úsalo dos veces: <code>const cuenta = crearContador(); console.log(cuenta()); console.log(cuenta());</code></li>
                    </ol>
                    <div class="gl-card bg-opacity-10 mt-3">
                        <p class="font-bold mb-1">📋 Resultado esperado:</p>
                        <p class="text-sm">La consola imprimirá <code>1</code> y luego <code>2</code>. La variable <code>c</code> está protegida dentro del Closure.</p>
                    </div>
                `,
            "testingSteps": `
                    <ul>
                        <li><strong>Paso 1:</strong> Ejecuta el código del contador en la consola.</li>
                        <li><strong>Paso 2:</strong> Verifica que la variable 'c' sea inaccesible fuera de la función (Privacidad).</li>
                        <li><strong>Paso 3:</strong> Crea un segundo contador y observa que tiene su propio estado independiente.</li>
                    </ul>
                `,
            "content": `
            <div class="motivational-quote-card spotlight-target">
                <div class="quote-icon">🧩</div>
                <div class="quote-text">"Las funciones no solo ejecutan código, capturan estados. Domina los Closures y tendrás el control absoluto de la memoria."</div>
            </div>
            <h2>Closures: Memorias Vivas</h2>
                    <p>Un <strong>Closure</strong> ocurre cuando una función interna recuerda el ámbito donde fue creada, incluso después de que la función externa haya terminado.</p>
                    <pre><code>function motor(nombre) {
    return function(accion) {
        return \`\${nombre} está \${accion}\`;
    }
}
const miNave = motor("Antigravity");
console.log(miNave("acelerando")); // "Antigravity está acelerando"</code></pre>

                    <h2>Currying y Composición</h2>
                    <p>Transformar una función que recibe varios argumentos en una serie de funciones que reciben un solo argumento.</p>
                    <pre><code>const multiplicar = a => b => a * b;
const duplicar = multiplicar(2);
console.log(duplicar(10)); // 20</code></pre>

                    <div class="exercise-box">
                        <h3>Reto de Lógica GlassLearn</h3>
                        <p>Crea una función que use Curry para aplicar un blur dinámico a un elemento.</p>
                        <div class="input-group">
                            <textarea id="funcInput" rows="3">const setBlur = (px) => (el) => el.style.backdropFilter = \`blur(\${px}px)\`;
const glassDefault = setBlur(16);
glassDefault(document.body);</textarea>
                        </div>
                        <button class="btn-primary" id="runFuncBtn">Ejecutar</button>
                    </div>
                `,
            "quiz": [
                {
                    "question": "¿Qué es un Closure en JavaScript?",
                    "options": [
                        "Una función que se cierra después de ejecutarse.",
                        "Una función que mantiene acceso a las variables de su ámbito exterior.",
                        "Un error de sintaxis al no cerrar una llave.",
                        "Un método para comprimir código."
                    ],
                    "correct": 1,
                    "explanation": "Los Closures permiten la 'encapsulación' y la creación de variables privadas, un pilar del software profesional."
                },
                {
                    "question": "¿Cuál es la salida de: const f = a => b => a + b; console.log(f(2)(3));?",
                    "options": ["5", "undefined", "23", "Error de sintaxis"],
                    "correct": 0,
                    "explanation": "Es Currying básico. La primera llamada devuelve una función que espera 'b', y la segunda ejecuta la suma."
                }
            ],
            "deliverables": [
                "Contador Privado (Código JS implementando Closures para proteger el estado de una variable)",
                "Mini-Calculadora Currificada (Funciones de orden superior aplicadas a cálculos matemáticos)"
            ],
        },
        {
            "id": "js_data",
            "shortTitle": "Estructuras de Datos",
            "title": "Arrays, Objetos y Array Methods",
            "guidedExercise": `
                    <h4>Manipulación de Listas</h4>
                    <ol>
                        <li>Crea una lista: <code>const apps = ["Slack", "VS Code", "Spotify"];</code></li>
                        <li>Filtra las largas: <code>const largas = apps.filter(a => a.length > 5);</code></li>
                        <li>Muestra el resultado: <code>console.log(largas);</code></li>
                    </ol>
                    <div class="gl-card bg-opacity-10 mt-3">
                        <p class="font-bold mb-1">📋 Resultado esperado:</p>
                        <p class="text-sm">El array resultante será <code>["VS Code", "Spotify"]</code>.</p>
                    </div>
                `,
            "testingSteps": "\n                    <ul>\n                        <li><strong>Paso 1:</strong> Verifica el contenido de <code>largas</code> escribiendo el nombre de la variable en la consola.</li>\n                        <li><strong>Paso 2:</strong> Agrega un nuevo elemento con <code>push()</code> y vuelve a filtrar.</li>\n                    </ul>\n                ",
            "content": "\n            <div class=\"motivational-quote-card spotlight-target\">\n                <div class=\"quote-icon\">📦</div>\n                <div class=\"quote-text\">\"Los datos son el petróleo de la era digital. Aprende a filtrarlos, mapearlos y transformarlos.\"</div>\n            </div>\n            <h2>Arrays y Métodos Multi-Iteración</h2>\n                    <p>Los arrays son listas. Los métodos <code>map</code>, <code>filter</code> y <code>reduce</code> no modifican el array original, devuelven uno nuevo transformando datos elegantemente.</p>\n                    <pre><code>const notas = [10, 5, 8, 3, 9];\n\n// Array.filter (Solo los mayores de 5)\nconst aprobados = notas.filter(nota => nota >= 5); // [10, 8, 9]\n\n// Array.map (Multiplicar por 2)\nconst doble = aprobados.map(nota => nota * 2); // [20, 16, 18]</code></pre>\n\n                    <h2>Manipulando Objetos</h2>\n                    <p>Los Objetos encienden información. ES6 introdujo la <strong>Desestructuración</strong> para extraer datos rápido.</p>\n                    <pre><code>const coche = { marca: \"Toyota\", año: 2022, motor: \"V8\" };\n// Desestructuración: \nconst { marca, motor } = coche; \nconsole.log(marca); // \"Toyota\"</code></pre>\n                ",
            "quiz": [
                {
                    "question": "¿Cuál es la diferencia entre .map() y .forEach()?",
                    "options": [
                        "Son exactamente iguales.",
                        ".map() crea un nuevo array con los resultados, .forEach() solo itera.",
                        ".forEach() es más moderno que .map().",
                        ".map() solo funciona con números."
                    ],
                    "correct": 1,
                    "explanation": "¡Correcto! .map() es fundamental en el paradigma funcional para transformar datos sin mutar el array original."
                },
                {
                    "question": "¿Cómo se accede al valor de una propiedad dinámica en un objeto?",
                    "options": ["miObjeto.propiedad", "miObjeto['propiedad']", "miObjeto.get(propiedad)", "Ambas A y B son correctas"],
                    "correct": 3,
                    "explanation": "Puedes usar la notación de punto para propiedades fijas y corchetes para cuando el nombre de la propiedad está en una variable."
                },
                {
                    "question": "¿Qué método usarías para añadir un elemento al final de un array?",
                    "options": [
                        "pop()",
                        "shift()",
                        "push()",
                        "splice()"
                    ],
                    "correct": 2,
                    "explanation": "El método 'push()' añade uno o más elementos al final de un array y devuelve la nueva longitud del array."
                }
            ],
            "deliverables": [
                "Procesador de Colecciones (Script que use .map() y .filter() para transformar datos de un array de objetos)",
                "Buscador Inteligente (Implementación de .find() o .some() sobre estructuras de datos desestructuradas)"
            ],
        },
        {
            "id": "js_oop_expert",
            "shortTitle": "POO y Reactividad",
            "title": "Proxies, Mixins y el Futuro de POO",
            "guidedExercise": `
                    <h4>Reactividad con Proxies</h4>
                    <ol>
                        <li>Crea el Proxy: <code>const base = { v: 1 }; const p = new Proxy(base, { set: (t, k, v) => { console.log('¡Valor cambiado a:', v, '!'); t[k] = v; return true; } });</code></li>
                        <li>Prueba la reactividad: <code>p.v = 100;</code></li>
                    </ol>
                    <div class="gl-card bg-opacity-10 mt-3">
                        <p class="font-bold mb-1">📋 Resultado esperado:</p>
                        <p class="text-sm">Cada vez que cambies <code>p.v</code>, la consola te avisará instantáneamente.</p>
                    </div>
                `,
            "testingSteps": `
                    <ul>
                        <li><strong>Paso 1:</strong> Ejecuta el Proxy en consola.</li>
                        <li><strong>Paso 2:</strong> Observa cómo el mensaje 'Cambio!' aparece automáticamente al asignar.</li>
                        <li><strong>Paso 3:</strong> Intenta añadir una propiedad nueva y verifica si el Proxy la detecta.</li>
                    </ul>
                `,
            "content": `
                    <div class="motivational-quote-card spotlight-target">
                        <div class="quote-icon">📦</div>
                        <div class="quote-text">"La POO moderna no es solo herencia, es composición y reactividad dinámica."</div>
                    </div>

                    <h2>Proxies: Los Interceptores</h2>
                    <p>Un <strong>Proxy</strong> permite envolver un objeto y atrapar operaciones como lectura o escritura. Es la base de frameworks como <strong>Vue.js</strong>.</p>
                    <pre class="language-js"><code>const configuracion = { theme: "light" };
const safeConfig = new Proxy(configuracion, {
    get(target, prop) {
        return prop in target ? target[prop] : "Propiedad inexistente";
    }
});</code></pre>

                    <h2>Mixins: Composición sobre Herencia</h2>
                    <p>En lugar de una jerarquía rígida, los <strong>Mixins</strong> permiten inyectar funcionalidades a cualquier clase.</p>
                    <pre class="language-js"><code>const conSaludador = {
    saludar() { console.log(\`Hola, soy \${this.nombre}\`); }
};
class Usuario { constructor(nombre) { this.nombre = nombre; } }
Object.assign(Usuario.prototype, conSaludador);</code></pre>
                `,
            "quiz": [
                {
                    "question": "¿Para qué sirve un Proxy en JavaScript?",
                    "options": [
                        "Para hacer peticiones a un servidor.",
                        "Para interceptar y personalizar operaciones fundamentales en objetos.",
                        "Para heredar de múltiples clases.",
                        "Para optimizar el motor V8."
                    ],
                    "correct": 1,
                    "explanation": "Los Proxies son herramientas poderosas para validación, logging y reactividad de estado."
                }
            ],
            "deliverables": [
                "Proxy de Validación (Objeto reactivo que intercepte el set para validar tipos de datos)",
                "Arquitectura por Composición (Uso de Mixins para inyectar métodos a clases sin usar herencia rígida)"
            ],
        },
        {
            "id": "js_modules",
            "shortTitle": "Módulos y Arquitectura",
            "title": "ES6 Modules: Organizando el Caos",
            "content": `
                <div class="motivational-quote-card spotlight-target">
                    <div class="quote-icon">📂</div>
                    <div class="quote-text">"Un buen programador no escribe código, construye sistemas modulares, escalables y mantenibles."</div>
                </div>
                <h2>Import & Export (ES6)</h2>
                <p>Las aplicaciones modernas no viven en un solo archivo. Usamos <code>export</code> para exponer funciones y <code>import</code> para usarlas.</p>
                <div class="glass-card mb-4 p-4">
                    <pre><code>// math.js
export const sumar = (a, b) => a + b;
export default class Calculadora { ... }

// app.js
import Calculadora, { sumar } from './math.js';</code></pre>
                </div>
                <h3>Arquitectura de Carpetas</h3>
                <p>Según los estándares del <strong>SENA</strong>, debemos organizar por responsabilidades:</p>
                <ul>
                    <li><code>/js/utils</code>: Funciones de ayuda.</li>
                    <li><code>/js/content</code>: Módulos de datos.</li>
                    <li><code>/js/core</code>: Lógica principal del motor.</li>
                </ul>
            `,
            "deliverables": [
                "Arquitectura Modular (Organización del proyecto en al menos 2 módulos ES6 independientes)",
                "Punto de Entrada (Archivo index.js que orqueste la importación/exportación de lógica)"
            ],
        },
        {
            "id": "js_clean_code",
            "shortTitle": "Clean Code SENA",
            "title": "JavaScript Limpio y Profesional",
            "content": `
                <div class="motivational-quote-card spotlight-target">
                    <div class="quote-icon">✨</div>
                    <div class="quote-text">"Cualquier tonto puede escribir código que un ordenador entienda. Los buenos programadores escriben código que los humanos entienden."</div>
                </div>
                <h2>Principios de Oro</h2>
                <ul>
                    <li><strong>Nombres Descriptivos:</strong> Usa <code>const obtenerUsuarios</code> en lugar de <code>const getU</code>.</li>
                    <li><strong>Funciones de Responsabilidad Única (SRP):</strong> Una función debe hacer UNA cosa y hacerla bien.</li>
                    <li><strong>Evita Comentarios Obvios:</strong> Si el código es limpio, el código se explica solo.</li>
                </ul>
            `,
            "deliverables": [
                "Refactor Clean Code (Archivo comparativo 'antes vs después' aplicando nombres descriptivos y SRP)",
                "Bitácora de Responsabilidad (Comentarios técnicos justificando la separación de una función compleja)"
            ],
        },
        {
            "id": "js_practice_master",
            "shortTitle": "🚀 Master Project",
            "title": "Proyecto Final: Glass Task Manager 💎",
            "content": `
                <div class="gl-card spotlight-target">
                    <div class="quote-icon">🏆</div>
                    <div class="quote-text">"La maestría no se demuestra resolviendo ejercicios, sino construyendo herramientas que funcionen en el mundo real."</div>
                </div>

                <div class="gl-card mt-3">
                    <h3>💎 Desafío: El Gestor de Tareas Inteligente</h3>
                    <p>Vamos a construir una aplicación real que use todo lo aprendido: **Manipulación del DOM, Eventos, LocalStorage y Delegación de Eventos**.</p>
                    
                    <h4 style="margin-top:16px;">Requerimientos Técnicos:</h4>
                    <ul>
                        <li><strong>Persistencia:</strong> Las tareas no deben borrarse al recargar la página (usar <code>localStorage</code>).</li>
                        <li><strong>Delegación:</strong> No pongas eventos en cada botón de borrar; pon uno solo en la lista padre.</li>
                        <li><strong>Feedback:</strong> Usa clases CSS para marcar tareas como completadas.</li>
                    </ul>
                </div>

                <div id="todo-app-container"></div>
            `,
            "initScript": (GamesEngine) => {
                const container = document.getElementById('todo-app-container');
                if (!container) return;
                
                // --- LÓGICA DE LA APP (Solución Elegante) ---
                const renderTodoApp = () => {
                    container.innerHTML = `
                        <div class="glass-card p-4 mx-auto" style="max-width: 450px;">
                            <h4 class="mb-3">Task Manager Pro</h4>
                            <div class="input-group mb-3">
                                <input type="text" id="todo-input" class="form-control bg-transparent text-white border-secondary" placeholder="Nueva tarea...">
                                <button id="add-todo-btn" class="btn btn-primary" style="background:#6d5dfc">Añadir</button>
                            </div>
                            <ul id="todo-list" class="list-unstyled"></ul>
                            <div class="d-flex justify-content-between mt-3">
                                <small id="task-count" class="text-secondary"></small>
                                <button id="clear-todos" class="btn btn-sm btn-outline-danger">Limpiar Todo</button>
                            </div>
                        </div>
                    `;

                    const list = document.getElementById('todo-list');
                    const input = document.getElementById('todo-input');
                    const btn = document.getElementById('add-todo-btn');
                    const countEl = document.getElementById('task-count');
                    const clearBtn = document.getElementById('clear-todos');

                    // 1. CARGAR DATOS
                    let tasks = JSON.parse(localStorage.getItem('glass_tasks')) || [
                        { id: 1, text: "Aprender Event Loop", done: true },
                        { id: 2, text: "Dominar LocalStorage", done: false }
                    ];

                    const save = () => {
                        localStorage.setItem('glass_tasks', JSON.stringify(tasks));
                        updateList();
                    };

                    const updateList = () => {
                        list.innerHTML = tasks.map(t => `
                            <li class="d-flex align-items-center justify-content-between p-2 mb-2 glass-card border-0" 
                                style="background: rgba(255,255,255,${t.done ? '0.02' : '0.05'})">
                                <span class="task-text ${t.done ? 'text-decoration-line-through text-secondary' : ''}" 
                                      style="cursor:pointer" data-id="${t.id}">
                                    ${t.done ? '✅' : '⭕'} ${t.text}
                                </span>
                                <button class="btn-close btn-close-white btn-sm delete-btn" data-id="${t.id}"></button>
                            </li>
                        `).join('');
                        countEl.textContent = `${tasks.length} tareas en total`;
                    };

                    // 2. EVENTOS (Delegación de Eventos)
                    list.addEventListener('click', (e) => {
                        const id = parseInt(e.target.dataset.id);
                        if (!id) return;

                        if (e.target.classList.contains('delete-btn')) {
                            tasks = tasks.filter(t => t.id !== id);
                        } else {
                            const task = tasks.find(t => t.id === id);
                            if (task) task.done = !task.done;
                        }
                        save();
                    });

                    btn.onclick = () => {
                        if (!input.value.trim()) return;
                        tasks.push({ id: Date.now(), text: input.value, done: false });
                        input.value = '';
                        save();
                    };

                    input.onkeypress = (e) => { if(e.key === 'Enter') btn.onclick(); };
                    
                    clearBtn.onclick = () => {
                        if(confirm('¿Borrar todas las tareas?')) {
                            tasks = [];
                            save();
                        }
                    };

                    updateList();
                };

                renderTodoApp();
            },
            "deliverables": [
                "Implementar persistencia con localStorage.setItem/getItem.",
                "Usar Delegación de Eventos para manejar clics en listas dinámicas.",
                "Renderizar la UI usando Template Literals y .map()."
            ],
            "quiz": [
                {
                    "question": "¿Por qué usamos JSON.stringify() y JSON.parse() con localStorage?",
                    "options": [
                        "Para encriptar los datos por seguridad",
                        "Porque localStorage solo guarda strings, y necesitamos convertir objetos/arrays a texto y viceversa",
                        "Para comprimir el tamaño que ocupan en disco"
                    ],
                    "correct": 1,
                    "explanation": "LocalStorage es una base de datos simple de 'Clave-Valor' basada en texto. Si intentas guardar un objeto directamente, verás '[object Object]'. Al usar JSON, preservamos la estructura de los datos."
                },
                {
                    "question": "¿Cuál es la ventaja de la 'Delegación de Eventos'?",
                    "options": [
                        "Hace que el código se ejecute más rápido en el servidor",
                        "Ahorra memoria y simplifica el código al poner un solo escuchador en el padre en lugar de uno por cada elemento hijo",
                        "Permite ocultar el código al usuario"
                    ],
                    "correct": 1,
                    "explanation": "Si tienes 1000 items, poner 1000 escuchadores consume mucha memoria RAM. Poner uno solo en la lista padre que detecte qué hijo fue clickeado (usando e.target) es la forma profesional y eficiente de programar en JS."
                }
            ]
        },
        {
            "id": "js_boolean_survivor",
            "shortTitle": "🎮 Boolean Survivor",
            "title": "🎮 RETO GEN Z: Boolean Survivor",
            "content": `
                <p class="mb-4">Tu personaje debe saltar sobre las plataformas correctas basándose en la lógica booleana. ¡No caigas en el 'undefined'!</p>
                <div id="boolean-game-container"></div>
            `,
            "deliverables": ["logic_gates_master.js"],
            "initScript": (GamesEngine) => {
                const logicChallenges = [
                    { q: '!(true && false)', a: 'true' },
                    { q: 'false || true', a: 'true' },
                    { q: '5 === "5"', a: 'false' },
                    { q: 'null == undefined', a: 'true' },
                    { q: '!!""', a: 'false' },
                    { q: 'true && "JS" === "JS"', a: 'true' },
                    { q: '0 == false', a: 'true' },
                    { q: '[] == false', a: 'true' },
                    { q: 'typeof NaN === "number"', a: 'true' }
                ];

                const container = document.getElementById('boolean-game-container');
                if (!container) return;
                GamesEngine.initContainer(container);
                const gameContent = document.getElementById('game-content');
                
                let currentChallenge = 0;
                let lives = 3;
                
                const styles = document.createElement('style');
                styles.id = 'boolean-game-styles';
                styles.innerHTML = `
                    .stage-container { position: relative; height: 250px; width: 100%; overflow: hidden; background: rgba(0,0,0,0.2); border-radius: 15px; margin-top: 1rem; }
                    .character { position: absolute; bottom: 20px; left: 50%; transform: translateX(-50%); font-size: 2.5rem; transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275); z-index: 5; }
                    .platforms { display: flex; justify-content: space-around; position: absolute; bottom: 0; width: 100%; padding: 10px; }
                    .platform-item { width: 40%; height: 15px; background: rgba(255,255,255,0.1); border-radius: 10px; border: 1px solid rgba(255,255,255,0.2); transition: 0.3s; position: relative; }
                    .platform-item.active-true { border-color: #00ffcc; box-shadow: 0 0 15px #00ffcc; }
                    .platform-item.active-false { border-color: #ff4d4d; box-shadow: 0 0 15px #ff4d4d; }
                    .status-bar { position: absolute; top: 10px; width: 100%; display: flex; justify-content: space-between; padding: 0 20px; font-size: 1.2rem; }
                    .jump-left { transform: translate(-100px, -80px) scale(1.2) !important; }
                    .jump-right { transform: translate(100px, -80px) scale(1.2) !important; }
                `;
                if (!document.getElementById('boolean-game-styles')) {
                    document.head.appendChild(styles);
                }

                function renderLevel() {
                    const challenge = logicChallenges[currentChallenge];
                    const livesHtml = "❤️".repeat(lives);
                    
                    gameContent.innerHTML = `
                        <div class="logic-header text-center mb-3">
                            <h3 style="color: #ffde59;">RETAR A LA LÓGICA</h3>
                            <div class="glass-card d-inline-block px-4 py-2 mt-2" style="font-family: monospace; font-size: 1.4rem; color: #fff;">
                                ${challenge.q}
                            </div>
                        </div>

                        <div class="stage-container">
                            <div class="status-bar">
                                <span class="badge text-bg-warning">INTENTOS: ${livesHtml}</span>
                                <span class="badge text-bg-info">RETOS: ${currentChallenge + 1}/${logicChallenges.length}</span>
                            </div>
                            <div id="player" class="character">🏃</div>
                            <div class="platforms">
                                <div class="platform-item text-center"><small style="position:absolute; top:-25px; left:50%; transform:translateX(-50%); color:#00ffcc;">TRUE</small></div>
                                <div class="platform-item text-center"><small style="position:absolute; top:-25px; left:50%; transform:translateX(-50%); color:#ff4d4d;">FALSE</small></div>
                            </div>
                        </div>

                        <div class="d-flex justify-content-center gap-4 mt-4">
                            <button id="btn-true" class="glass-btn" style="background: rgba(0, 255, 204, 0.1); border: 1px solid #00ffcc; color: #00ffcc; padding: 0.8rem 2rem;">TRUE</button>
                            <button id="btn-false" class="glass-btn" style="background: rgba(255, 77, 77, 0.1); border: 1px solid #ff4d4d; color: #ff4d4d; padding: 0.8rem 2rem;">FALSE</button>
                        </div>
                    `;

                    document.getElementById('btn-true').onclick = () => check('true');
                    document.getElementById('btn-false').onclick = () => check('false');
                }

                function check(val) {
                    const player = document.getElementById('player');
                    const isCorrect = val === logicChallenges[currentChallenge].a;
                    
                    if (val === 'true') player.classList.add('jump-left');
                    else player.classList.add('jump-right');

                    setTimeout(() => {
                        if (isCorrect) {
                            GamesEngine.addPoints(500);
                            currentChallenge++;
                            if (currentChallenge < logicChallenges.length) {
                                renderLevel();
                            } else {
                                GamesEngine.stopTimer();
                                GamesEngine.showGameOver("👑 DIOS BOOLEANO", GamesEngine.state.currentScore);
                            }
                        } else {
                            lives--;
                            GamesEngine.showFlashFeedback('#ff4d4d');
                            if (lives <= 0) {
                                GamesEngine.stopTimer();
                                GamesEngine.showGameOver("💀 CAÍSTE EN EL UNDEFINED", GamesEngine.state.currentScore);
                            } else {
                                player.classList.remove('jump-left', 'jump-right');
                                renderLevel();
                            }
                        }
                    }, 600);
                }

                renderLevel();
                GamesEngine.startTimer();
            }
        }
    ]
};
