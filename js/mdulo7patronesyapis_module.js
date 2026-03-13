// Módulo 7: Patrones y APIs Modernas - Ultra-Depth Engineering Edition
export const mdulo7patronesyapisModule = {
    "category": "Módulo 7: Patrones y APIs",
    "title": "Módulo 7: Patrones y APIs Modernas",
    "levels": [
        {
            "id": "js_patterns_senior",
            "shortTitle": "Design Patterns Pro",
            "title": "Arquitectura de Software: Design Patterns Senior",
            "content": `
                <div class="quick-start-card">
                    <h5>⚡ Quick-Start: Design Patterns</h5>
                    <p>Los patrones no son reglas, son <strong>planos arquitectónicos</strong>. Singleton asegura una instancia, Factory desacopla la creación, y Strategy permite intercambiar algoritmos en tiempo de ejecución.</p>
                </div>

                <div class="analogy-box">
                    <p><strong>🧩 Analogía:</strong> Imagina una orquesta. El <strong>Director</strong> es un <strong>Singleton</strong> (solo hay uno). Los <strong>Instrumentos</strong> se crean en una <strong>Factory</strong> (tú pides uno, no te importa cómo se fabrica). Las <strong>Partituras</strong> son <strong>Strategies</strong> (puedes cambiar de Mozart a Beethoven sin cambiar a los músicos).</p>
                </div>

                <h3>1. Creational: Singleton & Proxy Pattern</h3>
                <p>En JS moderno, el patrón Singleton se prefiere implementar vía <strong>Módulos ES</strong> o mediante un <strong>Proxy</strong> que intercepte el constructor.</p>
                <div class="technical-deep-dive">
                    <h6>Anatomía de un Singleton con Proxy o Freeze:</h6>
                    <pre><code>const ConfigManager = (function() {
    let instance;
    function createInstance() { return Object.freeze({ api: "https://api.v1", timeout: 5000 }); }
    return {
        getInstance() {
            if (!instance) instance = createInstance();
            return instance;
        }
    };
})();</code></pre>
                </div>

                <h3>2. Behavioral: Strategy & Observer (PubSub)</h3>
                <p>El patrón <strong>Strategy</strong> es vital para evitar el "Hell de condicionales" (if/else masivos). Encapsula cada algoritmo en una clase/objeto independiente.</p>

                <div class="gotcha-box">
                    <h5>⚠️ El "Singleton Anti-pattern"</h5>
                    <p>No uses Singleton para todo. Dificulta los tests unitarios al crear un estado global oculto. Úsalo solo cuando la unicidad sea una restricción física del sistema (ej: Conexión a DB o WebSocket Central).</p>
                </div>
            `,
            "guidedExercise": `
                <h4>Reto: Refactorización a Strategy</h4>
                <ol>
                    <li>Crea un objeto <code>PaymentStrategies</code> con métodos 'credit', 'paypal' y 'crypto'.</li>
                    <li>Crea una función <code>processPayment(type, amount)</code> que use el objeto anterior en lugar de un switch.</li>
                </ol>
            `,
            "deliverables": [
                "Implementación de un Singleton inmutable.",
                "Refactorización de lógica condicional a patrón Strategy."
            ]
        },
        {
            "id": "js_web_components_pro",
            "shortTitle": "Custom Elements & Shadow",
            "title": "Web Components: Encapsulación de Nivel Framework",
            "content": `
                <div class="quick-start-card">
                    <h5>⚡ Shadow DOM & Encapsulation</h5>
                    <p>Construye tus propios elementos HTML (<code>&lt;my-button&gt;</code>) con aislamiento total de CSS y lógica modular nativa.</p>
                </div>

                <h3>Shadow DOM: Aislamiento Físico</h3>
                <p>El Shadow DOM crea un sub-árbol DOM que no es accesible desde el documento principal mediante selectores normales, evitando el <strong>CSS leakage</strong>.</p>
                
                <div class="technical-table">
                    <h6>Shadow Root Modes:</h6>
                    <ul>
                        <li><strong>Open:</strong> <code>element.shadowRoot</code> devuelve el árbol (Normal).</li>
                        <li><strong>Closed:</strong> El árbol queda oculto e inaccesible desde JS externo (Seguridad máxima).</li>
                    </ul>
                </div>

                <pre><code>class CustomAlert extends HTMLElement {
    constructor() {
        super();
        const shadow = this.attachShadow({ mode: 'open' });
        shadow.innerHTML = \`
            &lt;style&gt;
                :host { display: block; padding: 1rem; border: 1px solid var(--accent); }
                ::slotted(h1) { color: cyan; } /* Estiliza el contenido inyectado */
            &lt;/style&gt;
            &lt;div class="container"&gt;
                &lt;slot name="title"&gt;&lt;/slot&gt;
                &lt;slot&gt;&lt;/slot&gt;
            &lt;/div&gt;
        \`;
    }
}
customElements.define('custom-alert', CustomAlert);</code></pre>

                <div class="tip-box">
                    <h5>💡 CSS Variables & Parts</h5>
                    <p>Usa <code>::part()</code> y Variables CSS para permitir que los usuarios de tu componente lo estilicen de forma controlada sin romper la encapsulación.</p>
                </div>
            `,
            "deliverables": [
                "Creación de un Web Component con Shadow DOM cerrado.",
                "Uso avanzado de Slots nombrados y composición de componentes."
            ]
        },
        {
            "id": "js_web_workers_multi",
            "shortTitle": "Web Workers & Sync",
            "title": "Multi-threading: Paralelismo Real con Web Workers",
            "content": `
                <div class="quick-start-card">
                    <h5>⚡ Off-main-thread Execution</h5>
                    <p>Mueve el procesamiento pesado (IA, cálculos, filtros de imagen) a un hilo separado para mantener la UI a 60 FPS constantes.</p>
                </div>

                <div class="analogy-box">
                    <p><strong>👨‍🍳 Analogía:</strong> El hilo principal es el <strong>Mesero</strong> (atiende clientes/UI). Si el mesero se mete a la cocina a cocinar (hacer cálculos pesados), nadie atiende la mesa. Los <strong>Web Workers</strong> son los <strong>Cocineros</strong>; el mesero les pasa un pedido y ellos avisan cuando el plato está listo.</p>
                </div>

                <h3>SharedBufferArray & OffscreenCanvas</h3>
                <p>El paralelismo en JS no es "magia". Se basa en el paso de mensajes (<code>postMessage</code>) o en memoria compartida avanzada.</p>
                
                <div class="technical-deep-dive">
                    <h6>Workflow de un Worker:</h6>
                    <ol>
                        <li><strong>Hilo Principal:</strong> <code>const worker = new Worker('processor.js');</code></li>
                        <li><strong>Hilo Principal:</strong> <code>worker.postMessage(data);</code></li>
                        <li><strong>Worker:</strong> Recibe mediante <code>onmessage</code>, procesa y responde.</li>
                        <li><strong>OffscreenCanvas:</strong> Permite que un Worker dibuje en un canvas sin tocar el hilo principal.</li>
                    </ol>
                </div>

                <div class="gotcha-box">
                    <h5>⚠️ Restricciones del Worker</h5>
                    <p>Los Workers NO tienen acceso al DOM, <code>window</code> o <code>document</code>. Son "puro motor". Solo pueden comunicarse con el exterior mediante mensajes.</p>
                </div>
            `,
            "deliverables": [
                "Implementación de un Worker para procesar un loop de 100M operaciones.",
                "Manejo de estados de carga evitando el congelamiento de la UI."
            ]
        },
        {
            "id": "js_websockets_realtime",
            "shortTitle": "WebSockets & Streams",
            "title": "Comunicación Real-Time: WebSockets v2",
            "content": `
                <div class="quick-start-card">
                    <h5>⚡ Bidirectional Low Latency</h5>
                    <p>Olvida el polling. WebSockets permite que el servidor envíe datos al cliente en tiempo real con una única conexión persistente.</p>
                </div>

                <h3>Protocolo WS: El apretón de manos</h3>
                <p>WS comienza como un HTTP Upgrade. Una vez establecido, el overhead de las cabeceras desaparece, enviando datos binarios o texto crudo instantáneamente.</p>

                <pre><code>const socket = new WebSocket('wss://api.glassos.com');
socket.onopen = () => console.log('Link Established ⚡');
socket.onmessage = (event) => {
    const data = JSON.parse(event.data);
    updateUI(data);
};</code></pre>

                <div class="technical-deep-dive">
                    <h6>Binary Streams & Typed Arrays:</h6>
                    <p>Para máximo rendimiento (ej: audio o video), envía <code>ArrayBuffer</code> o <code>Blob</code> en lugar de JSON para evitar el coste de serialización.</p>
                </div>
            `,
            "deliverables": [
                "Creación de un cliente WebSocket con reconexión automática.",
                "Implementación de un sistema de notificaciones push en tiempo real."
            ]
        },
        {
            "id": "js_indexeddb_storage",
            "shortTitle": "IndexedDB Masterclass",
            "title": "Client-Side DB: Almacenamiento Estructurado masivo",
            "content": `
                <div class="quick-start-card">
                    <h5>⚡ NoSQL in the Browser</h5>
                    <p>Guarda gigabytes de datos, archivos e índices. IndexedDB es la base de las aplicaciones Offline-First profesionales.</p>
                </div>

                <h3>Transacciones e Índices</h3>
                <p>A diferencia de LocalStorage (síncrono y de 5MB), IndexedDB es <strong>asíncrono, transaccional</strong> y admite búsquedas por índices complejos.</p>

                <div class="technical-table">
                    <h6>Estructura de IndexedDB:</h6>
                    <ul>
                        <li><strong>Object Store:</strong> Equivalente a una tabla SQL o colección NoSQL.</li>
                        <li><strong>Transaction:</strong> Asegura la integridad; si falla un paso, todo se revierte.</li>
                        <li><strong>Cursor:</strong> Para iterar sobre millones de registros sin saturar la RAM.</li>
                    </ul>
                </div>

                <div class="analogy-box">
                    <p><strong>📚 Analogía:</strong> LocalStorage es una <strong>Post-it</strong> (rápida pero pequeña). IndexedDB es una <strong>Biblioteca entera</strong> con catálogo y bibliotecarios (transacciones) que gestionan el acceso masivo.</p>
                </div>
            `,
            "deliverables": [
                "Esquema de base de datos local con múltiples Object Stores.",
                "Estrategia de persistencia Offline con sincronización diferida."
            ]
        },
        {
            "id": "js_advanced_fetch_orchestration",
            "shortTitle": "Fetch & AbortController",
            "title": "Orquestación de Red: Fetch Avanzado y Cancelación",
            "content": `
                <div class="quick-start-card">
                    <h5>⚡ Network Orchestration</h5>
                    <p>Control de timeouts, cancelación de peticiones fantasmales y manejo de streams de lectura.</p>
                </div>

                <h3>AbortController: El Killer de Peticiones</h3>
                <p>Evita el desperdicio de ancho de banda cancelando peticiones si el usuario cambia de página o realiza una búsqueda nueva (“Race conditions”).</p>
                
                <pre><code>const controller = new AbortController();
fetch('/api/heavy-data', { signal: controller.signal });

// Si el usuario cierra el modal...
controller.abort(); // La petición se detiene físicamente 🛑</code></pre>

                <div class="technical-deep-dive">
                    <h6>Streams API y Bloqueo por Fragmentos:</h6>
                    <p>Lee la respuesta del servidor bit a bit (Streaming) en lugar de esperar a que llegue el JSON completo para empezar a mostrar datos en pantalla.</p>
                </div>
            `,
            "deliverables": [
                "Manejo de Timeouts robustos usando AbortSignal.timeout().",
                "Patrón 'Debounce + Request Cancel' para buscadores asíncronos."
            ]
        },
        {
            "id": "js_native_observers",
            "shortTitle": "Native Observers (Pro)",
            "title": "Reactividad Nativa: Intersection & Resize Observers",
            "content": `
                <div class="quick-start-card">
                    <h5>⚡ Performance-First UI</h5>
                    <p>Detecta cambios en el DOM y visibilidad sin usar eventos <code>scroll</code> o <code>resize</code> que matan la CPU.</p>
                </div>

                <h3>1. Intersection Observer (Lazy Everything)</h3>
                <p>Ideal para disparar animaciones cuando un elemento entra en pantalla o para un <strong>Infinite Scroll</strong> eficiente.</p>

                <h3>2. Mutation Observer</h3>
                <p>Vigila cambios en atributos o hijos de un elemento. Útil para bibliotecas de UI que necesitan reaccionar a cambios externos en sus componentes.</p>

                <div class="gotcha-box">
                    <h5>⚠️ Memory Leaks con Observers</h5>
                    <p>¡IMPORTANTE! Siempre llama a <code>observer.disconnect()</code> cuando el elemento sea eliminado de la pantalla para evitar acumular observadores en memoria.</p>
                </div>
            `,
            "deliverables": [
                "Implementación de Lazy Loading de imágenes nativo.",
                "Componente reactivo a cambios de tamaño (Responive local) vía ResizeObserver."
            ]
        },
        {
            "id": "js_clean_architecture_solid",
            "shortTitle": "SOLID & Clean Architecture",
            "title": "Arquitectura Senior: SOLID, DI e Inyección de Dependencias",
            "content": `
                <div class="quick-start-card">
                    <h5>⚡ Engineering Excellence</h5>
                    <p>Escribe código que dure décadas. Desacopla tu lógica de negocio de la UI y del framework.</p>
                </div>

                <h3>Capa de Repositorio y Servicio</h3>
                <p>Tu componente de UI nunca debería llamar a <code>fetch</code> directamente. Debería usar un <strong>Servicio</strong>, que a su vez usa un <strong>Repositorio</strong>.</p>
                
                <div class="technical-table">
                    <h6>SOLID aplicado a JS:</h6>
                    <ul>
                        <li><strong>S:</strong> Una función/clase hace UNA sola cosa.</li>
                        <li><strong>O:</strong> Extensible sin modificar el código original.</li>
                        <li><strong>L:</strong> Las subclases no deben romper el contrato.</li>
                        <li><strong>I:</strong> No obligues a implementar métodos que no se usan.</li>
                        <li><strong>D:</strong> Depende de abstracciones, no de concreciones (Dependency Injection).</li>
                    </ul>
                </div>

                <div class="analogy-box">
                    <p><strong>🔌 Analogía:</strong> La inyección de dependencias es como un <strong>Enchufe</strong>. Tu app es el enchufe de pared. El televisor no depende de la red eléctrica directamente, sino de que le "inyectes" energía a través del cable. Puedes cambiar de compañía eléctrica sin cambiar de televisor.</p>
                </div>
            `,
            "deliverables": [
                "Estructura modular con Inyección de Dependencias manual.",
                "Desacoplamiento total de la lógica de negocio (Servicios) del DOM."
            ]
        },
        {
            "id": "js_final_dashboard_project",
            "shortTitle": "Real-time Dashboard",
            "title": "🚀 Proyecto Final: Real-time Cloud Dashboard",
            "content": `
                <div class="theory-section glass-card">
                    <h3>Integración Total de Arquitectura</h3>
                    <p>Tu reto final es construir un centro de control que use WebWorkers para cálculos, IndexedDB para cache, y Patrones Strategy para el filtrado de datos.</p>
                    
                    <div class="architecture-specs grid-2">
                        <div class="spec-box">
                            <h5>📊 Capa de Datos</h5>
                            <ul>
                                <li><strong>Repository Pattern:</strong> Abstracción sobre IndexedDB.</li>
                                <li><strong>WebSocket Stream:</strong> Datos en vivo (simulados).</li>
                                <li><strong>Clean Code:</strong> Lógica 100% aislada.</li>
                            </ul>
                        </div>
                        <div class="spec-box">
                            <h5>🎨 Capa de UI</h5>
                            <ul>
                                <li><strong>Web Components:</strong> Widgets modulares.</li>
                                <li><strong>Observers:</strong> Reactividad nativa.</li>
                                <li><strong>Strategy:</strong> Temas y Layouts dinámicos.</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div id="dashboard-game-container"></div>
            `,
            "initScript": (GamesEngine) => {
                GamesEngine.initContainer();
                const gameContent = document.getElementById('game-content');
                gameContent.innerHTML = `
                    <style>
                        .dashboard-container { display: grid; grid-template-columns: 200px 1fr; gap: 15px; background: rgba(0,0,0,0.4); border-radius: 15px; padding: 15px; height: 350px; }
                        .side-nav { border-right: 1px solid rgba(255,255,255,0.1); display: flex; flex-direction: column; gap: 8px; }
                        .nav-btn { padding: 8px; font-size: 11px; background: rgba(255,255,255,0.05); color: #888; border: none; cursor: pointer; text-align: left; transition: 0.3s; }
                        .nav-btn.active { background: var(--accent-primary); color: white; border-left: 3px solid cyan; }
                        .main-monitor { position: relative; overflow: hidden; display: flex; flex-direction: column; }
                        .data-line { height: 2px; background: cyan; box-shadow: 0 0 10px cyan; position: absolute; transition: 0.5s; width: 0; }
                        .log-area { font-family: monospace; font-size: 10px; color: #0f0; margin-top: auto; padding: 10px; background: black; border-radius: 5px; height: 80px; overflow-y: hidden; }
                        .alert-node { display: inline-block; padding: 2px 6px; background: red; color: white; border-radius: 4px; font-size: 9px; margin-right: 5px; animation: pulse 1s infinite; }
                        @keyframes pulse { 0% { opacity: 1; } 50% { opacity: 0.5; } 100% { opacity: 1; } }
                    </style>
                    <div class="dashboard-container">
                        <div class="side-nav">
                            <div class="text-xs text-secondary mb-3">CLEAN MODULES</div>
                            <button class="nav-btn active" id="btn-ws">WebSockets (Stream)</button>
                            <button class="nav-btn" id="btn-worker">Worker (Calculus)</button>
                            <button class="nav-btn" id="btn-db">Persistence (DB)</button>
                            <div class="mt-auto">
                                <div class="text-xs text-secondary mt-1">Latency: 12ms</div>
                            </div>
                        </div>
                        <div class="main-monitor">
                            <div class="d-flex justify-content-between align-items-center mb-3">
                                <h6 class="m-0 text-white">Cloud Controller Core</h6>
                                <div id="status-tag" class="text-xs px-2 py-1 rounded bg-success bg-opacity-20 text-success">STABLE</div>
                            </div>
                            <div id="monitor-view" style="height: 150px; border: 1px dashed rgba(255,255,255,0.1); border-radius: 8px; display: flex; align-items: center; justify-content: center;">
                                <div id="center-output" class="text-center">
                                    <div class="spinner-border text-info spinner-border-sm" role="status"></div>
                                    <div class="text-xs mt-2 opacity-50">Sincronización inicial...</div>
                                </div>
                            </div>
                            <div class="log-area" id="terminal-logs">
                                [SYS] Initializing Architecture...<br>
                                [SYS] Singleton: Config Loaded.<br>
                                [SYS] WebSocket: Handshake successful.<br>
                            </div>
                        </div>
                    </div>
                `;

                const logs = document.getElementById('terminal-logs');
                const output = document.getElementById('center-output');
                const status = document.getElementById('status-tag');
                
                const addLog = (msg) => {
                    logs.innerHTML += "> " + msg + "<br>";
                    logs.scrollTop = logs.scrollHeight;
                };

                const buttons = ['btn-ws', 'btn-worker', 'btn-db'];
                buttons.forEach(id => {
                    document.getElementById(id).onclick = () => {
                        buttons.forEach(b => document.getElementById(b).classList.remove('active'));
                        document.getElementById(id).classList.add('active');
                        handleAction(id);
                    };
                });

                function handleAction(type) {
                    output.innerHTML = '<div class="spinner-border text-info spinner-border-sm"></div>';
                    setTimeout(() => {
                        if (type === 'btn-ws') {
                            output.innerHTML = '<p class="text-success blink">⚡ STREAMING DATOS LIVE</p>';
                            addLog("[WS] Nuevo paquete recibido: 0x4f2");
                            GamesEngine.addPoints(50);
                        } else if (type === 'btn-worker') {
                            output.innerHTML = '<p class="text-info">🧵 WORKER: Cálculo Completo</p>';
                            addLog("[WK] Paralelismo completado. 0 FPS drop.");
                            GamesEngine.addPoints(100);
                        } else {
                            output.innerHTML = '<p class="text-warning">💾 DB: Registro Persistente</p>';
                            addLog("[DB] Transacción commit @ 18:59:00");
                            GamesEngine.addPoints(75);
                        }
                    }, 500);
                }

                setInterval(() => {
                    if (Math.random() < 0.3) {
                        status.className = "text-xs px-2 py-1 rounded bg-danger bg-opacity-20 text-danger";
                        status.textContent = "ATTACK DETECTED";
                        addLog("<span class='alert-node'>FAIL</span> Firewall Breach Attempted.");
                        setTimeout(() => {
                            status.className = "text-xs px-2 py-1 rounded bg-success bg-opacity-20 text-success";
                            status.textContent = "STABLE";
                        }, 2000);
                    }
                }, 4000);
            },
            "deliverables": [
                "Arquitectura modular integrada en el Dashboard.",
                "Gestión de flujos asíncronos paralelos."
            ]
        }
    ]
};
