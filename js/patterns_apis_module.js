// Auto-generado para preservar el 100% del contenido original
export const patternsApisModule = {
    "category": "Módulo 7: Patrones y APIs",
    "title": "Módulo 7: Patrones y APIs",
    "levels": [
        {
            "id": "js_patterns_pubsub",
            "shortTitle": "Patrón Observer / PubSub",
            "title": "Comunicación Desacoplada: PubSub",
            "content": "\n                    <h2>Arquitectura Desacoplada</h2>\n                    <p>El patrón Observer permite que partes de tu aplicación se comuniquen sin conocerse directamente, ideal para estados globales.</p>\n                ",
            "guidedExercise": "\n                    <h4>Hito: Eventos Personalizados</h4>\n                    <p>Crea un sistema de \"Alertas\" para tu Dashboard que no dependa de otras funciones.</p>\n                ",
            "testingSteps": "\n                    <ul>\n                        <li><strong>Paso 1:</strong> Crea el objeto Chat/Alertas en la consola.</li>\n                        <li><strong>Paso 2:</strong> Suscríbete para recibir mensajes.</li>\n                        <li><strong>Paso 3:</strong> Emite un \"Evento\" y mira cómo todos los suscriptores reaccionan al mismo tiempo.</li>\n                    </ul>\n                "
        },
        {
            "id": "js_web_components",
            "shortTitle": "Web Components",
            "title": "Custom Elements y Shadow DOM",
            "content": "\n                    <div class=\"motivational-quote-card spotlight-target\">\n                        <div class=\"quote-icon\">🏗️</div>\n                        <div class=\"quote-text\">\"No solo construyas páginas, construye tus propias herramientas. Los Web Components son tu superpoder de arquitectura.\"</div>\n                    </div>\n                    <h2>Tus propias etiquetas HTML</h2>\n                    <p>Crea componentes reutilizables y encapsulados que funcionen en cualquier sitio sin librerías externas.</p>\n                ",
            "guidedExercise": "\n                    <h4>Hito: Tu primer Custom Element</h4>\n                    <p>Vamos a crear una etiqueta <code>&lt;mi-dashboard-card&gt;</code> personalizada.</p>\n                    <pre><code>class MiCard extends HTMLElement {\n    constructor() {\n        super();\n        this.innerHTML = \"&lt;p&gt;Soy un componente nativo&lt;/p&gt;\";\n    }\n}\ncustomElements.define('mi-dashboard-card', MiCard);</code></pre>\n                ",
            "testingSteps": "\n                    <ul>\n                        <li><strong>Paso 1:</strong> Copia la clase en la consola.</li>\n                        <li><strong>Paso 2:</strong> Escribe en tu HTML <code>&lt;mi-dashboard-card&gt;&lt;/mi-dashboard-card&gt;</code>.</li>\n                        <li><strong>Paso 3:</strong> Verifica que el navegador renderice el contenido del constructor.</li>\n                    </ul>\n                "
        },
        {
            "id": "js_expert_modern",
            "shortTitle": "JS Moderno: ?? y ?.",
            "title": "ES2020+: Sintaxis de Seguridad",
            "content": "\n                    <h2>Código Defensivo</h2>\n                    <p>Usa <code>Optional Chaining</code> y <code>Nullish Coalescing</code> para evitar errores de tipo 'undefined'.</p>\n                ",
            "guidedExercise": "\n                    <h3>Ejercicio: Objetos Inseguros</h3>\n                    <pre><code>const local = { config: { volume: 0 } };\nconsole.log(local.user?.name); // undefined (No rompe)\nconsole.log(local.config.volume ?? 50); // 0 (Distingue 0 de null)</code></pre>\n                ",
            "testingSteps": [
                "Prueba a acceder a propiedades inexistentes usando ?.",
                "Compara la diferencia entre || y ?? con el valor 0."
            ]
        },
        {
            "id": "js_api_indexeddb",
            "shortTitle": "IndexedDB",
            "title": "Base de Datos en el Browser",
            "content": "\n                    <h2>Almacenamiento Estructurado</h2>\n                    <p>IndexedDB es una base de datos NoSQL asíncrona dentro del navegador para grandes volúmenes de datos.</p>\n                ",
            "guidedExercise": "\n                    <h3>Ejercicio: Abrir Conexión</h3>\n                    <pre><code>const dbReq = indexedDB.open(\"TestDB\", 1);\ndbReq.onsuccess = () => console.log(\"DB abierta\");</code></pre>\n                ",
            "testingSteps": [
                "Ejecuta el código de apertura.",
                "Revisa la pestaña 'Application' -> 'IndexedDB' en DevTools.",
                "Verifica que 'TestDB' aparezca en la lista."
            ]
        }
    ]
};
