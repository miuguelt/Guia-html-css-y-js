export const mdulo5cssavanzadoyarquitecturaModule = {
    category: "Módulo 5: CSS Avanzado y Arquitectura",
    title: "Módulo 5: CSS Avanzado y Arquitectura GlassLearn 💎",
    description: "Masterclass Enciclopédica: De la física de la luz a la arquitectura de sistemas de diseño a escala enterprise.",
    levels: [
        {
            id: "glass_physics",
            shortTitle: "Física Glassmorphism",
            title: "💎 La Física del Vidrio Digital (Glassmorphism)",
            content: `
                <div class="theory-section glass-card spotlight-target">
                    <h3>Más allá del Blur: Refracción y Composición</h3>
                    
                    <div class="quick-start-card glass-panel mb-4">
                        <h5>🚀 Quick Start: El efecto Cristal</h5>
                        <ul>
                            <li><strong>Filtrado:</strong> Usa <code>backdrop-filter</code> para afectar lo que está *detrás*.</li>
                            <li><strong>Opacidad:</strong> El fondo debe ser semi-transparente (rgba).</li>
                            <li><strong>Contraste:</strong> Un borde fino (0.5px) define la silueta del cristal.</li>
                        </ul>
                    </div>

                    <p>El Glassmorphism moderno imita el fenómeno óptico de la <strong>dispersión de la luz</strong>. El navegador utiliza algoritmos complejos para simular cómo los fotones atravesarían un material de alta densidad.</p>
                    
                    <div class="analogy-box glass-panel mb-4">
                        <span class="icon">💡</span>
                        <strong>Analogía:</strong> Imagina una ventana empañada en invierno. El vapor (blur) oculta los detalles del exterior, pero la luz sigue pasando. El "Glassmorphism" es como poner esa ventana dentro de tu pantalla.
                    </div>

                    <div class="info-grid grid-2">
                        <div class="info-box">
                            <h5>🧪 Algoritmos de Desenfoque</h5>
                            <p>El estándar W3C para <code>blur()</code> se basa en el <strong>Gaussian Blur</strong>, una función matemática que promedia el color de los píxeles circundantes. Sin embargo, procesadores modernos usan <strong>Stack Blur</strong> por su eficiencia O(1).</p>
                            <ul>
                                <li><strong>Gaussian:</strong> Calidad cinemática, alto costo de GPU.</li>
                                <li><strong>Stack Blur:</strong> Aproximación rápida, ideal para 60FPS.</li>
                            </ul>
                        </div>
                        <div class="info-box">
                            <h5>📐 Refracción y Capas</h5>
                            <p>Para un realismo premium, el diseño GlassLearn aplica <strong>Inner Shadows</strong> de 0.5px que simulan el grosor del cristal. La luz no solo pasa; se dobla en los bordes.</p>
                        </div>
                    </div>

                    <div class="technical-details glass-panel mt-3">
                        <h5>⚠️ El Costo de la GPU (Alpha Compositing)</h5>
                        <p>Cada vez que usas <code>backdrop-filter</code>, el navegador debe:</p>
                        <ol>
                            <li>Hacer un "Snapshot" de lo que está debajo.</li>
                            <li>Aplicar el filtro convolucional en una sub-capa.</li>
                            <li>Mezclar (blending) el resultado con el color del elemento superior.</li>
                        </ol>
                        <div class="badge badge-error">Tip Senior: Nunca uses blur > 30px en mobile.</div>
                    </div>

                    <div class="gotchas-section mt-3">
                        <h5>🚫 Errores Comunes (Gotchas)</h5>
                        <ul>
                            <li><strong>Opacidad 1:</strong> Si la opacidad del fondo es 100%, el blur no se verá.</li>
                            <li><strong>Z-index:</strong> El elemento debe tener una capa de fondo real debajo para que el filtro tenga qué procesar.</li>
                        </ul>
                    </div>

                    <div class="interactive-tool-preview mt-4">
                        <div id="glass-preview-box" class="glass-master-preview">GLASS ENGINE v1.0</div>
                        <div class="control-grid">
                            <button class="glass-btn btn-xs" onclick="updateGlassSpec(40, 0.02)">Modo Ártico (Frío)</button>
                            <button class="glass-btn btn-xs" onclick="updateGlassSpec(10, 0.3)">Modo Cuarzo (Sólido)</button>
                        </div>
                    </div>
                </div>
                <style>
                    .glass-master-preview {
                        height:150px; 
                        background:rgba(255,255,255,0.05); 
                        backdrop-filter:blur(20px); 
                        border:0.5px solid rgba(255,255,255,0.2); 
                        border-radius:20px; 
                        display:flex; 
                        align-items:center; 
                        justify-content:center; 
                        font-family: 'Outfit', sans-serif;
                        font-weight:900; 
                        color:white; 
                        font-size: 1.5rem;
                        box-shadow: 0 8px 32px rgba(0,0,0,0.3), inset 0 0 0 1px rgba(255,255,255,0.1);
                        transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
                    }
                    .control-grid { margin-top:20px; display:grid; grid-template-columns: 1fr 1fr; gap:15px; }
                </style>
            `,
            initScript: (GamesEngine) => {
                window.updateGlassSpec = (blur, op) => {
                    const box = document.getElementById('glass-preview-box');
                    if(box) {
                        box.style.backdropFilter = `blur(${blur}px)`;
                        box.style.background = `rgba(255,255,255,${op})`;
                        box.style.border = `\${0.5 + op}px solid rgba(255,255,255,\${0.1 + (op/2)})`;
                    }
                };
            },
            "deliverables": [
                "Efecto Cristal Dinámico (Componente con backdrop-filter y sliders de control)",
                "Página de Composición Óptica (Uso de inner shadows y bordes sub-pixel para realismo)"
            ]
        },
        {
            id: "flexbox_algorithm",
            shortTitle: "Flexbox Deep-Dive",
            title: "El Algoritmo de Flexibilidad (W3C Standard)",
            content: `
                <div class="theory-section glass-card">
                    <h3>¿Cómo decide el navegador el tamaño de un item?</h3>
                    
                    <div class="quick-start-card glass-panel mb-4">
                        <h5>🚀 Flexbox en 10 segundos</h5>
                        <ul>
                            <li><strong>Flex-grow:</strong> ¿Cuánto crezco si sobra espacio?</li>
                            <li><strong>Flex-shrink:</strong> ¿Cuánto me encojo si falta espacio?</li>
                            <li><strong>Flex-basis:</strong> ¿Cuánto mido antes de empezar a moverme?</li>
                        </ul>
                    </div>

                    <p>Flexbox no es magia; es un algoritmo de resolución de conflictos espaciales basado en el **Factor de Flexibilidad**.</p>
                    
                    <div class="analogy-box glass-panel mb-4">
                        <span class="icon">🚂</span>
                        <strong>Analogía:</strong> Flexbox es como un tren con vagones elásticos. El tren siempre intenta llenar la estación (contenedor). Si los vagones son elásticos (grow), se estiran; si la estación es corta, se comprimen (shrink).
                    </div>

                    <div class="technical-table">
                        <h5>📊 La Ecuación del Espacio Libre (Residual Space)</h5>
                        <p><code>Espacio Sobrante = Tamaño Contenedor - sum(FlexBasis)</code></p>
                        <p>Si el resultado es positivo, se aplica <strong>flex-grow</strong>. Si es negativo, se aplica <strong>flex-shrink</strong>.</p>
                    </div>

                    <div class="info-grid grid-2 mt-3">
                        <div class="info-box">
                            <h5>📏 flex-basis vs width</h5>
                            <p><code>flex-basis</code> define el tamaño antes de que ocurra la flexibilidad. Si usas <code>0</code>, el item es ignorado en el cálculo inicial. Si usas <code>auto</code>, depende del contenido (Max-Content).</p>
                        </div>
                        <div class="info-box">
                            <h5>📉 El misterio de flex-shrink</h5>
                            <p>A diferencia de grow, shrink multiplica el factor por el tamaño base. Items más grandes se encogen más rápido para preservar la armonía visual.</p>
                        </div>
                    </div>

                    <div class="holy-grail-complex glass-panel mt-4">
                        <h5>🏆 Holy Grail Senior Layout</h5>
                        <p>Implementación resiliente con <code>flex: 1 1 auto</code> y <code>min-width: 0</code> para evitar desbordamientos de texto.</p>
                        <pre><code>.main { flex: 1 1 0%; min-width: 0; }</code></pre>
                    </div>

                    <div class="gotchas-section mt-3">
                        <h5>🚫 El Error Fatal de Flexbox</h5>
                        <p><strong>El desbordamiento de texto:</strong> Flexbox no sabe cuándo detenerse si hay una palabra muy larga. <code>min-width: 0</code> o <code>overflow: hidden</code> son tus mejores amigos aquí.</p>
                    </div>
                </div>
            `,
            "deliverables": [
                "Layout Resiliente (Estructura Flexbox que use flex-basis y min-width: 0)",
                "Sistema de Distribución Dinámica (Uso de flex-grow/shrink para control de residual space)"
            ],
            initialCode: `<div class="dashboard">
  <aside class="sidebar">Nav</aside>
  <main class="content">Data</main>
</div>`,
            solution: ".dashboard { display: flex; } .sidebar { flex: 0 0 260px; } .content { flex: 1; min-width: 0; }",
            check: (code) => code.includes('flex: 1') && code.includes('min-width: 0')
        },
        {
            id: "grid_architecture",
            shortTitle: "Grid Architecture",
            title: "Grid & Subgrid: Arquitectura Bi-dimensional",
            content: `
                <div class="theory-section glass-card">
                    <h3>Sistemas de Rejilla Enterprise</h3>
                    
                    <div class="quick-start-card glass-panel mb-4">
                        <h5>🚀 Grid en 10 segundos</h5>
                        <ul>
                            <li><strong>Display Grid:</strong> Activa el plano bi-dimensional.</li>
                            <li><strong>Fraciones (fr):</strong> Divide el pastel en partes iguales.</li>
                            <li><strong>Repeat:</strong> Tu mejor aliado para no escribir 10 veces lo mismo.</li>
                        </ul>
                    </div>

                    <p>Grid permite definir el esqueleto de la UI independientemente del órden del DOM, algo imposible con Flexbox.</p>
                    
                    <div class="analogy-box glass-panel mb-4">
                        <span class="icon">🏗️</span>
                        <strong>Analogía:</strong> Si Flexbox es un tren, Grid es un rascacielos. Defines las vigas y columnas (la estructura) antes de decidir qué mueble (componente) va en qué oficina.
                    </div>

                    <div class="comparison-grid">
                        <div class="comp-box">
                            <h5>⚡ Auto-fill vs Auto-fit (Diferencia Crítica)</h5>
                            <ul>
                                <li><strong>Auto-fill:</strong> Llena la fila con tantas columnas como quepan, aunque estén vacías. Preserva el grid track.</li>
                                <li><strong>Auto-fit:</strong> Colapsa las pistas vacías. Los items se expanden para llenar la fila completa.</li>
                            </ul>
                        </div>
                    </div>

                    <div class="subgrid-deep-dive glass-panel mt-4">
                        <h5>🔗 Subgrid: El Fin de la Rigidez</h5>
                        <p>Tradicionalmente, un item en el Grid era una "isla". Con <code>grid-template-rows: subgrid</code>, el item hijo se alinea con las líneas del abuelo.</p>
                        <div class="tip-box">
                            <strong>Caso de Uso:</strong> Alinear el botón de compra de 3 cards diferentes para que siempre estén en la misma línea horizontal, sin importar que el título de una card tenga 3 líneas y otra solo 1.
                        </div>
                    </div>

                    <div class="gotchas-section mt-3">
                        <h5>🚫 Gotchas de Grid</h5>
                        <p><strong>Z-Index:</strong> En Grid, los elementos pueden solaparse fácilmente usando la misma celda. El que esté después en el HTML ganará la batalla visual por defecto.</p>
                    </div>
                </div>
            `,
            "deliverables": [
                "Sistema de Rejilla Enterprise (Uso de auto-fit y minmax para layouts sin media queries)",
                "Alineación Perfecta con Subgrid (Implementación de subgrid para componentes internos alineados)"
            ],
            initialCode: `<div class="bento">
  <div class="item">1</div>
  <div class="item">2</div>
</div>`,
            solution: ".bento { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1rem; }",
            check: (code) => code.includes('auto-fit') && code.includes('minmax')
        },
        {
            id: "design_system_tokens",
            shortTitle: "Tokens Enterprise",
            title: "Sistemas de Diseño: Ontología de Tokens",
            content: `
                <div class="theory-section glass-card">
                    <h3>De Variables CSS a Design Tokens</h3>
                    
                    <div class="quick-start-card glass-panel mb-4">
                        <h5>🚀 Tokens en 10 segundos</h5>
                        <ul>
                            <li><strong>Primitivos:</strong> El "diccionario" de valores (ej. azul-500).</li>
                            <li><strong>Semánticos:</strong> El "uso" de esos valores (ej. color-primario).</li>
                            <li><strong>Consistencia:</strong> Cambia el token, cambia toda la marca.</li>
                        </ul>
                    </div>

                    <p>Un sistema profesional no usa <code>--blue</code>. Usa una estructura jerárquica que permite multi-temas (Modo Oscuro, Alto Contraste) sin tocar un solo componente.</p>
                    
                    <div class="analogy-box glass-panel mb-4">
                        <span class="icon">🏛️</span>
                        <strong>Analogía:</strong> Los Tokens son como las leyes de un país. Los Primitivos son el papel y la tinta. Los Semánticos son la Constitución. Los Específicos son las multas de tránsito. Si cambias la Constitución, todas las reglas de abajo se ajustan automáticamente.
                    </div>

                    <div class="token-architecture">
                        <h5>🏛️ Los 3 Niveles de la Verdad</h5>
                        <ol>
                            <li><strong>Primitivos (Tier 1):</strong> Valores puros. <code>--color-ref-blue-50: #eef2ff;</code>. Son inmutables.</li>
                            <li><strong>Semánticos (Tier 2):</strong> Intenciones. <code>--status-success-bg: var(--color-ref-blue-50);</code>. Cambian según el tema.</li>
                            <li><strong>Específicos (Tier 3):</strong> Componentes. <code>--card-border: var(--status-success-bg);</code>. Máxima granularidad.</li>
                        </ol>
                    </div>

                    <div class="accessibility-note glass-panel mt-3">
                        <h5>♿ Accesibilidad Programática (WCAG 2.1)</h5>
                        <p>No elijas colores al azar. Usa tokens que aseguren un ratio de contraste de 4.5:1 para texto normal y 3:1 para UI interactiva.</p>
                        <code>--text-contrast: HSLA(0, 0%, 100%, 0.9);</code>
                    </div>

                    <div class="gotchas-section mt-3">
                        <h5>🚫 El Peligro del "Hardcoding"</h5>
                        <p><strong>Gotcha:</strong> Usar un color hexadecimal directamente en un componente rompe el sistema. Si el cliente pide "Modo Oscuro", tendrás que buscar y reemplazar en 100 archivos.</p>
                    </div>
                </div>
            `,
            "deliverables": [
                "Biblioteca de Primitivos (Definición de variables CSS por valor puro)",
                "Arquitectura de Tokens Semánticos (Sistema de 3 capas: Primitivo -> Semántico -> Componente)"
            ],
            initialCode: `:root {
  --primary: #6366f1;
}
.btn { color: var(--primary); }`,
            solution: ":root { --color-primitive-indigo-500: #6366f1; --surface-action: var(--color-primitive-indigo-500); --button-primary-bg: var(--surface-action); }",
            check: (code) => code.includes('--button-primary-bg') && code.includes('primitive')
        },
        {
            id: "specificity_v2",
            shortTitle: "Cascada & @layer",
            title: "La Cascada Prohibida y CSS Layers",
            content: `
                <div class="theory-section glass-card">
                    <h3>Organización del Caos Global</h3>
                    
                    <div class="quick-start-card glass-panel mb-4">
                        <h5>🚀 Cascada en 10 segundos</h5>
                        <ul>
                            <li><strong>Orden:</strong> El último código escrito gana.</li>
                            <li><strong>Especificidad:</strong> Los IDs ganan a las Clases.</li>
                            <li><strong>@layer:</strong> Tú decides el orden de importancia manualmente.</li>
                        </ul>
                    </div>

                    <p>CSS es global por naturaleza. La <strong>Especificidad</strong> es el motor que decide el ganador, pero la arquitectura es quien evita la batalla.</p>
                    
                    <div class="analogy-box glass-panel mb-4">
                        <span class="icon">⚖️</span>
                        <strong>Analogía:</strong> Imagina una fila en el banco. Por orden de llegada (cascada), el último atiende. Pero si llega alguien con una tarjeta VIP (clase) o el Dueño (ID), saltan la fila por Especificidad. <code>@layer</code> es como crear ventanillas separadas por prioridad.
                    </div>

                    <div class="specificity-table">
                        <h5>⚖️ Puntuación (A, B, C, D)</h5>
                        <p>Un selector <code>#nav .item:hover</code> tiene una puntuación de (0, 1, 2, 0). Jamás podrá ser sobreescrito por una clase simple (0, 0, 1, 0) sin importar el orden.</p>
                    </div>

                    <div class="new-feature glass-panel mt-3">
                        <h5>🔥 CSS @layer (Nativo en 2024)</h5>
                        <p>Permite crear capas de prioridad. Los estilos en la capa <code>utilities</code> siempre ganarán a <code>base</code>, incluso si <code>base</code> tiene más especificidad.</p>
                        <pre><code>@layer base, components, utilities;
@layer base { h1 { color: red !important; } }
@layer utilities { h1 { color: blue; } } /* BLUE GANA */</code></pre>
                    </div>

                    <div class="gotchas-section mt-3">
                        <h5>🚫 El Abuso de !important</h5>
                        <p><strong>Gotcha:</strong> Usar <code>!important</code> es como tirar una bomba en la fila del banco. Ganas tú, pero rompes la lógica para todos los demás. Úsalo solo en clases de utilidad de emergencia.</p>
                    </div>
                </div>
            `,
            "deliverables": [
                "Mapa de Capas de Cascada (Implementación de @layer para organizar base, components y utilities)",
                "Auditoría de Especificidad (Documento calculando la puntuación de selectores complejos)"
            ]
        },
        {
            id: "browser_internals",
            shortTitle: "Performance GPU",
            title: "Browser Internals: El Viaje del Píxel",
            content: `
                <div class="theory-section glass-card">
                    <h3>De Código a Fotones a 60FPS</h3>
                    
                    <div class="quick-start-card glass-panel mb-4">
                        <h5>🚀 Performance en 10 segundos</h5>
                        <ul>
                            <li><strong>Layout:</strong> Cambiar ancho/alto es CARO.</li>
                            <li><strong>Composite:</strong> Cambiar opacidad/transform es BARATO.</li>
                            <li><strong>GPU:</strong> Deja que ella haga el trabajo sucio.</li>
                        </ul>
                    </div>

                    <p>Para interfaces premium como GlassLearn, cada milisegundo cuenta. Entender el pipeline de renderizado separa a los seniors de los juniors.</p>
                    
                    <div class="analogy-box glass-panel mb-4">
                        <span class="icon">🎨</span>
                        <strong>Analogía:</strong> Hacer "Layout" es como repintar toda una habitación. Hacer "Composite" es como mover un cuadro que ya está pintado de una pared a otra. Mover el cuadro es mucho más rápido que pintar todo de nuevo.
                    </div>

                    <div class="pipeline-master">
                        <h5>🔄 El Pipeline de Renderizado (Critical Path)</h5>
                        <ol>
                            <li><strong>Parsing:</strong> DOM & CSSOM creation.</li>
                            <li><strong>Style:</strong> Emparejar selectores.</li>
                            <li><strong>Layout:</strong> Calcular cajas (Geometría). <em>¡Peligro! Síncrono y costoso.</em></li>
                            <li><strong>Paint:</strong> Dibujar en bitmaps individuales.</li>
                            <li><strong>Composite:</strong> La GPU combina los bitmaps en pantalla. <em>¡Aquí vive el Glassmorphism!</em></li>
                        </ol>
                    </div>

                    <div class="performance-pro-tip mt-4">
                        <h5>🚀 Aceleración por Hardware Directa</h5>
                        <p>Incluso sin animarse, <code>will-change: backdrop-filter;</code> prepara a la GPU reservando memoria de texturas, evitando "parpadeos" al entrar la ventana.</p>
                    </div>

                    <div class="gotchas-section mt-3">
                        <h5>🚫 Layout Thrashing</h5>
                        <p><strong>Gotcha:</strong> Si en JS pides el <code>offsetHeight</code> justo después de cambiar el color, obligas al navegador a rehacer todo el cálculo (Layout) a mitad de camino. ¡Caída de FPS asegurada!</p>
                    </div>
                </div>
            `,
            "deliverables": [
                "Diagnóstico de Pipeline (Análisis de fases Layout, Paint y Composite en Chrome DevTools)",
                "Optimización de Aceleración (Uso de will-change y transform para evitar Layout Thrashing)"
            ],
            initialCode: `.card { transition: all 0.5s; opacity: 0; }`,
            solution: ".card { will-change: transform, opacity; transform: translateY(0); opacity: 1; transition: transform 0.5s, opacity 0.5s; }",
            check: (code) => code.includes('will-change') && code.includes('transform')
        },
        {
            id: "bem_architecture_enterprise",
            shortTitle: "BEM++ Enterprise",
            title: "BEM++: Metodología de Escala Global",
            content: `
                <div class="theory-section glass-card">
                    <h3>Encapsulación Estricta</h3>
                    
                    <div class="quick-start-card glass-panel mb-4">
                        <h5>🚀 BEM en 10 segundos</h5>
                        <ul>
                            <li><strong>Block:</strong> El componente (ej. .card).</li>
                            <li><strong>Element:</strong> Una parte interna (ej. .card__title).</li>
                            <li><strong>Modifier:</strong> Un estado (ej. .card--dark).</li>
                        </ul>
                    </div>

                    <p>BEM no es una convención de nombres; es una mentalidad de **Componentes Desacoplados**.</p>
                    
                    <div class="analogy-box glass-panel mb-4">
                        <span class="icon">📦</span>
                        <strong>Analogía:</strong> BEM es como comprar un mueble de IKEA. El bloque es la Caja. El elemento es el Tornillo. El modificador es el Color (Rojo o Azul). No importa en qué habitación pongas la caja, siempre tendrá sus propios tornillos y color, sin afectar a los otros muebles.
                    </div>

                    <div class="bem-advanced-patterns">
                        <h5>🧩 El Patrón de Composición (Mixins)</h5>
                        <p>Separar la estructura del posicionamiento. Un componente nunca debe tener <code>margin-top</code> externo; eso lo decide el contenedor hermano.</p>
                        
                        <h5>🌗 Estados de Máquina (State Machines)</h5>
                        <p>Usa <code>is-active</code>, <code>has-error</code>, <code>is-loading</code>. Estos modificadores actúan como una API para tu CSS, permitiendo que JS solo cambie una clase y el CSS haga la magia.</p>
                    </div>

                    <div class="tip-box mt-3">
                        <strong>Anti-Pattern Alert:</strong> Nunca anides selectores BEM: <code>.block .block__element</code> genera aumentos de especificidad innecesarios. Usa siempre el nombre de clase plano.
                    </div>

                    <div class="gotchas-section mt-3">
                        <h5>🚫 BEM Spaghetti</h5>
                        <p><strong>Gotcha:</strong> Si empiezas a ver nombres como <code>.block__elem__subelem</code>, estás anidando demasiado. BEM debe ser plano. Si necesitas un sub-elemento, quizás deba ser un bloque nuevo por sí solo.</p>
                    </div>
                </div>
            `,
            "deliverables": [
                "Guía de Estilo BEM++ (Documento con nomenclatura de bloques, elementos y modificadores)",
                "Componentes Desacoplados (Interfaz construida sin anidamiento de selectores CSS)"
            ],
            initialCode: `<div class="user-profile active">
  <img class="avatar">
</div>`,
            solution: `<div class="user-profile user-profile--is-active">
  <img class="user-profile__avatar">
</div>`,
            check: (code) => code.includes('user-profile--') && code.includes('__avatar')
        },
        {
            id: "container_queries_deep",
            shortTitle: "Container Queries",
            title: "Container Queries: El Fin de las Media Queries",
            content: `
                <div class="theory-section glass-card">
                    <h3>Componentes Aware (Autoconscientes)</h3>
                    
                    <div class="quick-start-card glass-panel mb-4">
                        <h5>🚀 Container Queries en 10 seg.</h5>
                        <ul>
                            <li><strong>Independencia:</strong> Olvida el tamaño de pantalla.</li>
                            <li><strong>Estructura:</strong> Mira cuánto mide el padre inmediato.</li>
                            <li><strong>Flexibilidad:</strong> La misma carta sirve para el sidebar o el carrusel.</li>
                        </ul>
                    </div>

                    <p>Las Media Queries nos obligaban a conocer dónde se colocaría el componente. Las Container Queries permiten que el componente responda a su propio espacio disponible.</p>
                    
                    <div class="analogy-box glass-panel mb-4">
                        <span class="icon">🧩</span>
                        <strong>Analogía:</strong> Una Media Query es como una ley nacional (afecta a todos). Una Container Query es como una regla dentro de un salón de clases. No importa qué pase fuera, si el salón es pequeño, los alumnos se sientan juntos; si el salón es grande, se separan.
                    </div>

                    <div class="technical-breakdown glass-panel">
                        <h5>⚙️ Tipos de Contenedores</h5>
                        <ul>
                            <li><strong>inline-size:</strong> Responde solo al ancho (El más común).</li>
                            <li><strong>size:</strong> Responde a ancho y alto (Requiere alto fijo).</li>
                        </ul>
                        <p>Acompañado de <strong>Container Query Units (cqw, cqh)</strong>, puedes hacer que el tamaño de fuente sea proporcional al ancho del contenedor hijo.</p>
                    </div>

                    <div class="future-view mt-3">
                        <h5>🔮 El Futuro: Style Queries</h5>
                        <p>No solo tamaño; pronto podremos preguntar: "¿Es el fondo del contenedor azul? Entonces cambia el texto a blanco".</p>
                    </div>
                </div>
            `,
            "deliverables": [
                "Componente Aware (Elemento que cambie su layout basado en el ancho de su contenedor)",
                "Layout Autoconsciente (Uso de cqw/cqh para tipografía y espaciado proporcional)"
            ],
            initialCode: `<div class="card-context">
  <div class="item">Responsive</div>
</div>`,
            solution: ".card-context { container-type: inline-size; } @container (min-width: 500px) { .item { display: grid; grid-template-columns: 1fr 1fr; } }",
            check: (code) => code.includes('container-type') && code.includes('@container')
        },
        {
            id: "glass_os_final_master",
            shortTitle: "Glass OS Shell",
            title: "Proyecto Final Master: Glass OS Architecture",
            content: `
                <div class="theory-section glass-card">
                    <h3>Arquitectura de Sistemas Aplicada</h3>
                    
                    <div class="quick-start-card glass-panel mb-4">
                        <h5>🚀 El Gran Reto Final</h5>
                        <ul>
                            <li><strong>Grid:</strong> Para el esqueleto del desktop.</li>
                            <li><strong>Glass:</strong> Para las ventanas flotantes.</li>
                            <li><strong>BEM:</strong> Para mantener el código limpio.</li>
                        </ul>
                    </div>

                    <p>Tu reto final es integrar todos los conceptos senior en una sola "Shell" de sistema operativo que se comporte como una aplicación nativa.</p>
                    
                    <div class="analogy-box glass-panel mb-4">
                        <span class="icon">🌐</span>
                        <strong>Analogía:</strong> Estás construyendo el chasis de un coche de Fórmula 1. Cada pieza (BEM) debe ser aerodinámica, el motor (Grid) debe ser potente y la pintura (Glass) debe ser espectacular. Todo debe trabajar en armonía a alta velocidad.
                    </div>

                    <div class="architecture-specs grid-2">
                        <div class="spec-box">
                            <h5>💻 UI Shell System</h5>
                            <ul>
                                <li><strong>Layout:</strong> CSS Grid Areas (Sidebar, Dock, Desktop).</li>
                                <li><strong>Components:</strong> BEM encapsulado 100%.</li>
                                <li><strong>Tokens:</strong> Sistema semántico completo.</li>
                            </ul>
                        </div>
                        <div class="spec-box">
                            <h5>🚀 Optimización Pro</h5>
                            <ul>
                                <li>Zero Layout Thrashing (Aislación de capas).</li>
                                <li>Hardware acceleration en ventanas.</li>
                                <li>Subgrid para widgets alineados.</li>
                            </ul>
                        </div>
                    </div>

                    <div class="gotchas-section mt-3">
                        <h5>🚫 El Error del Todo-en-Uno</h5>
                        <p><strong>Gotcha:</strong> No intentes poner todo el CSS en un solo archivo gigante. Divide y vencerás usando capas de cascada (@layer) o archivos separados importados en tu archivo maestro.</p>
                    </div>
                </div>
            `,
            projectStep: {
                title: "Core Glass OS Architecture",
                description: "Crea el motor visual del sistema operativo usando las técnicas más avanzadas de 2024.",
                downloadName: "glass-os-enterprise.html",
                code: `<!DOCTYPE html>
<html lang="es">
<head>
    <style>
        @layer base, theme, layout, components;
        
        @layer theme {
            :root {
                --glass-surface: rgba(15, 12, 41, 0.4);
                --glass-border: rgba(255, 255, 255, 0.15);
                --glass-blur: blur(25px);
                --shadow: 0 10px 40px rgba(0,0,0,0.5);
            }
        }

        @layer layout {
            .os-desktop {
                display: grid;
                grid-template-areas: "sidebar area" "dock area";
                grid-template-columns: 80px 1fr;
                grid-template-rows: 1fr 100px;
                height: 100vh;
                background: radial-gradient(circle at center, #24243e, #0f0c29);
                padding: 20px;
                gap: 15px;
            }
        }

        @layer components {
            .window {
                grid-area: area;
                background: var(--glass-surface);
                backdrop-filter: var(--glass-blur);
                border: 0.5px solid var(--glass-border);
                border-radius: 20px;
                box-shadow: var(--shadow);
                display: grid;
                grid-template-rows: subgrid;
                grid-row: span 3;
            }
            .sidebar { grid-area: sidebar; background: var(--glass-surface); backdrop-filter: var(--glass-blur); border-radius: 15px; }
            .dock { grid-area: dock; background: rgba(255,255,255,0.1); backdrop-filter: blur(10px); border-radius: 15px; }
        }
    </style>
</head>
<body class="os-desktop">
    <nav class="sidebar"></nav>
    <main class="window"></main>
    <footer class="dock"></footer>
</body>
</html>`
            }
        }
    ]
};
