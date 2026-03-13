// Módulo 4: El DOM y Asincronía — v3.7 (Rigorous Expansion)
export const mdulo4eldomyasincronaModule = {
    "category": "Módulo 4: El DOM y Asincronía",
    "title": "Módulo 4: El DOM y Asincronía",
    "levels": [
        {
            "id": "dom_manipulation",
            "shortTitle": "Selección y Navegación",
            "title": "El DOM: El Árbol de la Web",
            "guidedExercise": `
                    <h4>Explora el Árbol DOM</h4>
                    <ol>
                        <li>Selecciona el título: <code>const t = document.querySelector('h1');</code>.</li>
                        <li>Navega al padre: <code>console.log(t.parentElement);</code>.</li>
                        <li>Cámbialo con elegancia: <code>t.style.filter = "blur(1px)";</code>.</li>
                    </ol>
                `,
            "testingSteps": `
                    <ul>
                        <li><strong>Paso 1:</strong> Abre el inspector con F12.</li>
                        <li><strong>Paso 2:</strong> Usa <code>console.dir(document.body)</code> para ver el objeto real detrás del HTML.</li>
                    </ul>
                `,
            "content": `
            <div class="motivational-quote-card spotlight-target">
                <div class="quote-icon">🌳</div>
                <div class="quote-text">"El DOM no es solo texto; es un organismo vivo que puedes moldear con código."</div>
            </div>
            <h2>Niveles de Selección y Movimiento</h2>
            <p>El DOM (Modelo de Objetos del Documento) es una estructura arbórea. No solo puedes seleccionar elementos, puedes <strong>navegar</strong> entre ellos.</p>
            
            <div class="glass-card">
                <h5>Herramientas Pro: Panel 'Elements'</h5>
                <p>Haz clic derecho en cualquier elemento -> 'Inspect'. El panel 'Elements' te permite editar el DOM en vivo. Usa <strong>console.dir($0)</strong> en la consola para ver todas las propiedades JS del elemento que tienes seleccionado.</p>
            </div>

            <pre><code>// 1. Selección Precisa
const container = document.getElementById("main");
const cards = document.getElementsByClassName("glass-card"); // HTMLCollection
const queries = document.querySelectorAll(".glass-card");   // NodeList (más versátil)

// 2. Navegación (Traversing)
const hijo = queries[0];
const padre = hijo.parentElement;
const hermano = hijo.nextElementSibling;
const todosLosHijos = padre.children;

// 3. Edición Quirúrgica
hijo.style.transition = "all 0.3s ease";
hijo.classList.toggle("highlight");</code></pre>
            `,
            "deliverables": [
                "Explorador de Árbol (Documento o script demostrando selección por querySelector y navegación parent/child)",
                "Inyector de Estilos (Código que altere el DOM dinámicamente usando classList.toggle y style)"
            ]
        },
        {
            "id": "dom_events_custom",
            "shortTitle": "Eventos y Custom Events",
            "title": "Comunicación entre Componentes",
            "guidedExercise": `
                    <h4>¡Dispara tu propio Evento!</h4>
                    <pre><code>// 1. Crea el evento custom
const myEvent = new CustomEvent('magic', { detail: { power: 9000 } });
// 2. Escúchalo
document.body.addEventListener('magic', (e) => console.log('Poder:', e.detail.power));
// 3. ¡DISPÁRALO!
document.body.dispatchEvent(myEvent);</code></pre>
                `,
            "testingSteps": `
                    <ul>
                        <li><strong>Paso 1:</strong> Abre la consola.</li>
                        <li><strong>Paso 2:</strong> Pega el código de arriba.</li>
                        <li><strong>Paso 3:</strong> Verifica que el mensaje aparezca al ejecutar el dispatch.</li>
                    </ul>
                `,
            "content": `
            <div class="motivational-quote-card spotlight-target">
                <div class="quote-icon">📢</div>
                <div class="quote-text">"Los eventos nativos son el lenguaje del navegador; los Custom Events son el lenguaje de TU aplicación."</div>
            </div>
            <h2>Fases de Propagación y Eventos Personalizados</h2>
            <p>Un evento no solo ocurre en un lugar; viaja. Entender esto es la clave de la maestría en el DOM.</p>
            
            <div class="glass-card">
                <h5>Herramientas Pro: Pestaña 'Event Listeners'</h5>
                <p>En DevTools, selecciona un elemento y busca la pestaña 'Event Listeners' al lado de 'Styles'. Podrás ver qué funciones están escuchando qué eventos, incluso si fueron añadidas por librerías externas. Usa <code>monitorEvents($0)</code> para ver en tiempo real cada evento que ese elemento recibe.</p>
            </div>

            <h3>Propagación: Bubble vs Capture</h3>
            <p>Por defecto, los eventos viajan desde el elemento que recibió el click hacia arriba (Escalada/Bubbling). Si quieres atraparlo antes de que llegue, usa la fase de Captura.</p>
            <pre><code>el.addEventListener('click', fn, { capture: true }); // Fase de Captura
el.addEventListener('click', fn, { passive: true }); // Mejora el scroll al no bloquear el hilo principal</code></pre>

            <h3>Custom Events: Desacoplando Lógica</h3>
            <p>No te limites a 'click' o 'submit'. Puedes crear <code>new CustomEvent('user-login')</code> para que partes de tu app respondan a acciones específicas del negocio sin conocerse entre sí.</p>
            `,
            "deliverables": [
                "Dispatcher de Eventos (Script con CustomEvents para comunicar estados de la aplicación)",
                "Analítico de Propagación (Demostración de la diferencia entre fase de Bubbling y Capture)"
            ]
        },
        {
            "id": "dom_animations",
            "shortTitle": "Web Animations API",
            "title": "Movimiento de Alto Nivel (WAAPI)",
            "guidedExercise": `
                    <h4>Animación Quirúrgica</h4>
                    <p>Mueve un elemento con precisión matemática sin CSS.</p>
                    <pre><code>div.animate([
  { transform: 'translateX(0px)', opacity: 1 },
  { transform: 'translateX(100px)', opacity: 0 }
], { duration: 1000, iterations: Infinity });</code></pre>
                `,
            "testingSteps": `
                    <ul>
                        <li><strong>Paso 1:</strong> Selecciona un elemento.</li>
                        <li><strong>Paso 2:</strong> Ejecuta el método .animate() en la consola.</li>
                        <li><strong>Paso 3:</strong> Usa <code>document.getAnimations()</code> para ver todas las animaciones activas en la página.</li>
                    </ul>
                `,
            "content": `
            <div class="motivational-quote-card spotlight-target">
                <div class="quote-icon">🎬</div>
                <div class="quote-text">"La mejor animación es la que el usuario no siente como un retraso, sino como flujo natural."</div>
            </div>
            <h2>WAAPI: El CSS-in-JS de las Animaciones</h2>
            <p>Web Animations API combina la potencia del motor de animaciones del navegador con la flexibilidad de JavaScript.</p>
            
            <div class="glass-card">
                <h5>Control Total de Tiempo</h5>
                <p>A diferencia de CSS, WAAPI te devuelve un objeto <code>Animation</code> que puedes pausar, revertir o cambiar su velocidad en tiempo real.</p>
                <pre><code>const anim = el.animate(...);
anim.pause();
anim.playbackRate = 2; // Doble de velocidad</code></pre>
            </div>

            <p><strong>Ventaja Crítica:</strong> WAAPI corre en el hilo de composición (Compositor Thread) cuando es posible, evitando el "jank" (tirones) incluso si el hilo principal de JS está muy ocupado.</p>
            `,
            "deliverables": [
                "Coreógrafo WAAPI (Animación de alto rendimiento controlada por JS con pause/reverse)",
                "Prueba de Composición (Evidencia de animaciones corriendo fuera del hilo principal)"
            ]
        },
        {
            "id": "dom_advanced",
            "shortTitle": "Delegación de Eventos",
            "title": "Event Delegation y Performance",
            "guidedExercise": `
                    <h4>Listas Inteligentes</h4>
                    <p>Usa la delegación para manejar eventos en elementos creados dinámicamente.</p>
                `,
            "testingSteps": `
                    <ul>
                        <li><strong>Paso 1:</strong> Crea un contenedor <code>ul</code>.</li>
                        <li><strong>Paso 2:</strong> Agrega un solo listener al <code>ul</code>.</li>
                        <li><strong>Paso 3:</strong> Usa <code>e.target.closest('li')</code> para identificar qué fila se tocó.</li>
                    </ul>
                `,
            "content": `
                    <h2>El problema de los 1000 botones</h2>
                    <p>Si tienes una lista de 1000 elementos y cada uno tiene un listener, la memoria de tu app sufrirá. La delegación usa el <strong>Burbujeo</strong> para centralizar la lógica.</p>
                    
                    <div class="glass-card">
                        <h5>Herramienta: Panel 'Memory'</h5>
                        <p>Usa el 'Heap Snapshot' para comparar la memoria antes y después de usar delegación. Verás una reducción drástica en la cantidad de objetos 'Event' activos.</p>
                    </div>

                    <pre><code>// 🚀 Delegación Maestra
document.querySelector('#parent').addEventListener('click', (e) => {
    const item = e.target.closest('.item-accionable');
    if (item) {
        ejecutarAccion(item.dataset.id);
    }
});</code></pre>
                `,
            "deliverables": [
                "Manejador de Carga Masiva (Lista dinámica optimizada mediante Delegación de Eventos en el padre)",
                "Snapshot de Memoria (Informe o captura comparando el uso de RAM al reducir listeners)"
            ]
        },
        {
            "id": "dom_intersection",
            "shortTitle": "Intersection Observer",
            "title": "Observadores y Scroll Pro",
            "guidedExercise": `
                    <h4>Lazy Loading Manual</h4>
                    <p>Carga imágenes solo cuando entren en el viewport.</p>
                `,
            "testingSteps": `
                    <ul>
                        <li><strong>Paso 1:</strong> Abre el panel 'Rendering' de DevTools.</li>
                        <li><strong>Paso 2:</strong> Activa 'Paint Flashing'.</li>
                        <li><strong>Paso 3:</strong> Scroll y observa cómo el Observer evita repintados innecesarios.</li>
                    </ul>
                `,
            "content": `
                    <h2>MutationObserver vs IntersectionObserver</h2>
                    <p>Mientras que IntersectionObserver mira la visibilidad, <strong>MutationObserver</strong> mira cambios en el HTML (atributos, hijos, texto).</p>
                    
                    <div class="glass-card">
                        <h5>Caso de Uso: Skeleton Loaders</h5>
                        <p>Usa MutationObserver para detectar cuándo el contenido real reemplaza al skeleton y disparar una animación de entrada elegante.</p>
                    </div>

                    <pre><code>// 🕵️ MutationObserver: Reactividad Pura
const observer = new MutationObserver((mutations) => {
    console.log('DOM Cambiado!', mutations);
});
observer.observe(targetNode, { attributes: true, childList: true });</code></pre>
                `,
            "deliverables": [
                "Observer de Visibilidad (Lazy loading funcional detectando entrada en viewport)",
                "Vigilante de Mutaciones (MutationObserver que reaccione a cambios en atributos del DOM)"
            ]
        },
        {
            "id": "js_async_",
            "shortTitle": "Promesas y Async/Await",
            "title": "El Corazón Asíncrono",
            "guidedExercise": `
                    <h4>Encadenamiento de Promesas</h4>
                    <pre><code>new Promise(res => setTimeout(() => res("Listo"), 1000))
  .then(val => val + "!")
  .then(console.log);</code></pre>
                `,
            "testingSteps": `
                    <ul>
                        <li><strong>Paso 1:</strong> Prueba el código en consola.</li>
                        <li><strong>Paso 2:</strong> Usa Loupe para ver el Call Stack.</li>
                    </ul>
                `,
            "content": `
                    <h2>Promesas: El Contrato del Futuro</h2>
                    <p>Una promesa representa un valor que aún no conocemos. <code>async/await</code> es azúcar sintáctico para que el código asíncrono se lea como síncrono.</p>
                    
                    <div class="glass-card">
                        <h5>Microtasks vs Macrotasks</h5>
                        <p>Las promesas van a la <strong>Microtask Queue</strong>, que tiene prioridad absoluta sobre la Task Queue (setTimeout). Se ejecutan inmediatamente después de la tarea actual, antes de que el navegador vuelva a pintar.</p>
                    </div>
                `,
            "deliverables": [
                "Orquestador Asíncrono (Encadenamiento de promesas .then() manejando flujos de datos)",
                "Mapa de Event Loop (Explicación técnica de la prioridad de Microtasks sobre Macrotasks)"
            ]
        },
        {
            "id": "js_async_advanced",
            "shortTitle": "Async Avanzado",
            "title": "Control de Flujo Maestro",
            "guidedExercise": `
                    <h4>Timeout con AbortController</h4>
                    <pre><code>const controller = new AbortController();
setTimeout(() => controller.abort(), 2000); // 2 segundos máximo
fetch(url, { signal: controller.signal });</code></pre>
                `,
            "testingSteps": `
                    <ul>
                        <li><strong>Paso 1:</strong> Ejecuta un fetch a una API lenta.</li>
                        <li><strong>Paso 2:</strong> Forza el aborto.</li>
                        <li><strong>Paso 3:</strong> Captura el error de tipo 'AbortError'.</li>
                    </ul>
                `,
            "content": `
                    <h2>AbortController: El Interruptor de Emergencia</h2>
                    <p>¿Qué pasa si el usuario cambia de página mientras una petición pesada está en curso? ¡Cancélala! Ahorra datos y batería.</p>
                    
                    <h3>Paralelismo Radical</h3>
                    <ul>
                        <li><code>Promise.allSettled</code>: El estándar para dashboards donde no quieres que un error en un widget rompa toda la página.</li>
                        <li><code>queueMicrotask()</code>: Para cuando necesitas disparar algo inmediatamente después de la lógica actual pero antes del render.</li>
                    </ul>
                `,
            "deliverables": [
                "Interruptor de Red (Fetch implementando AbortController para cancelar peticiones)",
                "Dashboard de Paralelismo (Uso de Promise.allSettled para manejar múltiples widgets asíncronos)"
            ]
        },
        {
            "id": "js_master_challenge",
            "shortTitle": "Master Challenge",
            "title": "Proyecto Final: Fetch & Render Engine",
            "projectStep": {
                "title": "Hito Final: Dashboard Cripto Realtime",
                "description": "El entregable definitivo: Una SPA que consume la API de CoinGecko, permite búsqueda con debounce, filtrado asíncrono y guarda favoritos en LocalStorage. Incluye manejo de errores y WAAPI para transiciones.",
                "downloadName": "master-challenge-dom.html",
                "code": `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Crypto Dashboard Pro</title>
    <style>
        :root { --accent: #6d5dfc; --bg: #0f172a; }
        body { font-family: 'Inter', sans-serif; background: var(--bg); color: white; display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; }
        .dashboard { width: 90%; max-width: 600px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 20px; padding: 2rem; backdrop-filter: blur(20px); }
        .crypt-list { list-style: none; padding: 0; margin-top: 1.5rem; }
        .coin-card { display: flex; justify-content: space-between; align-items: center; padding: 1rem; background: rgba(255,255,255,0.03); margin-bottom: 0.5rem; border-radius: 12px; }
        .price { font-weight: 700; color: #10b981; }
        #search { width: 100%; padding: 0.8rem; border-radius: 10px; border: none; background: rgba(255,255,255,0.1); color: white; margin-bottom: 1rem; }
    </style>
</head>
<body>
    <div class="dashboard">
        <h2>💰 Crypto Monitor</h2>
        <input type="text" id="search" placeholder="Buscar moneda (ej: bitcoin)...">
        <ul id="coinList" class="crypt-list">
            <li class="coin-card">Cargando oráculo de precios...</li>
        </ul>
    </div>
    <script>
        const API = 'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,cardano,solana&vs_currencies=usd';
        
        async function updatePrices() {
            try {
                const res = await fetch(API);
                const data = await res.json();
                render(data);
            } catch (e) {
                console.error("Error de oráculo", e);
            }
        }

        function render(data) {
            const list = document.getElementById('coinList');
            list.innerHTML = Object.entries(data).map(([id, val]) => \`
                <li class="coin-card">
                    <span style="text-transform: capitalize">\${id}</span>
                    <span class="price">$\${val.usd}</span>
                </li>
            \`).join('');
        }

        setInterval(updatePrices, 10000);
        updatePrices();
    </script>
</body>
</html>`
            },
            "guidedExercise": `
                    <h4>Hito Final: Dashboard Cripto</h4>
                    <p>Construye un monitor de precios que se actualice solo y use LocalStorage para guardar tus monedas favoritas.</p>
                `,
            "testingSteps": `
                    <ul>
                        <li><strong>Paso 1:</strong> Implementa el fetch con <code>setInterval</code> controlado.</li>
                        <li><strong>Paso 2:</strong> Usa <code>AbortController</code> para limpiar peticiones previas si cambias de búsqueda.</li>
                        <li><strong>Paso 3:</strong> Verifica que los precios se guarden en <code>localStorage</code> para modo offline.</li>
                    </ul>
                `,
            "content": `
                    <h2>El Reto Final: Supervivencia Asíncrona</h2>
                    <p>Utilizarás todo lo aprendido: Selección DOM para renderizar, WAAPI para transiciones de precios y Fetch para obtener datos reales del mercado.</p>
                    
                    <div class="glass-card spotlight-target">
                        <h4>Entregables del Proyecto Maestro</h4>
                        <ul>
                            <li><strong>Dashboard Realtime:</strong> Actualización automática de precios usando Async/Await.</li>
                            <li><strong>Live Search:</strong> Filtrado dinámico con Debounce para no saturar la API.</li>
                            <li><strong>State Management:</strong> Persistencia de favoritos con LocalStorage.</li>
                        </ul>
                    </div>

                    <p>Tu código debe ser capaz de manejar errores de red (Retry Strategy) y mostrar Skeleton UIs mientras los datos llegan desde el oráculo.</p>
                `,
            "deliverables": [
                "Crypto Dashboard Realtime (SPA completa con Fetch, Async/Await y LocalStorage)",
                "Motor de Búsqueda Reactivo (Implementación de Debounce y transiciones WAAPI suaves)",
                "Informe Técnico (Documento PDF justificando la arquitectura y manejo de errores implementado)"
            ]
        }
    ]
};
