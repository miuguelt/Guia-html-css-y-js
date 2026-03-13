// Módulo 9: Jinja & Backend - Ultra-Depth Engineering Edition
export const mdulo9jinjamotordeplantillasModule = {
    "category": "Módulo 9: Jinja & Backend",
    "title": "Módulo 9: Jinja y Motores de Plantillas",
    "levels": [
        {
            "id": "jinja_ssr_intro",
            "shortTitle": "SSR & Templating",
            "title": "Server-Side Rendering: El corazón del Backend",
            "content": `
                <div class="quick-start-card">
                    <h5>⚡ Quick-Start: ¿Qué es Jinja?</h5>
                    <p>Jinja es un motor de plantillas para Python (usado en Flask/Django) que permite inyectar lógica de programación directamente en tu HTML de forma segura y eficiente.</p>
                </div>

                <div class="analogy-box">
                    <p><strong>🎭 Analogía:</strong> Imagina una <strong>Máscara</strong>. El HTML es la máscara (la estructura). Jinja es el <strong>Actor</strong> que se pone detrás. Dependiendo de quién sea el actor (los datos del backend), la máscara "cobra vida" de una forma u otra.</p>
                </div>

                <h3>1. Client-side vs Server-side Rendering</h3>
                <p>Mientras que JS (React/Vue) renderiza en el navegador del usuario, Jinja renderiza en el <strong>Servidor</strong>. El usuario recibe un HTML ya construido, lo que mejora drásticamente el SEO y la velocidad inicial.</p>
                
                <div class="technical-table">
                    <h6>Ventajas del SSR con Jinja:</h6>
                    <ul>
                        <li><strong>SEO:</strong> Contenido indexable al 100%.</li>
                        <li><strong>Seguridad:</strong> La lógica de negocio nunca sale del servidor.</li>
                        <li><strong>Simplicidad:</strong> Menos JS en el cliente.</li>
                    </ul>
                </div>
            `,
            "deliverables": [
                "Diagrama de flujo de una petición SSR.",
                "Identificación de etiquetas de inyección Jinja."
            ]
        },
        {
            "id": "jinja_syntax_logic",
            "shortTitle": "Variables & Control",
            "title": "Sintaxis Maestra: Variables y Control de Flujo",
            "content": `
                <div class="quick-start-card">
                    <h5>⚡ Sintaxis Base</h5>
                    <p><code>{{ ... }}</code> para imprimir valores. <code>{% ... %}</code> para lógica (bucles, ifs).</p>
                </div>

                <h3>Estructuras de Control Profesional</h3>
                <p>Jinja permite iterar sobre listas de objetos complejos que vienen de bases de datos de forma elegante.</p>
                
                <pre><code>&lt;ul&gt;
{% for user in users if user.active %}
  &lt;li&gt;{{ user.name | capitalize }}&lt;/li&gt;
{% else %}
  &lt;li&gt;No hay usuarios activos&lt;/li&gt;
{% endfor %}
&lt;/ul&gt;</code></pre>

                <div class="tip-box">
                    <h5>💡 El bloque For-Else</h5>
                    <p>A diferencia de JS, Jinja tiene un <code>else</code> dentro de los bucles que se ejecuta automáticamente si la lista está vacía. ¡Aprovéchalo!</p>
                </div>
            `,
            "deliverables": [
                "Construcción de una tabla dinámica con filtrado 'if' en Jinja.",
                "Uso de filtros integrados (upper, length, default)."
            ]
        },
        {
            "id": "jinja_inheritance",
            "shortTitle": "Hierarchy & Blocks",
            "title": "Arquitectura de Plantillas: Herencia y Bloques",
            "content": `
                <div class="quick-start-card">
                    <h5>⚡ DRY (Don't Repeat Yourself)</h5>
                    <p>No copies el Navbar y Footer en cada página. Usa <code>extends</code> para heredar una base y <code>block</code> para inyectar el contenido específico.</p>
                </div>

                <h3>El Layout Maestro (base.html)</h3>
                <p>Define la estructura global una sola vez. Usa huecos (blocks) para que las páginas hijas los rellenen.</p>

                <div class="technical-deep-dive">
                    <h6>Estructura de Herencia:</h6>
                    <ol>
                        <li><strong>base.html:</strong> Define <code>{% block content %}{% endblock %}</code>.</li>
                        <li><strong>index.html:</strong> Empieza con <code>{% extends "base.html" %}</code>.</li>
                        <li><strong>super():</strong> Permite heredar el contenido del padre y añadirle más.</li>
                    </ol>
                </div>

                <div class="gotcha-box">
                    <h5>⚠️ El Olvido del Endblock</h5>
                    <p>Cada <code>{% block name %}</code> debe cerrarse con un <code>{% endblock %}</code>. Si no, Jinja fallará al intentar parsear el árbol de herencia.</p>
                </div>
            `,
            "deliverables": [
                "Creación de una estructura base con bloques para CSS/JS específicos.",
                "Implementación de layouts anidados."
            ]
        },
        {
            "id": "jinja_macros_filters",
            "shortTitle": "Macros & Custom",
            "title": "Componentes Pro: Macros y Filtros Personalizados",
            "content": `
                <div class="quick-start-card">
                    <h5>⚡ Functional UI</h5>
                    <p>Los Macros son las "funciones" de Jinja. Te permiten crear componentes reutilizables (inputs, botones, tarjetas) con lógica propia.</p>
                </div>

                <h3>Macros: Componentización en Backend</h3>
                <pre><code>{% macro input(name, value='', type='text') -%}
    &lt;input type="{{ type }}" name="{{ name }}" value="{{ value }}" class="glass-input"&gt;
{%- endmacro %}

{{ input('username') }}</code></pre>

                <h3>Filtros Personalizados</h3>
                <p>Puedes extender Jinja desde Python para crear filtros que transformen datos complejos (ej: <code>{{ precio | moneda_colombiana }}</code>).</p>
            `,
            "deliverables": [
                "Librería de macros para formularios modulares.",
                "Diseño de un filtro de transformación de fechas."
            ]
        },
        {
            "id": "jinja_context_processors",
            "shortTitle": "Context Processors",
            "title": "Datos Globales: Context Processors y Globals",
            "content": `
                <div class="quick-start-card">
                    <h5>⚡ Global Access</h5>
                    <p>Pasa datos a todas las plantillas automáticamente (ej: el usuario logueado o la versión de la app) sin pasarlos manualmente en cada render.</p>
                </div>

                <h3>Inyectando Potencia</h3>
                <p>Los Context Processors permiten que variables de sistema estén disponibles incluso en el Layout más profundo.</p>
                
                <div class="technical-table">
                    <h6>Tipos de Datos en Contexto:</h6>
                    <ul>
                        <li><strong>Config:</strong> URLs de APIs, flags de feature.</li>
                        <li><strong>User:</strong> Objeto usuario actual, permisos.</li>
                        <li><strong>Utils:</strong> Funciones de ayuda (helpers).</li>
                    </ul>
                </div>
            `,
            "deliverables": [
                "Configuración de un diccionario global para metadatos de SEO.",
                "Implementación de lógica de menús activos basada en el contexto."
            ]
        },
        {
            "id": "jinja_forms_csrf",
            "shortTitle": "Forms & Security",
            "title": "Backend Dinámico: Formularios y Seguridad CSRF",
            "content": `
                <div class="quick-start-card">
                    <h5>⚡ Secure Interaction</h5>
                    <p>La integración de formularios con Jinja requiere tokens de seguridad para evitar ataques de suplantación.</p>
                </div>

                <h3>Integración con WTForms</h3>
                <p>Renderiza etiquetas, errores y validaciones de forma automática y estilizada.</p>
                <pre><code>{{ form.csrf_token }}
&lt;div class="group"&gt;
    {{ form.email.label }}
    {{ form.email(class="form-control") }}
    {% for error in form.email.errors %}
        &lt;span class="error"&gt;{{ error }}&lt;/span&gt;
    {% endfor %}
&lt;/div&gt;</code></pre>

                <div class="gotcha-box">
                    <h5>⚠️ CSRF Missing</h5>
                    <p>Si tu formulario no envía el <code>csrf_token</code>, el servidor rechazará la petición por seguridad. ¡Nunca lo olvides en peticiones POST!</p>
                </div>
            `,
            "deliverables": [
                "Maquetación de un formulario complejo con validación dinámica.",
                "Inyección de tokens de seguridad ocultos."
            ]
        },
        {
            "id": "jinja_api_integration",
            "shortTitle": "API to HTML",
            "title": "Integración de Datos: De JSON a HTML vivo",
            "content": `
                <div class="quick-start-card">
                    <h5>⚡ Data Processing</h5>
                    <p>Aprende cómo el backend toma un JSON de una API externa y lo transforma en una interfaz de usuario elegante.</p>
                </div>

                <div class="analogy-box">
                    <p><strong>🥣 Analogía:</strong> La API te da los <strong>Ingredientes Crudos</strong> (JSON). El Backend los cocina y Jinja es el <strong>Emplatado</strong> profesional para que el comensal (usuario) lo disfrute.</p>
                </div>

                <h3>Mapping de Objetos</h3>
                <p>Jinja permite acceder a diccionarios y objetos de Python de forma transparente (<code>data.items</code> o <code>data['items']</code>).</p>
            `,
            "deliverables": [
                "Renderizado de un feed de noticias desde un objeto mock-API.",
                "Manejo de estados vacíos y errores de carga en plantillas."
            ]
        },
        {
            "id": "jinja_escaping_sanitization",
            "shortTitle": "Escaping & XSS",
            "title": "Escaping y Sanitización: Blindando el HTML",
            "content": `
                <div class="quick-start-card">
                    <h5>⚡ Defensive Rendering</h5>
                    <p>Jinja escapa todo por defecto por seguridad. Aprende cuándo forzar el renderizado "raw" y los riesgos que conlleva.</p>
                </div>

                <h3>Safe vs Unsafe</h3>
                <p>Usa el filtro <code>| safe</code> solo cuando confíes 100% en el origen del HTML.</p>
                
                <div class="gotcha-box">
                    <h5>⚠️ El filtro | safe</h5>
                    <p>Si usas <code>{{ user_comment | safe }}</code>, un atacante podría inyectar un script de robo de cookies. Usa siempre sanitizadores antes de confiar en una cadena de texto.</p>
                </div>

                <h3>Autoescaping</h3>
                <p>Entiende cómo Jinja transforma caracteres peligrosos como <code>&lt;</code> en <code>&amp;lt;</code> automáticamente.</p>
            `,
            "deliverables": [
                "Demostración de sanitización de fragmentos HTML.",
                "Auditoría de inyección XSS en una plantilla vulnerable."
            ]
        },
        {
            "id": "jinja_integrated_project",
            "shortTitle": "Dynamic Dashboard",
            "title": "🚀 Proyecto Integrador: Dynamic Glass Dashboard",
            "content": `
                <div class="theory-section glass-card">
                    <h3>Integrated Backend Project</h3>
                    <p>Construirás la lógica de plantillas para un Dashboard que cambia de layout según el rol del usuario, usa macros para widgets y herencia para el panel central.</p>
                    
                    <div class="architecture-specs grid-2">
                        <div class="spec-box">
                            <h5>🧩 Modularidad</h5>
                            <ul>
                                <li><strong>Herencia Triple:</strong> layout > sidebar > page.</li>
                                <li><strong>Macro-Widgets:</strong> Render dinámico de gráficas.</li>
                            </ul>
                        </div>
                        <div class="spec-box">
                            <h5>🛡️ Seguridad</h5>
                            <ul>
                                <li><strong>Role Verification:</strong> Bloques condicionales por rol.</li>
                                <li><strong>Safe Pipelines:</strong> Flujo de datos sanitizado.</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div id="jinja-game-container"></div>
            `,
            "initScript": (GamesEngine) => {
                GamesEngine.initContainer();
                const gameContent = document.getElementById('game-content');
                gameContent.innerHTML = `
                    <style>
                        .jinja-playground { background: #111; border-radius: 12px; padding: 15px; font-family: 'Fira Code', monospace; height: 350px; display: flex; flex-direction: column; }
                        .code-editor { flex: 1; background: #000; color: #dcdcdc; padding: 10px; border-radius: 5px; font-size: 11px; white-space: pre-wrap; overflow-y: auto; border: 1px solid #333; }
                        .preview-panel { height: 100px; background: rgba(0,255,204,0.05); border-top: 2px solid #00ffcc; padding: 10px; margin-top: 10px; font-family: sans-serif; }
                        .jinja-tag { color: #00ffcc; font-weight: bold; }
                        .btn-compile { background: #00ffcc; color: black; border: none; padding: 5px 15px; border-radius: 4px; font-size: 10px; font-weight: bold; cursor: pointer; float: right; margin-top: 5px; }
                        .token-badge { background: #333; color: #888; padding: 2px 6px; border-radius: 3px; font-size: 9px; margin-right: 5px; }
                    </style>
                    <div class="jinja-playground">
                        <div class="d-flex justify-content-between mb-2">
                            <div class="text-xs opacity-50">TEMPLATE: dashboard.j2</div>
                            <div>
                                <span class="token-badge">SSR</span>
                                <span class="token-badge">DRY</span>
                            </div>
                        </div>
                        <div class="code-editor" contenteditable="true" id="jinja-editor">
{% extends "base.j2" %}
{% block content %}
  &lt;h1&gt;Hola, <span class="jinja-tag">{{ user.name }}</span>&lt;/h1&gt;
  &lt;ul&gt;
  {% for task in tasks %}
    &lt;li&gt;{{ task }}&lt;/li&gt;
  {% endfor %}
  &lt;/ul&gt;
{% endblock %}
                        </div>
                        <button class="btn-compile" onclick="compileJinja()">RENDERIZAR</button>
                        <div class="preview-panel" id="jinja-preview">
                            <div class="text-xs opacity-30 mt-4 text-center">Presiona RENDERIZAR para procesar en el servidor</div>
                        </div>
                    </div>
                `;

                window.compileJinja = () => {
                    const editor = document.getElementById('jinja-editor');
                    const preview = document.getElementById('jinja-preview');
                    
                    preview.innerHTML = '<div class="spinner-border text-info spinner-border-sm"></div> Procesando en el Backend...';
                    
                    setTimeout(() => {
                        preview.innerHTML = \`
                            <div style="color: white; font-weight: bold;">Hola, Miguel Antigravity</div>
                            <ul style="color: #ccc; font-size: 12px; margin-top: 5px;">
                                <li>Expandir Módulo 9</li>
                                <li>Optimizar Contexto NPU</li>
                                <li>Validar Sintaxis</li>
                            </ul>
                            <div class="text-xs text-success mt-2">✓ Renderizado con éxito mediante herencia de base.j2</div>
                        \`;
                        GamesEngine.addPoints(100);
                        GamesEngine.showLearningSnippet("SSR Done", "El servidor ha procesado los bucles y variables, entregando HTML puro al navegador.");
                    }, 800);
                };
            },
            "deliverables": [
                "Dashboard dinámico funcional en el simulador.",
                "Uso correcto de herencia y bloques."
            ]
        }
    ]
};

export default mdulo9jinjamotordeplantillasModule;
