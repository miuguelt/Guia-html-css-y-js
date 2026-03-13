// Módulo 8: Rendimiento y Arquitecturas - Ultra-Depth Engineering Edition
export const mdulo8rendimientoyarquitecturasModule = {
    "category": "Módulo 8: Rendimiento y Arquitecturas",
    "title": "Módulo 8: Rendimiento y Arquitecturas Modernas",
    "levels": [
        {
            "id": "perf_vitals_senior",
            "shortTitle": "Core Web Vitals Pro",
            "title": "Métricas de Oro: Core Web Vitals a Nivel Milisegundo",
            "content": `
                <div class="quick-start-card">
                    <h5>⚡ Quick-Start: Web Vitals</h5>
                    <p>Google ya no solo mira si tu web carga, mira <strong>cuándo</strong> es útil (LCP), <strong>qué tan rápido</strong> reacciona (FID/INP) y <strong>si se mueve</strong> sola (CLS).</p>
                </div>

                <div class="analogy-box">
                    <p><strong>🏗️ Analogía:</strong> Imagina un restaurante. El <strong>LCP</strong> es cuánto tarda en llegar el plato principal. El <strong>FID</strong> es cuánto tarda el camarero en anotar tu pedido. El <strong>CLS</strong> es si la mesa cojea y hace que se caiga el vino mientras comes.</p>
                </div>

                <h3>1. LCP (Largest Contentful Paint)</h3>
                <p>El LCP marca el momento en que el usuario siente que la página es útil. El 70% del tiempo de LCP suele ser consumo de red de imágenes pesadas o fuentes.</p>
                <div class="technical-deep-dive">
                    <h6>Estrategias Senior para LCP:</h6>
                    <ul>
                        <li><strong>Priority Hints:</strong> <code>&lt;img fetchpriority="high"&gt;</code> para asegurar que el banner cargue antes que los scripts.</li>
                        <li><strong>Preconnect:</strong> <code>&lt;link rel="preconnect"&gt;</code> a los dominios de la API o CDN.</li>
                    </ul>
                </div>

                <h3>2. CLS (Cumulative Layout Shift)</h3>
                <p>Ocurre cuando elementos sin dimensiones definidas (imágenes o anuncios) "empujan" el contenido ya renderizado.</p>

                <div class="gotcha-box">
                    <h5>⚠️ El "FOIT" y fuentes custom</h5>
                    <p>Las fuentes pueden causar CLS masivo. Usa <code>font-display: swap</code> y pre-asigna el espacio con fuentes de sistema similares para evitar saltos visuales.</p>
                </div>
            `,
            "deliverables": [
                "Auditoría manual de métricas en DevTools Performance tab.",
                "Optimización de reservación de espacio para CLS 0."
            ]
        },
        {
            "id": "perf_crp_master",
            "shortTitle": "CRP Optimization",
            "title": "Critical Rendering Path: El Mapa al Primer Frame",
            "content": `
                <div class="quick-start-card">
                    <h5>⚡ CRP Optimization</h5>
                    <p>Optimiza la ruta crítica: DOM + CSSOM = Render Tree. Cada milisegundo que bloqueas el render es un usuario que se va.</p>
                </div>

                <h3>Bloqueo por CSS y JS</h3>
                <p>El navegador es precavido. Si encuentra un <code>&lt;script&gt;</code>, detiene la construcción del DOM. Si encuentra un <code>&lt;link rel="stylesheet"&gt;</code>, detiene el renderizado hasta tener el CSSOM.</p>
                
                <div class="technical-table">
                    <h6>Atributos de Scripting:</h6>
                    <ul>
                        <li><strong>Normal:</strong> Bloquea el parseo del HTML.</li>
                        <li><strong>Async:</strong> Descarga en paralelo, ejecuta en cuanto termina (puede bloquear).</li>
                        <li><strong>Defer:</strong> Descarga en paralelo, ejecuta SOLO cuando el DOM está listo (Ideal).</li>
                    </ul>
                </div>

                <div class="tip-box">
                    <h5>💡 CSS Crítico (Inlining)</h5>
                    <p>Para un LCP instantáneo, extrae los estilos necesarios para el primer "fold" (lo que se ve sin hacer scroll) e inyectalos directamente en un <code>&lt;style&gt;</code> en el head.</p>
                </div>
            `,
            "deliverables": [
                "Refactorización de carga de scripts externos de síncrona a defer.",
                "Identificación de 'Chain Request' críticas en el Waterfall."
            ]
        },
        {
            "id": "perf_loading_pro",
            "shortTitle": "Lazy & Splitting",
            "title": "Carga Inteligente: Lazy Loading y Code Splitting",
            "content": `
                <div class="quick-start-card">
                    <h5>⚡ Progressive Loading</h5>
                    <p>No descargues el modulo de "Pagos" si el usuario solo está viendo la "Home". Separa tu código en fragmentos (Chuncking).</p>
                </div>

                <div class="analogy-box">
                    <p><strong>📦 Analogía:</strong> Es como viajar. No llevas toda tu casa en la maleta "por si acaso". Llevas lo esencial y, si necesitas ropa de invierno allá, la compras o la pides (Loading on demand).</p>
                </div>

                <h3>Dynamic Imports</h3>
                <p>Usa <code>import()</code> dinámico para cargar lógica solo cuando sea estrictamente necesario (ej: al abrir un modal pesado).</p>
                <pre><code>button.onclick = async () => {
    const { heavyChart } = await import('./charts.js');
    heavyChart.render();
};</code></pre>

                <div class="gotcha-box">
                    <h5>⚠️ El Lazy Loading "ciego"</h5>
                    <p>NUNCA apliques lazy-loading a la imagen principal (LCP). Esto retrasará su descubrimiento por el navegador y empeorará tu score.</p>
                </div>
            `,
            "deliverables": [
                "Implementación de Native Lazy Loading en imágenes.",
                "Simulación de Code Splitting para módulos pesados."
            ]
        },
        {
            "id": "perf_assets_avif",
            "shortTitle": "AVIF & WebP Master",
            "title": "Optimización de Assets: La Guerra de los Formatos",
            "content": `
                <div class="quick-start-card">
                    <h5>⚡ Modern Formats</h5>
                    <p>Pasa de JPEGs de 1MB a AVIFs de 50KB con la misma fidelidad visual. Menos bytes = Más velocidad.</p>
                </div>

                <h3>Formatos de Nueva Generación</h3>
                <div class="technical-table">
                    <h6>Benchmarks de Compresión:</h6>
                    <ul>
                        <li><strong>WebP:</strong> 30% más ligero que JPEG/PNG.</li>
                        <li><strong>AVIF:</strong> Hasta 50% más ligero que WebP (Superior pero menos soporte).</li>
                    </ul>
                </div>

                <h3>Responsive Images</h3>
                <p>Usa <code>&lt;picture&gt;</code> para servir el formato más ligero que el navegador soporte (Graceful Degradation).</p>
                <pre><code>&lt;picture&gt;
  &lt;source srcset="img.avif" type="image/avif"&gt;
  &lt;source srcset="img.webp" type="image/webp"&gt;
  &lt;img src="img.jpg" alt="Optimization"&gt;
&lt;/picture&gt;</code></pre>
            `,
            "deliverables": [
                "Implementación de srcset para servir imágenes por densidad de píxel.",
                "Uso de AVIF con fallback automático."
            ]
        },
        {
            "id": "perf_state_signals",
            "shortTitle": "State Patterns & Signals",
            "title": "Gestión de Estado: Signals, Flux y Reactividad",
            "content": `
                <div class="quick-start-card">
                    <h5>⚡ Scalable State Management</h5>
                    <p>Evita el "Props Drilling". Aprende cuándo usar un Bus de Eventos, cuándo un Estado Global y cuándo las nuevas "Signals".</p>
                </div>

                <h3>Pattern: Signals (La nueva era)</h3>
                <p>Las Signals permiten actualizar solo el nodo exacto del DOM que depende de un valor, sin re-renderizar todo el árbol de componentes.</p>

                <div class="technical-deep-dive">
                    <h6>Comparativa de Flujos:</h6>
                    <ul>
                        <li><strong>Flux:</strong> Unidireccional, predecible, ideal para grandes sistemas (ej: Redux).</li>
                        <li><strong>Context / Stores:</strong> Centralizados, fáciles de implementar.</li>
                        <li><strong>Signals:</strong> Máximo rendimiento quirúrgico.</li>
                    </ul>
                </div>
            `,
            "deliverables": [
                "Diseño de un Store central con patrón PubSub simplificado.",
                "Implementación de una mini-librería de Signals básica."
            ]
        },
        {
            "id": "perf_security_hard",
            "shortTitle": "Security Hardening",
            "title": "Seguridad Senior: CSP, XSS y CSRF Prevention",
            "content": `
                <div class="quick-start-card">
                    <h5>⚡ Production Security</h5>
                    <p>Un sitio rápido pero hackeable no sirve. Protege tus datos y los de tus usuarios.</p>
                </div>

                <h3>Content Security Policy (CSP)</h3>
                <p>La política de seguridad de contenido es tu última línea de defensa contra XSS. Define exactamente de dónde se permite cargar scripts e imágenes.</p>
                <pre><code>Content-Security-Policy: default-src 'self'; script-src 'self' https://trusted.api.com;</code></pre>

                <div class="gotcha-box">
                    <h5>⚠️ El peligro de 'dangerouslySetInnerHTML'</h5>
                    <p>NUNCA inyectes HTML directamente de fuentes externas sin sanitizar (usando librerías como DOMPurify). Es la puerta de entrada número 1 para robo de sesiones.</p>
                </div>
            `,
            "deliverables": [
                "Auditoría de cabeceras de seguridad en un sitio real.",
                "Implementación de sanitización manual de inputs de usuario."
            ]
        },
        {
            "id": "perf_cache_offline",
            "shortTitle": "Advanced Service Workers",
            "title": "Estrategias de Caché: PWA & Offline-First",
            "content": `
                <div class="quick-start-card">
                    <h5>⚡ Reliable Apps</h5>
                    <p>Haz que tu app funcione en un avión o con mala conexión (Lifie). El Service Worker es el proxy inteligente de tu app.</p>
                </div>

                <h3>Caching Strategies</h3>
                <div class="technical-table">
                    <h6>Estrategias Pro:</h6>
                    <ul>
                        <li><strong>Stale-While-Revalidate:</strong> Muestra lo viejo rápido, actualiza en fondo.</li>
                        <li><strong>Cache First:</strong> Para imágenes y fuentes que nunca cambian.</li>
                        <li><strong>Network First:</strong> Para datos críticos (Saldos bancarios, stocks).</li>
                    </ul>
                </div>

                <div class="analogy-box">
                    <p><strong>🛂 Analogía:</strong> El Service Worker es un <strong>Aduanero</strong> entre tu App y el Servidor. Él decide si el paquete (request) se saca de su almacén local (Caché) o si debe ir a buscarlo al extranjero (Red).</p>
                </div>
            `,
            "deliverables": [
                "Service Worker con estrategia Stale-While-Revalidate funcional.",
                "Estructura de 'Offline Fallback Page'."
            ]
        },
        {
            "id": "perf_wasm_intro",
            "shortTitle": "WASM Power",
            "title": "Web Assembly (WASM): Saltando los límites de JS",
            "content": `
                <div class="quick-start-card">
                    <h5>⚡ Near-Native Performance</h5>
                    <p>Cuando JS no es suficiente (criptografía, edición de video), usa WASM (C++/Rust/Go) para potencia pura en el navegador.</p>
                </div>

                <h3>Bytecode vs Script</h3>
                <p>JS debe ser parseado y compilado por V8. WASM es un formato binario compacto que ya viene pre-optimizado, permitiendo una ejecución casi nativa.</p>

                <div class="tip-box">
                    <h5>💡 ¿Cuándo usar WASM?</h5>
                    <p>No lo uses para tareas simples de UI. Úsalo para algoritmos de procesamiento de señales, motores de física de juegos o manipulación pesada de pixels en Canvas.</p>
                </div>
            `,
            "deliverables": [
                "Carga y ejecución de un módulo WASM básico.",
                "Comparativa de velocidad: Algoritmo Fibonacci en JS vs WASM."
            ]
        },
        {
            "id": "perf_audit_project",
            "shortTitle": "Lighthouse 100/100",
            "title": "🚀 Proyecto Final: Auditoría y Refactor Enterprise",
            "content": `
                <div class="theory-section glass-card">
                    <h3>Integración Total de Performance</h3>
                    <p>Tu reto final es tomar una "App Legacy" lenta y optimizarla hasta alcanzar el score perfecto en Lighthouse, aplicando todas las técnicas master.</p>
                    
                    <div class="architecture-specs grid-2">
                        <div class="spec-box">
                            <h5>🔍 Fase de Diagnóstico</h5>
                            <ul>
                                <li><strong>Waterfall Analysis:</strong> Eliminar cuellos de botella.</li>
                                <li><strong>Bundle Visualizer:</strong> Detectar dependencias pesadas.</li>
                                <li><strong>TBT Analysis:</strong> Reducir el Total Blocking Time.</li>
                            </ul>
                        </div>
                        <div class="spec-box">
                            <h5>🔨 Fase de Optimización</h5>
                            <ul>
                                <li><strong>Priority Content:</strong> LCP Optimization.</li>
                                <li><strong>Asset Pipeline:</strong> AVIF + Minify.</li>
                                <li><strong>PWA:</strong> Offline Ready.</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div id="perf-game-container"></div>
            `,
            "initScript": (GamesEngine) => {
                GamesEngine.initContainer();
                const gameContent = document.getElementById('game-content');
                gameContent.innerHTML = `
                    <style>
                        .game-container { position: relative; background: #0a0a0a; border-radius: 15px; padding: 20px; height: 350px; border: 1px solid rgba(0,255,204,0.2); }
                        .lh-guage { width: 120px; height: 120px; border-radius: 50%; border: 10px solid #222; margin: 0 auto; display: flex; align-items: center; justify-content: center; font-size: 2rem; font-weight: bold; position: relative; }
                        .lh-guage::after { content: ''; position: absolute; inset: -10px; border-radius: 50%; border: 10px solid #00ffcc; clip-path: polygon(50% 50%, 0 0, 0 0); transition: 0.5s; }
                        .metric-card { background: rgba(255,255,255,0.05); padding: 10px; border-radius: 8px; font-size: 11px; }
                        .status-dot { width: 8px; height: 8px; border-radius: 50%; display: inline-block; margin-right: 5px; }
                        .bad { background: #ff4d4d; }
                        .good { background: #00ffcc; }
                        .assets-pool { display: flex; gap: 10px; overflow-x: auto; padding: 10px 0; }
                        .asset-item { padding: 5px 12px; border: 1px solid #444; border-radius: 20px; font-size: 10px; cursor: pointer; white-space: nowrap; }
                        .asset-item:hover { border-color: cyan; background: rgba(0,255,255,0.1); }
                    </style>
                    <div class="game-container">
                        <div class="d-flex justify-content-between align-items-center mb-1">
                            <h5 class="m-0 text-white">Enterprise Audit Master v1.0</h5>
                            <div id="game-points" class="text-info font-bold">100/100</div>
                        </div>
                        <div class="row align-items-center mt-3">
                            <div class="col-4">
                                <div class="lh-guage" id="perf-circle" style="color: #ff4d4d;">35</div>
                                <div class="text-center text-xs mt-2 opacity-50">PERFORMANCE SCORE</div>
                            </div>
                            <div class="col-8">
                                <div class="grid-2 gap-2">
                                    <div class="metric-card"><span class="status-dot bad" id="dot-lcp"></span>LCP: <span id="val-lcp">4.8s</span></div>
                                    <div class="metric-card"><span class="status-dot bad" id="dot-cls"></span>CLS: <span id="val-cls">0.25</span></div>
                                    <div class="metric-card"><span class="status-dot good" id="dot-tbt"></span>TBT: <span id="val-tbt">150ms</span></div>
                                    <div class="metric-card"><span class="status-dot bad" id="dot-fid"></span>FID: <span id="val-fid">180ms</span></div>
                                </div>
                            </div>
                        </div>
                        <div class="mt-4">
                            <p class="text-xs opacity-50 uppercase mb-2">Acciones de Optimización Disponibles:</p>
                            <div class="assets-pool">
                                <div class="asset-item" onclick="gameAction('webp')">Convertir a WebP (LCP)</div>
                                <div class="asset-item" onclick="gameAction('defer')">Defer Scripts (FID)</div>
                                <div class="asset-item" onclick="gameAction('resrv')">Reservar Espacio (CLS)</div>
                                <div class="asset-item" onclick="gameAction('sw')">Instalar ServiceWorker</div>
                            </div>
                        </div>
                    </div>
                `;

                let score = 35;
                let lcp = 4.8;
                let cls = 0.25;
                let fid = 180;

                const circle = document.getElementById('perf-circle');
                
                window.gameAction = (action) => {
                    if (action === 'webp' && lcp > 1.2) {
                        lcp = 1.1;
                        score += 25;
                        document.getElementById('val-lcp').innerText = "1.1s";
                        document.getElementById('dot-lcp').className = "status-dot good";
                        GamesEngine.showLearningSnippet("LCP Fix", "El formato WebP redujo el tiempo de descarga de la imagen principal a menos de 2.5s.");
                    } else if (action === 'defer' && fid > 50) {
                        fid = 45;
                        score += 20;
                        document.getElementById('val-fid').innerText = "45ms";
                        document.getElementById('dot-fid').className = "status-dot good";
                        GamesEngine.showLearningSnippet("FID Fix", "Al usar 'defer', el hilo principal quedó libre para responder a interacciones casi al instante.");
                    } else if (action === 'resrv' && cls > 0.05) {
                        cls = 0.01;
                        score += 20;
                        document.getElementById('val-cls').innerText = "0.01";
                        document.getElementById('dot-cls').className = "status-dot good";
                        GamesEngine.showLearningSnippet("CLS Fix", "Al pre-asignar dimensiones a las imágenes, eliminaste los saltos de layout.");
                    } else if (action === 'sw') {
                        score += 10;
                        GamesEngine.showLearningSnippet("Offline Ready", "Service Worker instalado. Cargando recursos desde local para visitas recurrentes.");
                    }

                    score = Math.min(100, score);
                    circle.innerText = score;
                    if (score > 90) circle.style.color = "#00ffcc";
                    else if (score > 50) circle.style.color = "#ffa500";
                    
                    GamesEngine.addPoints(score);
                    if (score === 100) {
                        setTimeout(() => GamesEngine.showGameOver("🏆 PERFORMANCE ARCHITECT", GamesEngine.state.currentScore, "¡Felicidades! Has logrado un score de 100/100 aplicando optimizaciones reales de nivel enterprise."), 1000);
                    }
                };
            },
            "deliverables": [
                "Auditoría completa 100/100 en el simulador.",
                "Dominio de métricas Core Web Vitals y estrategias CRP."
            ]
        }
    ]
};

export default mdulo8rendimientoyarquitecturasModule;
