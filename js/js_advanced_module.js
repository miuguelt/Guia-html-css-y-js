// Módulo 6: JS Under The Hood - Enriquecido para el 100% del Masterclass
export const jsAdvancedModule = {
    "category": "Módulo 6: JS Under The Hood",
    "title": "Módulo 6: JS Under The Hood",
    "levels": [
        {
            "id": "js_expert_context",
            "shortTitle": "Execution Context & Hoisting",
            "title": "Cómo lee el motor tu código",
            "content": `
                    <h2>Execution Context (Contexto de Ejecución)</h2>
                    <p>El motor V8 de Google (usado en Chrome o Node) lee JS en 2 fases: <strong>Creation Phase</strong> (Memoria) y <strong>Execution Phase</strong> (Ejecutar línea por línea). En la primera fase JS busca todas las variables y las sube a la memoria (Hoisting).</p>
                    
                    <h3>Hoisting Histórico</h3>
                    <p>Las variables creadas con <code>var</code> y las funciones tradicionales se "elevan" a la cima del archivo. Por eso puedes llamar a una función ANTES de escribirla:</p>
                    <pre><code>decirHola(); // Imprime: Hola (¡Funciona!)
// imprimirAdiós(); // Error Cannot access before initialization

function decirHola() { console.log("Hola"); } // Sube completo por Hoisting
const imprimirAdiós = () => { console.log("Adios"); } // Solo let/const no se inicializan</code></pre>
                `,
            "guidedExercise": `
                    <h4>Hito: El Motor V8</h4>
                    <p>Entiende cómo JS gestiona la memoria y el Hoisting para evitar errores de referencia en el arranque de tu Dashboard.</p>
                `,
            "testingSteps": `
                    <ul>
                        <li><strong>Paso 1:</strong> Intenta llamar a una función declarada con <code>function</code> antes de su definición.</li>
                        <li><strong>Paso 2:</strong> Intenta hacer lo mismo con una <code>const</code> arrow function.</li>
                        <li><strong>Paso 3:</strong> Analiza por qué una funciona y la otra lanza error.</li>
                    </ul>
                `,
            "projectStep": {
                "title": "Hito 24: Estructura de Arranque (Hoisting)",
                "description": "Organiza las funciones de inicialización de tu proyecto para asegurar que el motor de JS las tenga listas antes de la carga del DOM.",
                "code": "// 1. Funciones globales (disponibles por hoisting)\nfunction initGlobalApp() {\n  console.log(\"App Ready\");\n  setupUI();\n}\n\n// 2. Inicializadores de módulo (uso de const)\nconst setupUI = () => {\n  console.log(\"UI Setup\");\n};",
                "downloadName": "app_lifecycle.js"
            },
            "quiz": [
                {
                    "question": "¿Qué sucede en la 'Creation Phase' del motor V8?",
                    "options": [
                        "Se ejecuta el código línea por línea",
                        "Se reserva espacio en memoria para variables y funciones (Hoisting)",
                        "Se compila el código a binario directamente",
                        "Se envían los datos al servidor"
                    ],
                    "correct": 1,
                    "explanation": "Antes de ejecutar, el motor escanea el código para registrar nombres de variables y funciones en la memoria."
                }
            ]
        },
        {
            "id": "js_expert_closures",
            "shortTitle": "Closures y Scope Chain",
            "title": "Clausuras: Memoria Privada",
            "content": `
                    <h2>Scope Chain (Cadena de Alcance)</h2>
                    <p>Las funciones anidadas pueden acceder a variables de funciones externas, pero NO al revés. Esta es la base de la seguridad del lenguaje.</p>
                    
                    <h2>Las Clausuras (Closures)</h2>
                    <p>Un Closure ocurre cuando una función interna <strong>RECUERDA</strong> el estado de las variables de su función padre, ¡incluso si el padre ya terminó de ejecutarse!</p>
                    <pre><code>function crearContadorPrivado() {
    let count = 0; // Privada
    // Retornar una nueva función
    return function() {
        count++; // La función hija RECUERDA a 'count'
        console.log(count);
    };
}

const miContador = crearContadorPrivado();
miContador(); // 1
miContador(); // 2</code></pre>

                    <div class="tip-box">
                        <p class="box-title">🚀 Ejercicio en Consola</p>
                        <ol>
                            <li>Copia la función <code>crearContadorPrivado</code> en tu consola (F12).</li>
                            <li>Ejecuta <code>const c1 = crearContadorPrivado();</code>.</li>
                            <li>Llama a <code>c1()</code> varias veces. Verás que mantiene su propia memoria privada.</li>
                        </ol>
                    </div>
                `,
            "guidedExercise": `
                    <h4>Hito: Encapsulamiento de Datos</h4>
                    <p>Crea un sistema de puntos para tu Portfolio que nadie pueda modificar desde la consola directamente.</p>
                `,
            "testingSteps": `
                    <ul>
                        <li><strong>Paso 1:</strong> Crea la clase o función con variables locales.</li>
                        <li><strong>Paso 2:</strong> Intenta acceder a la variable desde afuera (debería dar undefined).</li>
                        <li><strong>Paso 3:</strong> Usa los métodos públicos para ver cómo la variable mantiene su estado.</li>
                    </ul>
                `,
            "projectStep": {
                "title": "Hito 25: Estado Privado del Perfil (Closures)",
                "description": "Protege los datos sensibles del usuario (como su XP o nivel) usando Clausuras para que no sean hackeables via consola.",
                "code": "function createSessionManager() {\n  let xp = 100;\n  return {\n    addXP: (val) => xp += val,\n    getXP: () => xp\n  };\n}\n\nconst session = createSessionManager();\nconsole.log(session.getXP()); // 100",
                "downloadName": "secure_session.js"
            },
            "quiz": [
                {
                    "question": "¿Cuál es el principal beneficio de un Closure?",
                    "options": [
                        "Hacer que el código corra más rápido",
                        "Permitir el acceso a variables locales después de que la función externa ha retornado (Privacidad)",
                        "Evitar el uso de punto y coma",
                        "Cargar imágenes automáticamente"
                    ],
                    "correct": 1,
                    "explanation": "El closure 'atrapa' las variables externas, permitiendo emular variables privadas en JS."
                }
            ]
        },
        {
            "id": "js_expert_this",
            "shortTitle": "This, Call, Apply, Bind",
            "title": "Controlando el contexto 'this'",
            "content": `
                    <div class="motivational-quote-card spotlight-target">
                        <div class="quote-icon">🧠</div>
                        <div class="quote-text">"El contexto es todo. En la vida y en el código, saber dónde estás parado es la clave del dominio."</div>
                    </div>
                    <h2>La locura del 'this'</h2>
                    <p>A diferencia de Java o C++, <code>this</code> en Javascript <strong>NO DEPENDE</strong> de dónde se escribió la función, sino de <strong>QUIÉN la está llamando</strong> al momento de ejecutarse.</p>
                    
                    <pre><code>const user = {
    name: "Alex",
    hablar() { console.log("Hola " + this.name); }
};

user.hablar(); // "Hola Alex"

const aliasFunc = user.hablar;
aliasFunc(); // "Hola undefined" -> ¡Acá 'this' ahora es Window (global)!</code></pre>

                    <h3>Corrigiendo el Contexto</h3>
                    <p>Puedes forzar manualmente a dónde apunta <code>this</code>.</p>
                    <ul>
                        <li><code>bind()</code>: Devuelve una copia amarrada fijamente a un objeto.</li>
                        <li><code>call() / apply()</code>: La ejecuta de inmediato forzándole el contexto temporalmente.</li>
                    </ul>
                `,
            "guidedExercise": `
                    <h4>Hito: Dominando el Contexto</h4>
                    <p>Aprende a controlar el valor de <code>this</code> para que tus componentes del Dashboard siempre sepan a qué datos referirse.</p>
                `,
            "testingSteps": `
                    <ul>
                        <li><strong>Paso 1:</strong> Crea el objeto en la consola.</li>
                        <li><strong>Paso 2:</strong> Verifica que al usar <code>.bind(user)</code>, la función siempre reconozca al objeto original.</li>
                    </ul>
                `,
            "projectStep": {
                "title": "Hito 26: Contexto de Componente (Binding)",
                "description": "Asegura que los métodos de tus tarjetas de proyecto mantengan el contexto correcto al ser llamados por eventos de clic.",
                "code": "const ProjectRenderer = {\n  platform: \"GlassLearn\",\n  render: function() {\n    console.log(`Renderizando en ${this.platform}`);\n  }\n};\n\nconst boundRender = ProjectRenderer.render.bind(ProjectRenderer);\n// Úsalo en un event listener sin perder el context\ndocument.addEventListener('click', boundRender);",
                "downloadName": "context_binding.js"
            },
            "quiz": [
                {
                    "question": "¿Qué método usarías si quieres crear una función permanente con un contexto 'this' fijado?",
                    "options": [
                        "call()",
                        "apply()",
                        "bind()",
                        "this.set()"
                    ],
                    "correct": 2,
                    "explanation": "bind() devuelve una nueva función con el 'this' pre-establecido para futuros usos."
                }
            ]
        }
    ]
};
