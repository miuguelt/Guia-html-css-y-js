// Auto-generado para preservar el 100% del contenido original
export const performanceModule = {
    "category": "Módulo 8: Rendimiento y Arquitecturas",
    "title": "Módulo 8: Rendimiento y Arquitecturas",
    "levels": [
        {
            "id": "perf_web_vitals",
            "shortTitle": "Core Web Vitals",
            "title": "Métricas de Experiencia de Usuario",
            "content": "\n                    <h2>LCP, CLS e INP</h2>\n                    <p>Google mide la calidad de tu web basándose en la velocidad de carga (LCP), la estabilidad visual (CLS) y la respuesta al interactuar (INP).</p>\n                ",
            "guidedExercise": "\n                    <h3>Ejercicio: Auditoría con Lighthouse</h3>\n                    <ol>\n                        <li>F12 -> Pestaña <strong>Lighthouse</strong>.</li>\n                        <li>Elige \"Navigation\" y \"Desktop\".</li>\n                        <li>Pulsa \"Analyze page load\".</li>\n                    </ol>\n                ",
            "testingSteps": [
                "Observa los tres Core Web Vitals en el reporte.",
                "Identifica qué imágenes no tienen width/height causando CLS.",
                "Busca el tiempo de LCP y compáralo con el límite de 2.5s."
            ]
        },
        {
            "id": "perf_web_workers",
            "shortTitle": "Web Workers",
            "title": "Computación Multihilo en JS",
            "content": "\n                    <h2>Hilos Paralelos</h2>\n                    <p>Los Web Workers ejecutan JS en un hilo separado, permitiendo cálculos pesados sin congelar la interfaz de usuario.</p>\n                ",
            "guidedExercise": "\n                    <h3>Ejercicio: Worker al vuelo</h3>\n                    <pre><code>const code = \"onmessage = e => postMessage(e.data * 2)\";\nconst blob = new Blob([code], {type: 'application/javascript'});\nconst worker = new Worker(URL.createObjectURL(blob));\nworker.onmessage = e => alert('Resultado: ' + e.data);\nworker.postMessage(5);</code></pre>\n                ",
            "testingSteps": [
                "Envía datos al worker y recibe la respuesta.",
                "Nota cómo el hilo principal no se bloquea.",
                "Verifica el alert con el resultado calculado paralelamente."
            ]
        },
        {
            "id": "perf_lazy_loading",
            "shortTitle": "Lazy Loading",
            "title": "Carga Diferida de Recursos",
            "content": "\n                    <h2>Eficiencia al Scroll</h2>\n                    <p>Carga imágenes e iframes solo cuando entran en el área visible (viewport) usando <code>loading=\"lazy\"</code>.</p>\n                ",
            "guidedExercise": "\n                    <h3>Ejercicio: Imágenes Inteligentes</h3>\n                    <pre><code>&lt;img src=\"foto.jpg\" loading=\"lazy\" width=\"800\" height=\"600\" /&gt;</code></pre>\n                ",
            "testingSteps": [
                "Revisa la pestaña 'Network' al cargar la página.",
                "Haz scroll hacia abajo y observa cómo aparecen nuevas peticiones de imágenes.",
                "Verifica que LCP mejora al no cargar todo al inicio."
            ]
        },
        {
            "id": "js_async_await",
            "shortTitle": "Async/Await Profundo",
            "title": "Arquitecturas de Red Asíncronas",
            "content": "\n                    <h2>Promesas Modernas</h2>\n                    <p><code>async/await</code> permite escribir código asíncrono que se lee como síncrono, facilitando el manejo de errores con try/catch.</p>\n                ",
            "guidedExercise": "\n                    <h3>Ejercicio: Fetch con Seguridad</h3>\n                    <pre><code>async function getAPI() {\n    try {\n        const res = await fetch('https://jsonplaceholder.typicode.com/users/1');\n        const data = await res.json();\n        console.log(\"Usuario:\", data.name);\n    } catch (err) {\n        console.error(\"Error en la red:\", err);\n    }\n}\ngetAPI();</code></pre>\n                ",
            "testingSteps": [
                "Ejecuta la función getAPI en la consola.",
                "Verifica que el nombre del usuario aparezca en los logs.",
                "Prueba desconectar tu internet para ver el manejo de errores (catch)."
            ]
        }
    ]
};
