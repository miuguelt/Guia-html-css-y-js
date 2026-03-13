export const mdulo6jsunderthehoodModule = {
    category: "Módulo 6: JS Under The Hood",
    title: "Módulo 6: JavaScript Under The Hood 🧠⚙️",
    description: "Masterclass de Ingeniería: El funcionamiento interno de los motores de JavaScript, gestión de memoria y el Event Loop.",
    levels: [
        {
            id: "js_expert_v8",
            shortTitle: "V8 Engine Masterclass",
            title: "🚀 El Motor V8: Ignition, TurboFan y Desoptimización",
            content: `
                <div class="theory-section glass-card spotlight-target">
                    <h3>¿Cómo se convierte el texto en electricidad?</h3>
                    
                    <div class="quick-start-card glass-panel mb-4">
                        <h5>🚀 V8 en 10 segundos</h5>
                        <ul>
                            <li><strong>JIT (Just-In-Time):</strong> Compilación híbrida en tiempo de ejecución.</li>
                            <li><strong>AST:</strong> El código se convierte en un árbol lógico antes de ser procesado.</li>
                            <li><strong>Ignition:</strong> Genera Bytecode (instrucciones para una máquina virtual).</li>
                            <li><strong>TurboFan:</strong> Genera Código Máquina (instrucciones para el procesador real).</li>
                        </ul>
                    </div>

                    <p>V8 (motor de Chrome y Node.js) es una obra maestra de la ingeniería. No solo lee código; lo analiza semánticamente mediante un <strong>Parser</strong> para crear un <strong>AST (Abstract Syntax Tree)</strong>.</p>
                    
                    <div class="analogy-box glass-panel mb-4">
                        <span class="icon">🏎️</span>
                        <strong>Analogía:</strong> El AST es como el plano de una casa. Ignition es el capataz que lee el plano y da instrucciones básicas. TurboFan es el robot industrial que, una vez que sabe qué habitaciones se usan más, construye muros reforzados a medida para máxima velocidad.
                    </div>

                    <div class="info-grid grid-2">
                        <div class="info-box border-accent">
                            <h5>🔍 Hidden Classes (Shapes)</h5>
                            <p>V8 crea "esquemas" internos para tus objetos. Si añades propiedades en órdenes diferentes, creas múltiples clases ocultas, duplicando el consumo de memoria y rompiendo el <strong>Inline Cache</strong>.</p>
                        </div>
                        <div class="info-box border-accent">
                            <h5>⚡ Inline Caching (IC)</h5>
                            <p>V8 guarda la ubicación física de una propiedad en memoria. Si el objeto tiene la misma "forma", el procesador salta directamente al dato sin buscarlo en el mapa del objeto.</p>
                        </div>
                    </div>

                    <div class="technical-details glass-panel mt-3">
                        <h5>⚠️ El Fenómeno del Bailout (Desoptimización)</h5>
                        <p>Cuando TurboFan asume que una función siempre recibe números (Especulación) y de repente recibe un objeto, el código optimizado se descarta. El motor debe "frenar" y volver a Ignition.</p>
                        <div class="badge badge-error">Estrategia Master: Usa tipos consistentes para que el compilador nunca dude de ti.</div>
                    </div>

                    <div class="gotchas-section mt-3">
                        <h5>🚫 Gotchas de Rendimiento</h5>
                        <ul>
                            <li><strong>Delete:</strong> Usar <code>delete obj.prop</code> transforma el objeto en un dicionario lento (Hash Mode).</li>
                            <li><strong>Classes vs Object Literals:</strong> Las clases son más fáciles de optimizar porque fuerzan una estructura fija desde el inicio.</li>
                        </ul>
                    </div>
                </div>
            `,
            initialCode: `function createUser(id, name) {
  const user = {};
  user.id = id;
  user.name = name;
  return user;
}`,
            solution: `class User {
  constructor(id, name) {
    this.id = id;
    this.name = name;
  }
}
const user1 = new User(1, 'Alice');`,
            check: (code) => code.includes('class') && code.includes('constructor')
        },
        {
            id: "js_memory_architecture",
            shortTitle: "Arquitectura de Memoria",
            title: "🧠 Anatomía de la Memoria: Stack vs Heap",
            content: `
                <div class="theory-section glass-card">
                    <h3>¿Dónde vive realmente mi variable?</h3>
                    
                    <div class="quick-start-card glass-panel mb-4">
                        <h5>🚀 Memoria en 10 segundos</h5>
                        <ul>
                            <li><strong>Stack:</strong> Rápido, pequeño, estático (Primitivos).</li>
                            <li><strong>Heap:</strong> Grande, desordenado, dinámico (Objetos/Arrays).</li>
                            <li><strong>Pointer Tagging:</strong> Cómo V8 distingue números de punteros sin gastar bits extra.</li>
                        </ul>
                    </div>

                    <div class="analogy-box glass-panel mb-4">
                        <span class="icon">📚</span>
                        <strong>Analogía:</strong> El Stack es tu escritorio con cajones etiquetados (espacio fijo). El Heap es el archivador gigante. El <strong>Pointer Tagging</strong> es como si las notas en tu escritorio tuvieran un color: Rojo si es un número real, Azul si es una dirección de memoria para ir al archivador.
                    </div>

                    <div class="info-grid grid-2 mt-3">
                        <div class="info-box border-primary">
                            <h5>⚙️ The Stack (Pila de Llamadas)</h5>
                            <p>Cada vez que llamas a una función, se añade un <strong>Stack Frame</strong>. Contiene: Las variables locales, los argumentos y la <strong>dirección de retorno</strong> (a dónde ir cuando termine la función).</p>
                        </div>
                        <div class="info-box border-secondary">
                            <h5>🌳 The Heap (Segmentación)</h5>
                            <p>V8 divide el Heap en: <strong>New Space</strong> (objetos jóvenes, limpieza ultra-rápida) y <strong>Old Space</strong> (objetos que han sobrevivido y se consideran estables).</p>
                        </div>
                    </div>

                    <div class="technical-table mt-4">
                        <h5>📊 SMI vs HeapObject</h5>
                        <p>V8 usa una técnica llamada <strong>Tagged Pointers</strong>. Los números pequeños (SMI) terminan en un bit <code>0</code>, mientras que las direcciones de memoria terminan en <code>1</code>. Esto ahorra millones de operaciones de verificación al procesador.</p>
                    </div>

                    <div class="gotchas-section mt-3">
                        <h5>🚫 Stack Overflow y Recursión</h5>
                        <p>Cada Stack Frame consume memoria física. Si anidas demasiadas llamadas, te quedas sin espacio. Solución: <strong>Tail Call Optimization</strong> (aunque JS solo lo soporta parcialmente en modo estricto).</p>
                    </div>
                </div>
            `
        },
        {
            id: "js_execution_lifecycle",
            shortTitle: "Ciclo de Ejecución",
            title: "🏗️ GEC, FEC y el Misterio del Hoisting",
            content: `
                <div class="theory-section glass-card">
                    <h3>Fases del Ciclo de Vida</h3>
                    
                    <div class="quick-start-card glass-panel mb-4">
                        <h5>🚀 Ejecución en 10 segundos</h5>
                        <ul>
                            <li><strong>Lexical Environment:</strong> El mapa de variables y su ámbito padre.</li>
                            <li><strong>Variable Environment:</strong> Donde viven inicialmente las declaraciones con 'var'.</li>
                            <li><strong>Creation Phase:</strong> El motor "escanea" y reserva memoria (Hoisting).</li>
                        </ul>
                    </div>

                    <div class="analogy-box glass-panel mb-4">
                        <span class="icon">🎭</span>
                        <strong>Analogía:</strong> Imagina una orquesta. En la fase de creación, cada músico se sienta y revisa su partitura (Lexical Env). En la fase de ejecución, el director (Event Loop) da la señal y todos empiezan a tocar sus instrumentos sincronizadamente.
                    </div>

                    <div class="pipeline-master">
                        <h5>🔄 Hoisting Profundo y TDZ</h5>
                        <p>El <strong>Temporal Dead Zone (TDZ)</strong> no es un error, es una protección de seguridad. El motor sabe que <code>let x</code> existe, pero prohíbe su acceso hasta que el código llegue físicamente a la línea de inicialización.</p>
                        <ul>
                            <li><strong>Global Execution Context (GEC):</strong> Se crea al cargar el script.</li>
                            <li><strong>Function Execution Context (FEC):</strong> Se crea cada vez que se invoca la función.</li>
                        </ul>
                    </div>

                    <div class="gotchas-section mt-3">
                        <h5>🚫 Shadowing de Variables</h5>
                        <p>Ocurre cuando defines una variable con el mismo nombre en un ámbito interno. La variable interna "oscurece" a la externa, impidiendo el acceso a menos que uses punteros globales.</p>
                    </div>
                </div>
            `
        },
        {
            id: "js_scope_closures",
            shortTitle: "Scope & Closures",
            title: "🔒 Scope Chain y Closures de Elite",
            content: `
                <div class="theory-section glass-card">
                    <h3>Encapsulación por Definición</h3>
                    
                    <div class="quick-start-card glass-panel mb-4">
                        <h5>🚀 Closures en 10 segundos</h5>
                        <ul>
                            <li><strong>Scope Chain:</strong> La escalera para buscar variables hacia arriba.</li>
                            <li><strong>Closure:</strong> Una función que "secuestra" variables y las mueve del Stack al Heap.</li>
                            <li><strong>Escaping Variables:</strong> Variables que sobreviven al ciclo de vida de su función original.</li>
                        </ul>
                    </div>

                    <div class="analogy-box glass-panel mb-4">
                        <span class="icon">🎒</span>
                        <strong>Analogía:</strong> Un Closure es como una caja negra que una función lleva consigo. Dentro tiene una copia del entorno donde nació. No importa si la función viaja a otro archivo o contexto, siempre tiene su caja con los datos originales.
                    </div>

                    <div class="technical-breakdown glass-panel">
                        <h5>⚙️ El Lado Oscuro: Heap Persistence</h5>
                        <p>Normalmente, al terminar una función, su espacio en el Stack se limpia. Pero si hay un closure, V8 detecta que una variable "se escapa" y la mueve automáticamente al <strong>Heap</strong> para que viva para siempre.</p>
                        <pre><code>function factory() {
  let contador = 0; // Se moverá al Heap si se retorna la función interna
  return () => contador++; 
}</code></pre>
                    </div>

                    <div class="gotchas-section mt-3">
                        <h5>🚫 Memory Footprint</h5>
                        <p><strong>Gotcha:</strong> Los closures excesivos pueden causar que la memoria RAM de tu app no baje nunca. Si el closure referencia un objeto enorme (ej: una imagen), ese objeto nunca se borrará mientras la función interna sea accesible.</p>
                    </div>
                </div>
            `,
            initialCode: `function counter() {
  let count = 0;
  // Implementa el closure aquí
}`,
            solution: `function counter() {
  let count = 0;
  return () => ++count;
}
const increment = counter();`,
            check: (code) => code.includes('return') && code.includes('++')
        },
        {
            id: "js_this_master",
            shortTitle: "The 'this' Keyword",
            title: "🎯 Dominando 'this' y los 4 Bindings",
            content: `
                <div class="theory-section glass-card">
                    <h3>¿Quién soy yo? (Dinámico vs Léxico)</h3>
                    
                    <div class="quick-start-card glass-panel mb-4">
                        <h5>🚀 This en 10 segundos</h5>
                        <ul>
                            <li><strong>Algoritmo de 'new':</strong> Crea el objeto -> Bindea this -> Ejecuta -> Retorna.</li>
                            <li><strong>Implicit:</strong> El dueño del método.</li>
                            <li><strong>Explicit:</strong> Forzar el contexto con .call/.apply/.bind.</li>
                            <li><strong>Lexical:</strong> Arrow functions (heredan del padre).</li>
                        </ul>
                    </div>

                    <div class="analogy-box glass-panel mb-4">
                        <span class="icon">🎤</span>
                        <strong>Analogía:</strong> <code>this</code> es como la gorra del capitán. Quien la tenga puesta en ese momento es el capitán del barco. Pero con las <strong>Arrow Functions</strong>, es como heredar la gorra de tu familia: no importa quién te llame, tú sigues representando a tu linaje.
                    </div>

                    <div class="info-grid grid-2">
                        <div class="info-box border-warning">
                            <h5>⚙️ Los 4 pasos de 'new'</h5>
                            <ol>
                                <li>Se crea un objeto vacío {} literal.</li>
                                <li>El prototipo se linkea (<code>__proto__</code>).</li>
                                <li><code>this</code> apunta al nuevo objeto.</li>
                                <li>Se retorna el objeto (a menos que retornes otro explícitamente).</li>
                            </ol>
                        </div>
                        <div class="info-box border-warning">
                            <h5>🔗 El Truco de .bind()</h5>
                            <p>A diferencia de call/apply, <code>bind</code> no ejecuta la función. Crea una nueva función con el <code>this</code> "congelado" para siempre. Útil para handlers de eventos en React/Vanilla.</p>
                        </div>
                    </div>

                    <div class="gotchas-section mt-3">
                        <h5>🚫 El Error del Callback Síncrono</h5>
                        <p><strong>Gotcha:</strong> <code>arr.forEach(function() { ... })</code> cambia el <code>this</code> al contexto global o undefined. Usa arrow functions para mantener la coherencia del objeto padre.</p>
                    </div>
                </div>
            `
        },
        {
            id: "js_event_loop_pro",
            shortTitle: "Event Loop Pro",
            title: "⏳ El Corazón del Asincronismo: Event Loop",
            content: `
                <div class="theory-section glass-card">
                    <h3>Monohilo pero Hiperactivo</h3>
                    
                    <div class="quick-start-card glass-panel mb-4">
                        <h5>🚀 Loop en 10 segundos</h5>
                        <ul>
                            <li><strong>Microtasks Checkpoint:</strong> El momento exacto donde se vacía la cola de promesas.</li>
                            <li><strong>Render Queue:</strong> JS intenta pintar a 60 FPS (cada 16.6ms).</li>
                            <li><strong>Starvation:</strong> Cuando demasiadas promesas impiden que la UI se pinte.</li>
                        </ul>
                    </div>

                    <div class="analogy-box glass-panel mb-4">
                        <span class="icon">🎡</span>
                        <strong>Analogía:</strong> El Event Loop es como un carrusel. Las Macrotasks son los niños esperando fila. Las Microtasks (Promesas) son niños que tienen un ticket de "Acceso Prioritario". El problema es que si llegan infinitos VIP, el carrusel nunca deja subir a los niños de la fila normal (Macrotasks).
                    </div>

                    <div class="pipeline-master">
                        <h5>🔄 Anatomía de una Intervención</h5>
                        <ol>
                            <li>Ejecutar el Call Stack hasta que esté vacío.</li>
                            <li><strong>Microtask Checkpoint:</strong> Vaciar la cola de promesas. Si una promesa genera otra, SE EJECUTA EN ESTE MISMO CICLO.</li>
                            <li><strong>Rendimiento Crítico:</strong> Si este paso tarda >16ms, el usuario verá "Lag".</li>
                            <li>Ejecutar UNA sola Macrotask (setTimeout/Event).</li>
                        </ol>
                    </div>

                    <div class="gotchas-section mt-3">
                        <h5>🚫 Microtask Starvation</h5>
                        <p><strong>Gotcha:</strong> Una promesa que se llama a sí misma infinitamente (recursividad asíncrona) bloqueará el renderizado para siempre, aunque no bloquee el hilo principal técnicamente (el stack se vacía, pero el checkpoint nunca termina).</p>
                    </div>
                </div>
            `,
            initialCode: `console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");`,
            solution: "// El orden será A, D, C, B",
            check: (code) => true
        },
        {
            id: "js_garbage_collection",
            shortTitle: "Garbage Collection",
            title: "♻️ Garbage Collection Generacional",
            content: `
                <div class="theory-section glass-card">
                    <h3>Limpieza Inteligente de V8</h3>
                    
                    <div class="quick-start-card glass-panel mb-4">
                        <h5>🚀 GC en 10 segundos</h5>
                        <ul>
                            <li><strong>Scavenge (Cheney's):</strong> Algoritmo ultra-rápido para objetos jóvenes.</li>
                            <li><strong>Mark-Compact:</strong> Desfragmentar la memoria en el Old Space.</li>
                            <li><strong>Write Barrier:</strong> Cómo el motor detecta que un objeto viejo ahora apunta a uno nuevo.</li>
                        </ul>
                    </div>

                    <div class="analogy-box glass-panel mb-4">
                        <span class="icon">🧹</span>
                        <strong>Analogía:</strong> El Garbage Collector es un seleccionador de futbol. El <strong>Scavenge</strong> es como las pruebas de juveniles: si no juegas bien (no tienes referencias), te vas a casa rápido. Si sobrevives 2 temporadas, te ascienden al <strong>Primer Equipo (Old Space)</strong> donde las revisiones son menos frecuentes pero más profundas.
                    </div>

                    <div class="technical-details glass-panel">
                        <h5>⚙️ Algoritmo de Marcado Incremental</h5>
                        <p>Para evitar pausas largas (Stop-the-world), V8 divide el trabajo de limpieza en miles de pequeñas tareas de 1ms que se entrelazan con tu código JS.</p>
                    </div>

                    <div class="gotchas-section mt-3">
                        <h5>🚫 Circular References</h5>
                        <p>Los motores modernos (Mark & Sweep) ya no tienen problemas con esto. El único problema real son los **Event Listeners** en elementos del DOM que ya no existen en el documento pero siguen vivos en tu memoria JS.</p>
                    </div>
                </div>
            `
        },
        {
            id: "js_performance_profiling",
            shortTitle: "Performance Profiling",
            title: "📈 Performance Profiling y Memory Leaks",
            content: `
                <div class="theory-section glass-card">
                    <h3>Detectives de Código Senior</h3>
                    
                    <div class="quick-start-card glass-panel mb-4">
                        <h5>🚀 Profiling en 10 segundos</h5>
                        <ul>
                            <li><strong>Flame Graph:</strong> Altura = Profundidad de llamadas; Ancho = Tiempo.</li>
                            <li><strong>Retainment Tree:</strong> Quién está "sujetando" a quién en memoria.</li>
                            <li><strong>Detached DOM Nodes:</strong> Fantasmas que consumen RAM pero no están en pantalla.</li>
                        </ul>
                    </div>

                    <div class="analogy-box glass-panel mb-4">
                        <span class="icon">🔍</span>
                        <strong>Analogía:</strong> Leer un Flame Graph es como leer un electrocardiograma de tu aplicación. Si ves una montaña muy "ancha", esa función está sufriendo taquicardia (bloqueando la CPU). Si ves picos constantes de memoria hacia arriba, tienes una hemorragia (fuga de memoria).
                    </div>

                    <div class="technical-table">
                        <h5>🚩 Guía de Análisis de Heap Snapshot</h5>
                        <ol>
                            <li>Toma una captura. Ejecuta la acción sospechosa. Toma otra captura.</li>
                            <li>Usa el filtro <strong>Comparison</strong> para ver qué objetos se crearon y no se borraron.</li>
                            <li>Busca nodos en color ROJO (Detached nodes) en el árbol de retenedores.</li>
                        </ol>
                    </div>
                </div>
            `
        },
        {
            id: "js_speedmaster_project",
            shortTitle: "V8 Speedmaster",
            title: "🚀 Proyecto Final: V8 Performance Tracker",
            content: `
                <div class="theory-section glass-card">
                    <h3>Integración de Ingeniería</h3>
                    <p>Tu reto final es crear una herramienta que monitoree el comportamiento del motor JS en tiempo real, detectando desgloses de performance.</p>
                    
                    <div class="architecture-specs grid-2">
                        <div class="spec-box">
                            <h5>💻 Engine Monitor v3.0</h5>
                            <ul>
                                <li><strong>Task Analysis:</strong> Telemetría de micro/macrotasks.</li>
                                <li><strong>Memory Guard:</strong> Alertas de Heap Pressure basadas en el GC.</li>
                                <li><strong>Context Inspector:</strong> Auditoría de bindings de objetos pesados.</li>
                            </ul>
                        </div>
                        <div class="spec-box">
                            <h5>🚀 Optimización Pro</h5>
                            <ul>
                                <li>Uso de <code>FinalizationRegistry</code> para detectar cuando el GC limpia un objeto.</li>
                                <li>Heurísticas de optimización de loops masivos.</li>
                                <li>Aislamiento de tareas pesadas en <code>Web Workers</code>.</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div id="v8-game-container"></div>
            `,
            initScript: (GamesEngine) => {
                GamesEngine.initContainer();
                const gameContent = document.getElementById('game-content');
                gameContent.innerHTML = `
                    <style>
                        #v8-board { height: 350px; background: #050505; border-radius: 12px; position: relative; overflow: hidden; }
                        .stack-container { position: absolute; left: 10px; bottom: 10px; width: 60px; height: 200px; border: 2px solid #00f2ff; border-radius: 8px; display: flex; flex-direction: column-reverse; padding: 5px; gap: 4px; background: rgba(0,242,255,0.05); }
                        .stack-frame { height: 20px; background: #00f2ff; border-radius: 4px; animation: popIn 0.3s cubic-bezier(0.18, 0.89, 0.32, 1.28); }
                        .v8-particle { position: absolute; width: 30px; height: 30px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: bold; border: 2px solid white; transition: transform 0.1s; }
                        .v8-particle:hover { transform: scale(1.2); }
                        @keyframes popIn { from { transform: scale(0); opacity: 0; } to { transform: scale(1); opacity: 1; } }
                    </style>
                    <div class="glass-panel p-3">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                            <h5 class="m-0 text-white">V8 Engine Simulator v3.0 (Master Edition)</h5>
                            <div id="heap-pressure" class="text-xs" style="color: #00f2ff; font-weight: bold;">Heap: 0MB</div>
                        </div>
                        <div id="v8-board">
                            <div class="stack-container" id="call-stack"></div>
                            <div id="particles-layer"></div>
                        </div>
                        <p class="text-xs mt-3 opacity-70">Limpia el <b>Call Stack</b> (FUNC) y evita los <b>Memory Leaks</b> (LEAK). ¡Presión master!</p>
                    </div>
                `;

                const board = document.getElementById('v8-board');
                const stack = document.getElementById('call-stack');
                const particlesLayer = document.getElementById('particles-layer');
                const heapDisplay = document.getElementById('heap-pressure');
                
                let callStackSize = 0;
                let heapMemory = 0;
                let gameActive = true;

                function createParticle() {
                    if (!gameActive) return;
                    const p = document.createElement('div');
                    const isLeak = Math.random() < 0.5; // Mayor dificultad
                    p.className = 'v8-particle';
                    p.style.left = (Math.random() * 80 + 10) + '%';
                    p.style.top = '-40px';
                    p.style.backgroundColor = isLeak ? '#ff3d00' : '#00f2ff';
                    p.style.borderColor = isLeak ? '#ffb300' : '#ffffff';
                    p.innerText = isLeak ? 'LEAK' : 'FUNC';
                    
                    let pos = -40;
                    const speed = 2.5 + Math.random() * 4;
                    
                    const move = setInterval(() => {
                        if (!gameActive) { clearInterval(move); return; }
                        pos += speed;
                        p.style.top = pos + 'px';
                        
                        if (pos > 350) {
                            clearInterval(move);
                            p.remove();
                            if (!isLeak) {
                                callStackSize++;
                                const frame = document.createElement('div');
                                frame.className = 'stack-frame';
                                stack.appendChild(frame);
                                if (callStackSize > 10) gameOver("STACK OVERFLOW (Engine Crashed) 🚨");
                            } else {
                                heapMemory += 80;
                                updateUI();
                                if (heapMemory >= 500) gameOver("OUT OF MEMORY (OOM) 💀");
                            }
                        }
                    }, 16);

                    p.onclick = () => {
                        clearInterval(move);
                        p.remove();
                        if (isLeak) {
                            GamesEngine.showLearningSnippet("Heap Memory", "Limpiar un LEAK evita que el Garbage Collector se sobrecargue y cause pausas en la UI.");
                            GamesEngine.addPoints(100);
                            heapMemory = Math.max(0, heapMemory - 40);
                        } else {
                            GamesEngine.showLearningSnippet("Call Stack", "Las funciones (FUNC) ocupan marcos en el Stack. Si superan el límite, el motor lanza un RangeError.");
                            GamesEngine.addPoints(30);
                            if (callStackSize > 0) {
                                callStackSize--;
                                stack.lastElementChild.remove();
                            }
                        }
                        updateUI();
                    };

                    particlesLayer.appendChild(p);
                    setTimeout(createParticle, 600); // Frecuencia aumentada
                }

                function updateUI() {
                    heapDisplay.innerText = "Heap: " + heapMemory + "MB";
                    heapDisplay.style.color = heapMemory > 350 ? '#ff3d00' : '#00f2ff';
                }

                function gameOver(reason) {
                    gameActive = false;
                    GamesEngine.stopTimer();
                    const summary = reason.includes("STACK") 
                        ? "Has saturado el Call Stack de V8 con demasiada profundidad de recursión."
                        : "Los objetos sin referencia (Leaks) han consumido todo el espacio disponible en el Heap.";
                    GamesEngine.showGameOver(reason, GamesEngine.state.currentScore, summary);
                }

                createParticle();
                GamesEngine.startTimer();
            }
        }
    ]
};
