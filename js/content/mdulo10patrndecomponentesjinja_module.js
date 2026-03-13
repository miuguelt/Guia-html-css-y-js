// Módulo 10: Patrón de Componentes Atómicos en Jinja — Ultra-Expansion v1.0
export const mdulo10patrndecomponentesjinjaModule = {
    "category": "Módulo 10: Componentes Atómicos Jinja",
    "title": "Design Systems & Atomic Architecture",
    "levels": [
        {
            "id": "atomic_methodology",
            "shortTitle": "Metodología Atómica",
            "title": "Atomic Design en el Backend",
            "content": `
                <h2>Arquitectura de Componentes</h2>
                <p>El <strong>Atomic Design</strong>, popularizado por Brad Frost, no es solo para Figma. Es una metodología de organización de código que nos permite construir sistemas escalables y mantenibles en el servidor usando macros de Jinja.</p>
                
                <div class="gl-card bg-opacity-10 p-3 mb-4">
                    <h4 class="text-accent-primary">La Escala Atómica:</h4>
                    <ul>
                        <li><strong>Átomos</strong>: Etiquetas base (Inputs, Botones, Labels).</li>
                        <li><strong>Moléculas</strong>: Grupos de átomos (Buscador = Input + Botón).</li>
                        <li><strong>Organismos</strong>: Secciones complejas (Navbar, Sidebars).</li>
                        <li><strong>Plantillas</strong>: Esqueletos de página sin contenido real.</li>
                        <li><strong>Páginas</strong>: Instancias reales con datos finales.</li>
                    </ul>
                </div>

                <h3>¿Por qué en Jinja?</h3>
                <p>A diferencia de los frameworks de JS que requieren hidratación en el cliente, los componentes Jinja se ensamblan en el servidor, entregando HTML puro y rápido (Zero-JS overhead).</p>
            `,
            "quiz": {
                "question": "¿Cuál es la unidad mínima en la metodología Atomic Design aplicada a plantillas?",
                "options": [
                    "El Organismo (Navbar)",
                    "La Molécula (Caja de búsqueda)",
                    "El Átomo (Botón simple)",
                    "La Plantilla (Layout)"
                ],
                "correct": 2,
                "explanation": "Los átomos son las unidades básicas de la materia. En UI, son elementos de HTML puro que no se pueden desglosar más sin perder su funcionalidad básica."
            },
            "guidedExercise": `
                <h4>Tu primer Atomo Jinja</h4>
                <ol>
                    <li>Define una macro <code>input</code> en un archivo base.</li>
                    <li>Añade parámetros para <code>type</code> y <code>placeholder</code>.</li>
                </ol>
            `,
            "deliverables": ["Resumen de la jerarquía atómica aplicada al backend (Archivo PDF o Markdown)"]
        },
        {
            "id": "atomic_atoms",
            "shortTitle": "Átomos: UI Base",
            "title": "Creando la Tabla Periódica de UI",
            "content": `
                <h2>Definiendo Átomos con Macros</h2>
                <p>En Jinja, un átomo se define mediante una <code>{% macro %}</code>. Esto actúa como un componente puro que encapsula lógica de estilo y accesibilidad.</p>
                
                <pre><code>{% macro gl_button(text, type='primary', icon=none) %}
    &lt;button class="gl-btn gl-btn-{{ type }}"&gt;
        {% if icon %}&lt;span class="icon"&gt;{{ icon }}&lt;/span&gt;{% endif %}
        {{ text }}
    &lt;/button&gt;
{% endmacro %}</code></pre>

                <div class="tip-box">
                    <p class="box-title">💡 Tip de Senior</p>
                    <p>Usa valores por defecto para los parámetros para que tus átomos sean opcionales y flexibles por naturaleza.</p>
                </div>
            `,
            "guidedExercise": `
                <h4>RETO: El Átamo Input</h4>
                <p>Crea una macro que genere un input con estética Glassmorphism automática.</p>
            `,
            "deliverables": ["atoms_library.j2 (Librería de macros con al menos 3 átomos base: botón, input y badge)"]
        },
        {
            "id": "atomic_molecules",
            "shortTitle": "Moléculas: Composición",
            "title": "Asociación de Átomos",
            "content": `
                <h2>Moléculas: La primera unión</h2>
                <p>Una molécula surge cuando unimos dos o más átomos para realizar una función específica. Ejemplo: Un <strong>SearchForm</strong> es una molécula que une un Átomo Input y un Átomo Botón.</p>
                
                <pre><code>{% import 'atoms.j2' as atoms %}

{% macro search_molecule(placeholder='Buscar...') %}
    &lt;div class="search-wrap"&gt;
        {{ atoms.gl_input(placeholder=placeholder) }}
        {{ atoms.gl_button(text='🔍', type='ghost') }}
    &lt;/div&gt;
{% endmacro %}</code></pre>
            `,
            "deliverables": ["molecules_library.j2 (Composición de átomos para crear un buscador o un form-group funcional)"]
        },
        {
            "id": "atomic_organisms",
            "shortTitle": "Organismos: Secciones",
            "title": "Organismos y Orquestación",
            "content": `
                <h2>Secciones Autónomas</h2>
                <p>Los organismos son componentes de UI que pueden funcionar de manera independiente en cualquier parte de la app. Un Navbar es el ejemplo perfecto, ya que contiene moléculas (Buscador, UserProfile) y átomos (Logo).</p>
                
                <div class="exercise-box bg-opacity-10 border-accent">
                    <h4>Checklist de un Organismo Senior:</h4>
                    <ul>
                        <li>✅ Es autocontenido (CSS encapsulado).</li>
                        <li>✅ Recibe datos a través de una macro o context processor.</li>
                        <li>✅ No depende del estado de otros organismos.</li>
                    </ul>
                </div>
            `,
            "deliverables": ["organisms_library.j2 (Un Navbar o Sidebar completo que orqueste múltiples moléculas)"]
        },
        {
            "id": "atomic_templates",
            "shortTitle": "Plantillas Pro: Slots",
            "title": "Mastering Slots y Blocks",
            "content": `
                <h2>El Esqueleto de la App</h2>
                <p>Las plantillas en Atomic Design definen el layout estructural (el 'wireframe'). Usamos <code>{% block %}</code> para crear 'slots' donde inyectaremos organismos.</p>
                
                <pre><code>&lt;!-- template_base.j2 --&gt;
&lt;main class="glass-layout"&gt;
    &lt;aside&gt;{% block sidebar %}{% endblock %}&lt;/aside&gt;
    &lt;section&gt;{% block content %}{% endblock %}&lt;/section&gt;
&lt;/main&gt;</code></pre>
            `,
            "deliverables": ["layouts_pro.j2 (Layout estructural con bloques Jinja para inyección dinámica de componentes)"]
        },
        {
            "id": "atomic_pages",
            "shortTitle": "Páginas: Ensamblado",
            "title": "Instanciando Realidad",
            "content": `
                <h2>De Moldes a Realidad</h2>
                <p>La página es el nivel donde el diseño se encuentra con los datos reales. Aquí es donde llamamos a nuestras macros y extendemos nuestras plantillas.</p>
                
                <div class="gl-card p-3">
                    <p class="text-sm">En este nivel, el estudiante aprenderá a mapear estructuras de datos complejas (JSON del API) directamente a componentes Jinja.</p>
                </div>
            `,
            "deliverables": ["index.j2 (Página final ensamblada que extiende la plantilla e instancia componentes con datos reales)"]
        },
        {
            "id": "atomic_packaging",
            "shortTitle": "Librería de UI",
            "title": "Empaquetado y Reusabilidad",
            "content": `
                <h2>Distribuyendo el Sistema</h2>
                <p>Aprende a organizar tus macros en submódulos (<code>atoms/</code>, <code>molecules/</code>) e impórtalas usando alias para evitar colisiones de nombres.</p>
                
                <pre><code>{% from "ui/atoms/buttons.j2" import primary as btn %}
{{ btn("Enviar") }}</code></pre>
            `,
            "deliverables": ["Estructura de Carpetas (Captura de pantalla de la organización profesional atoms/, molecules/, organisms/)"]
        },
        {
            "id": "atomic_testing",
            "shortTitle": "Testing de UI",
            "title": "Validación de HTML Generado",
            "content": `
                <h2>Calidad en el Servidor</h2>
                <p>¿Cómo sabemos que nuestra macro genera el HTML correcto? Introducción al testing de plantillas mediante assertions de strings y validadores de accesibilidad (ARIA).</p>
            `,
            "deliverables": ["test_macros.py (Script de validación que asegure que las macros generen el HTML y ARIA correcto)"]
        },
        {
            "id": "atomic_game_architect",
            "shortTitle": "🎮 Atomic Architect",
            "title": "🎮 PROYECTO: Design System Dashboard",
            "content": `
                <p class="mb-4 text-accent-primary">Bienvenido al nivel Senior. Tu misión es construir un Dashboard completo ensamblando piezas atómicas en tiempo real.</p>
                <div id="atomic-master-container"></div>
            `,
            "guidedExercise": `
                <h4>The Grand Architect Challenge</h4>
                <ol>
                    <li>Arrastra el <strong>Grid Organism</strong> al canvas.</li>
                    <li>Inserta 3 <strong>Card Molecules</strong> dentro del grid.</li>
                    <li>Personaliza cada card con <strong>Button Atoms</strong>.</li>
                </ol>
            `,
            "deliverables": ["Design System Finalizado (URL del repositorio o ZIP con el código completo del Dashboard)"],
            "initScript": (GamesEngine) => {
                GamesEngine.initContainer();
                const gameContent = document.getElementById('game-content');
                gameContent.innerHTML = `
                    <style>
                        .canvas-area { min-height: 300px; border: 2px dashed rgba(255,255,255,0.1); border-radius: 16px; margin-top: 20px; background: rgba(0,0,0,0.2); padding: 20px; transition: all 0.3s; position: relative; }
                        .canvas-area.dragover { background: rgba(0,255,153,0.05); border-color: #00ff99; }
                        .palette { display: flex; gap: 10px; margin-top: 20px; flex-wrap: wrap; justify-content: center; }
                        .component-item { padding: 10px 15px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; cursor: grab; font-size: 0.8rem; display: flex; align-items: center; gap: 8px; transition: all 0.2s; color: white; }
                        .component-item:hover { border-color: #00ff99; background: rgba(0,255,153,0.1); transform: scale(1.05); }
                        .built-organism { background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; padding: 15px; margin-bottom: 10px; animation: slideIn 0.3s ease-out; }
                        .built-molecule { display: inline-block; padding: 8px; background: rgba(0,255,153,0.1); border-radius: 8px; margin: 5px; font-size: 0.7rem; }
                        @keyframes slideIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
                    </style>
                    <div class="glass-panel p-4">
                        <h3 class="text-center mb-4">🏗️ Atomic Architect Studio</h3>
                        <p class="text-center text-xs opacity-60">Construye una interfaz escalable siguiendo la jerarquía atómica.</p>
                        
                        <div class="canvas-area" id="canvas-area">
                            <div class="text-center opacity-20" style="margin-top: 100px;">Suelte los componentes aquí para ensamblar...</div>
                        </div>

                        <div class="palette">
                            <div class="component-item" draggable="true" data-type="organism" data-name="Grid System">📦 Organismo: Grid</div>
                            <div class="component-item" draggable="true" data-type="molecule" data-name="Info Card">📄 Molécula: Card</div>
                            <div class="component-item" draggable="true" data-type="atom" data-name="Blue Button">🔘 Átomo: Button</div>
                        </div>

                        <div class="mt-4">
                            <button id="validate-arch" class="glass-btn w-full py-3" style="background: var(--accent-primary); color: black;">Publicar Design System</button>
                        </div>
                    </div>
                `;

                const canvas = document.getElementById('canvas-area');
                const items = document.querySelectorAll('.component-item');
                let archState = { grid: false, cards: 0, buttons: 0 };

                items.forEach(item => {
                    item.ondragstart = (e) => {
                        e.dataTransfer.setData('type', item.dataset.type);
                        e.dataTransfer.setData('name', item.dataset.name);
                    };
                });

                canvas.ondragover = (e) => {
                    e.preventDefault();
                    canvas.classList.add('dragover');
                };
                canvas.ondragleave = () => canvas.classList.remove('dragover');

                canvas.ondrop = (e) => {
                    e.preventDefault();
                    canvas.classList.remove('dragover');
                    const type = e.dataTransfer.getData('type');
                    const name = e.dataTransfer.getData('name');

                    if (type === 'organism') {
                        if (!archState.grid) {
                            archState.grid = true;
                            canvas.innerHTML = `<div class="built-organism" id="main-grid"><strong>${name}</strong><div id="grid-content" style="display:grid; grid-template-columns: 1fr 1fr; gap:10px; margin-top:10px;"></div></div>`;
                        } else {
                            GamesEngine.showToast("Solo se permite un Grid principal", "warning");
                        }
                    } else if (type === 'molecule') {
                        if (archState.grid) {
                            archState.cards++;
                            const gridContent = document.getElementById('grid-content');
                            gridContent.innerHTML += `<div class="built-molecule" id="card-${archState.cards}">${name} # ${archState.cards}</div>`;
                        } else {
                            GamesEngine.showToast("Primero necesitas un Organismo (Grid)", "error");
                        }
                    } else if (type === 'atom') {
                        if (archState.cards > 0) {
                            archState.buttons++;
                            const lastCard = document.getElementById(`card-${archState.cards}`);
                            lastCard.innerHTML += ` <span style="font-size:10px; color:#00ff99;">[${name}]</span>`;
                        } else {
                            GamesEngine.showToast("Los átomos se inyectan en Moléculas", "error");
                        }
                    }
                    GamesEngine.showFlashFeedback('#00ff99');
                    GamesEngine.addPoints(50);
                };

                document.getElementById('validate-arch').onclick = () => {
                    if (archState.grid && archState.cards >= 2 && archState.buttons >= 1) {
                        GamesEngine.addPoints(2000);
                        const report = "Arquitectura Atómica Validada: Has demostrado dominio absoluto sobre la jerarquía de componentes, separando responsabilidades desde el Átomo hasta el Organismo. Estás listo para el Proyecto Final.";
                        GamesEngine.showGameOver("🏆 ATOMIC MASTER ARCHITECT", GamesEngine.state.currentScore, report);
                    } else {
                        GamesEngine.showToast("Arquitectura incompleta (Mínimo: 1 Grid, 2 Cards, 1 Button)", "info");
                    }
                };
                GamesEngine.startTimer();
            }
        }
    ]
};

export default mdulo10patrndecomponentesjinjaModule;
