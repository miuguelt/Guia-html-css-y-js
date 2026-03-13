// Auto-generado para preservar el 100% del contenido original
export const introModule = {
    "category": "Introducción",
    "title": "Introducción",
    "levels": [
        {
            "id": "intro_start",
            "shortTitle": "Inicio de 0 a 100",
            "title": "Tu Camino hacia el Full-Stack Frontend",
            "content": `
                    <h2>¡Hola Dev! 👋</h2>
                    <p>Bienvenido a la <strong>Guía Interactiva Máster 0 a 100</strong>. Hemos expandido dramáticamente esta guía para cubrir desde las bases más absolutas hasta el consumo de APIs externas de forma asíncrona.</p>
                    <p>El menú de la izquierda ahora contiene decenas de módulos organizados por categoría. Aprenderás la "Trinidad Web" real:</p>
                    <ul>
                        <li><strong>HTML:</strong> Semántica, Accesibilidad, Medios y Formularios.</li>
                        <li><strong>CSS:</strong> Grid, Flexbox, Posicionamiento y Layouts.</li>
                        <li><strong>JavaScript:</strong> Variables, Tipos, Arrays, Objetos, POO, Promesas, y Fetch.</li>
                        <li><strong>El DOM:</strong> Interacción con el navegador y eventos.</li>
                    </ul>

                    <div class="gl-card spotlight-target">
                        <div class="quote-icon">🗺️</div>
                        <div class="quote-text">Tu ruta de aprendizaje tiene más de 40 lecciones interactivas con quizzes, proyectos descargables y juegos de práctica. ¡Empieza ahora!</div>
                    </div>
                    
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

                    <div class="gl-card border-accent mt-4">
                        <h3>📊 Tu Hoja de Ruta</h3>
                        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(130px,1fr)); gap:15px; margin-top:15px;">
                            <div class="roadmap-card" onclick="loadModule('html')" style="background:rgba(109,93,252,0.15); border:1px solid rgba(109,93,252,0.4); border-radius:12px; padding:15px; text-align:center; cursor:pointer;">
                                <div style="font-size:2rem;">📦</div>
                                <div style="font-size:0.85rem; margin-top:6px; font-weight:bold;">HTML</div>
                                <div style="font-size:0.75rem; opacity:0.7;">10+ lecciones</div>
                            </div>
                            <div class="roadmap-card" onclick="loadModule('css')" style="background:rgba(0,212,180,0.15); border:1px solid rgba(0,212,180,0.4); border-radius:12px; padding:15px; text-align:center; cursor:pointer;">
                                <div style="font-size:2rem;">🎨</div>
                                <div style="font-size:0.85rem; margin-top:6px; font-weight:bold;">CSS Avanzado</div>
                                <div style="font-size:0.75rem; opacity:0.7;">8 Niveles Pro</div>
                            </div>
                            <div class="roadmap-card" onclick="loadModule('js')" style="background:rgba(255,215,0,0.15); border:1px solid rgba(255,215,0,0.4); border-radius:12px; padding:15px; text-align:center; cursor:pointer;">
                                <div style="font-size:2rem;">⚡</div>
                                <div style="font-size:0.85rem; margin-top:6px; font-weight:bold;">JavaScript</div>
                                <div style="font-size:0.75rem; opacity:0.7;">8+ lecciones</div>
                            </div>
                            <div class="roadmap-card" onclick="loadModule('projects')" style="background:rgba(255,100,100,0.15); border:1px solid rgba(255,100,100,0.4); border-radius:12px; padding:15px; text-align:center; cursor:pointer;">
                                <div style="font-size:2rem;">🚀</div>
                                <div style="font-size:0.85rem; margin-top:6px; font-weight:bold;">Proyectos</div>
                                <div style="font-size:0.75rem; opacity:0.7;">3 hitos finales</div>
                            </div>
                        </div>
                    </div>
                `,
            "deliverables": [
                "Entorno de desarrollo configurado (VS Code + Live Server)",
                "Comprensión del ecosistema Web y la Trinidad HTML/CSS/JS"
            ],
            "quiz": [
                {
                    "question": "¿Cuáles son los tres pilares fundamentales del desarrollo web frontend?",
                    "options": [
                        "Python, Django y Flask",
                        "HTML (estructura), CSS (estilo) y JavaScript (lógica)",
                        "React, Vue y Angular"
                    ],
                    "correct": 1,
                    "explanation": "HTML, CSS y JS forman la Trinidad Web. Todo framework o librería (React, Vue, etc.) se construye sobre ellos. Dominarlos es el paso más importante antes de cualquier otra tecnología."
                },
                {
                    "question": "¿Para qué sirve la extensión 'Live Server' en VS Code?",
                    "options": [
                        "Para compilar Python en el navegador",
                        "Para refrescar automáticamente el navegador al guardar cambios en tu código",
                        "Para subir tu web a Internet automáticamente"
                    ],
                    "correct": 1,
                    "explanation": "Live Server crea un servidor local con auto-recarga: cada vez que guardas (Ctrl+S), el navegador se actualiza al instante. Indispensable para desarrollo frontend ágil."
                }
            ],
            "initScript": (GamesEngine) => {
                const components = [
                    { id: 'html', name: '📦 Estructura (HTML)', slot: 'html-slot' },
                    { id: 'css', name: '🎨 Estilo (CSS)', slot: 'css-slot' },
                    { id: 'js', name: '⚡ Lógica (JS)', slot: 'js-slot' }
                ];
                
                GamesEngine.initContainer();
                const gameContent = document.getElementById('game-content');
                let matches = 0;

                gameContent.innerHTML = `
                    <style>
                        .trinity-orb-env { height: 200px; display: flex; align-items: center; justify-content: center; position: relative; }
                        .orb-main { width: 80px; height: 80px; border-radius: 50%; background: rgba(255,255,255,0.05); border: 2px dashed rgba(255,255,255,0.2); display: flex; align-items: center; justify-content: center; transition: all 1s ease; }
                        .orb-main.complete { background: white; box-shadow: 0 0 50px white; border-style: solid; transform: scale(1.2); }
                        .trinity-slots { display: flex; justify-content: space-around; width: 100%; margin-top: 20px; }
                        .slot-item { width: 80px; height: 80px; border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 0.6rem; text-align: center; background: rgba(0,0,0,0.2); transition: 0.3s; }
                        .slot-item.active { border-color: #00ffcc; box-shadow: 0 0 15px #00ffcc; background: rgba(0,255,204,0.1); }
                        .trinity-parts { display: flex; justify-content: center; gap: 10px; margin-top: 20px; }
                        .part-chip { padding: 8px 12px; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); border-radius: 20px; cursor: grab; font-size: 0.7rem; }
                    </style>
                    <div class="glass-panel p-4 text-center">
                        <h4 class="mb-3">🔮 The Trinity Challenge</h4>
                        <p class="text-xs mb-4">Une las tres fuerzas elementales en el núcleo del desarrollo web.</p>
                        
                        <div class="trinity-orb-env">
                            <div id="orb" class="orb-main">
                                <span style="opacity:0.3; font-size: 2rem;">?</span>
                            </div>
                        </div>

                        <div class="trinity-slots">
                            <div id="html-slot" class="slot-item">HTML (Estructura)</div>
                            <div id="css-slot" class="slot-item">CSS (Estilo)</div>
                            <div id="js-slot" class="slot-item">JS (Lógica)</div>
                        </div>

                        <div class="trinity-parts">
                            ${components.map(c => `<div class="part-chip" draggable="true" data-target="${c.slot}" data-id="${c.id}">${c.name}</div>`).join('')}
                        </div>
                    </div>
                `;

                const chips = gameContent.querySelectorAll('.part-chip');
                const slots = gameContent.querySelectorAll('.slot-item');
                const orb = document.getElementById('orb');

                chips.forEach(chip => {
                    chip.ondragstart = (e) => e.dataTransfer.setData('target', chip.dataset.target);
                });

                slots.forEach(slot => {
                    slot.ondragover = (e) => e.preventDefault();
                    slot.ondrop = (e) => {
                        e.preventDefault();
                        const targetId = e.dataTransfer.getData('target');
                        if (slot.id === targetId) {
                            slot.classList.add('active');
                            const chip = Array.from(chips).find(c => c.dataset.target === targetId);
                            chip.style.display = 'none';
                            matches++;
                            GamesEngine.addPoints(300);
                            GamesEngine.showFlashFeedback('#00ffcc');

                            if (matches === components.length) {
                                orb.classList.add('complete');
                                orb.innerHTML = '<span style="color:black; font-size:1.5rem;">✨</span>';
                                setTimeout(() => {
                                    GamesEngine.showGameOver("👑 INICIADO DEL CÓDIGO", GamesEngine.state.currentScore);
                                }, 1500);
                            }
                        } else {
                            GamesEngine.showFlashFeedback('#ff4d4d');
                        }
                    };
                });

                GamesEngine.startTimer();
            }
        },
        {
            "id": "intro_tools",
            "shortTitle": "⚙️ Herramientas del Dev",
            "title": "El Arsenal del Desarrollador Web Moderno",
            "content": `
                <div class="gl-card spotlight-target">
                    <div class="quote-icon">🛠️</div>
                    <div class="quote-text">"Un buen artesano nunca culpa a sus herramientas, pero un gran artesano elige las mejores."</div>
                </div>

                <h2>1. Editor de Código: Visual Studio Code</h2>
                <p><strong>VS Code</strong> es el editor más popular del mundo (usado por el 70% de los desarrolladores). Es gratuito, potente y altamente extensible.</p>
                <div class="gl-card border-accent mb-4">
                    <h4>✅ Extensiones Esenciales para Instalar</h4>
                    <ul>
                        <li><strong>Live Server</strong> — Recarga el navegador al guardar.</li>
                        <li><strong>Prettier</strong> — Formatea automáticamente tu código.</li>
                        <li><strong>ESLint</strong> — Detecta errores en JavaScript en tiempo real.</li>
                        <li><strong>GitHub Copilot</strong> — IA que autocompleta código (opcional).</li>
                        <li><strong>Material Icon Theme</strong> — Iconos de archivo más claros.</li>
                    </ul>
                </div>

                <h2>2. Navegador: Google Chrome DevTools</h2>
                <p>Las <strong>DevTools</strong> (F12 en Chrome) son tu laboratorio de pruebas. Aprende a usarlas desde el inicio:</p>
                <pre class="language-text"><code>F12 → Elements   (Ver y editar el HTML/CSS en vivo)
F12 → Console    (Ejecutar JS y ver errores)
F12 → Network    (Ver las peticiones HTTP)
F12 → Lighthouse (Analizar rendimiento y SEO)
Shift+X          (Activar X-Ray Mode en esta guía 🔍)</code></pre>

                <div class="gl-card border-warning mb-4">
                    <h4>💡 Atajos de Teclado VS Code que Debes Dominar</h4>
                    <div style="display:grid; grid-template-columns: 1fr 1fr; gap:8px; margin-top:8px; font-size:0.85rem;">
                        <div><code>Ctrl + S</code> — Guardar</div>
                        <div><code>Alt + Z</code> — Word Wrap</div>
                        <div><code>Ctrl + /</code> — Comentar línea</div>
                        <div><code>Ctrl + D</code> — Seleccionar siguiente igual</div>
                        <div><code>Ctrl + K → F</code> — Formatear archivo</div>
                        <div><code>Ctrl + P</code> — Abrir archivo rápido</div>
                    </div>
                </div>

                <h2>3. Control de Versiones: Git y GitHub</h2>
                <p>Git guarda el historial de tu código. GitHub lo aloja en la nube. Son <em>indispensables</em> en el trabajo profesional.</p>
                <pre class="language-bash"><code># Los 5 comandos fundamentales de Git
git init              # Iniciar repositorio en tu carpeta
git add .             # Preparar todos los cambios
git commit -m "msg"   # Guardar un punto en el historial
git push origin main  # Subir a GitHub
git pull origin main  # Descargar cambios del repositorio</code></pre>

                <h2>4. IA como Copiloto</h2>
                <p>Las IAs generativas (<a href="https://chat.openai.com" target="_blank">ChatGPT</a>, <a href="https://gemini.google.com" target="_blank">Gemini</a>) son herramientas de productividad para los devs modernos. Úsalas para:</p>
                <ul>
                    <li>Explicar errores que no entiendes.</li>
                    <li>Refactorizar código repetitivo.</li>
                    <li>Generar datos de prueba rápidamente.</li>
                </ul>
                <div class="gl-card border-accent">
                    <p>⚠️ <strong>Regla de Oro:</strong> Entiende siempre el código que la IA genera. Solo copia lo que puedes explicar.</p>
                </div>
            `,
            "deliverables": [
                "VS Code instalado con las 5 extensiones esenciales",
                "Repositorio vacío en GitHub creado",
                "Primer commit de práctica realizado"
            ],
            "quiz": [
                {
                    "question": "¿Para qué sirve `git commit -m 'mensaje'`?",
                    "options": [
                        "Sube el código a GitHub automáticamente",
                        "Crea un punto de guardado en el historial de cambios del proyecto",
                        "Borra todos los cambios que no se han guardado"
                    ],
                    "correct": 1,
                    "explanation": "Un 'commit' es como una foto del estado de tu código en ese momento. Puedes regresar a cualquier commit anterior si algo sale mal. Es la base de la seguridad en el desarrollo profesional."
                },
                {
                    "question": "¿Qué herramienta de VS Code formatea automáticamente tu código según las reglas del proyecto?",
                    "options": [
                        "Live Server",
                        "Prettier",
                        "ESLint"
                    ],
                    "correct": 1,
                    "explanation": "Prettier es un formateador de código: organiza la indentación, comillas y espacios de forma consistente. ESLint detecta errores lógicos. Ambos son complementarios y trabajan juntos."
                }
            ],
            "initScript": (GamesEngine) => {
                GamesEngine.initContainer();
                const gameContent = document.getElementById('game-content');
                
                const shortcuts = [
                    { keys: 'Ctrl + S', action: 'Guardar el archivo actual' },
                    { keys: 'Ctrl + /', action: 'Comentar/descomentar línea' },
                    { keys: 'F12', action: 'Abrir DevTools del navegador' },
                    { keys: 'Ctrl + D', action: 'Seleccionar el siguiente igual' },
                    { keys: 'Alt + Z', action: 'Activar ajuste de línea (Word Wrap)' }
                ];

                let score = 0;
                let current = 0;
                const shuffled = [...shortcuts].sort(() => Math.random() - 0.5);

                const render = () => {
                    if (current >= shuffled.length) {
                        gameContent.innerHTML = `<div class="glass-panel p-4 text-center"><h4>✅ ¡Atajos Dominados! +${score * 50} XP</h4></div>`;
                        GamesEngine.showGameOver("⚡ SHORTCUT MASTER", score * 50);
                        return;
                    }
                    const sc = shuffled[current];
                    const options = shortcuts.filter(s => s.action !== sc.action).sort(() => Math.random() - 0.5).slice(0,2);
                    options.push(sc);
                    const all = options.sort(() => Math.random() - 0.5);

                    gameContent.innerHTML = `
                        <div class="glass-panel p-4">
                            <h4 class="mb-3">⌨️ Shortcut Quiz — ${current + 1}/${shuffled.length}</h4>
                            <p class="mb-4" style="font-size:1.2rem; font-family:'Fira Code', monospace; color:var(--accent-primary);">${sc.keys}</p>
                            <div style="display:flex; flex-direction:column; gap:10px;">
                                ${all.map(opt => `
                                    <button class="glass-btn" id="btn-${opt.keys.replace(' ','-')}" onclick="
                                        const correct = '${sc.keys.replace(/'/g, "\\'")}';
                                        const chosen = '${opt.keys.replace(/'/g, "\\'")}';
                                        const btns = document.querySelectorAll('.glass-btn');
                                        btns.forEach(b => b.disabled = true);
                                        this.style.border = chosen === correct ? '2px solid #00ffcc' : '2px solid #ff4d4d';
                                        setTimeout(() => { current_shortcut_quiz(); }, 800);
                                    ">${opt.action}</button>
                                `).join('')}
                            </div>
                        </div>
                    `;
                };

                window.current_shortcut_quiz = () => {
                    score++;
                    current++;
                    render();
                };

                GamesEngine.startTimer();
                render();
            }
        },
        {
            "id": "intro_web_ecosystem",
            "shortTitle": "🌐 El Ecosistema Web",
            "title": "Cómo Funciona la Web: HTTP, Servidores y el DOM",
            "content": `
                <div class="gl-card spotlight-target">
                    <div class="quote-icon">🌐</div>
                    <div class="quote-text">"Entender cómo funciona la web es la diferencia entre un programador que copia y uno que crea."</div>
                </div>

                <h2>El Viaje de una Petición Web</h2>
                <p>Cada vez que escribes una URL, ocurre una conversación entre tu navegador (cliente) y un servidor:</p>
                <div class="gl-card mb-4">
                    <div style="display:flex; flex-direction:column; gap:8px; margin-top:8px;">
                        <div style="display:flex; align-items:center; gap:12px;">
                            <div style="background:rgba(109,93,252,0.2); border:1px solid rgba(109,93,252,0.5); border-radius:8px; padding:8px 14px; font-weight:bold; white-space:nowrap;">1. Tecleas la URL</div>
                            <div style="color:rgba(255,255,255,0.4);">→</div>
                            <div style="font-size:0.85rem;">Tu navegador interpreta <code>https://google.com</code></div>
                        </div>
                        <div style="display:flex; align-items:center; gap:12px;">
                            <div style="background:rgba(0,212,180,0.2); border:1px solid rgba(0,212,180,0.5); border-radius:8px; padding:8px 14px; font-weight:bold; white-space:nowrap;">2. DNS Lookup</div>
                            <div style="color:rgba(255,255,255,0.4);">→</div>
                            <div style="font-size:0.85rem;">Traduce el nombre al IP del servidor (ej: 142.250.185.46)</div>
                        </div>
                        <div style="display:flex; align-items:center; gap:12px;">
                            <div style="background:rgba(255,215,0,0.2); border:1px solid rgba(255,215,0,0.5); border-radius:8px; padding:8px 14px; font-weight:bold; white-space:nowrap;">3. HTTP Request</div>
                            <div style="color:rgba(255,255,255,0.4);">→</div>
                            <div style="font-size:0.85rem;">Solicitud <code>GET /index.html</code> al servidor</div>
                        </div>
                        <div style="display:flex; align-items:center; gap:12px;">
                            <div style="background:rgba(255,100,100,0.2); border:1px solid rgba(255,100,100,0.5); border-radius:8px; padding:8px 14px; font-weight:bold; white-space:nowrap;">4. HTTP Response</div>
                            <div style="color:rgba(255,255,255,0.4);">→</div>
                            <div style="font-size:0.85rem;">El servidor responde con el HTML + código 200 OK</div>
                        </div>
                        <div style="display:flex; align-items:center; gap:12px;">
                            <div style="background:rgba(180,100,255,0.2); border:1px solid rgba(180,100,255,0.5); border-radius:8px; padding:8px 14px; font-weight:bold; white-space:nowrap;">5. Render</div>
                            <div style="color:rgba(255,255,255,0.4);">→</div>
                            <div style="font-size:0.85rem;">El navegador procesa HTML, CSS, JS y dibuja la página</div>
                        </div>
                    </div>
                </div>

                <h2>El DOM: Tu Interfaz con el Navegador</h2>
                <p>El <strong>DOM (Document Object Model)</strong> es la representación en memoria de tu página HTML. JavaScript lo usa para modificar el contenido en tiempo real:</p>
                <pre class="language-javascript"><code>// El DOM convierte tu HTML en objetos manipulables
document.getElementById('titulo'); // Obtiene el elemento por ID
document.querySelector('.clase');  // Busca por selector CSS
document.createElement('div');    // Crea un nuevo elemento

// Ejemplo: Cambiar texto dinámicamente
const h1 = document.querySelector('h1');
h1.textContent = '¡Cambiado por JavaScript!';
h1.style.color = 'var(--accent-primary)';</code></pre>

                <h2>Códigos HTTP que Debes Conocer</h2>
                <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap:10px; margin-top:12px;">
                    <div class="gl-card" style="text-align:center;">
                        <div style="font-size:1.5rem; color:#00ffcc;">200</div>
                        <div style="font-size:0.8rem;">OK — Éxito</div>
                    </div>
                    <div class="gl-card" style="text-align:center;">
                        <div style="font-size:1.5rem; color:#ffde59;">301</div>
                        <div style="font-size:0.8rem;">Redirect permanente</div>
                    </div>
                    <div class="gl-card" style="text-align:center;">
                        <div style="font-size:1.5rem; color:#ff9966;">404</div>
                        <div style="font-size:0.8rem;">Not Found</div>
                    </div>
                    <div class="gl-card" style="text-align:center;">
                        <div style="font-size:1.5rem; color:#ff4d4d;">500</div>
                        <div style="font-size:0.8rem;">Server Error</div>
                    </div>
                </div>

                <div class="gl-card border-accent mt-4">
                    <h4>💡 Frontend vs Backend</h4>
                    <p><strong>Frontend</strong> (tu área en este curso): Lo que el usuario ve — HTML, CSS y JS en el navegador.<br>
                    <strong>Backend</strong>: El servidor que procesa datos (Node.js, Python, Java).<br>
                    <strong>Full-Stack</strong>: Domina ambos mundos.</p>
                </div>
            `,
            "projectStep": {
                "title": "Boilerplate Profesional de Proyecto",
                "description": "Descarga la estructura de archivos ideal para iniciar cualquier proyecto web desde cero.",
                "downloadName": "mi-primer-proyecto-web.html",
                "code": `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Mi primer proyecto web profesional - GlassLearn">
    <meta name="author" content="Tu Nombre">
    
    <!-- Open Graph para compartir en redes -->
    <meta property="og:title" content="Mi Proyecto Web">
    <meta property="og:description" content="Un proyecto web creado con la guía GlassLearn.">
    <meta property="og:type" content="website">
    
    <title>Mi Proyecto Web | GlassLearn</title>
    
    <!-- Fuente moderna (Google Fonts) -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&display=swap" rel="stylesheet">
    
    <!-- CSS externo -->
    <link rel="stylesheet" href="css/style.css">

    <style>
        /* Variables del sistema de diseño */
        :root {
            --accent: #6d5dfc;
            --glass-bg: rgba(255,255,255,0.05);
            --glass-blur: 16px;
            --font: 'Inter', sans-serif;
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }
        
        body {
            font-family: var(--font);
            background: linear-gradient(135deg, #0d1117 0%, #161b22 100%);
            color: #e6edf3;
            min-height: 100vh;
        }

        .glass-card {
            background: var(--glass-bg);
            backdrop-filter: blur(var(--glass-blur));
            border: 1px solid rgba(255,255,255,0.1);
            border-radius: 16px;
            padding: 24px;
            margin: 16px 0;
        }
    </style>
</head>
<body>
    
    <!-- HEADER: Navegación principal -->
    <header style="padding: 20px 40px; display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid rgba(255,255,255,0.05);">
        <h1 style="font-size:1.2rem; color:var(--accent);">🚀 Mi Proyecto</h1>
        <nav>
            <ul style="list-style:none; display:flex; gap:24px;">
                <li><a href="#inicio" style="color:#e6edf3; text-decoration:none;">Inicio</a></li>
                <li><a href="#sobre-mi" style="color:#e6edf3; text-decoration:none;">Sobre Mí</a></li>
                <li><a href="#contacto" style="color:#e6edf3; text-decoration:none;">Contacto</a></li>
            </ul>
        </nav>
    </header>

    <!-- MAIN: Contenido principal -->
    <main style="max-width:900px; margin:0 auto; padding:40px 20px;">
        
        <section id="inicio">
            <div class="glass-card">
                <h2>¡Hola Mundo! 👋</h2>
                <p>Este es mi primer proyecto web usando HTML, CSS y JavaScript de forma profesional.</p>
                <button id="btn-greet" onclick="saludar()" style="margin-top:16px; padding:12px 24px; background:var(--accent); border:none; border-radius:8px; color:white; cursor:pointer; font-size:1rem;">
                    Hacer clic ✨
                </button>
                <p id="mensaje" style="margin-top:12px; opacity:0; transition:opacity 0.5s;"></p>
            </div>
        </section>

        <section id="sobre-mi" style="margin-top:40px;">
            <div class="glass-card">
                <h2>Sobre Mí</h2>
                <p>Soy aprendiz de programación web. Estoy aprendiendo HTML, CSS y JavaScript con GlassLearn.</p>
            </div>
        </section>

    </main>

    <!-- FOOTER -->
    <footer style="text-align:center; padding:24px; border-top:1px solid rgba(255,255,255,0.05); opacity:0.6; font-size:0.85rem;">
        <p>&copy; 2026 Mi Proyecto Web. Construido con GlassLearn 🚀</p>
    </footer>

    <!-- JavaScript al final del body -->
    <script>
        function saludar() {
            const msg = document.getElementById('mensaje');
            const hora = new Date().getHours();
            const saludo = hora < 12 ? 'Buenos días' : hora < 18 ? 'Buenas tardes' : 'Buenas noches';
            msg.textContent = saludo + ', ¡bienvenido a la web! 🌐';
            msg.style.opacity = '1';
            msg.style.color = '#6d5dfc';
        }

        // El DOM está listo cuando se ejecuta este script (está al final del body)
        console.log('✅ HTML, CSS y JS conectados correctamente.');
    </script>

</body>
</html>`
            },
            "deliverables": [
                "Comprensión del ciclo petición-respuesta HTTP",
                "Proyecto boilerplate descargado y abierto en VS Code",
                "Primer console.log ejecutado en DevTools"
            ],
            "quiz": [
                {
                    "question": "¿Qué significa el código de estado HTTP 404?",
                    "options": [
                        "El servidor tuvo un error interno",
                        "El recurso solicitado no fue encontrado en el servidor",
                        "La petición fue exitosa"
                    ],
                    "correct": 1,
                    "explanation": "404 = Not Found. Significa que el servidor respondió correctamente pero el archivo/ruta solicitada no existe. El 200 es éxito, el 500 es error del servidor."
                },
                {
                    "question": "¿Qué es el DOM?",
                    "options": [
                        "Un servidor especial para páginas grandes",
                        "La representación en memoria del HTML que JavaScript puede modificar",
                        "Un formato de imágenes para la web"
                    ],
                    "correct": 1,
                    "explanation": "El DOM (Document Object Model) convierte tu HTML en un árbol de objetos que JavaScript puede leer y modificar en tiempo real, sin recargar la página."
                }
            ],
            "initScript": (GamesEngine) => {
                GamesEngine.initContainer();
                const gameContent = document.getElementById('game-content');

                const flow = [
                    { step: '1', label: 'Tecleas la URL', color: '#6d5dfc' },
                    { step: '2', label: 'DNS traduce el dominio al IP', color: '#00d4b4' },
                    { step: '3', label: 'Navegador envía HTTP Request', color: '#ffd700' },
                    { step: '4', label: 'Servidor responde con HTML', color: '#ff6464' },
                    { step: '5', label: 'Navegador renderiza la página', color: '#b464ff' }
                ];

                const shuffled = [...flow].sort(() => Math.random() - 0.5);
                let sorted = [];

                gameContent.innerHTML = `
                    <div class="glass-panel p-4">
                        <h4 class="mb-3">🌐 Ordena el Ciclo HTTP</h4>
                        <p class="text-xs mb-3">Arrastra los pasos en el orden correcto del ciclo petición-respuesta</p>
                        <div id="source-steps" style="display:flex; flex-direction:column; gap:8px; margin-bottom:20px;">
                            ${shuffled.map(s => `
                                <div class="drag-step glass-panel" draggable="true" data-step="${s.step}" 
                                    style="padding:10px 15px; cursor:grab; border-left:3px solid ${s.color}; transition:0.2s;"
                                    ondragstart="event.dataTransfer.setData('step','${s.step}')">
                                    ${s.label}
                                </div>
                            `).join('')}
                        </div>
                        <div id="target-area" style="min-height:60px; border:2px dashed rgba(255,255,255,0.15); border-radius:12px; padding:10px; display:flex; flex-direction:column; gap:6px;"
                            ondragover="event.preventDefault()"
                            ondrop="
                                const step = event.dataTransfer.getData('step');
                                const el = document.querySelector('[data-step=\\''+step+'\\']');
                                document.getElementById('target-area').appendChild(el);
                            ">
                            <p style="opacity:0.4; font-size:0.75rem; text-align:center;">Suelta aquí en orden</p>
                        </div>
                        <button class="glass-btn btn-primary mt-3" onclick="
                            const items = document.querySelectorAll('#target-area .drag-step');
                            const order = Array.from(items).map(i => i.dataset.step);
                            const correct = ['1','2','3','4','5'];
                            const ok = order.join(',') === correct.join(',');
                            this.textContent = ok ? '✅ ¡Correcto! (+500 XP)' : '❌ Intenta de nuevo';
                            this.style.background = ok ? '#00ffcc' : '#ff4d4d';
                            this.style.color = '#000';
                            if(ok) { GamesEngine.addPoints(500); GamesEngine.showFlashFeedback('#00ffcc'); }
                        ">Verificar Orden</button>
                    </div>
                `;

                GamesEngine.startTimer();
            }
        }
    ]
};
