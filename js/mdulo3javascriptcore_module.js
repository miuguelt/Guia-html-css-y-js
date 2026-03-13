// Auto-generado para preservar el 100% del contenido original
export const mdulo3javascriptcoreModule = {
    "category": "Módulo 3: JavaScript Core",
    "title": "Módulo 3: JavaScript Core",
    "levels": [
        {
            "id": "js_basic",
            "shortTitle": "Fundamentos JS",
            "title": "JavaScript: Variables y Tipos",
            "guidedExercise": "\n                    <h4>Pruébalo en la Consola</h4>\n                    <ol>\n                        <li>Presiona <strong>F12</strong> y ve a la pestaña <strong>Console</strong>.</li>\n                        <li>Escribe <code>let nombre = \"Antigravity\";</code> y presiona Enter.</li>\n                        <li>Escribe <code>const version = 3.0;</code>.</li>\n                        <li>Intenta cambiar la versión: <code>version = 4.0;</code> y observa el error.</li>\n                    </ol>\n                ",
            "testingSteps": "\n                    <ul>\n                        <li><strong>Paso 1:</strong> Abre la consola en esta misma pestaña.</li>\n                        <li><strong>Paso 2:</strong> Copia y pega los comandos uno a uno.</li>\n                        <li><strong>Paso 3:</strong> Verifica que los mensajes de error te expliquen por qué falló la reasignación de la constante.</li>\n                    </ul>\n                ",
            "content": "\n            <div class=\"motivational-quote-card spotlight-target\">\n                <div class=\"quote-icon\">💎</div>\n                <div class=\"quote-text\">\"JS es el motor de la interactividad. Entiende tus variables y dominarás el comportamiento de tu universo digital.\"</div>\n            </div>\n            <h2>Variables en JS Moderno</h2>\n                    <p>Antiguamente se usaba <code>var</code> (¡no lo uses!). Hoy usamos <code>let</code> para lo que cambiará y <code>const</code> para constantes.</p>\n                    <pre><code>let puntaje = 0;\npuntaje = puntaje + 10; // Vale 10\n\nconst BURL = \"https://api.com\";\n// BURL = \"otra\"; // Error: No se puede reasignar</code></pre>\n\n                    <h2>Tipos de Datos</h2>\n                    <ul>\n                        <li><strong>String:</strong> \"Hola Mundo\" (Texto)</li>\n                        <li><strong>Number:</strong> 42, 3.14 (Enteros o decimales)</li>\n                        <li><strong>Boolean:</strong> true, false</li>\n                        <li><strong>Null / Undefined:</strong> Valor ausente intencional / Valor no definido aún.</li>\n                    </ul>\n\n                    <div class=\"quiz-container\" id=\"quizContainer\"></div>\n                ",
            "quiz": [
                {
                    "question": "¿Cuál es la diferencia clave entre 'let' y 'const' en JavaScript moderno?",
                    "options": [
                        "let es para números, const es para strings",
                        "let permite reasignar su valor, const no permite reasignación",
                        "const es más rápido que let en tiempo de ejecución",
                        "No hay diferencia, son intercambiables"
                    ],
                    "correct": 1,
                    "explanation": "Con 'let' puedes cambiar el valor de la variable después de crearla (let x = 5; x = 10;). Con 'const' el binding es inmutable: no puedes reasignar la variable (aunque sí puedes mutar objetos o arrays que apunta). La regla general: usa const siempre que puedas, let cuando necesites cambiar el valor."
                },
                {
                    "question": "¿Cuál es el tipo de dato de: typeof null en JavaScript?",
                    "options": [
                        "'null'",
                        "'undefined'",
                        "'object'",
                        "'boolean'"
                    ],
                    "correct": 2,
                    "explanation": "Este es uno de los bugs históricos más famosos de JS: typeof null devuelve 'object', aunque null no sea un objeto. Existe desde la primera versión de JavaScript (1995) y no se ha corregido para no romper código existente. Para verificar null, usa === null."
                },
                {
                    "question": "¿Por qué se recomienda NO usar 'var' en JavaScript moderno?",
                    "options": [
                        "var es más lento que let y const",
                        "var tiene scope de función (no de bloque) y sufre de 'hoisting', lo que crea bugs difíciles de rastrear",
                        "var solo funciona en versiones antiguas del navegador",
                        "var no puede almacenar strings, solo números"
                    ],
                    "correct": 1,
                    "explanation": "var tiene scope de función, no de bloque (if, for). Además se 'eleva' (hoisting) al inicio de la función como undefined. Esto significa que puedes usarla antes de declararla sin error, lo que causa bugs sutiles. let y const tienen scope de bloque y comportamiento más predecible."
                }
            ]
        },
        {
            "id": "js_flow",
            "shortTitle": "Control de Flujo",
            "title": "Controlando las Decisiones del Código",
            "guidedExercise": "\n                    <h4>Lógica en Vivo</h4>\n                    <ol>\n                        <li>Copia este código en tu consola:\n                            <pre><code>let stock = 5;\nif (stock > 0) {\n    console.log(\"¡Producto disponible!\");\n} else {\n    console.log(\"Agotado.\");\n}</code></pre>\n                        </li>\n                        <li>Cambia <code>stock = 0</code> y vuelve a ejecutarlo.</li>\n                    </ol>\n                ",
            "testingSteps": "\n                    <ul>\n                        <li><strong>Paso 1:</strong> Usa la flecha arriba en tu teclado en la consola para recuperar el código anterior rápidamente.</li>\n                        <li><strong>Paso 2:</strong> Prueba valores negativos para ver si tu lógica los maneja correctamente.</li>\n                    </ul>\n                ",
            "content": "\n            <div class=\"motivational-quote-card spotlight-target\">\n                <div class=\"quote-icon\">🚦</div>\n                <div class=\"quote-text\">\"El flujo de control es la inteligencia de tu script. Programa cada decisión con sabiduría lógica.\"</div>\n            </div>\n            <h2>Condicionales (If / Else)</h2>\n                    <p>Permiten que el código tome ramificaciones lógicas dependiendo de comparaciones (<code>===, !==, >, <, &&, ||</code>).</p>\n                    <pre><code>const edad = 20;\nconst tienePermiso = true;\n\nif (edad >= 18 && tienePermiso) {\n    console.log(\"Puedes Entrar\");\n} else if (edad < 18) {\n    console.log(\"Eres menor\");\n} else {\n    console.log(\"No tienes permiso\");\n}</code></pre>\n\n                    <h2>Bucles (Loops)</h2>\n                    <p>Repiten código múltiples veces. <code>for</code> se usa cuando sabes la cantidad de veces, <code>while</code> si depende de una condición dinámica.</p>\n                    <pre><code>// Imprime números del 1 al 5\nfor (let i = 1; i <= 5; i++) {\n    console.log(i);\n}</code></pre>\n                "
        },
        {
            "id": "js_functions",
            "shortTitle": "Funciones Avanzadas",
            "title": "Funciones: Clásicas y Flecha",
            "guidedExercise": "\n                    <h4>Tu propia Fábrica de Código</h4>\n                    <ol>\n                        <li>Define esta función: <code>const formatearMoneda = (valor) => \"$\" + valor.toFixed(2);</code></li>\n                        <li>Úsala con diferentes números: <code>formatearMoneda(150.5);</code></li>\n                    </ol>\n                ",
            "testingSteps": "\n                    <ul>\n                        <li><strong>Paso 1:</strong> Copia la definición en la consola.</li>\n                        <li><strong>Paso 2:</strong> Llama a la función pasando un número decimal.</li>\n                        <li><strong>Paso 3:</strong> Verifica que el resultado siempre tenga el signo \"$\" y dos decimales.</li>\n                    </ul>\n                ",
            "content": "\n            <div class=\"motivational-quote-card spotlight-target\">\n                <div class=\"quote-icon\">🧩</div>\n                <div class=\"quote-text\">\"Las funciones son los ladrillos de la lógica. Constrúyelas pequeñas, puras y poderosas.\"</div>\n            </div>\n            <h2>Declaración de Funciones</h2>\n                    <p>Las funciones agrupan un conjunto de sentencias para que puedan ser reutilizadas. Pueden recibir <strong>Parámetros</strong> y devolver (<strong>return</strong>) un valor.</p>\n                    <pre><code>function sumar(a, b) {\n    return a + b;\n}\nlet resultado = sumar(10, 5); // 15</code></pre>\n\n                    <h2>Arrow Functions (Funciones Flecha)</h2>\n                    <p>Una sintaxis más corta introducida en ES6. Especialmente útil para pasar funciones pequeñas o callbacks.</p>\n                    <pre><code>// Misma función de forma reducida\nconst sumarFlecha = (a, b) => a + b;</code></pre>\n\n                    <div class=\"exercise-box\">\n                        <h3>Ejercicio JS</h3>\n                        <p>Usa la alerta del navegador pasando el resultado de una función.</p>\n                        <div class=\"input-group\">\n                            <textarea id=\"funcInput\" rows=\"3\">const saludo = (nombre) => \"¡Hola, \" + nombre + \"!\";\nalert(saludo(\"Master Dev\"));</textarea>\n                        </div>\n                        <button class=\"btn-primary\" id=\"runFuncBtn\">Ejecutar</button>\n                    </div>\n                "
        },
        {
            "id": "js_data",
            "shortTitle": "Estructuras de Datos",
            "title": "Arrays, Objetos y Array Methods",
            "guidedExercise": "\n                    <h4>Manipulación de Listas</h4>\n                    <ol>\n                        <li>Crea una lista: <code>const apps = [\"Slack\", \"VS Code\", \"Spotify\"];</code></li>\n                        <li>Filtra los que tienen más de 5 letras: <code>const largas = apps.filter(a => a.length > 5);</code></li>\n                    </ol>\n                ",
            "testingSteps": "\n                    <ul>\n                        <li><strong>Paso 1:</strong> Verifica el contenido de <code>largas</code> escribiendo el nombre de la variable en la consola.</li>\n                        <li><strong>Paso 2:</strong> Agrega un nuevo elemento con <code>push()</code> y vuelve a filtrar.</li>\n                    </ul>\n                ",
            "content": "\n            <div class=\"motivational-quote-card spotlight-target\">\n                <div class=\"quote-icon\">📦</div>\n                <div class=\"quote-text\">\"Los datos son el petróleo de la era digital. Aprende a filtrarlos, mapearlos y transformarlos.\"</div>\n            </div>\n            <h2>Arrays y Métodos Multi-Iteración</h2>\n                    <p>Los arrays son listas. Los métodos <code>map</code>, <code>filter</code> y <code>reduce</code> no modifican el array original, devuelven uno nuevo transformando datos elegantemente.</p>\n                    <pre><code>const notas = [10, 5, 8, 3, 9];\n\n// Array.filter (Solo los mayores de 5)\nconst aprobados = notas.filter(nota => nota >= 5); // [10, 8, 9]\n\n// Array.map (Multiplicar por 2)\nconst doble = aprobados.map(nota => nota * 2); // [20, 16, 18]</code></pre>\n\n                    <h2>Manipulando Objetos</h2>\n                    <p>Los Objetos encienden información. ES6 introdujo la <strong>Desestructuración</strong> para extraer datos rápido.</p>\n                    <pre><code>const coche = { marca: \"Toyota\", año: 2022, motor: \"V8\" };\n// Desestructuración: \nconst { marca, motor } = coche; \nconsole.log(marca); // \"Toyota\"</code></pre>\n                "
        },
        {
            "id": "js_oop",
            "shortTitle": "POO: Clases y Herencia",
            "title": "Programación Orientada a Objetos en JS",
            "guidedExercise": "\n                    <h4>Hito 5: El Poder de las Clases</h4>\n                    <p>Vamos a modelar un sistema de notificaciones para tu dashboard.</p>\n                    <ol>\n                        <li>Crea una clase <code>Notificacion</code> con un método <code>mostrar()</code>.</li>\n                        <li>Crea una subclase <code>NotificacionError</code> que herede de ella y cambie el color a rojo.</li>\n                    </ol>\n                ",
            "testingSteps": "\n                    <ul>\n                        <li><strong>Paso 1:</strong> Define las clases en la consola.</li>\n                        <li><strong>Paso 2:</strong> Crea una instancia: <code>const alerta = new NotificacionError(\"Fallo de red\");</code>.</li>\n                        <li><strong>Paso 3:</strong> Llama a <code>alerta.mostrar();</code> y verifica que el mensaje sea el correcto.</li>\n                    </ul>\n                ",
            "content": "\n            <div class=\"motivational-quote-card spotlight-target\">\n                <div class=\"quote-icon\">🏗️</div>\n                <div class=\"quote-text\">\"La POO es el arte de modelar la realidad. Crea clases que sean planos maestros de eficiencia.\"</div>\n            </div>\n            <div class=\"summary-box\">\n                <h4>En esta lección aprenderás</h4>\n                        <ul>\n                            <li>Qué es la POO y por qué es fundamental para proyectos grandes.</li>\n                            <li>Cómo crear <code>class</code> con <code>constructor</code>, métodos y propiedades privadas.</li>\n                            <li>Herencia con <code>extends</code> y <code>super</code>.</li>\n                            <li>Los conceptos de encapsulamiento y polimorfismo.</li>\n                        </ul>\n                        <div class=\"lesson-meta\">\n                            <span class=\"difficulty-badge intermediate\">Intermedio</span>\n                            <span>⏱ 20 min</span>\n                        </div>\n                    </div>\n\n                    <h2>¿Qué es la POO?</h2>\n                    <p>La <strong>Programación Orientada a Objetos</strong> es un paradigma de programación que organiza el código en <strong>Clases</strong> (moldes/plantillas) para crear <strong>Objetos</strong> (instancias concretas). Esto permite escribir código más organizado, reutilizable y fácil de mantener.</p>\n\n                    <div class=\"analogy-box\">\n                        <p class=\"box-title\">Analogía: El Molde y el Pan</p>\n                        <p>Una <strong>Clase</strong> es como un molde para hacer panes. El molde define la forma y las propiedades (tiene corteza, tiene miga, tiene sabor). Cada pan que produces con ese molde es un <strong>Objeto</strong> (una instancia). Puedes hacer 100 panes con el mismo molde, cada uno con sus propios valores (pan de chocolate, pan de vainilla).</p>\n                    </div>\n\n                    <h2>La Clase: El Molde</h2>\n                    <p>Una clase define la estructura con un método especial llamado <code>constructor</code> (que se ejecuta automáticamente al crear una instancia) y con métodos (funciones del objeto).</p>\n                    <pre><code>class Animal {\n    // El constructor recibe los datos iniciales\n    constructor(nombre, sonido) {\n        this.nombre = nombre;   // 'this' = el objeto que se está creando\n        this.sonido = sonido;\n        this.estaVivo = true;\n    }\n\n    // Método del objeto\n    hablar() {\n        console.log(`${this.nombre} dice: ${this.sonido}`);\n    }\n\n    describir() {\n        return `Soy ${this.nombre} y estoy ${this.estaVivo ? 'vivo' : 'muerto'}`;\n    }\n}\n\n// Crear instancias (objetos)\nconst perro = new Animal(\"Rex\", \"Guau!\");\nconst gato  = new Animal(\"Michi\", \"Miau!\");\n\nperro.hablar(); // \"Rex dice: Guau!\"\ngato.hablar();  // \"Michi dice: Miau!\"\nconsole.log(perro.nombre); // \"Rex\"</code></pre>\n\n                    <h2>Herencia con extends y super</h2>\n                    <p>Una clase puede <strong>heredar</strong> de otra usando <code>extends</code>. La clase hija recibe todos los métodos y propiedades del padre y puede añadir o sobreescribir los suyos. <code>super()</code> llama al constructor del padre.</p>\n                    <pre><code>// La clase Perro hereda de Animal\nclass Perro extends Animal {\n    constructor(nombre, raza) {\n        // Llama al constructor del padre (Animal)\n        super(nombre, \"¡Guau!\"); // nombre y sonido para Animal\n        this.raza = raza; // Propiedad nueva, solo de Perro\n    }\n\n    // Método nuevo, solo de Perro\n    traer(objeto) {\n        console.log(`${this.nombre} trae el/la ${objeto}!`);\n    }\n\n    // Sobreescribir (Override) el método del padre\n    hablar() {\n        console.log(`${this.nombre} ladra muy fuerte: ¡GUAU!`);\n    }\n}\n\nconst rex = new Perro(\"Rex\", \"Labrador\");\nrex.hablar();        // \"Rex ladra muy fuerte: ¡GUAU!\" (método sobreescrito)\nrex.describir();     // \"Soy Rex y estoy vivo\" (método heredado del padre)\nrex.traer(\"pelota\"); // \"Rex trae la pelota!\"\n\n// instanceof verifica la herencia\nconsole.log(rex instanceof Perro);  // true\nconsole.log(rex instanceof Animal); // true (también!)</code></pre>\n\n                    <h2>Encapsulamiento: Propiedades Privadas (#)</h2>\n                    <p>ES2022 introdujo los campos privados con el prefijo <code>#</code>. Solo se pueden acceder y modificar desde dentro de la clase, protegiendo los datos internos.</p>\n                    <pre><code>class CuentaBancaria {\n    #saldo = 0; // Campo privado — NO es accesible desde fuera\n\n    constructor(titular, saldoInicial) {\n        this.titular = titular;\n        this.#saldo = saldoInicial;\n    }\n\n    depositar(monto) {\n        if (monto > 0) this.#saldo += monto;\n    }\n\n    retirar(monto) {\n        if (monto > this.#saldo) {\n            console.log(\"Fondos insuficientes\");\n            return;\n        }\n        this.#saldo -= monto;\n    }\n\n    // Getter: forma controlada de exponer el saldo\n    get saldo() {\n        return this.#saldo;\n    }\n}\n\nconst cuenta = new CuentaBancaria(\"Miguel\", 1000);\ncuenta.depositar(500);\nconsole.log(cuenta.saldo); // 1500 (acceso por getter)\n// cuenta.#saldo; // Error: campo privado — acceso denegado</code></pre>\n\n                    <div class=\"tip-box\">\n                        <p class=\"box-title\">💡 Consejo Pro</p>\n                        <p>En el desarrollo real, los frameworks como React, Vue y Angular están construidos sobre estos principios de POO. Entender clases, herencia y encapsulamiento te dará una base sólida para aprenderlos. Los <strong>React Components</strong> de clase son literalmente <code>class MiComponente extends React.Component</code>.</p>\n                    </div>\n\n                    <div class=\"exercise-box\">\n                        <h3>Ejercicio POO en vivo</h3>\n                        <p>El siguiente código crea una clase <code>Vehiculo</code> y una subclase <code>Moto</code>. Puedes modificarlo y ejecutarlo.</p>\n                        <div class=\"input-group\">\n                            <textarea id=\"oopInput\" rows=\"14\">class Vehiculo {\n    constructor(marca, velocidadMax) {\n        this.marca = marca;\n        this.velocidadMax = velocidadMax;\n        this.velocidadActual = 0;\n    }\n    acelerar(kmh) { this.velocidadActual = Math.min(this.velocidadActual + kmh, this.velocidadMax); }\n    estado() { return this.marca + \" va a \" + this.velocidadActual + \" km/h\"; }\n}\n\nclass Moto extends Vehiculo {\n    constructor(marca) { super(marca, 280); this.tipo = \"moto\"; }\n    caballito() { return this.marca + \" hace un caballito!\"; }\n}\n\nconst mv = new Moto(\"Honda\");\nmv.acelerar(100);\nalert(mv.estado() + \"\\n\" + mv.caballito());</textarea>\n                        </div>\n                        <button class=\"btn-primary\" id=\"runOopBtn\">Ejecutar</button>\n                    </div>\n\n                    <div class=\"quiz-container\" id=\"quizContainer\"></div>\n                ",
            "quiz": [
                {
                    "question": "¿Cuál es el propósito del método constructor() en una clase?",
                    "options": [
                        "Es un método que se ejecuta automáticamente cuando se crea una nueva instancia con 'new'",
                        "Es el método principal que contiene toda la lógica de la clase",
                        "Es un método estático que no necesita instancia para ejecutarse",
                        "Solo sirve para definir el nombre de la clase"
                    ],
                    "correct": 0,
                    "explanation": "El constructor() es un método especial que se invoca automáticamente cuando usas 'new NombreClase()'. Se usa para inicializar las propiedades del objeto recién creado."
                },
                {
                    "question": "En una clase hija que usa 'extends', ¿para qué sirve llamar a super() dentro del constructor?",
                    "options": [
                        "Para llamar a todos los métodos de la clase padre de una sola vez",
                        "Para invocar el constructor de la clase padre y heredar la inicialización de sus propiedades",
                        "Para copiar el código del padre dentro de la clase hija",
                        "Es obligatorio escribirlo aunque no haga nada"
                    ],
                    "correct": 1,
                    "explanation": "super() invoca el constructor de la clase padre, permitiendo que las propiedades definidas en el constructor del padre sean inicializadas correctamente en la instancia hija. En JavaScript, super() es obligatorio antes de usar 'this' en un constructor de clase hija."
                },
                {
                    "question": "¿Qué hace el operador instanceof?",
                    "options": [
                        "Crea una nueva instancia de una clase",
                        "Verifica si un objeto fue creado a partir de una clase (o sus ancestros)",
                        "Comprueba si una variable tiene un valor definido",
                        "Devuelve el prototipo de un objeto"
                    ],
                    "correct": 1,
                    "explanation": "instanceof devuelve true si el objeto es una instancia de la clase especificada o de cualquier clase de la que herede. Por eso 'rex instanceof Animal' es true aunque rex sea una instancia de Perro, que extiende Animal."
                },
                {
                    "question": "¿Cuál es el propósito del prefijo # en un campo de clase (p.ej: #saldo)?",
                    "options": [
                        "Hace que el campo sea estático, compartido por todas las instancias",
                        "Es solo una convención de nombres, no tiene efecto real en el lenguaje",
                        "Hace que el campo sea privado, solo accesible desde dentro de la clase",
                        "Marca el campo como de solo lectura (readonly)"
                    ],
                    "correct": 2,
                    "explanation": "Los campos privados con # son una característica de ES2022. Son accesibles únicamente desde dentro de la propia clase. Intentar acceder a ellos desde fuera lanza un SyntaxError, lo que permite encapsular la lógica interna."
                }
            ]
        }
    ]
};
