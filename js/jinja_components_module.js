// Módulo 10: Patrón de Componentes Jinja - Enriquecido para el 100% del Masterclass
export const jinjaComponentsModule = {
    "category": "Módulo 10: Patrón de Componentes Jinja",
    "title": "Módulo 10: Patrón de Componentes Jinja",
    "levels": [
        {
            "id": "jinja_inheritance",
            "shortTitle": "Herencia de Plantillas",
            "title": "Template Inheritance: extends y block",
            "content": `
                    <h2>Layouts Reutilizables</h2>
                    <p>Define un esqueleto base (base.html) y haz que las demás páginas lo extiendan.</p>
                    <pre><code>{# base.html #}\n&lt;body&gt;\n  {% block content %}{% endblock %}\n&lt;/body&gt;</code></pre>
                `,
            "guidedExercise": `
                    <h4>Hito: El Master Layout</h4>
                    <p>Crea un archivo <code>base.html</code> que contenga el head, navbar y footer compartido de GlassLearn.</p>
                `,
            "testingSteps": `
                    <ul>
                        <li><strong>Paso 1:</strong> Usa <code>{% extends "base.html" %}</code> en una página hija.</li>
                        <li><strong>Paso 2:</strong> Verifica que los cambios en el footer de la base se vean en todas las páginas.</li>
                    </ul>
                `,
            "projectStep": {
                "title": "Hito 36: Master Template (Herencia)",
                "description": "Refactoriza tu HTML para que todas tus páginas hereden la estructura base, eliminando la duplicación de código en el Navbar y Footer.",
                "code": "{# layout.html #}\n<!DOCTYPE html>\n<html>\n<head>{% block head %}{% endblock %}</head>\n<body>\n  {% include 'components/nav.html' %}\n  <main>{% block body %}{% endblock %}</main>\n</body>\n</html>",
                "downloadName": "master_layout.html"
            },
            "quiz": [
                {
                    "question": "¿Qué etiqueta de bloque se usa para heredar de una plantilla padre?",
                    "options": [
                        "{% include %}",
                        "{% import %}",
                        "{% extends %}",
                        "{% block %}"
                    ],
                    "correct": 2,
                    "explanation": "extends establece la relación de herencia jerárquica."
                }
            ]
        },
        {
            "id": "jinja_includes_macros",
            "shortTitle": "Includes y Macros",
            "title": "Componentes Reutilizables",
            "content": `
                    <h2>{% macro %}: Funciones de plantilla</h2>
                    <p>Los macros son componentes que reciben parámetros y devuelven HTML.</p>
                    <pre><code>{% macro btn(text) %}\n  &lt;button&gt;{{ text }}&lt;/button&gt;\n{% endmacro %}</code></pre>
                `,
            "guidedExercise": `
                    <h4>Hito: Tu Librería de Macros</h4>
                    <p>Crea un archivo <code>ui_macros.html</code> para centralizar todos tus botones y inputs personalizados.</p>
                `,
            "testingSteps": `
                    <ul>
                        <li><strong>Paso 1:</strong> Importa el macro con <code>{% from ... import ... %}</code>.</li>
                        <li><strong>Paso 2:</strong> Llama al macro pasándole diferentes textos.</li>
                    </ul>
                `,
            "projectStep": {
                "title": "Hito 37: Fragmentos Modulares (Includes)",
                "description": "Separa el Navbar y el sidebar en archivos independientes para que tu plantilla maestra sea legible y fácil de mantener.",
                "code": "{# navbar.html #}\n<nav class=\"glass-nav\">\n  <img src=\"/logo.png\">\n  {{ user.name }}\n</nav>",
                "downloadName": "navbar_partial.html"
            },
            "quiz": [
                {
                    "question": "¿Cual es la diferencia entre include y macro?",
                    "options": [
                        "Include inserta un archivo estático; Macro es una función parametrizada",
                        "Include es más rápido",
                        "Macro solo funciona en PHP",
                        "No hay diferencia"
                    ],
                    "correct": 0,
                    "explanation": "Include es como copiar/pegar; Macro es lógica reutilizable (como un componente de React)."
                }
            ]
        },
        {
            "id": "jinja_atomic_design",
            "shortTitle": "Atomic Design",
            "title": "Atomic Design con Jinja",
            "content": `
                    <h2>Metodología de Componentes</h2>
                    <p>Organiza tu UI en Átomos, Moléculas y Organismos usando macros y archivos separados.</p>
                `,
            "guidedExercise": `
                    <h4>Hito: El Sistema de Diseño</h4>
                    <p>Construye la UI de tu porfolio siguiendo la jerarquía de Atomic Design.</p>
                `,
            "testingSteps": `
                    <ul>
                        <li><strong>Paso 1:</strong> Crea un Átomo (Badge).</li>
                        <li><strong>Paso 2:</strong> Úsalo dentro de un Organismo (Card).</li>
                    </ul>
                `,
            "projectStep": {
                "title": "Hito 38: Component Library (Atomic Design)",
                "description": "Crea una librería de componentes atómicos (botones, badges, inputs) y comfónelos en tarjetas complejas (organismos) para tu porfolio.",
                "code": "{# atoms.html #}\n{% macro badge(txt) %}<span class=\"badge\">{{txt}}</span>{% endmacro %}\n\n{# card.html #}\n{% from 'atoms.html' import badge %}\n<div class=\"card\">{{ badge('Nuevo') }}</div>",
                "downloadName": "atomic_system.html"
            },
            "quiz": [
                {
                    "question": "¿Cual es el nivel más básico en Atomic Design?",
                    "options": [
                        "Células",
                        "Átomos",
                        "Partículas",
                        "Moléculas"
                    ],
                    "correct": 1,
                    "explanation": "Los átomos son la base indivisible (bloques elementales)."
                }
            ]
        },
        {
            "id": "jinja_project",
            "shortTitle": "Proyecto Final Jinja",
            "title": "Full Stack Branding Dashboard",
            "content": `
                    <h2>Integración Total</h2>
                    <p>Une todo lo aprendido: Flask, Jinja, Componentes y el Portfolio Dashboard.</p>
                `,
            "guidedExercise": `
                    <h4>Hito: El Entregable Final</h4>
                    <p>Renderiza la versión final de tu dashboard con datos reales inyectados desde el backend.</p>
                `,
            "testingSteps": `
                    <ul>
                        <li><strong>Paso 1:</strong> Verifica que no hay errores de sintaxis en tus macros.</li>
                        <li><strong>Paso 2:</strong> Inicia el servidor Flask y navega por todas las páginas.</li>
                    </ul>
                `,
            "projectStep": {
                "title": "Hito 39: El Dashboard Dinámico GlassLearn",
                "description": "El punto culminante: Integra tu frontend Glassmorphism con un backend Python/Flask robusto usando Jinja para crear un ecosistema web profesional.",
                "code": "@app.route('/dashboard')\ndef view_dashboard():\n    return render_template('dashboard.html', user=db.get_user(), stats=db.get_stats())",
                "downloadName": "final_dashboard_source.zip"
            },
            "quiz": [
                {
                    "question": "¿Como se llama la técnica de renderizar en el servidor antes de enviar al cliente?",
                    "options": [
                        "CSR",
                        "SSR (Server Side Rendering)",
                        "SPA",
                        "PWA"
                    ],
                    "correct": 1,
                    "explanation": "SSR es cuando el servidor (con Jinja) construye el HTML final."
                }
            ]
        }
    ]
};
