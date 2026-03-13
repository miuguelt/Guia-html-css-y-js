// Auto-generado para preservar el 100% del contenido original
export const htmlModule = {
    "category": "Módulo 1: HTML Exhaustivo",
    "title": "Módulo 1: HTML Exhaustivo",
    "levels": [
        {
            "id": "html_what_is",
            "shortTitle": "¿Qué es HTML?",
            "title": "HTML: La Base de Toda Página Web",
            "content": `
                    <div class="gl-card spotlight-target">
                        <div class="quote-icon">🌐</div>
                        <div class="quote-text">"Todo gran edificio comienza con una base sólida. HTML es tu cemento digital."</div>
                    </div>
                    <h2>¿Qué es HTML y para qué sirve?</h2>
                    <p>HTML significa <strong>HyperText Markup Language</strong> (Lenguaje de Marcado de Hipertexto). No es un lenguaje de programación — es un lenguaje de <strong>estructura</strong>. Le dice al navegador qué hay en la página: un título, un párrafo, una imagen, un botón.</p>

                    <div class="gl-card bg-opacity-10 mb-4">
                        <p class="font-bold mb-2">🏠 Analogía</p>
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

                    <div class="gl-card border-accent mb-4">
                        <p class="font-bold mb-2">💡 Etiquetas vacías</p>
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

                    <div class="gl-card p-4">
                        <h4 class="mb-2">Partes del Boilerplate</h4>
                        <ul>
                            <li><code>&lt;!DOCTYPE html&gt;</code> — Le dice al navegador que es HTML5 moderno.</li>
                            <li><code>&lt;html lang="es"&gt;</code> — Contenedor raíz. El idioma ayuda al SEO y accesibilidad.</li>
                            <li><code>&lt;head&gt;</code> — Información invisible: título, estilos, configuración.</li>
                            <li><code>&lt;body&gt;</code> — Todo lo <strong>visible</strong> para el usuario va aquí.</li>
                        </ul>
                    </div>
                `,
            "guidedExercise": `
                    <h4>Ejercicio: Tu primera página web</h4>
                    <ol>
                        <li>Abre <strong>Visual Studio Code</strong>.</li>
                        <li>Crea un archivo llamado <code>index.html</code>.</li>
                        <li>Escribe <code>!</code> y presiona <strong>Tab</strong> para generar la estructura base.</li>
                        <li>Dentro del <code>&lt;body&gt;</code>, escribe: <code>&lt;h1&gt;Hola, soy [tu nombre]&lt;/h1&gt;</code>.</li>
                        <li>Guarda con <code>Ctrl+S</code> y ábrelo en tu navegador.</li>
                    </ol>
                    <div class="gl-card bg-opacity-10 mt-3">
                        <p class="font-bold mb-1">📋 Resultado esperado:</p>
                        <pre class="language-html"><code>&lt;body&gt;
    &lt;h1&gt;Hola, soy Miguel&lt;/h1&gt;
&lt;/body&gt;</code></pre>
                        <p class="text-sm">Verás tu nombre en letras grandes y negritas.</p>
                    </div>
                `,
            "testingSteps": "\n                    <ul>\n                        <li><strong>✅ ¿Ves un título grande?</strong> El <code>&lt;h1&gt;</code> funcionó.</li>\n                        <li><strong>🔍 Inspecciona:</strong> Clic derecho en la página → \"Inspeccionar\" → verás el HTML en vivo.</li>\n                        <li><strong>⚠️ No funciona:</strong> Asegúrate de que el archivo tenga extensión <code>.html</code> (no <code>.txt</code>).</li>\n                    </ul>\n                ",
            "didacticGame": {
                "type": "matching",
                "title": "¿Cuál es cuál?",
                "instructions": "Relaciona cada parte del boilerplate con su función.",
                "pairs": [
                    {
                        "tag": "<!DOCTYPE html>",
                        "function": "Indica que es HTML5 moderno"
                    },
                    {
                        "tag": "<head>",
                        "function": "Contiene info invisible (título, estilos)"
                    },
                    {
                        "tag": "<body>",
                        "function": "Todo lo visible para el usuario"
                    },
                    {
                        "tag": "lang='es'",
                        "function": "Define el idioma para SEO y accesibilidad"
                    }
                ]
            },
            "deliverables": [
                "Boilerplate Maestro (Archivo index.html con estructura semántica completa y meta-datos)",
                "Estructura Base (Inclusión de h1, párrafo y comentarios técnicos explicando cada sección)"
            ],
            "quiz": [
                {
                    "question": "¿Qué significa HTML?",
                    "options": [
                        "High Text Markup Language",
                        "HyperText Markup Language",
                        "HyperText Modern Language"
                    ],
                    "correct": 1,
                    "explanation": "HTML = HyperText Markup Language. 'HyperText' porque puede enlazar documentos, 'Markup' porque usa etiquetas para marcar el contenido."
                },
                {
                    "question": "¿Dónde va todo el contenido visible de una página HTML?",
                    "options": [
                        "En el <head>",
                        "En el <html>",
                        "En el <body>"
                    ],
                    "correct": 2,
                    "explanation": "El <body> contiene todo lo que el usuario verá: textos, imágenes, botones, etc. El <head> tiene meta-información que el navegador usa internamente."
                }
            ]
        },
        {
            "id": "html_text_format",
            "shortTitle": "Texto y Formato",
            "title": "Etiquetas de Texto: Encabezados, Párrafos y Énfasis",
            "content": `
                    <div class="gl-card spotlight-target">
                        <div class="quote-icon">✍️</div>
                        <div class="quote-text">"El texto bien estructurado es el primer paso hacia una web profesional y accesible."</div>
                    </div>
                    <h2>Encabezados: La Jerarquía del Contenido</h2>
                    <p>HTML tiene 6 niveles de encabezados (<code>&lt;h1&gt;</code> al <code>&lt;h6&gt;</code>). El <code>&lt;h1&gt;</code> es el más importante — solo debe haber <strong>uno por página</strong> (es crítico para SEO).</p>
                    <pre class="language-html"><code>&lt;h1&gt;Título Principal (uno por página)&lt;/h1&gt;
&lt;h2&gt;Sección Principal&lt;/h2&gt;
&lt;h3&gt;Subsección&lt;/h3&gt;
&lt;h4&gt;Sub-subsección&lt;/h4&gt;</code></pre>

                    <div class="gl-card border-warning mb-4">
                        <p class="font-bold mb-2">⚠️ Error Común</p>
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

                    <div class="gl-card border-accent mb-4">
                        <p class="font-bold mb-2">💡 Semántica vs Estilo Visual</p>
                        <p><code>&lt;strong&gt;</code> significa "importante" (no solo negrita). Los lectores de pantalla lo pronuncian con énfasis. <code>&lt;b&gt;</code> solo es visual. Usa siempre la versión semántica.</p>
                    </div>

                    <h2>Contenedores Genéricos: div y span</h2>
                    <pre class="language-html"><code>&lt;!-- div: contenedor de bloque (ocupa toda la línea) --&gt;
&lt;div class="gl-card p-4"&gt;
    &lt;h2&gt;Título de Tarjeta&lt;/h2&gt;
    &lt;p&gt;Contenido de la tarjeta.&lt;/p&gt;
&lt;/div&gt;

&lt;!-- span: contenedor en línea (solo ocupa su contenido) --&gt;
&lt;p&gt;El precio es &lt;span class="gl-badge"&gt;$50.000&lt;/span&gt; COP.&lt;/p&gt;</code></pre>
                `,
            "guidedExercise": `
                    <h4>Ejercicio: Página de Presentación Personal</h4>
                    <ol>
                        <li>Abre tu <code>index.html</code>.</li>
                        <li>Agrega tu nombre en un <code>&lt;h1&gt;</code>.</li>
                        <li>Crea un párrafo <code>&lt;p&gt;</code> que diga: "Soy aprendiz del SENA y me apasiona la tecnología".</li>
                        <li>Usa <code>&lt;strong&gt;</code> para resaltar la palabra <strong>tecnología</strong>.</li>
                        <li>Agrega un <code>&lt;h2&gt;</code> que diga "Mis Objetivos".</li>
                    </ol>
                    <div class="gl-card bg-opacity-10 mt-3">
                        <p class="font-bold mb-1">📋 Resultado esperado:</p>
                        <pre class="language-html"><code>&lt;h1&gt;Sena&lt;/h1&gt;
&lt;p&gt;Soy aprendiz del SENA y me apasiona la &lt;strong&gt;tecnología&lt;/strong&gt;.&lt;/p&gt;
&lt;h2&gt;Mis Objetivos&lt;/h2&gt;</code></pre>
                    </div>
                `,
            "testingSteps": "\n                    <ul>\n                        <li><strong>Paso 1:</strong> Abre el archivo en el navegador.</li>\n                        <li><strong>Paso 2:</strong> El <code>&lt;h1&gt;</code> debe ser el texto más grande.</li>\n                        <li><strong>Paso 3:</strong> Clic derecho → Inspeccionar → verifica la jerarquía en el panel Elements.</li>\n                        <li><strong>Paso 4:</strong> Verifica que <code>&lt;strong&gt;</code> aparezca en negrita.</li>\n                    </ul>\n                ",
            "didacticGame": {
                "type": "matching",
                "title": "Etiqueta Correcta",
                "instructions": "¿Cuál etiqueta usarías para cada situación?",
                "pairs": [
                    {
                        "tag": "<h1>",
                        "function": "Título más importante de la página"
                    },
                    {
                        "tag": "<p>",
                        "function": "Bloque de texto / párrafo"
                    },
                    {
                        "tag": "<strong>",
                        "function": "Palabra clave con importancia semántica"
                    },
                    {
                        "tag": "<span>",
                        "function": "Dar estilo a parte de un texto en línea"
                    }
                ]
            },
            "deliverables": [
                "Página de Biografía Semántica (Uso correcto de h1-h3, p y etiquetas de énfasis strong/em)",
                "Layout Atómico (Implementación de div y span para control de flujo y estilos puntuales)"
            ],
            "quiz": [
                {
                    "question": "¿Cuántos &lt;h1&gt; debe tener una página web idealmente?",
                    "options": [
                        "Tantos como necesites",
                        "Exactamente uno",
                        "Máximo tres"
                    ],
                    "correct": 1,
                    "explanation": "Solo debe haber UN <h1> por página. Es el título principal y los motores de búsqueda (Google) lo usan para entender el tema de la página. Tener varios confunde al SEO."
                },
                {
                    "question": "¿Cuál es la diferencia entre &lt;div&gt; y &lt;span&gt;?",
                    "options": [
                        "div es para HTML antiguo, span es moderno",
                        "div es un contenedor de bloque, span es de línea",
                        "Son exactamente iguales"
                    ],
                    "correct": 1,
                    "explanation": "<div> es un elemento de bloque: ocupa todo el ancho disponible. <span> es de línea: solo ocupa el espacio de su contenido."
                }
            ]
        },
        {
            "id": "html_ui_fixer",
            "shortTitle": "🎮 UI-Fixer",
            "title": "🎮 RETO GEN Z: UI-Fixer (Instagram Edition)",
            "content": `
                <p class="mb-4">Tu misión: La interfaz de esta "Gram-App" está rota. Arrastra las etiquetas correctas a sus lugares semánticos para ganar likes virtuales y puntos de experiencia.</p>
                <div id="uifixer-game-container"></div>
            `,
            "deliverables": [
                "gram_app_reparada.html (Interfaz reparada con etiquetas semánticas: header, main, nav, footer)",
                "Informe de Accesibilidad (Breve análisis en .txt o .md sobre el impacto del uso de etiquetas semánticas)"
            ],
            "initScript": (GamesEngine) => {
                const gameData = {
                    slots: [
                        { id: 'header', label: 'Encabezado (Logo/User)', correct: '<header>', tip: 'El <header> agrupa los elementos de introducción o logos, facilitando la navegación de los lectores de pantalla.' },
                        { id: 'main-img', label: 'Imagen Principal', correct: '<img>', tip: 'La etiqueta <img> requiere el atributo alt para que personas invidentes sepan qué contiene la imagen.' },
                        { id: 'actions', label: 'Botones (Like/Comment)', correct: '<nav>', tip: 'El <nav> indica al navegador que el contenido son enlaces de navegación importantes, mejorando el SEO.' },
                        { id: 'caption', label: 'Pie de Foto', correct: '<footer>', tip: 'El <footer> se usa para información legal, autoría o pies de foto, cerrando la semántica de la sección.' }
                    ],
                    options: ['<header>', '<img>', '<nav>', '<footer>', '<div>', '<section>', '<span>', '<main>', '<article>', '<aside>']
                };

                const container = document.getElementById('uifixer-game-container');
                if (!container) return;
                GamesEngine.initContainer(container);
                const gameContent = document.getElementById('game-content');

                // Pantalla de Misión Inicial
                gameContent.innerHTML = `
                    <div id="mission-overlay" style="position: absolute; inset: 0; background: rgba(0,0,0,0.8); backdrop-filter: blur(15px); z-index: 1000; border-radius: 15px; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 2rem; text-align: center; border: 1px solid rgba(0,255,204,0.3);">
                        <div style="font-size: 3rem; margin-bottom: 1rem;">🛰️</div>
                        <h3 style="color: #00ffcc; font-family: 'Outfit', sans-serif; margin-bottom: 1rem;">MISIÓN: REPARACIÓN SEMÁNTICA</h3>
                        <p style="max-width: 400px; color: rgba(255,255,255,0.8); line-height: 1.6; margin-bottom: 2rem; font-size: 0.9rem;">
                            La interfaz de nuestra App está desestructurada. Los motores de búsqueda no la entienden y la accesibilidad es nula. 
                            <br><br>
                            <strong>TU TAREA:</strong> Arrastra las etiquetas correctas a sus contenedores. 
                            <br>⚠️ <strong>CUIDADO:</strong> Cada error debilita la estabilidad del sistema.
                        </p>
                        <button id="start-mission-btn" class="glass-button" style="background: #00ffcc; color: #000; border: none; font-weight: bold; width: 220px;">INICIAR SECUENCIA</button>
                    </div>
                    <div id="game-workspace" style="display: none; grid-template-columns: 1fr 1fr; gap: 2rem; width: 100%; opacity: 0; transition: opacity 0.5s ease;">
                        <div id="app-mockup" style="border: 2px solid rgba(0,255,204,0.1); border-radius: 24px; padding: 1.5rem; background: rgba(0,0,0,0.4); box-shadow: inset 0 0 20px rgba(0,255,204,0.05);">
                            <div id="slots-container">
                                ${gameData.slots.map((slot, index) => `
                                    <div class="drop-zone" data-slot="${slot.id}" style="height: 65px; margin: 12px 0; border: 2px dashed rgba(0,255,204,0.2); border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 0.7rem; color: rgba(0,255,204,0.5); transition: all 0.3s ease; background: rgba(0,255,204,0.02);">
                                        <span class="placeholder-text">[${slot.label}]</span>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                        <div id="tag-palette-container" style="display: flex; flex-direction: column; gap: 15px;">
                            <div style="font-size: 0.75rem; color: #ffde59; border-bottom: 1px solid rgba(255,222,89,0.2); padding-bottom: 5px; letter-spacing: 1px;">ETIQUETAS DISPONIBLES</div>
                            <div id="tag-palette" style="display: flex; flex-wrap: wrap; gap: 10px;">
                                ${gameData.options.sort(() => Math.random() - 0.5).map(tag => `
                                    <div class="drag-tag" draggable="true" data-tag="${tag}" style="padding: 10px 14px; cursor: grab; background: rgba(255,255,255,0.05); border-radius: 8px; border: 1px solid rgba(255,255,255,0.1); font-family: 'Fira Code', monospace; font-size: 0.85rem; transition: all 0.2s ease;">
                                        ${tag}
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                `;

                const startBtn = document.getElementById('start-mission-btn');
                const overlay = document.getElementById('mission-overlay');
                const workspace = document.getElementById('game-workspace');

                startBtn.addEventListener('click', () => {
                    overlay.style.animation = 'flashFade 0.5s ease-out forwards';
                    setTimeout(() => {
                        overlay.style.display = 'none';
                        workspace.style.display = 'grid';
                        setTimeout(() => workspace.style.opacity = '1', 50);
                        initDragAndDrop();
                        GamesEngine.startTimer();
                    }, 500);
                });

                function initDragAndDrop() {
                    const tags = document.querySelectorAll('.drag-tag');
                    const zones = document.querySelectorAll('.drop-zone');

                    tags.forEach(tag => {
                        tag.addEventListener('dragstart', (e) => {
                            e.target.style.opacity = '0.5';
                            e.dataTransfer.setData('text/plain', e.target.dataset.tag);
                        });
                        tag.addEventListener('dragend', (e) => e.target.style.opacity = '1');
                    });

                    zones.forEach(zone => {
                        zone.addEventListener('dragover', (e) => {
                            e.preventDefault();
                            if (!zone.classList.contains('correct-drop')) {
                                zone.style.borderColor = '#00ffcc';
                                zone.style.background = 'rgba(0, 255, 204, 0.05)';
                            }
                        });

                        zone.addEventListener('dragleave', () => {
                            if (!zone.classList.contains('correct-drop')) {
                                zone.style.borderColor = 'rgba(0,255,204,0.2)';
                                zone.style.background = 'rgba(0,255,204,0.02)';
                            }
                        });

                        zone.addEventListener('drop', (e) => {
                            e.preventDefault();
                            const tagStr = e.dataTransfer.getData('text/plain');
                            const slotId = zone.dataset.slot;
                            const slot = gameData.slots.find(s => s.id === slotId);

                            if (slot.correct === tagStr) {
                                zone.classList.add('correct-drop');
                                zone.innerHTML = `<div style="color: #00ffcc; font-family: 'Fira Code', monospace; font-size: 1rem; font-weight: bold;">${tagStr}</div>`;
                                zone.style.borderColor = '#00ffcc';
                                zone.style.background = 'rgba(0, 255, 204, 0.15)';
                                zone.style.borderStyle = 'solid';

                                GamesEngine.showLearningSnippet("Semántica HTML", slot.tip);
                                GamesEngine.flashScreen('rgba(0, 255, 204, 0.1)');
                                GamesEngine.addPoints(150);
                                checkWin();
                            } else {
                                GamesEngine.subtractEnergy(20);
                                GamesEngine.showFlashFeedback("-ENERGY");
                                zone.style.borderColor = '#ff4d4d';
                                zone.style.background = 'rgba(255, 77, 77, 0.1)';
                                setTimeout(() => {
                                    if (!zone.classList.contains('correct-drop')) {
                                        zone.style.borderColor = 'rgba(0,255,204,0.2)';
                                        zone.style.background = 'rgba(0,255,204,0.02)';
                                    }
                                }, 1000);
                                GamesEngine.resetStreak();
                            }
                        });
                    });
                }

                function checkWin() {
                    const completed = Array.from(document.querySelectorAll('.drop-zone')).every(z => z.classList.contains('correct-drop'));
                    if (completed) {
                        GamesEngine.stopTimer();
                        const summary = "¡App Reparada! Has aplicado etiquetas semánticas fundamentales (header, image, nav, footer) para mejorar la accesibilidad y el SEO.";
                        setTimeout(() => {
                            GamesEngine.showGameOver("🚀 SISTEMA RESTAURADO", GamesEngine.state.currentScore, summary);
                        }, 500);
                    }
                }
            }
        },
        {
            "id": "html_multimedia_master",
            "shortTitle": "🖼️ Multimedia y Optimización",
            "title": "Multimedia 360°: De la Imagen al Video y SVG",
            "content": `
                    <div class="gl-card spotlight-target">
                        <div class="quote-icon">🎬</div>
                        <div class="quote-text">"La web moderna no es solo texto; es una experiencia sensorial optimizada."</div>
                    </div>
                    
                    <h2>1. Imágenes: Más allá de lo básico</h2>
                    <pre class="language-html"><code>&lt;!-- figure agrupa imagen + pie de foto de forma semántica --&gt;
&lt;figure&gt;
    &lt;img src="paisaje.webp" alt="Montañas nevadas en los Andes" loading="lazy" width="800" height="400"&gt;
    &lt;figcaption&gt;Fig. 1 — Los Andes colombianos a 4.000 msnm.&lt;/figcaption&gt;
&lt;/figure&gt;

&lt;!-- picture: Adaptabilidad total --&gt;
&lt;picture&gt;
    &lt;source media="(min-width: 1024px)" srcset="hero-desktop.webp"&gt;
    &lt;source media="(min-width: 600px)" srcset="hero-tablet.webp"&gt;
    &lt;img src="hero-mobile.webp" alt="Bienvenida al curso"&gt;
&lt;/picture&gt;</code></pre>

                    <div class="gl-card border-accent mb-4">
                        <p class="font-bold mb-2">💎 Formatos de Próxima Generación</p>
                        <ul>
                            <li><strong>WebP/AVIF:</strong> Compresión extrema sin pérdida de calidad.</li>
                            <li><strong>SVG:</strong> Gráficos vectoriales que nunca se pixelan. Ideal para logos.</li>
                        </ul>
                    </div>

                    <h2>2. Video y Audio Nativo</h2>
                    <p>Olvídate de plugins pesados. HTML5 maneja multimedia de forma nativa:</p>
                    <pre class="language-html"><code>&lt;!-- Video con controles y fallback --&gt;
&lt;video controls poster="miniatura.jpg" width="100%"&gt;
    &lt;source src="tutorial.mp4" type="video/mp4"&gt;
    &lt;source src="tutorial.webm" type="video/webm"&gt;
    Tu navegador no soporta videos. &lt;a href="tutorial.mp4"&gt;Descárgalo aquí&lt;/a&gt;.
&lt;/video&gt;

&lt;!-- Audio minimalista --&gt;
&lt;audio controls&gt;
    &lt;source src="podcast.mp3" type="audio/mpeg"&gt;
    Escucha la lección en audio.
&lt;/audio&gt;</code></pre>

                    <h2>3. Gráficos Vectoriales (SVG)</h2>
                    <p>El SVG es código. Puedes cambiarle el color con CSS:</p>
                    <pre class="language-html"><code>&lt;svg width="100" height="100" viewBox="0 0 100 100"&gt;
    &lt;circle cx="50" cy="50" r="40" stroke="var(--gl-accent)" stroke-width="3" fill="transparent" /&gt;
&lt;/svg&gt;</code></pre>
                `,
            "guidedExercise": `
                    <h4>Evidencia de Desempeño: Portafolio Multimedia</h4>
                    <p>Como aprendiz SENA, debes crear una sección de recursos altamente optimizada.</p>
                    <ol>
                        <li>Implementa un <code>&lt;video&gt;</code> que ocupe el 100% de su contenedor con <code>controls</code>.</li>
                        <li>Crea un ícono <code>&lt;svg&gt;</code> simple (un círculo o cuadrado) e insértalo directamente en el HTML.</li>
                        <li>Añade una galería de 3 imágenes usando <code>figure</code> y <code>loading="lazy"</code>.</li>
                        <li>Asegúrate de que el <code>alt</code> de cada recurso sea descriptivo para accesibilidad.</li>
                    </ol>
                `,
            "testingSteps": `
                    <ul>
                        <li><strong>🔍 Debugging:</strong> Abre Network en DevTools y verifica que las imágenes WebP pesen menos de 100KB.</li>
                        <li><strong>🔊 Audio Check:</strong> Verifica que los controles de audio/video respondan al teclado (Espacio para pausar).</li>
                        <li><strong>📐 Scalability:</strong> Haz zoom al SVG al 500% y comprueba que no se pixela.</li>
                    </ul>
                `,
            "didacticGame": {
                "type": "sort",
                "title": "Jerarquía de Formatos",
                "instructions": "Ordena los formatos de imagen del más optimizado al menos optimizado para la web actual.",
                "categories": [
                    { "label": "Modernos (Recomendados)", "attributes": ["WebP", "AVIF", "SVG"] },
                    { "label": "Tradicionales", "attributes": ["PNG", "JPG", "GIF"] }
                ]
            },
            "deliverables": [
                "Galería de Alto Rendimiento (HTML con uso de figure, figcaption y loading='lazy' en imágenes WebP/SVG)",
                "Video Player Nativo (Implementación de etiqueta video con controles y formatos de respaldo)"
            ],
            "quiz": [
                {
                    "question": "¿Cuál es la principal ventaja de usar el formato SVG para logos?",
                    "options": [
                        "Es más rápido de cargar que un JPG",
                        "Es un gráfico vectorial que nunca pierde calidad al escalarse",
                        "Permite reproducir sonido"
                    ],
                    "correct": 1,
                    "explanation": "SVG (Scalable Vector Graphics) se basa en vectores matemáticos, lo que permite escalarlo a cualquier tamaño (desde un favor de 16px hasta una valla publicitaria) sin que se vea borroso."
                },
                {
                    "question": "¿Qué atributo es CRÍTICO para que las imágenes largas no ralenticen la carga inicial del sitio?",
                    "options": [
                        "alt",
                        "loading='lazy'",
                        "controls"
                    ],
                    "correct": 1,
                    "explanation": "lazy loading indica al navegador que no descargue la imagen hasta que el usuario se acerque a ella mediante el scroll, ahorrando datos y tiempo de carga."
                }
            ]
        },
        {
            "id": "html_tables_lists",
            "shortTitle": "📊 Datos Estructurados",
            "title": "Tablas y Listas: Organizando Información SENA",
            "content": `
                    <div class="gl-card spotlight-target">
                        <div class="quote-icon">📋</div>
                        <div class="quote-text">"La estructura es el esqueleto de la usabilidad."</div>
                    </div>

                    <h2>1. Listas: Más que simples viñetas</h2>
                    <pre class="language-html"><code>&lt;!-- Lista desordenada (Bullet points) --&gt;
&lt;ul&gt;
    &lt;li&gt;Accesibilidad (A11Y)&lt;/li&gt;
    &lt;li&gt;Semántica&lt;/li&gt;
&lt;/ul&gt;

&lt;!-- Lista ordenada (Pasos) --&gt;
&lt;ol&gt;
    &lt;li&gt;Analizar requerimientos&lt;/li&gt;
    &lt;li&gt;Desarrollar código&lt;/li&gt;
&lt;/ol&gt;</code></pre>

                    <h2>2. Tablas Semánticas</h2>
                    <p>Las tablas deben usarse solo para DATOS, no para diseño:</p>
                    <pre class="language-html"><code>&lt;table class="gl-table"&gt;
    &lt;thead&gt;
        &lt;tr&gt;
            &lt;th&gt;Competencia&lt;/th&gt;
            &lt;th&gt;Estado&lt;/th&gt;
        &lt;/tr&gt;
    &lt;/thead&gt;
    &lt;tbody&gt;
        &lt;tr&gt;
            &lt;td&gt;Desarrollo Front-end&lt;/td&gt;
            &lt;td&gt;&lt;span class="gl-badge"&gt;En Proceso&lt;/span&gt;&lt;/td&gt;
        &lt;/tr&gt;
    &lt;/tbody&gt;
&lt;/table&gt;</code></pre>
                `,
            "guidedExercise": `
                    <h4>Evidencia: Estructura de Proyecto</h4>
                    <ol>
                        <li>Crea una lista ordenada con 3 pasos para inscribirse en el SENA.</li>
                        <li>Crea una tabla con 2 columnas: "Materia" y "Dificultad".</li>
                        <li>Agrega al menos 2 filas de datos a tu tabla.</li>
                    </ol>
                    <div class="gl-card bg-opacity-10 mt-3">
                        <p class="font-bold mb-1">📋 Resultado esperado:</p>
                        <pre class="language-html"><code>&lt;ol&gt;
    &lt;li&gt;Registro en Sofía Plus&lt;/li&gt;
    &lt;!-- ... --&gt;
&lt;/ol&gt;
&lt;table class="gl-table"&gt;
    &lt;tr&gt;
        &lt;th&gt;Materia&lt;/th&gt;
        &lt;th&gt;Dificultad&lt;/th&gt;
    &lt;/tr&gt;
    &lt;tr&gt;
        &lt;td&gt;HTML5&lt;/td&gt;
        &lt;td&gt;Media&lt;/td&gt;
    &lt;/tr&gt;
&lt;/table&gt;</code></pre>
                    </div>
                `,
            "testingSteps": `
                    <ul>
                        <li><strong>🔍 A11Y:</strong> Verifica que los <code>&lt;th&gt;</code> tengan texto descriptivo.</li>
                        <li><strong>🔍 Responsive:</strong> ¿La tabla se desborda en móvil? Si es así, envuélvela en un <code>div</code> con <code>overflow-x: auto</code>.</li>
                    </ul>
                `,
            "deliverables": [
                "Guía de Proceso SENA (Lista ordenada y desordenada correctamente estructurada)",
                "Matriz de Competencias (Tabla semántica usando thead, tbody y th para datos tabulados)"
            ],
            "quiz": [
                {
                    "question": "¿Cuál etiqueta usarías para los encabezados de columna en una tabla?",
                    "options": [
                        "<td> con class='header'",
                        "<th> — encabezado de tabla semántico",
                        "<caption>"
                    ],
                    "correct": 1,
                    "explanation": "<th> (table header) tiene semántica propia: define que esa celda es un encabezado de fila o columna. Los lectores de pantalla lo anuncian diferente al <td>, mejorando la accesibilidad de la tabla."
                },
                {
                    "question": "¿Para qué usarías una lista <ol> en lugar de <ul>?",
                    "options": [
                        "Cuando el orden de los elementos importa (pasos, rankings, instrucciones)",
                        "Cuando quieres que los items se vean numerados visualmente",
                        "Son idénticos, solo cambia la apariencia"
                    ],
                    "correct": 0,
                    "explanation": "<ol> (ordered list) comunica al navegador y lectores de pantalla que el ORDEN importa semánticamente, como una receta o los pasos de un proceso. <ul> es para listas donde el orden no tiene relevancia."
                }
            ]
        },
        {
            "id": "html_media_deep",
            "shortTitle": "📼 Optimización Multimedia",
            "title": "Carga y Optimización: WebP, SVG y Lazy Loading",
            "content": `
                <div class="gl-card spotlight-target">
                    <div class="quote-icon">⚡</div>
                    <div class="quote-text">"La velocidad es la primera forma de accesibilidad."</div>
                </div>
                <h2>Optimización con lazy loading</h2>
                <p>Aprende a usar el atributo <code>loading="lazy"</code> para que tu web vuele.</p>
            `,
            "deliverables": [
                "galeria_optimizada.html"
            ],
            "quiz": [
                {
                    "question": "¿Qué hace el atributo loading='lazy'?",
                    "options": [
                        "Hace que la imagen se vea borrosa",
                        "Retrasa la carga de la imagen hasta que es necesaria",
                        "Cambia el formato de la imagen automáticamente"
                    ],
                    "correct": 1,
                    "explanation": "lazy loading es una técnica de optimización: las imágenes no se descargan al cargar la página, sino cuando el usuario las va a ver (hace scroll). Mejora drásticamente el tiempo de carga inicial."
                }
            ]
        },
        {
            "id": "html_forms_basic",
            "shortTitle": "Formularios desde Cero",
            "title": "Formularios HTML: Captura de Datos Paso a Paso",
            "content": "\n                    <div class=\"motivational-quote-card spotlight-target\">\n                        <div class=\"quote-icon\">📝</div>\n                        <div class=\"quote-text\">\"Los formularios son el puente entre el usuario y tu aplicación. Construye ese puente con cuidado.\"</div>\n                    </div>\n                    <h2>Anatomía de un Formulario</h2>\n                    <pre class=\"language-html\"><code>&lt;form action=\"/enviar\" method=\"post\"&gt;\n    &lt;!-- action: dónde se envían los datos --&gt;\n    &lt;!-- method: \"get\" (URL) o \"post\" (oculto, para datos sensibles) --&gt;\n\n    &lt;label for=\"nombre\"&gt;Tu nombre:&lt;/label&gt;\n    &lt;input type=\"text\" id=\"nombre\" name=\"nombre\" placeholder=\"Ej: Miguel\"&gt;\n\n    &lt;button type=\"submit\"&gt;Enviar&lt;/button&gt;\n&lt;/form&gt;</code></pre>\n\n                    <div class=\"info-box\">\n                        <p class=\"box-title\">💡 La dupla label + input</p>\n                        <p>El <code>for</code> del <code>&lt;label&gt;</code> debe coincidir con el <code>id</code> del <code>&lt;input&gt;</code>. Esto hace que al hacer clic en el label, el cursor salte al input — mejora la accesibilidad enormemente.</p>\n                    </div>\n\n                    <h2>Tipos de Input más Usados</h2>\n                    <pre class=\"language-html\"><code>&lt;input type=\"text\"&gt;       &lt;!-- Texto libre --&gt;\n&lt;input type=\"email\"&gt;      &lt;!-- Valida formato de email --&gt;\n&lt;input type=\"password\"&gt;   &lt;!-- Oculta caracteres --&gt;\n&lt;input type=\"number\"&gt;     &lt;!-- Solo números --&gt;\n&lt;input type=\"date\"&gt;       &lt;!-- Selector de fecha nativo --&gt;\n&lt;input type=\"checkbox\"&gt;   &lt;!-- Casilla de verificación --&gt;\n&lt;input type=\"radio\"&gt;      &lt;!-- Opción única del grupo --&gt;\n&lt;input type=\"file\"&gt;       &lt;!-- Subir archivos --&gt;\n&lt;input type=\"range\"&gt;      &lt;!-- Slider numérico --&gt;\n&lt;input type=\"color\"&gt;      &lt;!-- Selector de color nativo --&gt;</code></pre>\n\n                    <h2>Validación Nativa (sin JavaScript)</h2>\n                    <pre class=\"language-html\"><code>&lt;form&gt;\n    &lt;!-- required: campo obligatorio --&gt;\n    &lt;input type=\"text\" name=\"nombre\" required&gt;\n\n    &lt;!-- minlength/maxlength: longitud mínima/máxima --&gt;\n    &lt;input type=\"password\" minlength=\"8\" maxlength=\"20\" required&gt;\n\n    &lt;!-- min/max para números --&gt;\n    &lt;input type=\"number\" min=\"1\" max=\"100\" value=\"18\"&gt;\n\n    &lt;!-- pattern: expresión regular personalizada --&gt;\n    &lt;input type=\"text\" pattern=\"[A-Za-z]{3,}\" title=\"Solo letras, mínimo 3\"&gt;\n\n    &lt;button type=\"submit\"&gt;Validar&lt;/button&gt;\n&lt;/form&gt;</code></pre>\n\n                    <h2>Select, Textarea y Fieldset</h2>\n                    <pre class=\"language-html\"><code>&lt;!-- Lista desplegable --&gt;\n&lt;select name=\"ciudad\"&gt;\n    &lt;option value=\"\"&gt;Selecciona una ciudad&lt;/option&gt;\n    &lt;option value=\"bog\"&gt;Bogotá&lt;/option&gt;\n    &lt;option value=\"med\"&gt;Medellín&lt;/option&gt;\n&lt;/select&gt;\n\n&lt;!-- Área de texto multilínea --&gt;\n&lt;textarea name=\"comentario\" rows=\"4\" cols=\"50\"&gt;&lt;/textarea&gt;\n\n&lt;!-- Fieldset agrupa campos relacionados --&gt;\n&lt;fieldset&gt;\n    &lt;legend&gt;Información Personal&lt;/legend&gt;\n    &lt;input type=\"text\" placeholder=\"Nombre\"&gt;\n    &lt;input type=\"text\" placeholder=\"Apellido\"&gt;\n&lt;/fieldset&gt;</code></pre>\n                ",
            "guidedExercise": `
                    <h4>Ejercicio: Formulario de Registro SENA</h4>
                    <p>Crea un formulario de registro con los siguientes campos:</p>
                    <ol>
                        <li><strong>Datos Personales:</strong> Agrupa con <code>&lt;fieldset&gt;</code> y <code>&lt;legend&gt;</code>. Incluye:
                            <ul>
                                <li>Nombre (<code>type="text"</code>, <code>required</code>)</li>
                                <li>Email (<code>type="email"</code>, <code>required</code>)</li>
                                <li>Teléfono (<code>type="tel"</code>)</li>
                            </ul>
                        </li>
                        <li><strong>Programa de Interés:</strong> Agrupa con otro <code>&lt;fieldset&gt;</code>. Incluye:
                            <ul>
                                <li>Un <code>&lt;select&gt;</code> con al menos 3 opciones de programas SENA.</li>
                                <li>Un <code>&lt;textarea&gt;</code> para "¿Por qué quieres aprender?".</li>
                            </ul>
                        </li>
                        <li>Un botón de envío (<code>&lt;button type="submit"&gt;Inscribirme&lt;/button&gt;</code>).</li>
                    </ol>
                    <div class="gl-card bg-opacity-10 mt-3">
                        <p class="font-bold mb-1">📋 Resultado esperado (estructura):</p>
                        <pre class="language-html"><code>&lt;form action="#" method="post"&gt;
    &lt;fieldset&gt;
        &lt;legend&gt;Datos Personales&lt;/legend&gt;
        &lt;label for="nombre"&gt;Nombre:&lt;/label&gt;
        &lt;input type="text" id="nombre" name="nombre" required&gt;
        &lt;!-- ... otros campos ... --&gt;
    &lt;/fieldset&gt;
    &lt;fieldset&gt;
        &lt;legend&gt;Programa de Interés&lt;/legend&gt;
        &lt;select name="programa"&gt;
            &lt;option value="desarrollo"&gt;Desarrollo Web&lt;/option&gt;
            &lt;!-- ... otras opciones ... --&gt;
        &lt;/select&gt;
        &lt;!-- ... textarea ... --&gt;
    &lt;/fieldset&gt;
    &lt;button type="submit"&gt;Inscribirme&lt;/button&gt;
&lt;/form&gt;</code></pre>
                    </div>
                `,
            "testingSteps": "\n                    <ul>\n                        <li><strong>Paso 1:</strong> Intenta enviar el formulario sin llenar nada. Los campos <code>required</code> deben mostrar mensajes de validación nativos.</li>\n                        <li><strong>Paso 2:</strong> Escribe un email sin formato correcto (ej: \"hola\"). El navegador debe alertar que el formato es incorrecto.</li>\n                        <li><strong>Paso 3:</strong> Haz clic en el label de un campo. El cursor debe saltar al input correspondiente.</li>\n                    </ul>\n                ",
            "didacticGame": {
                "type": "matching",
                "title": "Input Correcto",
                "instructions": "¿Qué tipo de input usarías para cada campo de un formulario?",
                "pairs": [
                    {
                        "tag": "type='email'",
                        "function": "Campo de correo electrónico con validación"
                    },
                    {
                        "tag": "type='password'",
                        "function": "Contraseña con caracteres ocultos"
                    },
                    {
                        "tag": "type='date'",
                        "function": "Fecha de nacimiento con calendario nativo"
                    },
                    {
                        "tag": "type='checkbox'",
                        "function": "Aceptar términos y condiciones"
                    }
                ]
            },
            "deliverables": [
                "Formulario de Registro Validado (Uso de fieldset, legend y 5 tipos de inputs con validación nativa)",
                "Estructura de Captura (Implementación correcta de etiquetas label vinculadas por ID para accesibilidad)"
            ],
            "quiz": [
                {
                    "question": "¿Por qué conectamos el 'for' del label con el 'id' del input?",
                    "options": [
                        "Es solo una convención estética sin efecto real",
                        "Hace que el clic en el label active el input, mejorando la accesibilidad",
                        "Es obligatorio para que el formulario funcione"
                    ],
                    "correct": 1,
                    "explanation": "La conexión label-input mejora la usabilidad: al hacer clic en el texto del label, el cursor salta al campo. Crucial en dispositivos móviles y para personas con dificultades motoras."
                },
                {
                    "question": "¿Cuál es la diferencia entre method='get' y method='post' en un form?",
                    "options": [
                        "get es para formularios cortos, post para largos",
                        "get agrega los datos a la URL (visible), post los envía de forma oculta (seguro para datos privados)",
                        "Son idénticos, solo cambia la velocidad de envío"
                    ],
                    "correct": 1,
                    "explanation": "get: Los datos aparecen en la URL (ej: ?nombre=Miguel). Útil para búsquedas. post: Los datos van en el cuerpo de la solicitud (ocultos en la URL). Obligatorio para contraseñas, datos bancarios, etc."
                }
            ]
        },
        {
            "id": "html_meta_seo",
            "shortTitle": "Meta-Etiquetas y SEO",
            "title": "SEO y Meta-Etiquetas: Cómo te encuentra Google",
            "content": "\n                    <div class=\"motivational-quote-card spotlight-target\">\n                        <div class=\"quote-icon\">🔍</div>\n                        <div class=\"quote-text\">\"El mejor código es aquel que Google, los navegadores y los usuarios entenden perfectamente.\"</div>\n                    </div>\n                    <h2>¿Qué son las meta-etiquetas?</h2>\n                    <p>Las etiquetas <code>&lt;meta&gt;</code> van en el <code>&lt;head&gt;</code> y contienen información <strong>para el navegador y los motores de búsqueda</strong>, no visible para el usuario normal.</p>\n                    <pre class=\"language-html\"><code>&lt;head&gt;\n    &lt;meta charset=\"UTF-8\"&gt;\n    &lt;meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"&gt;\n    &lt;title&gt;Guía HTML | Aprende desde Cero&lt;/title&gt;\n\n    &lt;!-- SEO Básico --&gt;\n    &lt;meta name=\"description\" content=\"Aprende HTML, CSS y JavaScript desde cero con ejemplos prácticos.\"&gt;\n    &lt;meta name=\"keywords\" content=\"HTML, CSS, JavaScript, aprender programación\"&gt;\n    &lt;meta name=\"author\" content=\"Sena\"&gt;\n&lt;/head&gt;</code></pre>\n\n                    <div class=\"info-box\">\n                        <p class=\"box-title\">💡 El título es lo más importante</p>\n                        <p>El <code>&lt;title&gt;</code> aparece en la pestaña del navegador Y en los resultados de Google. Debe ser descriptivo, único y tener entre 50-60 caracteres.</p>\n                    </div>\n\n                    <h2>Open Graph: Cómo se ve al compartir en redes</h2>\n                    <pre class=\"language-html\"><code>&lt;!-- Estas etiquetas controlan la \"tarjeta\" que aparece al compartir el link --&gt;\n&lt;meta property=\"og:title\" content=\"Guía HTML desde Cero\"&gt;\n&lt;meta property=\"og:description\" content=\"La guía más completa para aprender HTML.\"&gt;\n&lt;meta property=\"og:image\" content=\"https://tusitioweb.com/preview.jpg\"&gt;\n&lt;meta property=\"og:url\" content=\"https://tusitioweb.com\"&gt;\n&lt;meta property=\"og:type\" content=\"website\"&gt;</code></pre>\n\n                    <h2>Meta de Viewport (Diseño Responsivo)</h2>\n                    <pre class=\"language-html\"><code>&lt;!-- Sin esta etiqueta, los móviles muestran la página en zoom lejano --&gt;\n&lt;meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"&gt;</code></pre>\n\n                    <div class=\"summary-box\">\n                        <h4>Checklist de SEO Básico</h4>\n                        <ul>\n                            <li>✅ <code>&lt;title&gt;</code> único y descriptivo (50-60 caracteres).</li>\n                            <li>✅ <code>meta description</code> convincente (150-160 caracteres).</li>\n                            <li>✅ Un solo <code>&lt;h1&gt;</code> por página.</li>\n                            <li>✅ <code>alt</code> en todas las imágenes.</li>\n                            <li>✅ <code>lang</code> en la etiqueta <code>&lt;html&gt;</code>.</li>\n                            <li>✅ <code>meta viewport</code> para móviles.</li>\n                        </ul>\n                    </div>\n                ",
            "guidedExercise": "\n                    <h4>Ejercicio: Optimizar tu página personal para Google</h4>\n                    <ol>\n                        <li>Abre tu <code>index.html</code> del ejercicio anterior.</li>\n                        <li>En el <code>&lt;head&gt;</code>, verifica que tienes: charset, viewport y title.</li>\n                        <li>Agrega un <code>meta name=\"description\"</code> describiendo tu página personal en 1-2 oraciones.</li>\n                        <li>Agrega las 5 etiquetas Open Graph (og:title, og:description, og:image, og:url, og:type).</li>\n                        <li>Verifica con la herramienta online <a href=\"https://metatags.io\" target=\"_blank\">metatags.io</a> cómo se vería al compartirse.</li>\n                    </ol>\n                ",
            "testingSteps": "\n                    <ul>\n                        <li><strong>Paso 1:</strong> Abre DevTools (F12) → pestaña Elements → busca el <code>&lt;head&gt;</code>.</li>\n                        <li><strong>Paso 2:</strong> Verifica que el title de la pestaña del navegador muestra tu título personalizado.</li>\n                        <li><strong>Paso 3:</strong> Entra a <a href=\"https://metatags.io\" target=\"_blank\">metatags.io</a> y pega la URL de tu proyecto en GitHub Pages (si tienes) o pega el código HTML para ver la previsualización.</li>\n                    </ul>\n                ",
            "didacticGame": {
                "type": "matching",
                "title": "Meta Quiz",
                "instructions": "Relaciona cada meta-etiqueta con su propósito real.",
                "pairs": [
                    {
                        "tag": "og:image",
                        "function": "Imagen que aparece al compartir en WhatsApp/Twitter"
                    },
                    {
                        "tag": "meta viewport",
                        "function": "Ajusta la escala en pantallas móviles"
                    },
                    {
                        "tag": "meta description",
                        "function": "Texto que aparece bajo el título en Google"
                    },
                    {
                        "tag": "lang='es'",
                        "function": "Idioma del contenido para SEO y accesibilidad"
                    }
                ]
            },
            "deliverables": [
                "Proyecto SEO-Ready (Página optimizada con meta-description, Open Graph completo y validación W3C)",
                "Checklist de Visibilidad (Documento validando la previsualización en redes sociales)"
            ],
            "quiz": [
                {
                    "question": "¿Para qué sirve la meta etiqueta 'viewport'?",
                    "options": [
                        "Para definir el tamaño de la ventana del navegador en desktop",
                        "Para que la página se adapte correctamente al ancho de dispositivos móviles",
                        "Es obligatoria solo para sitios con videos"
                    ],
                    "correct": 1,
                    "explanation": "Sin el meta viewport, los celulares muestran la página como si fuera un escritorio (zoomed out, texto muy pequeño). Con ella, el contenido se ajusta al ancho real del teléfono."
                }
            ]
        },
        {
            "id": "html_connection_css_js",
            "shortTitle": "Conexión CSS/JS",
            "title": "Conexión con el Ecosistema (CSS y JS)",
            "content": "\n                <div class=\"motivational-quote-card spotlight-target\">\n                    <div class=\"quote-icon\">🔌</div>\n                    <div class=\"quote-text\">\"HTML construye el cuerpo, CSS le da alma y JavaScript le da vida. Aprende a conectarlos como un profesional.\"</div>\n                </div>\n\n                <div class=\"glass-card p-4 mb-4\">\n                    <h3>🎨 Paso a Paso: Vinculando Estilos (CSS)</h3>\n                    <p>Existen tres formas de aplicar estilos en HTML. El <strong>SENA</strong> recomienda el uso de archivos externos para mantener el orden y la escalabilidad.</p>\n                    \n                    <div class=\"step-box mb-3\">\n                        <h4>1. Archivo Externo (El estándar de oro) 🚀</h4>\n                        <p>Se utiliza la etiqueta <code>&lt;link&gt;</code> dentro del <code>&lt;head&gt;</code>. Es el método más profesional.</p>\n                        <pre class=\"language-html\"><code>&lt;head&gt;\n    &lt;!-- Rel define la relación, href la ruta al archivo --&gt;\n    &lt;link rel=\"stylesheet\" href=\"css/style.css\"&gt;\n&lt;/head&gt;</code></pre>\n                    </div>\n\n                    <div class=\"step-box mb-3\">\n                        <h4>2. Estilos Internos 🏗️</h4>\n                        <p>Se escriben dentro de la etiqueta <code>&lt;style&gt;</code> en el <code>&lt;head&gt;</code>. Útil para estilos que solo afectan a una página específica.</p>\n                        <pre class=\"language-html\"><code>&lt;style&gt;\n    body {\n        background: rgba(255, 255, 255, 0.05);\n        backdrop-filter: blur(10px);\n    }\n&lt;/style&gt;</code></pre>\n                    </div>\n\n                    <div class=\"step-box\">\n                        <h4>3. Estilos en Línea ⚡</h4>\n                        <p>Atributo <code>style</code> directamente en la etiqueta. <strong>¡Evítalo en producción!</strong> Dificulta el mantenimiento.</p>\n                        <pre class=\"language-html\"><code>&lt;button style=\"background: #007bff; color: white; border-radius: 8px;\"&gt;\n    Enviar\n&lt;/button&gt;</code></pre>\n                    </div>\n                </div>\n\n                <div class=\"glass-card p-4\">\n                    <h3>⚙️ Paso a Paso: Vinculando Lógica (JavaScript)</h3>\n                    <p>JavaScript da vida a tu estructura. Se vincula principalmente al final del <code>&lt;body&gt;</code> para asegurar que el HTML cargue primero.</p>\n\n                    <div class=\"step-box mb-3\">\n                        <h4>1. Script Externo (Organización Pro) 📁</h4>\n                        <pre class=\"language-html\"><code>&lt;!-- Justo antes de cerrar el body --&gt;\n&lt;script src=\"js/main.js\"&gt;&lt;/script&gt;</code></pre>\n                    </div>\n\n                    <div class=\"step-box mb-3\">\n                        <h4>2. Script Interno 📝</h4>\n                        <pre class=\"language-html\"><code>&lt;script&gt;\n    console.log(\"¡Hola! Este código corre directo en el HTML.\");\n&lt;/script&gt;</code></pre>\n                    </div>\n\n                    <div class=\"step-box\">\n                        <h4>3. Eventos en Etiquetas (Manejadores) 🖱️</h4>\n                        <p>Llamada directa a funciones desde el HTML.</p>\n                        <pre class=\"language-html\"><code>&lt;button onclick=\"alert('¡Conexión exitosa! 🚀')\"&gt;Pruébame&lt;/button&gt;</code></pre>\n                    </div>\n                </div>\n                ",
            "guidedExercise": `
                    <h4>Ejercicio: La Trinidad Web</h4>
                    <p>Crea la estructura básica de un proyecto web y vincula los archivos CSS y JS:</p>
                    <ol>
                        <li>Crea una carpeta llamada <code>mi-proyecto</code>. Dentro, crea <code>index.html</code>, una carpeta <code>css</code> con <code>style.css</code>, y una carpeta <code>js</code> con <code>main.js</code>.</li>
                        <li>En <code>index.html</code>, vincula <code>style.css</code> en el <code>&lt;head&gt;</code> y <code>main.js</code> al final del <code>&lt;body&gt;</code>.</li>
                        <li>En <code>style.css</code>, añade una regla simple: <code>body { background-color: #f0f2f5; color: #333; }</code>.</li>
                        <li>En <code>main.js</code>, añade un <code>console.log('¡HTML, CSS y JS conectados!');</code>.</li>
                        <li>Abre <code>index.html</code> en tu navegador.</li>
                    </ol>
                    <div class="gl-card bg-opacity-10 mt-3">
                        <p class="font-bold mb-1">📋 Resultado esperado:</p>
                        <pre class="language-html"><code>&lt;!DOCTYPE html&gt;
&lt;html lang="es"&gt;
&lt;head&gt;
    &lt;meta charset="UTF-8"&gt;
    &lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;
    &lt;title&gt;Mi Proyecto&lt;/title&gt;
    &lt;link rel="stylesheet" href="css/style.css"&gt; &lt;!-- Vinculación CSS --&gt;
&lt;/head&gt;
&lt;body&gt;
    &lt;h1&gt;¡Hola Mundo!&lt;/h1&gt;
    &lt;script src="js/main.js"&gt;&lt;/script&gt; &lt;!-- Vinculación JS --&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
                    </div>
                `,
            "testingSteps": "\n                    <ul>\n                        <li><strong>Paso 1:</strong> Verifica que el archivo CSS esté en la carpeta correcta respecto al HTML.</li>\n                        <li><strong>Paso 2:</strong> Inspecciona la página (F12) y ve a la pestaña <strong>Console</strong>; si ves el mensaje, el JS cargó.</li>\n                        <li><strong>Paso 3:</strong> En la pestaña <strong>Sources</strong> o <strong>Network</strong>, verifica que ambos archivos (css y js) aparecen cargados.</li>\n                    </ul>\n                ",
            "quiz": [
                {
                    "question": "¿Cuál es la etiqueta recomendada para vincular un archivo CSS externo?",
                    "options": [
                        "<style src='...'>",
                        "<link rel='stylesheet' href='...'>",
                        "<script href='...'>"
                    ],
                    "correct": 1,
                    "explanation": "La etiqueta <link> es el estándar para vincular recursos externos como hojas de estilo, permitiendo separar la estructura del diseño."
                },
                {
                    "question": "¿Por qué se recomienda poner el &lt;script&gt; al final del &lt;body&gt;?",
                    "options": [
                        "Porque es más elegante",
                        "Para que el HTML cargue completamente antes de ejecutar la lógica",
                        "Porque solo funciona ahí"
                    ],
                    "correct": 1,
                    "explanation": "Poner los scripts al final evita 'bloqueos' en el renderizado inicial de la página, mejorando la percepción de velocidad del usuario."
                }
            ],
            "deliverables": [
                "Crear una estructura de 3 archivos (HTML/CSS/JS) correctamente vinculados.",
                "Aplicar un estilo de fondo en CSS y verificar su renderizado.",
                "Ejecutar una función de prueba en JS que se dispare al cargar el DOM."
            ]
        },
        {
            "id": "html_semantic_layout",
            "shortTitle": "Layout Semántico Completo",
            "title": "Estructura Semántica: Construye tu Primera App Web",
            "content": "\n                    <div class=\"motivational-quote-card spotlight-target\">\n                        <div class=\"quote-icon\">🏗️</div>\n                        <div class=\"quote-text\">\"Una buena arquitectura semántica es el secreto detrás de cada sitio web profesional.\"</div>\n                    </div>\n                    <h2>Las Etiquetas Semánticas de Layout</h2>\n                    <p>Antes de HTML5 todo era <code>&lt;div&gt;</code>. Ahora tenemos etiquetas con significado propio que ayudan a SEO, accesibilidad y mantenibilidad del código.</p>\n\n                    <div class=\"info-grid\">\n                        <div class=\"info-item glass-card\">\n                            <i class=\"fas fa-heading\"></i>\n                            <span><strong>&lt;header&gt;</strong> — Cabecera de la página o sección. Logo, título, nav principal.</span>\n                        </div>\n                        <div class=\"info-item glass-card\">\n                            <i class=\"fas fa-bars\"></i>\n                            <span><strong>&lt;nav&gt;</strong> — Bloque de navegación (menú, breadcrumbs, paginación).</span>\n                        </div>\n                        <div class=\"info-item glass-card\">\n                            <i class=\"fas fa-file-alt\"></i>\n                            <span><strong>&lt;main&gt;</strong> — Contenido principal. Solo uno por página.</span>\n                        </div>\n                        <div class=\"info-item glass-card\">\n                            <i class=\"fas fa-newspaper\"></i>\n                            <span><strong>&lt;article&gt;</strong> — Contenido independiente (post, noticia, tarjeta).</span>\n                        </div>\n                        <div class=\"info-item glass-card\">\n                            <i class=\"fas fa-tag\"></i>\n                            <span><strong>&lt;section&gt;</strong> — Agrupa contenido temáticamente relacionado.</span>\n                        </div>\n                        <div class=\"info-item glass-card\">\n                            <i class=\"fas fa-align-right\"></i>\n                            <span><strong>&lt;aside&gt;</strong> — Contenido lateral: widgets, anuncios, info relacionada.</span>\n                        </div>\n                        <div class=\"info-item glass-card\">\n                            <i class=\"fas fa-shoe-prints\"></i>\n                            <span><strong>&lt;footer&gt;</strong> — Pie de página. Derechos, links, contacto.</span>\n                        </div>\n                    </div>\n\n                    <h2>Estructura Real de una App Web Completa</h2>\n                    <pre class=\"language-html\"><code>&lt;!DOCTYPE html&gt;\n&lt;html lang=\"es\"&gt;\n&lt;head&gt;\n    &lt;meta charset=\"UTF-8\"&gt;\n    &lt;meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"&gt;\n    &lt;title&gt;Mi App Web&lt;/title&gt;\n&lt;/head&gt;\n&lt;body&gt;\n\n    &lt;header&gt;\n        &lt;a href=\"/\"&gt;&lt;img src=\"logo.svg\" alt=\"Logo\"&gt;&lt;/a&gt;\n        &lt;nav&gt;\n            &lt;ul&gt;\n                &lt;li&gt;&lt;a href=\"/\"&gt;Inicio&lt;/a&gt;&lt;/li&gt;\n                &lt;li&gt;&lt;a href=\"/cursos\"&gt;Cursos&lt;/a&gt;&lt;/li&gt;\n                &lt;li&gt;&lt;a href=\"/contacto\"&gt;Contacto&lt;/a&gt;&lt;/li&gt;\n            &lt;/ul&gt;\n        &lt;/nav&gt;\n    &lt;/header&gt;\n\n    &lt;main&gt;\n        &lt;section class=\"hero\"&gt;\n            &lt;h1&gt;Aprende a Programar desde Cero&lt;/h1&gt;\n            &lt;p&gt;Guía interactiva de HTML, CSS y JavaScript.&lt;/p&gt;\n        &lt;/section&gt;\n\n        &lt;section class=\"cursos\"&gt;\n            &lt;h2&gt;Nuestros Cursos&lt;/h2&gt;\n            &lt;article class=\"tarjeta-curso\"&gt;\n                &lt;h3&gt;HTML5 Completo&lt;/h3&gt;\n                &lt;p&gt;Aprende la estructura web desde cero.&lt;/p&gt;\n            &lt;/article&gt;\n            &lt;article class=\"tarjeta-curso\"&gt;\n                &lt;h3&gt;CSS Avanzado&lt;/h3&gt;\n                &lt;p&gt;Grid, Flexbox y animaciones profesionales.&lt;/p&gt;\n            &lt;/article&gt;\n        &lt;/section&gt;\n    &lt;/main&gt;\n\n    &lt;aside&gt;\n        &lt;h2&gt;Recursos Adicionales&lt;/h2&gt;\n        &lt;ul&gt;\n            &lt;li&gt;&lt;a href=\"#\"&gt;Documentación MDN&lt;/a&gt;&lt;/li&gt;\n            &lt;li&gt;&lt;a href=\"#\"&gt;Validador W3C&lt;/a&gt;&lt;/li&gt;\n        &lt;/ul&gt;\n    &lt;/aside&gt;\n\n    &lt;footer&gt;\n        &lt;p&gt;&amp;copy; 2026 Mi App Web. Todos los derechos reservados.&lt;/p&gt;\n    &lt;/footer&gt;\n\n&lt;/body&gt;\n&lt;/html&gt;</code></pre>\n\n                    <div class=\"analogy-box\">\n                        <p class=\"box-title\">🏢 Analogía del Edificio</p>\n                        <p><code>&lt;header&gt;</code> = Recepción del edificio. <code>&lt;nav&gt;</code> = Directorio de pisos. <code>&lt;main&gt;</code> = Oficina principal. <code>&lt;aside&gt;</code> = Sala de espera lateral. <code>&lt;footer&gt;</code> = Sótano con servicios generales.</p>\n                    </div>\n                ",
            "guidedExercise": `
                    <h4>Ejercicio: Layout Semántico</h4>
                    <p>Transforma tu <code>index.html</code> (o crea uno nuevo) para usar la estructura semántica de HTML5:</p>
                    <ol>
                        <li>Envuelve todo el contenido principal de tu página en un <code>&lt;main&gt;</code>.</li>
                        <li>Crea un <code>&lt;header&gt;</code> en la parte superior del <code>&lt;body&gt;</code>. Dentro, añade un <code>&lt;nav&gt;</code> con al menos 3 enlaces (ej. Inicio, Servicios, Contacto).</li>
                        <li>Agrega un <code>&lt;footer&gt;</code> al final del <code>&lt;body&gt;</code> con un párrafo de derechos de autor (ej. <code>&amp;copy; 2024 Tu Nombre. Todos los derechos reservados.</code>).</li>
                        <li>Dentro de <code>&lt;main&gt;</code>, organiza tu contenido en al menos dos <code>&lt;section&gt;</code>. Por ejemplo, una sección "Sobre Mí" y otra "Mis Proyectos".</li>
                        <li>Asegúrate de que tu <code>&lt;head&gt;</code> contenga un <code>&lt;meta name="description" content="..."&gt;</code> relevante para tu página.</li>
                    </ol>
                    <div class="gl-card bg-opacity-10 mt-3">
                        <p class="font-bold mb-1">📋 Resultado esperado (estructura):</p>
                        <pre class="language-html"><code>&lt;!DOCTYPE html&gt;
&lt;html lang="es"&gt;
&lt;head&gt;
    &lt;meta charset="UTF-8"&gt;
    &lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;
    &lt;title&gt;Mi Página Semántica&lt;/title&gt;
    &lt;meta name="description" content="Descripción de mi página personal."&gt;
&lt;/head&gt;
&lt;body&gt;
    &lt;header&gt;
        &lt;nav&gt;
            &lt;ul&gt;
                &lt;li&gt;&lt;a href="#"&gt;Inicio&lt;/a&gt;&lt;/li&gt;
                &lt;li&gt;&lt;a href="#"&gt;Servicios&lt;/a&gt;&lt;/li&gt;
                &lt;li&gt;&lt;a href="#"&gt;Contacto&lt;/a&gt;&lt;/li&gt;
            &lt;/ul&gt;
        &lt;/nav&gt;
    &lt;/header&gt;
    &lt;main&gt;
        &lt;section&gt;
            &lt;h2&gt;Sobre Mí&lt;/h2&gt;
            &lt;p&gt;Contenido sobre mí...&lt;/p&gt;
        &lt;/section&gt;
        &lt;section&gt;
            &lt;h2&gt;Mis Proyectos&lt;/h2&gt;
            &lt;article&gt;...&lt;/article&gt;
        &lt;/section&gt;
    &lt;/main&gt;
    &lt;footer&gt;
        &lt;p&gt;&amp;copy; 2024 Tu Nombre. Todos los derechos reservados.&lt;/p&gt;
    &lt;/footer&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
                    </div>
                `,
            "testingSteps": "\n                    <ul>\n                        <li><strong>Paso 1:</strong> Abre el inspector (F12) y usa la pestaña \"Elements\". Verifica que la estructura sea: body > header > main > footer (con aside si aplica).</li>\n                        <li><strong>Paso 2:</strong> Pega tu HTML en <a href=\"https://validator.w3.org/#validate_by_input\" target=\"_blank\">validator.w3.org</a> y verifica que no haya errores estructurales.</li>\n                        <li><strong>Paso 3:</strong> Los links del nav con ancla (#sobre, #habilidades) deben hacer scroll suave a su sección al hacer clic.</li>\n                    </ul>\n                ",
            "didacticGame": {
                "type": "matching",
                "title": "Semántica en Acción",
                "instructions": "¿Qué etiqueta semántica usarías para cada caso real?",
                "pairs": [
                    {
                        "tag": "<nav>",
                        "function": "Menú de navegación principal del sitio"
                    },
                    {
                        "tag": "<article>",
                        "function": "Un post de blog o tarjeta de producto"
                    },
                    {
                        "tag": "<aside>",
                        "function": "Widget de redes sociales en la columna lateral"
                    },
                    {
                        "tag": "<section>",
                        "function": "Agrupar los cursos por categoría temática"
                    }
                ]
            },
            "deliverables": [
                "Construir la estructura completa de una landing page con header, nav, main, aside y footer.",
                "Usar section y article correctamente para organizar el contenido.",
                "Validar la estructura con el validador W3C sin errores."
            ],
            "quiz": [
                {
                    "question": "¿Cuál es la diferencia entre &lt;article&gt; y &lt;section&gt;?",
                    "options": [
                        "Son idénticos, es solo una cuestión de preferencia personal",
                        "<article> es contenido independiente (puede leerse solo), <section> agrupa contenido temático relacionado",
                        "<article> es para texto, <section> es para imágenes"
                    ],
                    "correct": 1,
                    "explanation": "<article> representa contenido que tiene sentido por sí solo (una noticia, un post, una tarjeta de producto). <section> agrupa contenido relacionado dentro de la página, como una sección de 'Nuestros Cursos' o 'Testimonios'."
                },
                {
                    "question": "¿Cuántos elementos &lt;main&gt; puede tener una página?",
                    "options": [
                        "Tantos como secciones tenga",
                        "Exactamente uno",
                        "Máximo dos"
                    ],
                    "correct": 1,
                    "explanation": "Solo puede haber UN <main> por página. Representa el contenido dominante y principal. Los lectores de pantalla y herramientas de accesibilidad lo usan para saltar directamente al contenido relevante."
                }
            ]
        },
        {
            "id": "html_interactive_elements",
            "shortTitle": "✨ Elementos de Interacción Moderna",
            "title": "Interactividad Nativa: Details, Dialog y Datalist",
            "content": `
                    <div class="gl-card spotlight-target">
                        <div class="quote-icon">🪄</div>
                        <div class="quote-text">"La mejor interacción es la que no requiere JavaScript innecesario."</div>
                    </div>

                    <h2>1. El Acordeón Nativo (details & summary)</h2>
                    <p>Crea menús desplegables sin una sola línea de JS:</p>
                    <pre class="language-html"><code>&lt;details&gt;
    &lt;summary&gt;Ver requisitos de inscripción SENA&lt;/summary&gt;
    &lt;p&gt;Debes ser mayor de 16 años y tener documento de identidad vigente.&lt;/p&gt;
&lt;/details&gt;</code></pre>

                    <h2>2. Ventanas Modales (dialog)</h2>
                    <p>HTML5 ahora tiene una etiqueta oficial para diálogos y ventanas emergentes:</p>
                    <pre class="language-html"><code>&lt;dialog id="miModal"&gt;
    &lt;p&gt;¿Confirmas tu inscripción?&lt;/p&gt;
    &lt;button onclick="document.getElementById('miModal').close()"&gt;Cerrar&lt;/button&gt;
&lt;/dialog&gt;
&lt;button onclick="document.getElementById('miModal').showModal()"&gt;Abrir Modal&lt;/button&gt;</code></pre>

                    <h2>3. Autocompletado (datalist)</h2>
                    <p>Sugiere opciones al usuario mientras escribe:</p>
                    <pre class="language-html"><code>&lt;label for="programa"&gt;Elige un programa:&lt;/label&gt;
&lt;input list="programas" id="programa" name="programa"&gt;
&lt;datalist id="programas"&gt;
    &lt;option value="ADSO"&gt;
    &lt;option value="Multimedia"&gt;
    &lt;option value="Seguridad Digital"&gt;
&lt;/datalist&gt;</code></pre>
                `,
            "guidedExercise": `
                    <h4>Laboratorio: Interacción Sin JS</h4>
                    <ol>
                        <li>Crea una lista de preguntas frecuentes (FAQ) usando 3 bloques <code>&lt;details&gt;</code>.</li>
                        <li>Implementa un <code>&lt;input&gt;</code> con <code>&lt;datalist&gt;</code> para que el usuario elija su ciudad de residencia.</li>
                        <li>Personaliza el estilo del <code>summary</code> en tu CSS (opcional) para que tenga el efecto GlassLearn.</li>
                    </ol>
                `,
            "testingSteps": `
                    <ul>
                        <li><strong>🔍 Check:</strong> Al hacer clic en el summary, ¿se despliega el contenido suavemente?</li>
                        <li><strong>🔍 Modal:</strong> ¿El <code>showModal()</code> oscurece el fondo automáticamente? (Efecto backdrop nativo).</li>
                    </ul>
                `,
            "deliverables": [
                "faq_nativo.html",
                "buscador_sugerido.html"
            ],
            "quiz": [
                {
                    "question": "¿Qué etiqueta permite crear un acordeón desplegable nativo?",
                    "options": ["<section>", "<details>", "<div>"],
                    "correct": 1
                }
            ]
        },
        {
            "id": "html_forms_advanced",
            "shortTitle": "📊 Tablas y UX Avanzada",
            "title": "📊 Tablas de Datos y Experiencia de Usuario",
            "content": "\n                <p>Las tablas no son para diseño de layouts, sino para organizar <strong>datos tabulares</strong>.</p>\n                <div class=\"gl-card mt-3\">\n                    <h3>📐 Estructura Semántica de Tablas</h3>\n                    <pre class=\"language-html\"><code>&lt;table&gt;\n    &lt;caption&gt;Reporte de Ventas Mensuales&lt;/caption&gt;\n    &lt;colgroup&gt;\n        &lt;col style=\"background-color: rgba(255,255,255,0.05)\"&gt;\n        &lt;col span=\"2\"&gt;\n    &lt;/colgroup&gt;\n    &lt;thead&gt;\n        &lt;tr&gt;\n            &lt;th scope=\"col\"&gt;Mes&lt;/th&gt;\n            &lt;th scope=\"col\"&gt;Ventas&lt;/th&gt;\n            &lt;th scope=\"col\"&gt;Estado&lt;/th&gt;\n        &lt;/tr&gt;\n    &lt;/thead&gt;\n    &lt;tbody&gt;\n        &lt;tr&gt;\n            &lt;th scope=\"row\"&gt;Enero&lt;/th&gt;\n            &lt;td&gt;$5,000&lt;/td&gt;\n            &lt;td&gt;Completado&lt;/td&gt;\n        &lt;/tr&gt;\n    &lt;/tbody&gt;\n    &lt;tfoot&gt;\n        &lt;tr&gt;\n            &lt;th scope=\"row\"&gt;Total&lt;/th&gt;\n            &lt;td colspan=\"2\"&gt;$5,000&lt;/td&gt;\n        &lt;/tr&gt;\n    &lt;/tfoot&gt;\n&lt;/table&gt;</code></pre>\n                    <div class=\"info-box\">\n                        <p><strong>scope:</strong> Ayuda a los lectores de pantalla a saber si un th es para una fila (row) o columna (col).</p>\n                    </div>\n                </div>\n            ",
            "guidedExercise": "Construye una tabla de horarios SENA usando thead, tbody y tfoot.",
            "testingSteps": [
                "Inspecciona la tabla y verifica que caption sea visible.",
                "Usa el atributo scope en todos los th.",
                "Valida que tfoot resuma los datos correctamente."
            ],
            "didacticGame": {
                "type": "matching",
                "title": "Arquitecto de Tablas",
                "pairs": [
                    { "tag": "<caption>", "function": "Título descriptivo de la tabla" },
                    { "tag": "<thead>", "function": "Grupo de encabezados" },
                    { "tag": "<tfoot>", "function": "Resumen o totales al final" },
                    { "tag": "scope", "function": "Atributo de accesibilidad para th" }
                ]
            },
            "deliverables": [
                "tabla_horarios_accesible.html"
            ],
            "quiz": [
                {
                    "question": "¿Para qué sirve el atributo scope='col' en una etiqueta &lt;th&gt;?",
                    "options": [
                        "Para darle color a la columna",
                        "Para indicar que el encabezado pertenece a todos los datos de esa columna",
                        "Para unir dos celdas"
                    ],
                    "correct": 1
                }
            ]
        },
        {
            "id": "html_a11y_deep",
            "shortTitle": "Accesibilidad (A11Y)",
            "title": "A11Y: Construyendo para la Diversidad Humana",
            "guidedExercise": "\n                    <h4>Ejercicio: Auditoría y Mejora A11Y</h4>\n                    <p>Convierte un botón inaccesible en un componente profesional.</p>\n                    <ol>\n                        <li>En tu HTML tienes un botón visual: <code>&lt;div class=\"btn\" onclick=\"guardar()\"&gt;&lt;i class=\"fa fa-save\"&gt;&lt;/i&gt;&lt;/div&gt;</code>. Nota que es un div (no focuseable) y no tiene texto.</li>\n                        <li>Cámbialo a una etiqueta semántica: <code>&lt;button class=\"btn\" onclick=\"guardar()\"&gt;</code>.</li>\n                        <li>Añade el atributo de texto omitido para lectores de pantalla: <code>aria-label=\"Guardar cambios\"</code>.</li>\n                        <li>Verifica el contraste. Si el botón es amarillo brillante (#FFFF00) y el icono blanco (#FFFFFF), cambia el fondo a azul oscuro (#1E3A8A) para cumplir con el ratio WCAG AA.</li>\n                    </ol>\n                    <p><strong>Resultado:</strong> Un botón que funciona con teclado (Tab y Enter), es descriptivo para VoiceOver/NVDA y tiene un contraste legible.</p>\n                ",
            "testingSteps": "\n                    <ul>\n                        <li><strong>Paso 1:</strong> Abre tu <code>index.html</code> en Google Chrome.</li>\n                        <li><strong>Paso 2:</strong> Desconecta tu ratón. Intenta navegar por tu formulario y presionar el botón de guardar usando <strong>únicamente la tecla Tab y Enter</strong>.</li>\n                        <li><strong>Paso 3:</strong> Abre DevTools (F12) > Elements. Haz clic en el botón de inspección y pasa el cursor sobre tu botón de guardar. Verifica que el panel flotante de Chrome indique un \"Contrast Ratio\" verde brillante (ej. 4.5+).</li>\n                        <li><strong>Paso 4:</strong> En DevTools, ve a la pestaña \"Lighthouse\" y ejecuta un reporte de Accesibilidad para validar tu página.</li>\n                    </ul>\n                ",
            "content": "\n                    <div class=\"motivational-quote-card spotlight-target\">\n                        <div class=\"quote-icon\">🤝</div>\n                        <div class=\"quote-text\">\"La web es fundamentalmente inclusiva. Un código sin accesibilidad es como un edificio público sin rampas: excluye por diseño.\"</div>\n                    </div>\n                    \n                    <div class=\"summary-box\">\n                        <h4>En esta lección aprenderás</h4>\n                        <ul>\n                            <li>Los 4 pilares de WCAG (Perceptible, Operable, Comprensible, Robusto).</li>\n                            <li>Cómo y cuándo utilizar atributos ARIA para enriquecer componentes.</li>\n                            <li>Reglas de oro de contraste de colores y tamaños de fuente.</li>\n                            <li>Técnicas de navegación por teclado y trampas de foco.</li>\n                        </ul>\n                        <div class=\"lesson-meta\">\n                            <span class=\"difficulty-badge advanced\">Avanzado</span>\n                            <span>⏱ 20 min</span>\n                        </div>\n                    </div>\n\n                    <h2>La mentalidad Shift-Left en A11Y</h2>\n                    <p>La accesibilidad no es un \"parche\" que se aplica al final del proyecto, es una mentalidad que inicia desde el diseño. Un sitio accesible beneficia a personas con discapacidad visual, auditiva, motriz o cognitiva, pero también a usuarios con conexiones lentas, en ambientes ruidosos o bajo la luz del sol.</p>\n\n                    <div class=\"info-grid\">\n                        <div class=\"info-item glass-card\">\n                            <i class=\"fas fa-eye\"></i>\n                            <span><strong>Contraste WCAG 2.1:</strong> Texto normal requiere un ratio de 4.5:1. Textos grandes (18pt+) requieren 3.0:1.</span>\n                        </div>\n                        <div class=\"info-item glass-card\">\n                            <i class=\"fas fa-keyboard\"></i>\n                            <span><strong>Tab Index y Foco:</strong> Todo debe ser interactuable con el teclado usando TAB (avanzar) y SHIFT+TAB (retroceder). <code>tabindex=\"0\"</code> hace enfocable a un elemento de forma nativa.</span>\n                        </div>\n                        <div class=\"info-item glass-card\">\n                            <i class=\"fas fa-image\"></i>\n                            <span><strong>Textos Alternativos:</strong> Usa <code>alt=\"\"</code> vacío si la imagen es meramente decorativa. Usa una descripción muy concisa en caso de que la imagen aporte información clave y trascendental.</span>\n                        </div>\n                        <div class=\"info-item glass-card\">\n                            <i class=\"fas fa-language\"></i>\n                            <span><strong>Atributo Lang:</strong> <code>&lt;html lang=\"es\"&gt;</code> es vital para que el lector de pantalla localice y pronuncie el texto con el acento y reglas del idioma correcto.</span>\n                        </div>\n                    </div>\n\n                    <h2>Atributos ARIA (Accessible Rich Internet Applications)</h2>\n                    <p>Cuando el HTML semántico no es suficiente (por ejemplo, en modales complejos, pestañas o barras de progreso creadas artesanalmente con div), la especificación WAI-ARIA interviene para darle \"contexto de operabilidad\" a las máquinas como lectores de pantalla.</p>\n\n                    <div class=\"warning-box\">\n                        <p class=\"box-title\">🏆 La Primera Regla de ARIA</p>\n                        <p>\"No uses ARIA si no es estrictamente necesario\". Si puedes usar una etiqueta HTML nativa (como usar <code>&lt;button&gt;</code> en lugar de inventar un <code>&lt;div role=\"button\"&gt;</code>), hazlo de inmediato. HTML nativo trae toda la accesibilidad gratis por defecto.</p>\n                    </div>\n\n                    <h3>Atributos ARIA esenciales y más usados en la industria:</h3>\n                    <ul>\n                        <li><code>aria-label=\"Cerrar ventana emergente\"</code>: Le da un nombre invisible a botones que solo tienen iconos y nada de texto dentro de ellos.</li>\n                        <li><code>aria-hidden=\"true\"</code>: Oculta elementos puramente visuales a los lectores de pantalla para no atiborrarlos de datos inservibles.</li>\n                        <li><code>aria-expanded=\"true\"</code>: Indica si un panel, menú desplegable (accordion) o sección expansible está en estado abierto o no.</li>\n                        <li><code>aria-live=\"polite\"</code>: Permite crear \"regiones vivas\" que avisan mediante audio a los lectores de pantalla sobre cambios dinámicos asíncronos importantes.</li>\n                    </ul>\n\n                    <pre class=\"language-html\"><code>&lt;!-- COMPLEMENTE INACCESIBLE: Botón con un DIV y sin ARIA --&gt;\n&lt;div class=\"boton-hamburguesa\" onclick=\"abrirMenu()\"&gt;\n    &lt;i class=\"fa fa-bars\"&gt;&lt;/i&gt;\n&lt;/div&gt;\n\n&lt;!-- 100% PROFESIONAL Y ACCESIBLE: Botón nativo y descriptivo --&gt;\n&lt;button \n    class=\"boton-hamburguesa\" \n    onclick=\"abrirMenu()\" \n    aria-label=\"Menú principal de opciones\"\n    aria-expanded=\"false\"&gt;\n    &lt;i class=\"fa fa-bars\" aria-hidden=\"true\"&gt;&lt;/i&gt;\n&lt;/button&gt;</code></pre>\n\n                    <h2>Auditoría de Accesibilidad en 3 Minutos</h2>\n                    <p>No necesitas herramientas de pago o agencias externas para una auditoría básica y efectiva. Tu navegador es tu aliado:</p>\n                    <ol>\n                        <li><strong>Prueba del ratón desconectado:</strong> Usa tu teclado para tabular por toda la pantalla de inicio a fin. Si no ves físicamente dónde está el foco por falta de contraste o contornos, fallaste la métrica.</li>\n                        <li><strong>Prueba de zoom a 200%:</strong> Usa el zoom (Ctrl +). Si todo tu sitio se desborda y el texto desaparece, repruébalo inmediatamente.</li>\n                        <li><strong>DevTools Color Picker:</strong> Inspecciona colores en el panel CSS. El navegador te dirá con su reporte automático si cumples el estándar AA/AAA y te sugerirá tonos aprobados.</li>\n                    </ol>\n                ",
            "didacticGame": {
                "type": "matching",
                "title": "Escuadrón ARIA: Operaciones Especiales",
                "instructions": "Relaciona de forma analítica el problema de accesibilidad con su contramedida usando atributos ARIA o prácticas estructurales.",
                "pairs": [
                    {
                        "tag": "aria-hidden=\"true\"",
                        "function": "Ocultar un icono brillante, animado y decorativo que confunde enormemente a VoiceOver"
                    },
                    {
                        "tag": "aria-label=\"Aceptar transacción\"",
                        "function": "Asignar un identificador táctico a un botón de aprobación que solo contiene un emoji de ✔️"
                    },
                    {
                        "tag": "aria-expanded=\"true\"",
                        "function": "Desplegar un panel informativo oculto, avisando a los usuarios ciegos de la visualización del nuevo bloque"
                    },
                    {
                        "tag": "aria-live=\"polite\"",
                        "function": "Notificar sutilmente que los resultados del motor de búsqueda asíncrono han recibido una actualización"
                    }
                ]
            },
            "deliverables": [
                "Añadir soporte integral por teclado a todos los inputs interactivos de tu sitio sin perder el estilo de la interfaz.",
                "Generar y ejecutar un reporte detallado en Lighthouse alcanzando más del 90% en la categoría Accessibility Score.",
                "Implementar visualmente el pseudo selector ':focus-visible' para que coincida y armonice con tu GlassTheme.",
                "Hacer una cacería de bugs alt-text. Encuentra 5 imágenes mal etiquetas que sean ambiguas."
            ],
            "quiz": [
                {
                    "question": "Si tu aplicación tiene un botón circular minimalista con el ícono de una lupa 🔍 y sin absolutamente nada de texto dentro. ¿Cómo puedes darle un estándar corporativo de accesibilidad?",
                    "options": [
                        "Usar libremente un atributo genérico como title=\"Lupa de búsqueda\"",
                        "Insertar por DOM o HTML un texto invisible gestionado por CSS a través de <span class=\"sr-only\"> Buscar </span>",
                        "Incorporar el atributo nativo aria-label=\"Iniciar la búsqueda general\" estrictamente dentro del <button>",
                        "Tanto la estrategia de clase sr-only como el atributo aria-label son soluciones empresariales aceptadas como 100% correctas a nivel global."
                    ],
                    "correct": 3,
                    "explanation": "Tanto hacer uso del selector `.sr-only` dictado clásicamente para ocultar texto manteniendo su rastro en lectores de pantalla (DOM Virtual) como utilizar con precisión semántica el excelente `aria-label` de la W3C, son altamente avalados. `aria-label` requiere menos código base y CSS."
                },
                {
                    "question": "¿Cuál es el precepto fundamental o directriz suprema antes de aventurarte a utilizar la inyección de atributos de WAI-ARIA?",
                    "options": [
                        "Verificar y codificar todos y cada uno de los <div> o <section> con el atributo aria-hidden",
                        "Exclusivamente utilizar ARIA en bloques de información transaccional como formularios y carritos de compras",
                        "Nunca, bajo ningún pretexto, utilices ARIA si el propio HTML Native provee una etiqueta nativa que por defecto suple un rol perfecto y accesible (ej.: botón vs div)",
                        "No declarar jamás un aria-live por miedo a estropear el ciclo lógico del flujo interno"
                    ],
                    "correct": 2,
                    "explanation": "La famosa regla principal universal 'First Rule of ARIA Usage' dictada directamente por la W3C. Dice literalmente: 'Si un desarrollador o ingeniero puede implementar características complejas empleando un elemento propio de HTML semántico estándar que resuelva los flujos, no deberá implementar las etiquetas suplementarias complejas llamadas ARIA'."
                },
                {
                    "question": "Te das cuenta que al pulsar frenéticamente TAB para desplazar el teclado de forma experta en tu propia web... de pronto, nada se resalta. Sabes mediante auditoría que el foco ha caído cautivo en un popup invisible con opacity a 0% el cual está inhabilitando al usuario. ¿Qué harías de forma proactiva para subsanarlo de raíz?",
                    "options": [
                        "Neutralizar permanentemente su posición mediante tabindex=\"-1\" o extirparlo lógicamente del flujo estructural apelando a visibility=\"hidden\"",
                        "Inyectar obligatoria y apresuradamente en todo el bloque el atributo aria-hidden=\"true\"",
                        "Detener completamente el evento por defeco provisto internamente dentro de JS: preventDefault sobre la KeyCode Tabuladora"
                    ],
                    "correct": 0,
                    "explanation": "La visibilidad visual nativa CSS (`opacity: 0`) no destruye los elementos del árbol subyacente de lectura o del flujo de eventos de teclado; continúan reaccionando ahí al 'TAB' provocando un pozo oculto y una terrible trampa de usuario. En cambio, emplear `visibility: hidden`, un `display: none` total, o removerle el index nativo (`tabindex='-1'`) garantiza que el navegador desechará temporal el bloque previniendo su interferencia inadvertida."
                }
            ]
        },
        {
            "id": "html_final_project",
            "shortTitle": "🏆 Proyecto: Hito 1",
            "title": "Evidencia de Producto: Estructura Base de Aplicación",
            "content": `
                    <div class="gl-card spotlight-target">
                        <div class="quote-icon">🏆</div>
                        <div class="quote-text">"Este es tu primer hito hacia la certificación. Crea algo que te haga sentir orgulloso."</div>
                    </div>

                    <p>Como cierre del Módulo 1, construirás la estructura de una <strong>Landing Page de Servicio Tecnológico</strong> aplicando todo lo aprendido.</p>
                    
                    <h3>Requisitos Técnicos (Lista de Chequeo):</h3>
                    <ul class="gl-list">
                        <li>Semántica completa (header, nav, main, section, footer).</li>
                        <li>Uso de <code>&lt;details&gt;</code> para una sección de FAQ.</li>
                        <li>Implementación de un formulario con <code>&lt;datalist&gt;</code>.</li>
                        <li>Optimización multimedia (WebP + SVG + Video con controles).</li>
                        <li>Uso estricto de clases <code>gl-card</code> y <code>gl-badge</code>.</li>
                    </ul>
                `,
            "guidedExercise": `
                    <h4>Guía de Ejecución:</h4>
                    <p>Sigue el flujo de trabajo de un desarrollador profesional:</p>
                    <ol>
                        <li><strong>Bocetado:</strong> Define qué secciones tendrá tu página.</li>
                        <li><strong>Marcado:</strong> Escribe el HTML puro sin preocuparte por el CSS aún.</li>
                        <li><strong>Validación:</strong> Pasa tu código por el validador de la W3C.</li>
                        <li><strong>Entrega:</strong> Comprime tus archivos en un .zip siguiendo la nomenclatura: <code>ADSO_Apellido_HTML.zip</code>.</li>
                    </ol>
                `,
            "testingSteps": `
                    <ul>
                        <li><strong>🔍 SEO:</strong> ¿Tienes un <code>h1</code> único?</li>
                        <li><strong>🔍 A11Y:</strong> ¿Todo tiene <code>alt</code> y los botones tienen texto claro?</li>
                    </ul>
                `,
            "deliverables": [
                "index.html (Estructura completa)",
                "recursos/ (Carpetas SVG e Imágenes)",
                "evidencia_conocimiento.txt"
            ]
        },
        {
            "id": "html_practice_master",
            "shortTitle": "🏆 Desafío Maestro",
            "title": "Desafío Maestro: El Menú de la Cafetería SENA",
            "content": "\n                <p>Es hora de demostrar tu dominio total. Crearás una página funcional y accesible para la Cafetería del centro SENA mas cercano.</p>\n                <div class=\"gl-card mt-3\">\n                    <h3>📋 Requerimientos Técnicos</h3>\n                    <ul>\n                        <li><strong>Semántica:</strong> Usa header, main y footer.</li>\n                        <li><strong>Navegación:</strong> Un menú con enlaces de ancla a 'Desayunos', 'Almuerzos' y 'Contacto'.</li>\n                        <li><strong>Datos:</strong> Una tabla con los precios del día usando thead y scope.</li>\n                        <li><strong>Interactividad:</strong> Un formulario de pedido con validación (nombre, email, cantidad).</li>\n                        <li><strong>Accesibilidad:</strong> Todas las imágenes con alt y botones con labels claros.</li>\n                    </ul>\n                </div>\n            ",
            "guidedExercise": "Integra todos los componentes en un solo archivo index.html bien estructurado.",
            "testingSteps": [
                "Valida el HTML en el W3C.",
                "Prueba la navegación interna (anclas).",
                "Verifica que el formulario no se envíe si faltan datos obligatorios."
            ],
            "deliverables": [
                "cafeteria_sena.html"
            ],
            "quiz": [
                {
                    "question": "¿Cuál es la mejor etiqueta para el título principal de este desafío?",
                    "options": [
                        "h2",
                        "h1",
                        "strong",
                        "title"
                    ],
                    "correct": 1
                }
            ]
        },
        {
            "id": "proyecto_final_hito1",
            "shortTitle": "🏗️ Hito 1: Esqueleto",
            "title": "Proyecto Final: Estructura Semántica del Dashboard",
            "deliverables": [
                "Estructura básica index.html con <!DOCTYPE html>.",
                "Uso de etiquetas semánticas (header, main, footer).",
                "dashboard_base.html"
            ],
            "content": `
                <div class="motivational-quote-card spotlight-target">
                    <div class="quote-icon">🏗️</div>
                    <div class="quote-text">"La sinergia comienza aquí. Tu proyecto maestro toma forma con una estructura sólida."</div>
                </div>
                <h2>Hito 1: El Esqueleto del Dashboard</h2>
                <p>En este primer hito, aplicarás todo lo aprendido sobre HTML5 Semántico para construir la base de tu <strong>Dashboard Personal de Progreso</strong>.</p>
                <div class="info-box">
                    <p class="box-title">💡 ¿Por qué es importante?</p>
                    <p>Un dashboard profesional no solo se ve bien; debe ser comprensible para navegadores y lectores de pantalla. Usarás etiquetas que definen áreas claras de interacción.</p>
                </div>
                <h3>Arquitectura del Dashboard</h3>
                <ul>
                    <li><code>&lt;header&gt;</code>: Para el logo del proyecto y tu perfil de usuario.</li>
                    <li><code>&lt;aside&gt;</code>: El menú lateral de navegación entre módulos.</li>
                    <li><code>&lt;main&gt;</code>: El área donde se renderizarán las tarjetas de progreso.</li>
                    <li><code>&lt;footer&gt;</code>: Información de estado y créditos.</li>
                </ul>
            `,
            "guidedExercise": `
                <h4>Instrucciones del Hito</h4>
                <ol>
                    <li>Crea un nuevo archivo llamado <code>dashboard.html</code> en tu carpeta de proyecto.</li>
                    <li>Genera el boilerplate básico de HTML5 con el idioma en español.</li>
                    <li>Dentro del <code>&lt;body&gt;</code>, implementa las 4 áreas principales: header, aside, main y footer.</li>
                    <li>En el <code>&lt;header&gt;</code>, añade un <code>&lt;h1&gt;</code> con el título "Mi Progreso Dev".</li>
                    <li>En el <code>&lt;aside&gt;</code>, crea una lista <code>&lt;ul&gt;</code> con 3 items de navegación (HTML, CSS, JS).</li>
                    <li>Agrega comentarios <code>&lt;!-- --&gt;</code> indicando dónde irán los estilos en el siguiente módulo.</li>
                </ol>
            `,
            "testingSteps": `
                <ul>
                    <li><strong>✅ Estructura:</strong> ¿Tu archivo tiene <code>&lt;main&gt;</code> y <code>&lt;header&gt;</code>?</li>
                    <li><strong>✅ Semántica:</strong> ¿Usaste etiquetas HTML5 en lugar de solo divs?</li>
                    <li><strong>✅ Validación:</strong> Abre el archivo en el navegador y verifica que el título y la lista aparezcan correctamente.</li>
                </ul>
            `,
            "initScript": (GamesEngine) => {
                GamesEngine.initContainer();
                const gameContent = document.getElementById('game-content');

                const components = [
                    { id: 'header', tag: '<header>', goal: 'header' },
                    { id: 'aside', tag: '<aside>', goal: 'aside' },
                    { id: 'main', tag: '<main>', goal: 'main' },
                    { id: 'footer', tag: '<footer>', goal: 'footer' }
                ];

                let solved = 0;

                gameContent.innerHTML = `
                    <style>
                        .fortress-arena {
                            display: grid;
                            grid-template-areas: 
                                "top top top"
                                "left center center"
                                "btm btm btm";
                            gap: 15px;
                            height: 280px;
                            padding: 15px;
                        }
                        .drop-zone {
                            border: 2px dashed rgba(255,255,255,0.15);
                            border-radius: 12px;
                            display: flex;
                            align-items: center;
                            justify-content: center;
                            transition: all 0.3s;
                            min-height: 50px;
                            color: rgba(255,255,255,0.4);
                            font-size: 0.75rem;
                            background: rgba(255,255,255,0.02);
                        }
                        .drop-zone.filled {
                            border: 2px solid var(--accent-primary);
                            background: rgba(0, 153, 255, 0.1);
                            color: white;
                            font-weight: bold;
                        }
                        .fortress-brick {
                            padding: 8px 16px;
                            background: var(--accent-primary);
                            border-radius: 8px;
                            cursor: grab;
                            margin: 5px;
                            font-weight: bold;
                            box-shadow: 0 4px 15px rgba(0,0,0,0.3);
                            font-size: 0.9rem;
                        }
                    </style>
                    <div class="glass-panel p-4 text-center">
                        <h4 class="mb-3">🛡️ Semantic Fortress</h4>
                        <p class="text-sm mb-4">Construye la fortaleza semántica para resistir la Tormenta SEO.</p>
                        
                        <div id="fortress-bricks" class="d-flex flex-wrap justify-content-center mb-4">
                            ${components.map(c => `<div class="fortress-brick spotlight-target" draggable="true" data-id="${c.id}">${c.tag}</div>`).join('')}
                        </div>

                        <div class="fortress-arena">
                            <div class="drop-zone" style="grid-area: top" data-goal="header">HEADER</div>
                            <div class="drop-zone" style="grid-area: left" data-goal="aside">ASIDE</div>
                            <div class="drop-zone" style="grid-area: center" data-goal="main">MAIN CONTENT</div>
                            <div class="drop-zone" style="grid-area: btm" data-goal="footer">FOOTER</div>
                        </div>
                        <div id="seo-status" class="mt-3 text-xs opacity-70">Estado: Fortaleza bajo construcción...</div>
                    </div>
                `;

                const bricks = gameContent.querySelectorAll('.fortress-brick');
                const zones = gameContent.querySelectorAll('.drop-zone');

                bricks.forEach(brick => {
                    brick.addEventListener('dragstart', (e) => {
                        e.dataTransfer.setData('text/plain', brick.dataset.id);
                        brick.style.opacity = '0.5';
                    });
                    brick.addEventListener('dragend', () => brick.style.opacity = '1');
                });

                zones.forEach(zone => {
                    zone.addEventListener('dragover', (e) => e.preventDefault());
                    zone.addEventListener('drop', (e) => {
                        e.preventDefault();
                        const id = e.dataTransfer.getData('text/plain');
                        const brick = gameContent.querySelector(`[data-id="${id}"]`);

                        if (zone.dataset.goal === id) {
                            zone.innerHTML = brick.textContent;
                            zone.classList.add('filled');
                            brick.style.display = 'none';
                            solved++;
                            GamesEngine.addPoints(500);

                            if (solved === components.length) {
                                document.getElementById('seo-status').innerHTML = "🛡️ ¡Voz del Santuario Protegida! SEO Máximo.";
                                setTimeout(() => {
                                    GamesEngine.showGameOver("👑 ARQUITECTO SEMÁNTICO", GamesEngine.state.currentScore);
                                }, 1000);
                            }
                        } else {
                            GamesEngine.showFlashFeedback('#ff4d4d');
                        }
                    });
                });
            },
            "projectStep": {
                "title": "🏆 Landing Page Completa de Referencia HTML",
                "description": "Descarga esta Landing Page de servicio tecnológico totalmente funcional que cubre todos los requisitos del Hito 1: semántica, formulario con datalist, FAQ con details, y multimedia optimizada.",
                "downloadName": "landing_page_hito1_html.html",
                "code": `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Servicio de consultoría tecnológica para empresas colombianas que buscan digitalizar sus procesos.">
    <meta name="author" content="Tu Nombre - SENA ADSO">
    
    <!-- Open Graph -->
    <meta property="og:title" content="TechConsult CO | Digitaliza tu Empresa">
    <meta property="og:description" content="Soluciones web modernas para empresas colombianas.">
    <meta property="og:type" content="website">
    
    <title>TechConsult CO | Consultora de Tecnología</title>
    
    <style>
        :root {
            --primary: #6d5dfc;
            --accent: #00d4b4;
            --bg: #0d1117;
            --surface: rgba(255,255,255,0.05);
            --border: rgba(255,255,255,0.1);
            --text: #e6edf3;
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Segoe UI', system-ui, sans-serif; background: var(--bg); color: var(--text); line-height: 1.6; }
        
        /* Responsive nav */
        header { background: rgba(13,17,23,0.95); backdrop-filter: blur(12px); position: sticky; top: 0; z-index: 100; border-bottom: 1px solid var(--border); padding: 16px 40px; display: flex; justify-content: space-between; align-items: center; }
        .logo { font-size: 1.3rem; font-weight: 800; color: var(--primary); text-decoration: none; }
        nav ul { list-style: none; display: flex; gap: 28px; }
        nav a { color: var(--text); text-decoration: none; font-size: 0.9rem; transition: color 0.2s; }
        nav a:hover { color: var(--accent); }
        
        /* Hero */
        .hero { padding: 100px 40px; text-align: center; background: radial-gradient(ellipse at center, rgba(109,93,252,0.15) 0%, transparent 70%); }
        .hero h1 { font-size: 3rem; font-weight: 900; margin-bottom: 20px; }
        .hero h1 span { color: var(--primary); }
        .hero p { font-size: 1.2rem; opacity: 0.8; max-width: 600px; margin: 0 auto 36px; }
        .btn-primary { display: inline-block; padding: 14px 32px; background: var(--primary); color: white; text-decoration: none; border-radius: 10px; font-weight: 700; transition: transform 0.2s, box-shadow 0.2s; }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(109,93,252,0.4); }
        
        /* Servicios */
        .services { padding: 80px 40px; max-width: 1100px; margin: 0 auto; }
        .services h2 { text-align: center; font-size: 2rem; margin-bottom: 48px; }
        .services-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 24px; }
        .service-card { background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 28px; backdrop-filter: blur(10px); transition: border-color 0.3s; }
        .service-card:hover { border-color: var(--primary); }
        .service-icon { font-size: 2.5rem; margin-bottom: 16px; }
        .service-card h3 { margin-bottom: 10px; }
        
        /* FAQ */
        .faq { padding: 80px 40px; max-width: 800px; margin: 0 auto; }
        .faq h2 { text-align: center; font-size: 2rem; margin-bottom: 40px; }
        details { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; margin-bottom: 16px; overflow: hidden; }
        summary { padding: 18px 24px; cursor: pointer; font-weight: 600; list-style: none; display: flex; justify-content: space-between; align-items: center; }
        summary::after { content: '+'; font-size: 1.4rem; transition: transform 0.3s; }
        details[open] summary::after { transform: rotate(45deg); }
        details p { padding: 0 24px 18px; opacity: 0.85; }
        
        /* Formulario */
        .contact { padding: 80px 40px; max-width: 700px; margin: 0 auto; }
        .contact h2 { text-align: center; font-size: 2rem; margin-bottom: 40px; }
        .form-group { margin-bottom: 20px; }
        label { display: block; margin-bottom: 6px; font-weight: 600; font-size: 0.9rem; }
        input, select, textarea, datalist { width: 100%; padding: 12px 16px; background: var(--surface); border: 1px solid var(--border); border-radius: 10px; color: var(--text); font-size: 1rem; transition: border-color 0.3s; }
        input:focus, select:focus, textarea:focus { outline: none; border-color: var(--primary); }
        textarea { resize: vertical; min-height: 100px; }
        .btn-submit { width: 100%; padding: 16px; background: var(--primary); color: white; border: none; border-radius: 10px; font-size: 1rem; font-weight: 700; cursor: pointer; transition: opacity 0.2s; }
        .btn-submit:hover { opacity: 0.9; }
        
        /* Footer */
        footer { background: rgba(0,0,0,0.3); border-top: 1px solid var(--border); text-align: center; padding: 32px 40px; opacity: 0.7; }
        
        @media (max-width: 768px) {
            .hero h1 { font-size: 2rem; }
            header { padding: 14px 20px; flex-direction: column; gap: 12px; }
            nav ul { gap: 16px; flex-wrap: wrap; justify-content: center; }
            .services, .faq, .contact { padding: 60px 20px; }
        }
    </style>
</head>
<body>

    <!-- HEADER + NAV -->
    <header>
        <a class="logo" href="#">⚡ TechConsult CO</a>
        <nav aria-label="Navegación principal">
            <ul>
                <li><a href="#servicios">Servicios</a></li>
                <li><a href="#faq">FAQ</a></li>
                <li><a href="#contacto">Contacto</a></li>
            </ul>
        </nav>
    </header>

    <!-- MAIN -->
    <main>

        <!-- HERO SECTION -->
        <section class="hero" aria-labelledby="hero-titulo">
            <h1 id="hero-titulo">Digitaliza tu empresa con <span>tecnología web</span> de alto impacto</h1>
            <p>Soluciones personalizadas de desarrollo web para empresas colombianas que quieren crecer en el mundo digital.</p>
            <a href="#contacto" class="btn-primary">Solicitar Consulta Gratuita 🚀</a>
        </section>

        <!-- SERVICIOS -->
        <section id="servicios" class="services" aria-labelledby="servicios-titulo">
            <h2 id="servicios-titulo">Nuestros Servicios</h2>
            <div class="services-grid">
                <article class="service-card">
                    <div class="service-icon" aria-hidden="true">🌐</div>
                    <h3>Desarrollo Web</h3>
                    <p>Landing pages y aplicaciones web modernas construidas con HTML5, CSS3 y JavaScript.</p>
                </article>
                <article class="service-card">
                    <div class="service-icon" aria-hidden="true">📱</div>
                    <h3>Diseño Responsivo</h3>
                    <p>Interfaces que se adaptan perfectamente a móviles, tablets y pantallas grandes.</p>
                </article>
                <article class="service-card">
                    <div class="service-icon" aria-hidden="true">⚡</div>
                    <h3>Optimización Web</h3>
                    <p>Mejora de rendimiento, SEO técnico y accesibilidad para que Google te encuentre.</p>
                </article>
            </div>
        </section>

        <!-- FAQ con details/summary -->
        <section id="faq" class="faq" aria-labelledby="faq-titulo">
            <h2 id="faq-titulo">Preguntas Frecuentes</h2>
            
            <details>
                <summary>¿Cuánto tiempo tarda un proyecto?</summary>
                <p>Depende de la complejidad. Una landing page toma entre 1-2 semanas. Una aplicación web completa puede tomar 4-8 semanas.</p>
            </details>
            
            <details>
                <summary>¿Trabajan con empresas pequeñas?</summary>
                <p>¡Sí! Tenemos planes especiales para pymes y emprendedores colombianos. Contáctanos para una cotización personalizada.</p>
            </details>
            
            <details>
                <summary>¿Qué tecnologías utilizan?</summary>
                <p>Trabajamos con HTML5, CSS3 y JavaScript puro para el frontend. También manejamos React y Node.js para proyectos más complejos.</p>
            </details>
        </section>

        <!-- FORMULARIO con datalist -->
        <section id="contacto" class="contact" aria-labelledby="contacto-titulo">
            <h2 id="contacto-titulo">Solicita tu Consulta</h2>
            <form action="#" method="post" novalidate>
                <fieldset style="border:none; padding:0;">
                    <legend style="display:none;">Datos de contacto</legend>
                    
                    <div class="form-group">
                        <label for="nombre">Nombre completo *</label>
                        <input type="text" id="nombre" name="nombre" placeholder="Ej: María González" required minlength="3">
                    </div>

                    <div class="form-group">
                        <label for="email">Email de contacto *</label>
                        <input type="email" id="email" name="email" placeholder="tu@email.com" required>
                    </div>

                    <div class="form-group">
                        <label for="ciudad">Ciudad</label>
                        <input type="text" id="ciudad" name="ciudad" list="ciudades-co" placeholder="Busca tu ciudad...">
                        <datalist id="ciudades-co">
                            <option value="Bogotá">
                            <option value="Medellín">
                            <option value="Cali">
                            <option value="Barranquilla">
                            <option value="Bucaramanga">
                            <option value="Cartagena">
                            <option value="Manizales">
                            <option value="Pereira">
                        </datalist>
                    </div>

                    <div class="form-group">
                        <label for="servicio">Servicio de interés</label>
                        <select id="servicio" name="servicio">
                            <option value="">Selecciona un servicio</option>
                            <option value="landing">Landing Page</option>
                            <option value="webapp">Aplicación Web</option>
                            <option value="seo">Optimización SEO</option>
                            <option value="consultoria">Consultoría Técnica</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label for="mensaje">Cuéntanos tu proyecto *</label>
                        <textarea id="mensaje" name="mensaje" placeholder="Describe brevemente qué necesitas..." required minlength="20"></textarea>
                    </div>

                    <button type="submit" class="btn-submit">Enviar Solicitud ✉️</button>
                </fieldset>
            </form>
        </section>

    </main>

    <!-- FOOTER -->
    <footer>
        <p>&copy; 2026 TechConsult CO. Desarrollado con ❤️ usando HTML5 semántico por aprendices SENA ADSO.</p>
    </footer>

    <script>
        // Verificar accesibilidad básica al cargar
        document.addEventListener('DOMContentLoaded', () => {
            console.log('✅ Landing Page cargada correctamente.');
            console.log('📊 Elementos semánticos detectados:');
            ['header', 'main', 'footer', 'nav', 'section', 'article', 'details'].forEach(tag => {
                const count = document.querySelectorAll(tag).length;
                if (count > 0) console.log(\`  • \${tag}: \${count}\`);
            });
        });
    </script>

</body>
</html>`
            }
        }
        , {
            "id": "html_form_builder_game",
            "shortTitle": "🎮 Form Builder",
            "title": "🎮 RETO: Form Builder Simulator — Construye el Formulario Perfecto",
            "content": `
                <p class="mb-4">¡Eres el desarrollador a cargo del formulario de inscripción del SENA! El sistema está incompleto: cada campo tiene atributos faltantes. Arrastra el atributo correcto a cada slot para que el formulario sea accesible, válido y funcional.</p>
                <div id="formbuilder-game-container"></div>
            `,
            "deliverables": [
                "formulario_sena_completo.html",
                "reporte_atributos_formulario.txt"
            ],
            "initScript": (GamesEngine) => {
                // ─── Datos del juego ─────────────────────────────────────────
                const challenges = [
                    {
                        id: 'name-field',
                        fieldHTML: '<label for="nombre">Nombre completo</label><br><input type="text" id="nombre" name="nombre" placeholder="Ej: Sena" ___SLOT___>',
                        description: 'El campo de nombre debe ser <strong>obligatorio</strong>.',
                        correct: 'required',
                        tip: '<code>required</code> hace que el navegador bloquee el envío si el campo está vacío. ¡No necesitas JavaScript para esto!'
                    },
                    {
                        id: 'email-field',
                        fieldHTML: '<label for="correo">Correo electrónico</label><br><input type="___SLOT___" id="correo" name="correo" placeholder="ejemplo@sena.edu.co" required>',
                        description: 'El tipo de input debe <strong>validar el formato de email</strong>.',
                        correct: 'email',
                        tip: '<code>type="email"</code> activa la validación automática de formato y en móviles muestra el teclado con @.'
                    },
                    {
                        id: 'password-field',
                        fieldHTML: '<label for="clave">Contraseña</label><br><input type="password" id="clave" name="clave" ___SLOT___="8" required>',
                        description: 'La contraseña debe tener <strong>mínimo 8 caracteres</strong>.',
                        correct: 'minlength',
                        tip: '<code>minlength</code> garantiza que el usuario no cree contraseñas demasiado cortas. El navegador muestra un mensaje automático si no se cumple.'
                    },
                    {
                        id: 'program-field',
                        fieldHTML: '<label for="programa">Programa de formación</label><br><___SLOT___ id="programa" name="programa" required><option value="">Selecciona...</option><option value="adso">ADSO</option><option value="contabilidad">Contabilidad</option></___SLOT___>',
                        description: 'Se necesita una <strong>lista desplegable</strong> con opciones.',
                        correct: 'select',
                        tip: '<code>&lt;select&gt;</code> crea menús de opción única. Usa <code>&lt;optgroup&gt;</code> para agrupar opciones largas.'
                    },
                    {
                        id: 'terms-field',
                        fieldHTML: '<input type="___SLOT___" id="terminos" name="terminos" required> <label for="terminos">Acepto los términos y condiciones</label>',
                        description: 'El campo para aceptar términos debe ser una <strong>casilla de verificación</strong>.',
                        correct: 'checkbox',
                        tip: '<code>type="checkbox"</code> permite selección de sí/no. El atributo <code>required</code> obliga al usuario a marcarlo antes de enviar.'
                    },
                    {
                        id: 'gender-field',
                        fieldHTML: '<label>Género</label><br><input type="___SLOT___" name="genero" value="M"> Masculino <input type="___SLOT___" name="genero" value="F"> Femenino <input type="___SLOT___" name="genero" value="NB"> No binario',
                        description: 'Solo se puede escoger <strong>una opción</strong> del grupo de género.',
                        correct: 'radio',
                        tip: '<code>type="radio"</code> agrupa opciones mutuamente excluyentes usando el mismo atributo <code>name</code>. Solo una puede estar marcada a la vez.'
                    },
                    {
                        id: 'bio-field',
                        fieldHTML: '<label for="bio">Cuéntanos sobre ti</label><br><___SLOT___ id="bio" name="bio" rows="4" placeholder="Escribe aquí..."></___SLOT___>',
                        description: 'El campo de descripción debe admitir <strong>múltiples líneas</strong>.',
                        correct: 'textarea',
                        tip: '<code>&lt;textarea&gt;</code> permite texto multilínea. Usa <code>rows</code> para controlar la altura inicial y <code>resize: none</code> en CSS para desactivar el resize.'
                    },
                    {
                        id: 'grouping-field',
                        fieldHTML: '<___SLOT___><legend>Datos Personales</legend><input type="text" placeholder="Nombre"><input type="email" placeholder="Email"></___SLOT___>',
                        description: 'Los campos de datos personales deben estar <strong>agrupados semánticamente</strong>.',
                        correct: 'fieldset',
                        tip: '<code>&lt;fieldset&gt;</code> + <code>&lt;legend&gt;</code> agrupan campos relacionados. Los lectores de pantalla anuncian el nombre del grupo antes de leer cada campo.'
                    }
                ];

                const allOptions = ['required', 'email', 'minlength', 'select', 'checkbox', 'radio', 'textarea', 'fieldset', 'text', 'password', 'optional', 'div', 'span', 'maxlength', 'tel'];

                const container = document.getElementById('formbuilder-game-container');
                if (!container) return;
                GamesEngine.resetState();
                GamesEngine.initContainer(container);
                const gameContent = document.getElementById('game-content');
                if (!gameContent) return;

                // ─── Pantalla de Misión ──────────────────────────────────────
                gameContent.innerHTML = `
                    <div id="fb-mission-overlay" style="position:absolute;inset:0;background:rgba(0,0,0,0.85);backdrop-filter:blur(16px);z-index:1000;border-radius:15px;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:2rem;text-align:center;border:1px solid rgba(255,222,89,0.3);">
                        <div style="font-size:3rem;margin-bottom:1rem;">📋</div>
                        <h3 style="color:#ffde59;font-family:'Outfit',sans-serif;font-size:1.4rem;margin-bottom:0.75rem;">MISIÓN: FORM BUILDER SENA</h3>
                        <p style="max-width:420px;color:rgba(255,255,255,0.8);line-height:1.6;margin-bottom:1.5rem;font-size:0.85rem;">
                            El formulario de inscripción del SENA está incompleto. <br>
                            Cada campo tiene un <strong style="color:#ffde59;">slot vacío</strong> que debes rellenar con el atributo o etiqueta HTML correcto.<br><br>
                            ⚡ <strong>Consejo:</strong> Lee la pista de cada campo antes de arrastrar.<br>
                            ⚠️ Cada error consume energía del sistema.
                        </p>
                        <div style="display:flex;gap:1rem;flex-wrap:wrap;justify-content:center;margin-bottom:1.5rem;">
                            <div style="background:rgba(0,255,204,0.1);border:1px solid rgba(0,255,204,0.2);border-radius:12px;padding:8px 16px;font-size:0.8rem;color:#00ffcc;">🎯 ${challenges.length} campos</div>
                            <div style="background:rgba(255,222,89,0.1);border:1px solid rgba(255,222,89,0.2);border-radius:12px;padding:8px 16px;font-size:0.8rem;color:#ffde59;">⚡ 200 pts / acierto</div>
                            <div style="background:rgba(255,77,77,0.1);border:1px solid rgba(255,77,77,0.2);border-radius:12px;padding:8px 16px;font-size:0.8rem;color:#ff4d4d;">💔 -25% energía / error</div>
                        </div>
                        <button id="fb-start-btn" class="glass-button" style="background:#ffde59;color:#000;border:none;font-weight:bold;min-width:200px;font-size:0.95rem;">🚀 INICIAR FORMULARIO</button>
                    </div>
                    <div id="fb-workspace" style="display:none;width:100%;padding:0.5rem;opacity:0;transition:opacity 0.5s ease;">
                        <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.5rem;">
                            <div id="fb-field-panel" style="display:flex;flex-direction:column;gap:0.75rem;"></div>
                            <div id="fb-options-panel" style="display:flex;flex-direction:column;gap:0.75rem;">
                                <div style="font-size:0.7rem;color:#ffde59;letter-spacing:1px;text-transform:uppercase;border-bottom:1px solid rgba(255,222,89,0.2);padding-bottom:5px;margin-bottom:5px;">ATRIBUTOS / ETIQUETAS DISPONIBLES</div>
                                <div id="fb-tag-pool" style="display:flex;flex-wrap:wrap;gap:8px;"></div>
                            </div>
                        </div>
                        <div id="fb-progress-bar-container" style="margin-top:1rem;height:6px;background:rgba(255,255,255,0.05);border-radius:10px;overflow:hidden;">
                            <div id="fb-progress-fill" style="height:100%;width:0%;background:linear-gradient(90deg,#ffde59,#00ffcc);transition:width 0.4s ease;"></div>
                        </div>
                        <div id="fb-progress-label" style="font-size:0.7rem;color:rgba(255,255,255,0.5);margin-top:4px;text-align:right;">0 / ${challenges.length} completados</div>
                    </div>
                `;

                const startBtn = document.getElementById('fb-start-btn');
                const missionOverlay = document.getElementById('fb-mission-overlay');
                const workspace = document.getElementById('fb-workspace');

                startBtn.addEventListener('click', () => {
                    missionOverlay.style.animation = 'flashFade 0.5s ease-out forwards';
                    setTimeout(() => {
                        missionOverlay.style.display = 'none';
                        workspace.style.display = 'block';
                        setTimeout(() => workspace.style.opacity = '1', 50);
                        buildGame();
                        GamesEngine.startTimer();
                        GamesEngine.state.isGameActive = true;
                    }, 500);
                });

                // ─── Lógica del juego ────────────────────────────────────────
                let completedCount = 0;
                const shuffledChallenges = [...challenges].sort(() => Math.random() - 0.5);
                let currentChallenge = null;
                let currentSlot = null;

                function buildGame() {
                    const fieldPanel = document.getElementById('fb-field-panel');
                    const tagPool = document.getElementById('fb-tag-pool');
                    if (!fieldPanel || !tagPool) return;

                    // Mostrar el primer reto
                    showChallenge(0);

                    // Renderizar opciones (shuffled)
                    const shuffledOptions = [...allOptions].sort(() => Math.random() - 0.5);
                    shuffledOptions.forEach(opt => {
                        const tag = document.createElement('div');
                        tag.className = 'fb-option';
                        tag.draggable = true;
                        tag.dataset.value = opt;
                        tag.textContent = opt;
                        tag.style.cssText = `
                            padding:8px 14px;cursor:grab;background:rgba(255,255,255,0.05);
                            border-radius:8px;border:1px solid rgba(255,255,255,0.1);
                            font-family:'JetBrains Mono','Fira Code',monospace;font-size:0.78rem;
                            color:#00ffcc;transition:all 0.2s ease;user-select:none;
                        `;
                        tag.addEventListener('mouseover', () => { if (!tag.classList.contains('used')) tag.style.borderColor = '#00ffcc'; });
                        tag.addEventListener('mouseleave', () => { if (!tag.classList.contains('used')) tag.style.borderColor = 'rgba(255,255,255,0.1)'; });
                        tag.addEventListener('dragstart', e => {
                            if (tag.classList.contains('used')) { e.preventDefault(); return; }
                            e.dataTransfer.setData('text/plain', opt);
                            tag.style.opacity = '0.4';
                        });
                        tag.addEventListener('dragend', () => { tag.style.opacity = tag.classList.contains('used') ? '0.25' : '1'; });
                        tagPool.appendChild(tag);
                    });
                }

                function showChallenge(index) {
                    if (index >= shuffledChallenges.length) return checkWin();
                    currentChallenge = shuffledChallenges[index];
                    const fieldPanel = document.getElementById('fb-field-panel');
                    if (!fieldPanel) return;

                    fieldPanel.innerHTML = `
                        <div style="font-size:0.7rem;color:rgba(255,255,255,0.5);letter-spacing:1px;text-transform:uppercase;border-bottom:1px solid rgba(255,255,255,0.08);padding-bottom:5px;margin-bottom:8px;">CAMPO ACTUAL (${index + 1}/${shuffledChallenges.length})</div>
                        <div class="fb-challenge-card" style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);border-radius:14px;padding:1.25rem;">
                            <p style="font-size:0.8rem;color:rgba(255,255,255,0.7);margin-bottom:0.75rem;">${currentChallenge.description}</p>
                            <div id="fb-field-preview" style="font-family:'JetBrains Mono','Fira Code',monospace;font-size:0.8rem;color:#3399ff;background:rgba(0,0,0,0.3);padding:14px;border-radius:10px;line-height:1.8;margin-bottom:0.75rem;word-break:break-all;">${formatFieldHTML(currentChallenge.fieldHTML)}</div>
                            <div id="fb-slot-area" style="min-height:40px;border:2px dashed rgba(255,222,89,0.3);border-radius:10px;display:flex;align-items:center;justify-content:center;color:rgba(255,222,89,0.6);font-size:0.8rem;background:rgba(255,222,89,0.02);font-family:'JetBrains Mono',monospace;transition:all 0.3s ease;">
                                ↓ Arrastra aquí el atributo correcto
                            </div>
                            <div id="fb-hint-area" style="margin-top:0.75rem;font-size:0.75rem;color:rgba(255,255,255,0.4);display:flex;align-items:center;gap:6px;">
                                <button id="fb-hint-btn" onclick="this.parentElement.innerHTML='<span style=\\'color:#ffde59;\\'>💡 ' + document.getElementById('fb-hint-area').dataset.tip + '</span>'" data-tip="${currentChallenge.tip.replace(/"/g, "'")}" style="background:rgba(255,222,89,0.1);border:1px solid rgba(255,222,89,0.2);color:#ffde59;border-radius:6px;padding:3px 10px;cursor:pointer;font-size:0.7rem;">💡 Ver pista</button>
                                <span>¿Necesitas ayuda?</span>
                            </div>
                        </div>
                    `;

                    // Drop zone
                    const slotArea = document.getElementById('fb-slot-area');
                    currentSlot = slotArea;
                    slotArea.addEventListener('dragover', e => { e.preventDefault(); slotArea.style.borderColor = '#ffde59'; slotArea.style.background = 'rgba(255,222,89,0.07)'; });
                    slotArea.addEventListener('dragleave', () => { if (!slotArea.classList.contains('resolved')) { slotArea.style.borderColor = 'rgba(255,222,89,0.3)'; slotArea.style.background = 'rgba(255,222,89,0.02)'; } });
                    slotArea.addEventListener('drop', e => {
                        e.preventDefault();
                        const dropped = e.dataTransfer.getData('text/plain');
                        handleDrop(dropped, index);
                    });
                }

                function formatFieldHTML(html) {
                    return html
                        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
                        .replace(/___SLOT___/g, '<span style="background:rgba(255,222,89,0.2);color:#ffde59;padding:1px 6px;border-radius:4px;border:1px dashed #ffde59;">???</span>');
                }

                function handleDrop(dropped, index) {
                    const slotArea = document.getElementById('fb-slot-area');
                    if (!slotArea || slotArea.classList.contains('resolved')) return;

                    if (dropped === currentChallenge.correct) {
                        // ✅ Correcto
                        slotArea.classList.add('resolved');
                        slotArea.innerHTML = `<span style="color:#00ffcc;font-family:'JetBrains Mono',monospace;font-size:0.9rem;font-weight:bold;">✅ ${dropped}</span>`;
                        slotArea.style.borderColor = '#00ffcc';
                        slotArea.style.borderStyle = 'solid';
                        slotArea.style.background = 'rgba(0,255,204,0.08)';

                        // Marcar opción como usada
                        document.querySelectorAll('.fb-option').forEach(el => {
                            if (el.dataset.value === dropped) {
                                el.classList.add('used');
                                el.style.opacity = '0.25';
                                el.style.cursor = 'not-allowed';
                                el.style.borderColor = '#00ffcc';
                            }
                        });

                        completedCount++;
                        updateProgress();
                        GamesEngine.addPoints(200);
                        GamesEngine.flashScreen('rgba(0,255,204,0.08)');
                        GamesEngine.showLearningSnippet('Pro Tip de Formulario', currentChallenge.tip);

                        setTimeout(() => showChallenge(index + 1), 1800);
                    } else {
                        // ❌ Incorrecto
                        GamesEngine.subtractEnergy(25);
                        GamesEngine.resetStreak();
                        slotArea.style.borderColor = '#ff4d4d';
                        slotArea.style.background = 'rgba(255,77,77,0.08)';
                        slotArea.innerHTML = `<span style="color:#ff4d4d;font-size:0.8rem;">❌ Incorrecto: <code>${dropped}</code> — Sigue intentando</span>`;
                        setTimeout(() => {
                            if (!slotArea.classList.contains('resolved')) {
                                slotArea.style.borderColor = 'rgba(255,222,89,0.3)';
                                slotArea.style.background = 'rgba(255,222,89,0.02)';
                                slotArea.innerHTML = '↓ Arrastra aquí el atributo correcto';
                            }
                        }, 1200);
                    }
                }

                function updateProgress() {
                    const fill = document.getElementById('fb-progress-fill');
                    const label = document.getElementById('fb-progress-label');
                    const pct = (completedCount / challenges.length) * 100;
                    if (fill) fill.style.width = pct + '%';
                    if (label) label.textContent = `${completedCount} / ${challenges.length} completados`;
                }

                function checkWin() {
                    if (completedCount >= challenges.length) {
                        GamesEngine.stopTimer();
                        const summary = `¡Formulario SENA completado! Dominaste: required, type="email", minlength, select, checkbox, radio, textarea y fieldset. Tus formularios ahora son accesibles, válidos y semánticamente correctos.`;
                        setTimeout(() => GamesEngine.showGameOver('🏆 FORMULARIO PERFECTO', GamesEngine.state.currentScore, summary), 600);
                    }
                }
            },
            "quiz": [
                {
                    "question": "¿Qué atributo hace que un campo sea obligatorio sin usar JavaScript?",
                    "options": ["mandatory", "required", "obligatory"],
                    "correct": 1,
                    "explanation": "El atributo HTML5 <code>required</code> bloquea el envío del formulario si el campo está vacío. El navegador muestra el mensaje de error automáticamente, sin necesidad de JavaScript."
                },
                {
                    "question": "¿Qué etiqueta permite al usuario escribir un texto largo en múltiples líneas?",
                    "options": ["<input type='multiline'>", "<textarea>", "<input type='text' rows='4'>"],
                    "correct": 1,
                    "explanation": "<textarea> crea un área de texto multilínea. A diferencia de <input>, no es una etiqueta vacía: tiene apertura y cierre, y puedes poner texto por defecto entre ellas."
                },
                {
                    "question": "¿Para qué sirve <fieldset> con <legend>?",
                    "options": [
                        "Para añadir un borde decorativo al formulario",
                        "Para agrupar campos relacionados con un título accesible",
                        "Es sinónimo de <div> con class='group'"
                    ],
                    "correct": 1,
                    "explanation": "<fieldset> agrupa campos relacionados semánticamente. <legend> es el título visible del grupo. Los lectores de pantalla anuncian el legend antes de cada campo del grupo, mejorando enormemente la accesibilidad."
                }
            ]
        }
    ]
};

export default htmlModule;
