// Módulo 9: Jinja — Motor de Plantillas - Enriquecido para el 100% del Masterclass
export const jinjaModule = {
    "category": "Módulo 9: Jinja — Motor de Plantillas",
    "title": "Módulo 9: Jinja — Motor de Plantillas",
    "levels": [
        {
            "id": "jinja_intro",
            "shortTitle": "¿Qué es Jinja?",
            "title": "Jinja2: El Motor de Plantillas de Python",
            "content": `
                    <div class="summary-box">
                        <h4>En esta lección aprenderás</h4>
                        <ul>
                            <li>Qué es un motor de plantillas y por qué existen.</li>
                            <li>Cómo Jinja2 conecta el Backend (Python/Flask) con el HTML del Frontend.</li>
                            <li>Los 3 tipos de delimitadores de Jinja: {{ }}, {% %}, {# #}.</li>
                        </ul>
                    </div>
                    <h2>¿Qué es un Motor de Plantillas?</h2>
                    <p>Imagina que tienes una tienda online con 500 productos. No vas a crear 500 archivos HTML. Jinja toma un "molde" y lo rellena con datos dinámicos del servidor.</p>
                `,
            "guidedExercise": `
                    <h4>Hito: Tu entorno Jinja</h4>
                    <p>Configura un entorno de desarrollo local con Python y Flask para empezar a renderizar plantillas dinámicas.</p>
                `,
            "testingSteps": `
                    <ul>
                        <li><strong>Paso 1:</strong> Verifica que tienes Python instalado: <code>python --version</code>.</li>
                        <li><strong>Paso 2:</strong> Instala Flask: <code>pip install flask</code>.</li>
                        <li><strong>Paso 3:</strong> Crea una carpeta <code>templates/</code> donde vivirán tus archivos .html.</li>
                    </ul>
                `,
            "projectStep": {
                "title": "Hito 32: Servidor de Desarrollo (Flask + Jinja)",
                "description": "Levanta tu primer servidor backend para servir el Dashboard de GlassLearn de forma dinámica.",
                "code": "from flask import Flask, render_template\napp = Flask(__name__)\n\n@app.route('/')\ndef dashboard():\n    return render_template('index.html')\n\nif __name__ == '__main__':\n    app.run(debug=True)",
                "downloadName": "app_startup.py"
            },
            "quiz": [
                {
                    "question": "¿Cuál es la función principal de Jinja2?",
                    "options": [
                        "Estilizar páginas web con CSS",
                        "Conectar bases de datos SQL",
                        "Renderizar HTML dinámico en el servidor inyectando variables",
                        "Crear animaciones 3D"
                    ],
                    "correct": 2,
                    "explanation": "Jinja permite mezclar lógica y variables de Python dentro de archivos HTML."
                }
            ]
        },
        {
            "id": "jinja_variables",
            "shortTitle": "Variables y Expresiones",
            "title": "Renderizado de Variables",
            "content": `
                    <h2>Variables simples</h2>
                    <p>En Flask, pasas variables desde Python a la plantilla con <code>render_template()</code>.</p>
                    <pre><code># Python\nreturn render_template('index.html', nombre="Miguel")\n\n# Jinja\n&lt;h1&gt;Hola, {{ nombre }}&lt;/h1&gt;</code></pre>
                `,
            "guidedExercise": `
                    <h4>Hito: Inyección de Datos</h4>
                    <p>Pasa el nombre del usuario y su nivel desde Python al Dashboard.</p>
                `,
            "testingSteps": `
                    <ul>
                        <li><strong>Paso 1:</strong> Cambia el valor en Python.</li>
                        <li><strong>Paso 2:</strong> Recarga la página y verifica que el HTML se actualiza solo.</li>
                    </ul>
                `,
            "projectStep": {
                "title": "Hito 33: Perfil Dinámico (Data Binding)",
                "description": "Vincula los datos del perfil (nombre, rango, puntos) desde el diccionario de Python a tu plantilla del Dashboard.",
                "code": "{# index.html #}\n<div class=\"user-card\">\n  <h2>{{ user.name }}</h2>\n  <p>Rango: {{ user.rank }}</p>\n  <span>XP: {{ user.points }}</span>\n</div>",
                "downloadName": "dynamic_profile.html"
            },
            "quiz": [
                {
                    "question": "¿Qué delimitador se usa para imprimir una variable en Jinja?",
                    "options": [
                        "{% %}",
                        "{{ }}",
                        "{# #}",
                        "[[ ]]"
                    ],
                    "correct": 1,
                    "explanation": "Las dobles llaves {{ }} son para 'Interpolación' o salida de datos."
                }
            ]
        },
        {
            "id": "jinja_filters",
            "shortTitle": "Filtros Built-in",
            "title": "Transformar Datos",
            "content": `
                    <h2>¿Qué son los Filtros?</h2>
                    <p>Los filtros transforman el valor de una variable antes de imprimirlo con el pipe <code>|</code>.</p>
                    <pre><code>{{ "hola"|upper }} → HOLA\n{{ bio|default("Sin bio") }}</code></pre>
                `,
            "guidedExercise": `
                    <h4>Hito: Formateo de Texto</h4>
                    <p>Formatea los nombres de los proyectos en mayúsculas y trunca las descripciones largas.</p>
                `,
            "testingSteps": `
                    <ul>
                        <li><strong>Paso 1:</strong> Prueba el filtro <code>|upper</code>.</li>
                        <li><strong>Paso 2:</strong> Prueba <code>|truncate(20)</code>.</li>
                    </ul>
                `,
            "projectStep": {
                "title": "Hito 34: Pipe Filters (UI Polish)",
                "description": "Usa filtros Jinja para asegurar que todos los títulos de proyectos se vean consistentes y las fechas tengan un formato amigable.",
                "code": "<h3>{{ project.title|title }}</h3>\n<p>{{ project.description|truncate(50) }}</p>\n<small>Actualizado: {{ project.last_update|default('Recientemente') }}</small>",
                "downloadName": "formatted_content.html"
            },
            "quiz": [
                {
                    "question": "¿Para qué sirve el filtro |safe?",
                    "options": [
                        "Para encriptar la variable",
                        "Para permitir que se renderice HTML crudo dentro de la variable sin escapar",
                        "Para asegurar que la variable no sea null",
                        "Para guardar la variable en una base de datos"
                    ],
                    "correct": 1,
                    "explanation": "Normalmente Jinja escapa los caracteres < > para evitar XSS. |safe desactiva esto selectivamente."
                }
            ]
        },
        {
            "id": "jinja_control",
            "shortTitle": "Control de Flujo",
            "title": "Estructuras de Control",
            "content": `
                    <h2>Bucles: {% for %}</h2>
                    <p>Itera sobre listas y diccionarios fácilmente.</p>
                    <pre><code>{% for p in productos %}\n  &lt;li&gt;{{ p.nombre }}&lt;/li&gt;\n{% endfor %}</code></pre>
                `,
            "guidedExercise": `
                    <h4>Hito: Lista de Proyectos</h4>
                    <p>Crea una rejilla dinámica que muestre todos tus proyectos del porfolio automáticamente.</p>
                `,
            "testingSteps": `
                    <ul>
                        <li><strong>Paso 1:</strong> Agrega un nuevo proyecto a la lista en Python.</li>
                        <li><strong>Paso 2:</strong> Verifica que aparece una nueva tarjeta en el HTML sin tocar el código de la plantilla.</li>
                    </ul>
                `,
            "projectStep": {
                "title": "Hito 35: Grid Dinámica ({% for %})",
                "description": "Convierte tu grid estática en una lista dinámica que itere sobre un array de proyectos enviado desde el Backend.",
                "code": "<div class=\"grid-bento\">\n{% for project in portfolio_list %}\n  <div class=\"glass-card\">\n    <img src=\"{{ project.thumb }}\" alt=\"\">\n    <h2>{{ project.name }}</h2>\n  </div>\n{% endfor %}\n</div>",
                "downloadName": "dynamic_grid.html"
            },
            "quiz": [
                {
                    "question": "¿Cual de estas propiedades del objeto 'loop' indica si es la última iteración?",
                    "options": [
                        "loop.end",
                        "loop.is_last",
                        "loop.last",
                        "loop.final"
                    ],
                    "correct": 2,
                    "explanation": "loop.last es un booleano que es True solo en el último elemento del bucle."
                }
            ]
        },
        {
            "id": "jinja_inheritance",
            "shortTitle": "Herencia (Layouts)",
            "title": "Arquitectura de Plantillas",
            "content": "\n                    <div class=\"lesson-card glass\">\n                        <h3>No te repitas (DRY)</h3>\n                        <p>¿Tienes 10 páginas con el mismo Navbar y Footer? Usa la <strong>Herencia</strong>. Creas un <code>layout.html</code> base y las demás páginas 'extienden' de él.</p>\n                        \n                        <h4>Bloques de Contenido</h4>\n                        <pre class=\"language-jinja\"><code>{# layout.html #}\n&lt;header&gt;...&lt;/header&gt;\n{% block content %}{% endblock %}\n&lt;footer&gt;...&lt;/footer&gt;\n\n{# index.html #}\n{% extends 'layout.html' %}\n{% block content %}\n  &lt;h1&gt;Bienvenido al Dashboard&lt;/h1&gt;\n{% endblock %}</code></pre>\n                    </div>\n                ",
            "deliverables": [
                "Crear una plantilla base 'layout.html' con la estructura común.",
                "Implementar una página hija que extienda el layout usando {% extends %}.",
                "Definir múltiples bloques ({% block %}) para título, scripts y contenido."
            ],
            "quiz": [
                {
                    "question": "¿Qué etiqueta se usa para indicar que una página debe usar un layout base?",
                    "options": [
                        "{% include %}",
                        "{% extends %}",
                        "{% block %}",
                        "{% link %}"
                    ],
                    "correct": 1,
                    "explanation": "extends indica que la plantilla actual es una hija de la base especificada, heredando toda su estructura."
                }
            ]
        },
        {
            "id": "jinja_includes",
            "shortTitle": "Inclusiones y Macros",
            "title": "Componentes Reutilizables",
            "content": "\n                    <div class=\"lesson-card glass\">\n                        <h3>Divide en Componentes</h3>\n                        <p>Para elementos pequeños y repetitivos (como una tarjeta de usuario o un botón), usa <code>include</code> o <code>macros</code> (que son como funciones de HTML).</p>\n                        \n                        <pre class=\"language-jinja\"><code>{# macro.html #}\n{% macro render_btn(texto, clase='btn-primary') %}\n  &lt;button class='{{ clase }}'&gt;{{ texto }}&lt;/button&gt;\n{% endmacro %}\n\n{# En tu página #}\n{% from 'macro.html' import render_btn %}\n{{ render_btn('Enviar Datos', 'glass-btn') }}</code></pre>\n                    </div>\n                ",
            "deliverables": [
                "Separar el Navbar en un archivo '_navbar.html' e incluirlo con {% include %}.",
                "Crear un Macro para renderizar tarjetas de proyectos de forma uniforme.",
                "Pasar parámetros dinámicos a un macro."
            ]
        }
    ]
};
