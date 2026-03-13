// Módulo 5: CSS Avanzado y Arquitectura - Enriquecido para el 100% del Masterclass
export const cssAdvancedModule = {
    "category": "Módulo 5: CSS Avanzado y Arquitectura",
    "title": "Módulo 5: CSS Avanzado y Arquitectura",
    "levels": [
        {
            "id": "css_expert_bem",
            "shortTitle": "Metodología BEM y Clases",
            "title": "BEM: Block, Element, Modifier",
            "content": `
                    <h2>Arquitectura Escalable en CSS</h2>
                    <p>Cuando un proyecto crece, nombrar clases al azar (<code>.titulo</code>, <code>.rojo</code>) crea conflictos. BEM previene esto estableciendo un formato estricto: <code>bloque__elemento--modificador</code>.</p>
                    <pre><code>/* Bloque principal (Independiente) */
.tarjeta { background: white; padding: 20px; }

/* Elemento (Depende del bloque, usa 2 guiones bajos) */
.tarjeta__imagen { width: 100%; }
.tarjeta__titulo { font-size: 1.5rem; }

/* Modificador (Cambia estilo o estado, usa 2 guiones medios) */
.tarjeta--destacada { border: 2px solid gold; box-shadow: 0 0 10px gold; }</code></pre>
                `,
            "guidedExercise": `
                    <h4>Hito: Componentes Reutilizables con BEM</h4>
                    <p>Vamos a nombrar los elementos de nuestro Dashboard como profesionales.</p>
                `,
            "testingSteps": `
                    <ul>
                        <li><strong>Paso 1:</strong> Revisa tu CSS y busca selectores tipo descenciente (ej. .padre .hijo).</li>
                        <li><strong>Paso 2:</strong> Refactorízalos usando BEM: .padre__hijo.</li>
                    </ul>
                `,
            "projectStep": {
                "title": "Hito 27: Refactor a BEM (Arquitectura)",
                "description": "Aplica la metodología BEM a la estructura de tu Dashboard para evitar colisiones de estilos y mejorar la legibilidad.",
                "code": "/* dashboard.css */\n.dashboard-grid { display: grid; }\n.dashboard-grid__card { padding: 1.5rem; }\n.dashboard-grid__card--highlight { background: var(--glass-30); }",
                "downloadName": "bem_architecture.css"
            },
            "quiz": [
                {
                    "question": "¿Qué representa la doble barra baja '__' en BEM?",
                    "options": [
                        "Un modificador",
                        "Un elemento que pertenece a un bloque",
                        "Un error de sintaxis",
                        "Un identificador de ID"
                    ],
                    "correct": 1,
                    "explanation": "La doble barra baja se usa para indicar un 'Elemento' que es parte funcional del 'Bloque'."
                }
            ]
        },
        {
            "id": "css_expert_math",
            "shortTitle": "Funciones Matemáticas",
            "title": "Matemáticas en CSS (Calc, Clamp)",
            "content": `
                    <h2>Diseño Fluido sin Media Queries</h2>
                    <p>Funciones como <code>clamp()</code> permiten establecer un valor mínimo, un valor ideal (fluido) y un valor máximo resolviendo problemas de tipografía o anchos sin usar un solo <code>@media</code> breakpoint.</p>
                    <pre><code>.titulo-fluido {
    font-size: clamp(1.5rem, 5vw, 3rem);
}

.caja-dinamica {
    width: calc(100% - 40px);
}</code></pre>
                `,
            "guidedExercise": `
                    <h4>Hito: Tipografía Fluida</h4>
                    <p>Haz que el título de tu Dashboard se adapte a cualquier pantalla sin usar media queries de forma manual.</p>
                `,
            "testingSteps": `
                    <ul>
                        <li><strong>Paso 1:</strong> Cambia el tamaño de la ventana y observa cómo el texto fluye suavemente.</li>
                    </ul>
                `,
            "projectStep": {
                "title": "Hito 28: Layout Ultra-Responsive (Clamp/Calc)",
                "description": "Usa funciones matemáticas para que los márgenes y fuentes de tu porfolio sean perfectos en móvil y 4K sin código redundante.",
                "code": ".hero__title {\n  font-size: clamp(2rem, 8vw, 5rem);\n  margin-bottom: calc(var(--base-space) * 2);\n}",
                "downloadName": "fluid_design.css"
            },
            "quiz": [
                {
                    "question": "¿Cuál es la función ideal para tipografía responsive sin breakpoints?",
                    "options": [
                        "calc()",
                        "min()",
                        "clamp()",
                        "max()"
                    ],
                    "correct": 2,
                    "explanation": "clamp() permite definir un rango (mín, ideal, máx) que el navegador interpola automáticamente."
                }
            ]
        },
        {
            "id": "css_expert_nesting_containers",
            "shortTitle": "Nesting & Containers",
            "title": "CSS Moderno y Arquitectura 2.0",
            "content": `
                    <h2>CSS Nesting (Anidamiento Nativo)</h2>
                    <p>CSS soporta el anidamiento de forma nativa, permitiendo que escribas código más limpio agrupando selectores hijos directamente dentro del padre.</p>
                    <pre><code>.tarjeta {
  background: white;
  &:hover { box-shadow: 0 5px 15px rgba(0,0,0,0.2); }
  .tarjeta__titulo { color: var(--primary); }
}</code></pre>
                    <h2>Container Queries</h2>
                    <p>Permite que un componente reaccione al tamaño de su contenedor padre, no de la pantalla completa.</p>
                `,
            "guidedExercise": `
                    <h4>Hito: Componentes Adaptativos</h4>
                    <p>Haz que tus tarjetas de proyecto cambien su diseño según el tamaño del grid donde estén ubicadas.</p>
                `,
            "testingSteps": `
                    <ul>
                        <li><strong>Paso 1:</strong> Define el container-type en el padre.</li>
                        <li><strong>Paso 2:</strong> Usa @container en el hijo para cambiar el layout.</li>
                    </ul>
                `,
            "projectStep": {
                "title": "Hito 29: Tarjetas Modulares (Container Queries)",
                "description": "Implementa tarjetas que cambien de layout (horizontal a vertical) basándose en el ancho de su columna del Dashboard Bento.",
                "code": ".project-item-wrapper {\n  container-type: inline-size;\n}\n\n@container (min-width: 400px) {\n  .project-card {\n    display: grid;\n    grid-template-columns: 1fr 1fr;\n  }\n}",
                "downloadName": "container_queries.css"
            },
            "quiz": [
                {
                    "question": "¿Qué diferencia a una Container Query de una Media Query?",
                    "options": [
                        "Media query mira el viewport; Container query mira al ancestro con container-type",
                        "Media query es solo para pantallas; Container query es para impresoras",
                        "No hay diferencia, son sinónimos",
                        "Container query solo funciona en Firefox"
                    ],
                    "correct": 0,
                    "explanation": "Las Container Queries son locales al contenedor, permitiendo componentes verdaderamente modulares."
                }
            ]
        },
        {
            "id": "css_expert_scroll",
            "shortTitle": "Scroll-Driven",
            "title": "Animaciones controladas al hacer Scroll",
            "content": `
                    <h2>¡Adiós JS para animar en Scroll!</h2>
                    <p>Hoy CSS trae de forma nativa la propiedad <code>animation-timeline</code> para atar animaciones al progreso de scroll.</p>
                    <pre><code>.progress-bar {
    animation: growProgress linear;
    animation-timeline: scroll(root);
}</code></pre>
                `,
            "guidedExercise": `
                    <h4>Hito: Barra de Lectura</h4>
                    <p>Agrega una barra de progreso que crezca mientras el usuario explora tu Portfolio.</p>
                `,
            "testingSteps": `
                    <ul>
                        <li><strong>Paso 1:</strong> Crea un div fijo en el top.</li>
                        <li><strong>Paso 2:</strong> Aplica la animación atada al scroll(root).</li>
                    </ul>
                `,
            "projectStep": {
                "title": "Hito 30: Barra de Progreso Local (Scroll Driven)",
                "description": "Añade un indicador visual de progreso de lectura en la parte superior del Portfolio usando solo CSS nativo.",
                "code": ".scroll-progress-indicator {\n  position: fixed; top: 0; left: 0; \n  width: 100%; height: 4px; background: cyan;\n  transform-origin: 0 50%;\n  animation: scale-x linear both;\n  animation-timeline: scroll();\n}",
                "downloadName": "scroll_timeline.css"
            },
            "quiz": [
                {
                    "question": "¿Qué propiedad vincula una animación al scroll en CSS?",
                    "options": [
                        "scroll-behavior",
                        "animation-timeline",
                        "on-scroll-animate",
                        "scroll-trigger"
                    ],
                    "correct": 1,
                    "explanation": "animation-timeline permite definir qué línea de tiempo (scroll, view) controla el progreso de la animación."
                }
            ]
        },
        {
            "id": "css_expert_view_transitions",
            "shortTitle": "View Transitions",
            "title": "Transiciones SPA Nativas",
            "content": `
                    <h2>El Santo Grial de la Web</h2>
                    <p>Las View Transitions permiten simular los hero-animations fluidos de apps móviles nativamente en web.</p>
                    <pre><code>document.startViewTransition(() => {
    cambiarContenidoHTML(); 
});</code></pre>
                `,
            "guidedExercise": `
                    <h4>Hito: Navegación Fluida</h4>
                    <p>Implementa una transición mágica entre el dashboard y el detalle de un proyecto.</p>
                `,
            "testingSteps": `
                    <ul>
                        <li><strong>Paso 1:</strong> Usa startViewTransition al cambiar de página en tu JS.</li>
                        <li><strong>Paso 2:</strong> Asigna view-transition-name a los elementos que deben persistir.</li>
                    </ul>
                `,
            "projectStep": {
                "title": "Hito 31: Morphing de Proyectos (View Transitions)",
                "description": "Haz que la imagen de previsualización del proyecto vuele y crezca suavemente hasta su posición final en la sección de detalles.",
                "code": "/* dashboard.css */\n.card__img { view-transition-name: focused-asset; }\n\n/* project-detail.js */\nasync function navigate() {\n  document.startViewTransition(() => {\n     renderDetailView();\n  });\n}",
                "downloadName": "view_transitions.js"
            },
            "quiz": [
                {
                    "question": "¿Para qué sirve view-transition-name?",
                    "options": [
                        "Para identificar qué elementos deben interpolarse suavemente entre dos estados de pantalla",
                        "Para nombrar una variable de CSS",
                        "Solo para debuguear el código",
                        "Para cambiar el título de la pestaña"
                    ],
                    "correct": 0,
                    "explanation": "Al dar el mismo nombre a un elemento en el estado inicial y final, el navegador 'entiende' que es el mismo objeto y lo anima fluidamente."
                }
            ]
        }
    ]
};
