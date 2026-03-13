// Este módulo orquesta la experiencia final de la guía, integrando todos los conocimientos.

class DatabaseManager {
    static async init() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open('WebOS_DB', 1);
            request.onupgradeneeded = (e) => {
                const db = e.target.result;
                if (!db.objectStoreNames.contains('settings')) {
                    db.createObjectStore('settings', { keyPath: 'id' });
                }
            };
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    static async saveSetting(key, value) {
        const db = await this.init();
        const tx = db.transaction('settings', 'readwrite');
        tx.objectStore('settings').put({ id: key, value });
    }

    static async getSetting(key) {
        const db = await this.init();
        return new Promise((resolve) => {
            const tx = db.transaction('settings', 'readonly');
            const request = tx.objectStore('settings').get(key);
            request.onsuccess = () => resolve(request.result?.value);
        });
    }
}

export const finalProjectModule = {
    "category": "🏆 Proyecto Final: WebOS Senior",
    "title": "WebOS: Senior Implementation",
    "levels": [
        {
            "id": "webos_concepts",
            "shortTitle": "Caja de Herramientas",
            "title": "🧩 Conceptos Base: ¿Cómo piensa un Senior?",
            "content": `
                <h2>Antes de Programar: Los Planos del Arquitecto</h2>
                <p>Para crear un WebOS, no empezamos escribiendo código al azar. Necesitamos "Patrones de Diseño". Son como piezas de LEGO que ya sabemos cómo encajan.</p>
                
                <div class="info-grid grid-2">
                    <div class="info-box glass-panel">
                        <h5>👑 El Patrón Singleton</h5>
                        <p><strong>¿Qué es?</strong> Una regla que dice: "Solo puede haber UNO".</p>
                        <p><strong>Analogía:</strong> En un país solo hay un Presidente. Si necesitas algo del gobierno, vas a ese único Presidente. En nuestro WebOS, el <strong>Core</strong> es el Presidente.</p>
                    </div>
                    <div class="info-box glass-panel">
                        <h5>🏭 El Patrón Factory</h5>
                        <p><strong>¿Qué es?</strong> Una máquina que fabrica objetos iguales pero con datos distintos.</p>
                        <p><strong>Analogía:</strong> Un molde de galletas. El molde es la fábrica, las galletas (ventanas) pueden ser de chocolate o vainilla, pero todas tienen la misma forma.</p>
                    </div>
                </div>

                <div class="gl-card mt-4 p-3" style="border-left: 4px solid #00ffcc;">
                    <h4>📦 El Almacenamiento (IndexedDB)</h4>
                    <p>Es como un <strong>Archivador Gigante</strong> dentro de tu navegador. A diferencia de <code>localStorage</code>, este puede guardar gigas de información sin despeinarse. Lo usaremos para que tu WebOS "recuerde" tu fondo de pantalla favorito.</p>
                </div>
            `,
            "deliverables": ["Conceptos de arquitectura asimilados"]
        },

        {
            "id": "webos_architecture",
            "shortTitle": "Arquitectura OS",
            "title": "Diseñando un WebOS (MVC + Singleton)",
            "content": `
                <h2>Arquitectura de Sistemas Web</h2>
                <p>Un WebOS no es solo una página con iconos. Es un orquestador de recursos que utiliza patrones de diseño avanzados para gestionar aplicaciones aisladas en el DOM.</p>
                
                <div class="gl-card p-4 mb-4" style="border-left: 4px solid var(--accent-primary);">
                    <h4 class="mb-2">Componentes de Core:</h4>
                    <ul>
                        <li><strong>OS Core (Singleton)</strong>: El cerebro que manda a todos. Solo hay uno.</li>
                        <li><strong>Window Manager (Factory)</strong>: La máquina que saca ventanas cuando haces click en un icono.</li>
                        <li><strong>VFS (Virtual File System)</strong>: El disco duro para que nada se pierda al refrescar (F5).</li>
                    </ul>
                </div>

                <div class="analogy-box glass-panel mb-4">
                    <span class="icon">💡</span>
                    <strong>Tip para Principiantes:</strong> Imagina que el Core es el director de una orquesta. No toca todos los instrumentos, pero decide quién entra y quién sale.
                </div>


                <div class="tip-box">
                    <p class="box-title">⚡ Desempeño Senior</p>
                    <p>Utilizaremos <code>Web Components</code> para encapsular el estilo de cada aplicación, evitando que el CSS de una ventana rompa el diseño del escritorio.</p>
                </div>
            `,
            "quiz": {
                "question": "¿Por qué usamos el patrón Singleton para el Core del WebOS?",
                "options": [
                    "Para que cada aplicación tenga su propia copia del sistema",
                    "Para asegurar que solo exista una instancia del núcleo controlando los recursos",
                    "Para que el código sea más largo y parezca más profesional",
                    "Porque las APIs de Windows lo requieren"
                ],
                "correct": 1,
                "explanation": "El patrón Singleton garantiza que solo haya una fuente de verdad (el Core) gestionando el foco, la memoria simulada y las ventanas, evitando conflictos entre múltiples instancias."
            },
            "guidedExercise": `
                <h4>Iniciando el Núcleo</h4>
                <ol>
                    <li>Estudia la clase <code>WebOSCore</code> en el código fuente.</li>
                    <li>Observa cómo se utiliza <code>Object.freeze</code> para proteger el estado inicial.</li>
                </ol>
            `,
            "deliverables": ["Arquitectura base comprendida"]
        },
        {
            "id": "webos_window_manager",
            "shortTitle": "Window Manager",
            "title": "Factory Pattern & Draggable UI",
            "content": `
                <h2>El Gestor de Ventanas</h2>
                <p>Implementaremos una interfaz de ventanas "flotantes" que el usuario puede arrastrar, minimizar y cerrar. Esto requiere un dominio profundo de eventos de ratón (<code>mousedown</code>, <code>mousemove</code>, <code>mouseup</code>) y manipulación de <code>z-index</code>.</p>
                
                <div class="step-guide glass-panel mt-3">
                    <h5>🛠️ ¿Cómo funciona el Arrastre (Drag)?</h5>
                    <ol>
                        <li><strong>MouseDown:</strong> El usuario hace click. Guardamos la posición inicial.</li>
                        <li><strong>MouseMove:</strong> El usuario mueve el ratón. Movemos la ventana la misma distancia.</li>
                        <li><strong>MouseUp:</strong> El usuario suelta. Dejamos de seguir al ratón.</li>
                    </ol>
                </div>

                <pre><code>// La base de nuestra fábrica
class WindowFactory {
    static create(config) {
        const win = new WebWindow(config);
        WebOS.register(win);
        return win;
    }
}</code></pre>

            `,
            "deliverables": ["window_manager.js"]
        },
        {
            "id": "webos_apps_logic",
            "shortTitle": "Lógica de Apps",
            "title": "Aplicaciones Multiproceso (Simuladas)",
            "content": `
                <h2>Creando Aplicaciones para WebOS</h2>
                <p>Cada aplicación en nuestro WebOS es un objeto que encapsula su lógica y su vista. Para mantener el sistema ligero, utilizaremos <strong>Event Delegation</strong> en lugar de asignar escuchas a cada elemento individual.</p>
                
                <div class="gl-card p-3 mb-4">
                    <h4 class="text-accent-secondary">App: Monitor de Rendimiento</h4>
                    <p class="text-sm">Esta app utiliza <code>requestAnimationFrame</code> para simular una carga de hardware fluida, reaccionando al número de procesos abiertos en el sistema.</p>
                </div>

                <div class="gl-card p-3 mb-4">
                    <h4 class="text-accent-secondary">App: Terminal Central</h4>
                    <p class="text-sm">Un motor de comandos que procesa entradas de texto (parsing) y emite respuestas basadas en un mapa de comandos, simulando un sistema POSIX.</p>
                </div>
            `,
            "deliverables": ["Lógica de aplicaciones integrada"]
        },
        {
            "id": "webos_final_challenge",
            "shortTitle": "🚀 WebOS Desktop",
            "title": "PROYECTO FINAL: Senior WebOS",
            "content": `
                <p class="mb-4">Has llegado a la cima. Crea tu propio entorno de escritorio Web con aplicaciones funcionales.</p>
                <div id="webos-container" style="height: 500px; border-radius: 20px; overflow: hidden; position: relative; background: url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop') center/cover;">
                    <div id="webos-desktop" style="width: 100%; height: 100%; position: relative;">
                        <!-- Desktop Icons and Windows will be here -->
                    </div>
                </div>
            `,
            "initScript": (GamesEngine) => {
                GamesEngine.initContainer();

                // --- CSS INJECTION ---
                const style = document.createElement('style');
                style.textContent = `
                    .webos-icon { width: 70px; height: 75px; display: flex; flex-direction: column; align-items: center; justify-content: center; cursor: pointer; color: white; text-shadow: 0 2px 4px rgba(0,0,0,0.5); font-size: 10px; gap: 4px; transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1); position: absolute; z-index: 10; border-radius: 8px; }
                    .webos-icon:hover { background: rgba(255,255,255,0.1); backdrop-filter: blur(5px); transform: translateY(-2px); }
                    .webos-icon div:first-child { font-size: 32px; filter: drop-shadow(0 4px 8px rgba(0,0,0,0.3)); }
                    
                    .glass-window { position: absolute; width: 340px; height: 260px; background: rgba(15, 23, 42, 0.7); backdrop-filter: blur(25px); border: 1px solid rgba(255,255,255,0.15); border-radius: 12px; box-shadow: 0 20px 50px rgba(0,0,0,0.6); display: flex; flex-direction: column; overflow: hidden; animation: winPop 0.4s cubic-bezier(0.18, 0.89, 0.32, 1.28); transition: width 0.3s, height 0.3s, left 0.3s, top 0.3s; z-index: 100; }
                    .glass-window.maximized { width: 100% !important; height: calc(100% - 45px) !important; left: 0 !important; top: 0 !important; border-radius: 0; }
                    @keyframes winPop { from { transform: scale(0.95) translateY(10px); opacity: 0; } to { transform: scale(1) translateY(0); opacity: 1; } }
                    
                    .win-header { padding: 12px; background: rgba(0,0,0,0.4); display: flex; justify-content: space-between; align-items: center; cursor: move; user-select: none; }
                    .win-btns { display: flex; gap: 10px; }
                    .win-dot { width: 12px; height: 12px; border-radius: 50%; border: none; cursor: pointer; transition: all 0.2s; }
                    .win-dot:hover { transform: scale(1.2); filter: brightness(1.2); }
                    .win-body { flex: 1; padding: 15px; font-size: 13px; color: #f1f5f9; overflow-y: auto; line-height: 1.5; }
                    
                    /* Taskbar & Start Menu */
                    .os-taskbar { position: absolute; bottom: 0; left: 0; width: 100%; height: 45px; background: rgba(15, 23, 42, 0.8); backdrop-filter: blur(20px); border-top: 1px solid rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: space-between; padding: 0 15px; z-index: 1000; box-sizing: border-box; }
                    .taskbar-center { position: absolute; left: 50%; transform: translateX(-50%); display: flex; gap: 8px; align-items: center; }
                    .taskbar-btn { width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; border-radius: 6px; cursor: pointer; transition: all 0.2s; color: white; font-size: 18px; }
                    .taskbar-btn:hover { background: rgba(255,255,255,0.1); }
                    .taskbar-btn.start-btn { font-size: 22px; color: #00ffcc; }
                    
                    .start-menu { position: absolute; bottom: 55px; left: 50%; transform: translateX(-50%) translateY(20px); width: 400px; height: 450px; background: rgba(15, 23, 42, 0.9); backdrop-filter: blur(30px); border: 1px solid rgba(255,255,255,0.1); border-radius: 15px; display: none; flex-direction: column; padding: 25px; box-shadow: 0 -10px 40px rgba(0,0,0,0.5); z-index: 999; opacity: 0; transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
                    .start-menu.active { display: flex; opacity: 1; transform: translateX(-50%) translateY(0); }
                    .start-search { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 20px; padding: 8px 15px; color: white; font-size: 12px; margin-bottom: 20px; width: 100%; box-sizing: border-box; outline: none; }
                    .start-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px; }
                    .start-app { display: flex; flex-direction: column; align-items: center; gap: 8px; cursor: pointer; padding: 10px; border-radius: 10px; transition: all 0.2s; }
                    .start-app:hover { background: rgba(255,255,255,0.1); }
                    .start-app i { font-size: 24px; }
                    .start-app span { font-size: 11px; opacity: 0.9; }

                    .os-clock { font-size: 12px; color: white; opacity: 0.9; font-weight: 500; }
                    .wallpaper-opt { width: 100%; height: 40px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.1); cursor: pointer; background-size: cover; background-position: center; transition: transform 0.2s; }
                    .wallpaper-opt:hover { transform: scale(1.02); border-color: #00ffcc; }
                `;
                document.head.appendChild(style);

                const desktop = document.getElementById('webos-desktop');
                let zIndexCounter = 100;

                // Cargar preferencia de fondo
                DatabaseManager.getSetting('bg').then(bg => {
                    if (bg) {
                        const container = document.getElementById('webos-container');
                        container.style.backgroundImage = `url('${bg}')`;
                    }
                });

                const apps = [
                    {
                        id: 'perf',
                        name: 'Rendimiento',
                        icon: '📊',
                        faIcon: 'fas fa-chart-line',
                        content: `
                            <div style="margin-bottom:10px;">Monitor de Hardware Local</div>
                            <div class="perf-bar" style="height:10px; background:rgba(255,255,255,0.1); border-radius:10px; overflow:hidden;">
                                <div id="perf-npu-bar" style="width:12%; height:100%; background:#00ffcc; transition:width 0.5s;"></div>
                            </div>
                            <div style="font-size:10px; margin-top:5px;">NPU Usage: <span id="npu-val">12%</span></div>
                            <div class="perf-bar" style="height:10px; background:rgba(255,255,255,0.1); border-radius:10px; overflow:hidden; margin-top:10px;">
                                <div id="perf-gpu-bar" style="width:45%; height:100%; background:#8b5cf6; transition:width 0.5s;"></div>
                            </div>
                            <div style="font-size:10px; margin-top:5px;">GPU usage: <span id="gpu-val">45%</span></div>
                            <div style="font-size:10px; margin-top:15px; opacity:0.6;">Procesos activos: <span id="proc-val">3</span></div>
                        `,
                        onLoad: (win) => {
                            const nBar = win.querySelector('#perf-npu-bar');
                            const gBar = win.querySelector('#perf-gpu-bar');
                            const nVal = win.querySelector('#npu-val');
                            const gVal = win.querySelector('#gpu-val');
                            const pVal = win.querySelector('#proc-val');
                            setInterval(() => {
                                const wins = document.querySelectorAll('.glass-window').length;
                                const v1 = Math.floor(Math.random() * 10) + (wins * 5);
                                const v2 = Math.floor(Math.random() * 20) + (wins * 8);
                                nBar.style.width = v1 + '%';
                                gBar.style.width = v2 + '%';
                                nVal.textContent = v1 + '%';
                                gVal.textContent = v2 + '%';
                                pVal.textContent = wins + 3;
                            }, 2000);
                        }
                    },
                    {
                        id: 'settings',
                        name: 'Ajustes',
                        icon: '⚙️',
                        faIcon: 'fas fa-cog',
                        content: `
                            <div style="display:flex; flex-direction:column; gap:12px;">
                                <div style="font-size: 11px; font-weight: bold; opacity: 0.8;">Fondo de Pantalla</div>
                                <div style="display:grid; grid-template-columns: 1fr 1fr; gap:8px;">
                                    <div class="wallpaper-opt" style="background-image: url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564')" onclick="document.getElementById('webos-container').style.backgroundImage = this.style.backgroundImage; DatabaseManager.saveSetting('bg', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564')"></div>
                                    <div class="wallpaper-opt" style="background-image: url('https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?q=80&w=2564')" onclick="document.getElementById('webos-container').style.backgroundImage = this.style.backgroundImage; DatabaseManager.saveSetting('bg', 'https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?q=80&w=2564')"></div>
                                    <div class="wallpaper-opt" style="background-image: url('https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2564')" onclick="document.getElementById('webos-container').style.backgroundImage = this.style.backgroundImage; DatabaseManager.saveSetting('bg', 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2564')"></div>
                                    <div class="wallpaper-opt" style="background-image: url('https://images.unsplash.com/photo-1477346611705-65d1883cee1e?q=80&w=2670')" onclick="document.getElementById('webos-container').style.backgroundImage = this.style.backgroundImage; DatabaseManager.saveSetting('bg', 'https://images.unsplash.com/photo-1477346611705-65d1883cee1e?q=80&w=2670')"></div>
                                </div>
                                <hr style="border:none; border-top:1px solid rgba(255,255,255,0.1); margin: 5px 0;">
                                <button class="glass-btn btn-primary" style="padding:8px; font-size:10px; width: 100%;" onclick="alert('Sistema Optimizado'); GamesEngine.addPoints(50)">Limpiar Caché AI</button>
                                <div style="font-size:9px; opacity:0.5; text-align:center;">Antigravity Engine v14.2</div>
                            </div>
                        `
                    },
                    {
                        id: 'terminal',
                        name: 'Terminal',
                        icon: '🐚',
                        faIcon: 'fas fa-terminal',
                        content: `
                            <div id="term-out" style="font-family:monospace; height:120px; overflow-y:auto; margin-bottom:10px; line-height:1.4;">
                                <div>Antigravity OS [Version 10.0.19045.4291]</div>
                                <div>(c) Miguel Corp. Todos los derechos reservados.</div>
                                <br>
                            </div>
                            <input type="text" id="term-in" style="width:100%; background:transparent; border:none; border-bottom:1px solid rgba(0,255,204,0.3); color:#00ffcc; font-family:monospace; font-size:12px; outline:none;" placeholder="...">
                        `,
                        onLoad: (win) => {
                            const out = win.querySelector('#term-out');
                            const input = win.querySelector('#term-in');
                            const files = ['resum.txt', 'projects/', 'glass.png', 'config.js'];

                            input.addEventListener('keypress', (e) => {
                                if (e.key === 'Enter') {
                                    const cmd = input.value.trim().toLowerCase();
                                    const line = document.createElement('div');
                                    line.innerHTML = `<span style="color:#00ffcc;">miguel@antigravity:~$</span> ${cmd}`;
                                    out.appendChild(line);

                                    const response = document.createElement('div');
                                    response.style.cssText = 'color: rgba(255,255,255,0.8); margin-bottom: 5px;';

                                    if (cmd === 'help') {
                                        response.innerHTML = 'Comandos disponibles:<br>- help: Muestra esta ayuda<br>- ls: Lista archivos<br>- cat [file]: Lee un archivo<br>- hardware: Info del sistema<br>- clear: Limpia terminal';
                                    } else if (cmd === 'ls') {
                                        response.textContent = files.join('  ');
                                    } else if (cmd.startsWith('cat ')) {
                                        const file = cmd.split(' ')[1];
                                        if (file === 'resum.txt') response.textContent = 'Miguel Angel Tejedor - Senior FullStack Developer & AI Architect.';
                                        else if (file === 'config.js') response.textContent = 'export const OS_CONFIG = { theme: "glass", ai: true };';
                                        else response.textContent = `Error: No se puede leer ${file}`;
                                    } else if (cmd === 'hardware') {
                                        response.innerHTML = 'CPU: Intel AI Boost (NPU) enabled<br>GPU: RTX 4070 Laptop GPU<br>RAM: 32GB LPDDR5x';
                                    } else if (cmd === 'clear') {
                                        out.innerHTML = '';
                                        input.value = '';
                                        return;
                                    } else {
                                        response.textContent = `zsh: command not found: ${cmd}`;
                                    }

                                    out.appendChild(response);
                                    input.value = '';
                                    out.scrollTop = out.scrollHeight;
                                    GamesEngine.addPoints(5);
                                }
                            });
                        }
                    },
                    {
                        id: 'files',
                        name: 'Archivos',
                        icon: '📁',
                        faIcon: 'fas fa-folder',
                        content: `
                            <div style="display:flex; flex-direction:column; height:100%;">
                                <div style="font-size:10px; opacity:0.6; margin-bottom:5px;">Ruta: /home/miguel/docs</div>
                                <div id="file-list" style="display:grid; grid-template-columns: 1fr 1fr; gap:5px; padding:5px;">
                                    <div class="file-item" style="padding:5px; background:rgba(255,255,255,0.05); border-radius:4px; cursor:pointer;">📄 resum.txt</div>
                                    <div class="file-item" style="padding:5px; background:rgba(255,255,255,0.05); border-radius:4px; cursor:pointer;">📁 projects</div>
                                    <div class="file-item" style="padding:5px; background:rgba(255,255,255,0.05); border-radius:4px; cursor:pointer;">🖼️ glass.png</div>
                                    <div class="file-item" style="padding:5px; background:rgba(255,255,255,0.05); border-radius:4px; cursor:pointer;">⚙️ config.js</div>
                                </div>
                            </div>
                        `,
                        onLoad: (win) => {
                            win.querySelectorAll('.file-item').forEach(item => {
                                item.ondblclick = () => {
                                    const fileName = item.textContent.trim();
                                    GamesEngine.showToast("Abriendo: " + fileName, "info");
                                    if (fileName.includes('resum.txt')) {
                                        const term = apps.find(a => a.id === 'terminal');
                                        createWindow(term);
                                    }
                                };
                                // Visual select on single click
                                item.onclick = () => {
                                    win.querySelectorAll('.file-item').forEach(i => i.style.background = 'rgba(255,255,255,0.05)');
                                    item.style.background = 'rgba(0, 255, 204, 0.2)';
                                };
                            });
                        }
                    },
                    {
                        id: 'diagnostic',
                        name: 'Diagnóstico',
                        icon: '🛡️',
                        faIcon: 'fas fa-shield-alt',
                        content: `
                            <div style="text-align:center; padding:20px;">
                                <i class="fas fa-microchip" style="font-size:40px; color:#00ffcc; margin-bottom:15px;"></i>
                                <h4 style="margin-bottom:10px;">Kernel Architect v1.0</h4>
                                <p style="font-size:11px; opacity:0.7; margin-bottom:20px;">Analizando la integridad del núcleo Antigravity. Se han detectado fugas de memoria y patrones de diseño ineficientes.</p>
                                <button class="glass-btn btn-primary" id="start-arch-game" style="padding:10px 20px; width:100%;">INICIAR REFACTORIZACIÓN</button>
                            </div>
                        `,
                        onLoad: (win) => {
                            win.querySelector('#start-arch-game').onclick = () => {
                                const challenges = [
                                    {
                                        legacy: `// ANTIPATRÓN: Singleton Mal Implementado\nclass WebOSCore {\n    constructor() {\n        this.fs = new FileSystem();\n    }\n}\n\n// Uso en multiples sitios:\nconst core1 = new WebOSCore();\nconst core2 = new WebOSCore();`,
                                        options: [
                                            { 
                                                text: "Usar un constructor privado y un método estático getInstance()", 
                                                correct: true 
                                            },
                                            { 
                                                text: "Usar variables globales para el fs", 
                                                correct: false,
                                                feedback: "Las globales causan colisiones de nombres."
                                            },
                                            { 
                                                text: "Instanciar WebOSCore en cada archivo", 
                                                correct: false,
                                                feedback: "Eso rompe la 'Única fuente de verdad'." 
                                            }
                                        ]
                                    },
                                    {
                                        legacy: `// FÁBRICA INEFIZ (Factory Pattern)\nfunction openWindow(type) {\n    if(type === 'calc') return new CalcWindow();\n    if(type === 'notes') return new NotesWindow();\n    // ... 50 ifs más`,
                                        options: [
                                            { 
                                                text: "Usar un mapa de clases y retornar una nueva instancia dinámicamente", 
                                                correct: true 
                                            },
                                            { 
                                                text: "Poner todos los componentes en un switch inmenso", 
                                                correct: false,
                                                feedback: "Dificulta el escalado y mantenimiento."
                                            },
                                            { 
                                                text: "Crear una función diferente para cada ventana", 
                                                correct: false,
                                                feedback: "Duplica código innecesariamente."
                                            }
                                        ]
                                    },
                                    {
                                        legacy: `// EVENT ZOMBIES (Memory Leaks)\nclass Window {\n    init() {\n        window.addEventListener('resize', () => {\n            this.resizeUI();\n        });\n    }\n    close() {\n        this.element.remove();\n    }\n}`,
                                        options: [
                                            { 
                                                text: "Remover el listener el close() usando una referencia a la función", 
                                                correct: true 
                                            },
                                            { 
                                                text: "Confiar en el Garbage Collector del navegador", 
                                                correct: false,
                                                feedback: "Los listeners en 'window' impiden la recolección."
                                            },
                                            { 
                                                text: "Usar anonimous functions en todo el código", 
                                                correct: false,
                                                feedback: "Eso hace que el listener sea imposible de remover."
                                            }
                                        ]
                                    }
                                ];
                                
                                GamesEngine.startArchitectGame(challenges);
                                // Cerrar la ventana de diagnóstico al empezar el juego
                                win.querySelector('.win-dot[style*="#ff5f56"]').click();
                            };
                        }
                    }
                ];

                // --- Taskbar & Start Menu Logic ---
                const container = document.getElementById('webos-container');
                const taskbar = document.createElement('div');
                taskbar.className = 'os-taskbar';
                taskbar.innerHTML = `
                    <div class="taskbar-left">
                        <div class="taskbar-btn start-btn" id="startBtn">
                            <i class="fab fa-windows"></i>
                        </div>
                    </div>
                    <div class="taskbar-center" id="taskbarApps"></div>
                    <div class="taskbar-right">
                        <div class="os-clock" id="osClock">00:00:00</div>
                    </div>
                `;
                container.appendChild(taskbar);

                const startMenu = document.createElement('div');
                startMenu.className = 'start-menu';
                startMenu.innerHTML = `
                    <input type="text" class="start-search" placeholder="Buscar aplicaciones, archivos...">
                    <div style="font-size:11px; font-weight:bold; margin-bottom:15px; opacity:0.8;">Anclado</div>
                    <div class="start-grid">
                        ${apps.map(app => `
                            <div class="start-app" data-id="${app.id}">
                                <div style="font-size:24px;">${app.icon}</div>
                                <span>${app.name}</span>
                            </div>
                        `).join('')}
                    </div>
                    <div style="margin-top:auto; display:flex; justify-content:space-between; align-items:center; border-top:1px solid rgba(255,255,255,0.05); padding-top:15px;">
                        <div style="display:flex; align-items:center; gap:8px;">
                            <div style="width:24px; height:24px; background:#00ffcc; border-radius:50%; display:flex; align-items:center; justify-content:center; color:black; font-weight:bold; font-size:10px;">MA</div>
                            <span style="font-size:12px;">Sena</span>
                        </div>
                        <i class="fas fa-power-off" style="cursor:pointer; opacity:0.8;"></i>
                    </div>
                `;
                container.appendChild(startMenu);

                // Start Menu Toggle
                const startBtn = document.getElementById('startBtn');
                startBtn.onclick = (e) => {
                    e.stopPropagation();
                    startMenu.classList.toggle('active');
                };

                document.addEventListener('click', () => startMenu.classList.remove('active'));
                startMenu.onclick = (e) => e.stopPropagation();

                // Open apps from start menu
                startMenu.querySelectorAll('.start-app').forEach(btn => {
                    btn.onclick = () => {
                        const app = apps.find(a => a.id === btn.dataset.id);
                        createWindow(app);
                        startMenu.classList.remove('active');
                    };
                });

                // Clock Update
                setInterval(() => {
                    const now = new Date();
                    document.getElementById('osClock').textContent = now.toLocaleTimeString();
                }, 1000);


                // Desktop Icons
                apps.forEach((app, i) => {
                    const icon = document.createElement('div');
                    icon.className = 'webos-icon';
                    icon.style.left = '20px';
                    icon.style.top = (20 + (i * 95)) + 'px';
                    icon.innerHTML = `<div style="font-size:30px;">${app.icon}</div><div>${app.name}</div>`;
                    icon.onclick = () => createWindow(app);
                    desktop.appendChild(icon);
                });

                function createWindow(app) {
                    const win = document.createElement('div');
                    win.className = 'glass-window';
                    win.style.left = (80 + Math.random() * 50) + 'px';
                    win.style.top = (40 + Math.random() * 50) + 'px';
                    win.style.zIndex = ++zIndexCounter;

                    win.innerHTML = `
                        <div class="win-header">
                            <span style="font-size:11px; font-weight:bold; letter-spacing: 0.5px;">${app.name}</span>
                            <div class="win-btns">
                                <button class="win-dot" style="background:#ffbd2e; width:12px; height:12px; border-radius:50%; border:none; cursor:pointer;" title="Maximizar"></button>
                                <button class="win-dot" style="background:#ff5f56; width:12px; height:12px; border-radius:50%; border:none; cursor:pointer;" title="Cerrar"></button>
                            </div>
                        </div>
                        <div class="win-body">${app.content}</div>
                    `;

                    const header = win.querySelector('.win-header');
                    const [maxBtn, closeBtn] = win.querySelectorAll('.win-dot');

                    // Taskbar icon tracking
                    const taskbarApps = document.getElementById('taskbarApps');
                    const tbIcon = document.createElement('div');
                    tbIcon.className = 'taskbar-btn';
                    tbIcon.innerHTML = `<div style="font-size:16px;">${app.icon}</div>`;
                    tbIcon.onclick = () => {
                        if (win.style.display === 'none') {
                            win.style.display = 'flex';
                            win.style.zIndex = ++zIndexCounter;
                        } else {
                            win.style.zIndex = ++zIndexCounter;
                        }
                    };
                    taskbarApps.appendChild(tbIcon);

                    closeBtn.onclick = () => {
                        win.style.transform = 'scale(0.8)';
                        win.style.opacity = '0';
                        tbIcon.remove();
                        setTimeout(() => win.remove(), 200);
                    };

                    maxBtn.onclick = () => {
                        win.classList.toggle('maximized');
                    };

                    // Robust drag logic with boundaries
                    header.onmousedown = (e) => {
                        if (win.classList.contains('maximized')) return;

                        win.style.zIndex = ++zIndexCounter;
                        win.style.transition = 'none';

                        const deskRect = desktop.getBoundingClientRect();
                        const rect = win.getBoundingClientRect();

                        // Calculate offset relative to the window's current position
                        let shiftX = e.clientX - rect.left;
                        let shiftY = e.clientY - rect.top;

                        function moveAt(pageX, pageY) {
                            let newX = pageX - deskRect.left - shiftX;
                            let newY = pageY - deskRect.top - shiftY;

                            const maxX = deskRect.width - win.offsetWidth;
                            const maxY = deskRect.height - win.offsetHeight - 45; // Avoid taskbar

                            newX = Math.max(0, Math.min(newX, maxX));
                            newY = Math.max(0, Math.min(newY, maxY));

                            win.style.left = newX + 'px';
                            win.style.top = newY + 'px';
                        }

                        function onMouseMove(e) {
                            moveAt(e.clientX, e.clientY);
                        }

                        document.addEventListener('mousemove', onMouseMove);

                        document.onmouseup = () => {
                            document.removeEventListener('mousemove', onMouseMove);
                            win.style.transition = 'width 0.3s, height 0.3s, left 0.3s, top 0.3s';
                            document.onmouseup = null;
                        };
                    };

                    win.onmousedown = () => {
                        if (parseInt(win.style.zIndex) < zIndexCounter) {
                            win.style.zIndex = ++zIndexCounter;
                        }
                    };

                    desktop.appendChild(win);
                    if (app.onLoad) app.onLoad(win);
                    GamesEngine.addPoints(50);
                }

                GamesEngine.showLearningSnippet("WebOS Design", "Estamos usando el patrón Factory para instanciar las ventanas y una gestión manual de Z-Index para el foco del sistema.");
                GamesEngine.startTimer();
            }
        }
    ]
};

export default finalProjectModule;
