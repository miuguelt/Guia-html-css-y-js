// Auto-generado para preservar el 100% del contenido original
export const mdulo2estticaglasslearncssModule = {
    "category": "Módulo 2: Estética GlassLearn (CSS)",
    "title": "Módulo 2: Estética GlassLearn (CSS)",
    "levels": [
        {
            "id": "css_html_bridge",
            "shortTitle": "🔗 CSS + HTML: El Puente",
            "title": "¿Cómo CSS se Conecta con HTML? El Fundamento Total",
            "content": `
                <div class="gl-card spotlight-target">
                    <div class="quote-icon">🔗</div>
                    <div class="quote-text">"HTML construye la estructura; CSS la convierte en arte. Sin uno, el otro está incompleto."</div>
                </div>

                <div class="gl-card mt-3">
                    <h3>🏗️ ¿Qué es realmente CSS y por qué necesita HTML?</h3>
                    <p>CSS (Cascading Style Sheets — Hojas de Estilo en Cascada) es un lenguaje que <strong>describe cómo deben verse los elementos HTML</strong> en pantalla. Por sí solo, CSS no puede hacer nada: necesita un documento HTML al cual aplicarse.</p>
                    <p style="margin-top:12px;">Piénsalo así: <strong>HTML = el esqueleto de una persona; CSS = la ropa, el maquillaje y el peinado</strong>. El esqueleto define la estructura, pero CSS define la apariencia.</p>
                    <pre class="language-html"><code>&lt;!-- HTML sin CSS: texto plano, sin estilo -->
&lt;h1&gt;Hola Mundo&lt;/h1&gt;
&lt;p&gt;Este párrafo usa la fuente del sistema.&lt;/p&gt;

&lt;!-- El mismo HTML con CSS: completamente diferente -->
&lt;h1 style="color: #6d5dfc; font-family: 'Inter', sans-serif;"&gt;Hola Mundo&lt;/h1&gt;</code></pre>
                </div>

                <div class="gl-card mt-3">
                    <h3>📎 Las 3 Formas de Vincular CSS a HTML</h3>
                    <p>Existen tres métodos para aplicar CSS a un documento HTML. Cada uno tiene su caso de uso:</p>

                    <h4 style="margin-top:16px; color: var(--accent-primary, #6d5dfc);">① CSS Externo — ⭐ La forma profesional</h4>
                    <p>Se escribe en un archivo <code>.css</code> separado y se enlaza con la etiqueta <code>&lt;link&gt;</code> dentro del <code>&lt;head&gt;</code> de HTML.</p>
                    <pre class="language-html"><code>&lt;!-- En tu archivo index.html -->
&lt;head&gt;
  &lt;meta charset="UTF-8"&gt;
  &lt;title&gt;Mi Página&lt;/title&gt;

  &lt;!-- Este link conecta el HTML con el archivo CSS externo --&gt;
  &lt;link rel="stylesheet" href="styles.css"&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;h1 class="titulo-principal"&gt;Bienvenido&lt;/h1&gt;
&lt;/body&gt;</code></pre>
                    <pre class="language-css"><code>/* En tu archivo styles.css */
.titulo-principal {
    color: #6d5dfc;
    font-size: 2.5rem;
    font-family: 'Inter', sans-serif;
}</code></pre>
                    <div class="gl-card border-accent mt-2">
                        <p>✅ <strong>Ventaja:</strong> Un solo archivo CSS puede controlar miles de páginas HTML. Si cambias el color en CSS, todas las páginas se actualizan automáticamente. Esto es mantenimiento eficiente.</p>
                    </div>

                    <h4 style="margin-top:16px; color: var(--accent-primary, #6d5dfc);">② CSS Interno — 🔧 Para prototipos rápidos</h4>
                    <p>Se escribe dentro de la etiqueta <code>&lt;style&gt;</code> en el <code>&lt;head&gt;</code> del mismo archivo HTML.</p>
                    <pre class="language-html"><code>&lt;head&gt;
  &lt;style&gt;
    /* Estos estilos solo aplican a ESTE archivo HTML */
    h1 {
        color: #6d5dfc;
        text-align: center;
    }
    .card {
        background: rgba(255, 255, 255, 0.1);
        padding: 20px;
        border-radius: 12px;
    }
  &lt;/style&gt;
&lt;/head&gt;</code></pre>

                    <h4 style="margin-top:16px; color: var(--accent-primary, #6d5dfc);">③ CSS en Línea — ⚠️ Usar con moderación</h4>
                    <p>Se escribe directamente en el atributo <code>style=""</code> de una etiqueta HTML específica.</p>
                    <pre class="language-html"><code>&lt;!-- Solo aplica a ESTE elemento específico -->
&lt;p style="color: red; font-size: 18px; font-weight: bold;"&gt;
    Este párrafo tiene estilos únicos.
&lt;/p&gt;</code></pre>
                    <div class="gl-card border-warning mt-2">
                        <p>⚠️ <strong>Advertencia:</strong> El CSS en línea tiene la especificidad más alta (1000 puntos) y es difícil de mantener. Úsalo solo para sobreescrituras muy específicas o al trabajar con JavaScript dinámico.</p>
                    </div>
                </div>

                <div class="gl-card mt-3">
                    <h3>🧬 Anatomía de una Regla CSS: Disección Total</h3>
                    <p>Toda instrucción CSS sigue la misma estructura. Conocerla a fondo es tu base:</p>
                    <pre class="language-css"><code>/*
 ┌─────────────── SELECTOR: "¿A quién le aplico el estilo?"
 │                Puede ser una etiqueta, clase, ID o combinación.
 │
 ↓                                                          */
.mi-tarjeta {                      /*  ← Bloque de declaraciones */
    color: #ffffff;                /*  ← Propiedad : Valor ;     */
    background: rgba(0,0,0,0.5);  /*  ← Propiedad : Valor ;     */
    padding: 20px;                 /*  ← Propiedad : Valor ;     */
}
/*         ↑      ↑        ↑
      Propiedad  ':'    Valor   ; ← punto y coma OBLIGATORIO     */</code></pre>
                    <ul>
                        <li><strong>Selector:</strong> Identifica a qué elemento(s) HTML se aplican los estilos. Ej: <code>h1</code>, <code>.clase</code>, <code>#id</code>.</li>
                        <li><strong>Propiedad:</strong> Lo que quieres cambiar. Ej: <code>color</code>, <code>font-size</code>, <code>background</code>.</li>
                        <li><strong>Valor:</strong> El nuevo valor de la propiedad. Ej: <code>red</code>, <code>16px</code>, <code>rgba(0,0,0,0.5)</code>.</li>
                        <li><strong>Punto y coma (<code>;</code>):</strong> Separa declaraciones. <em>Obligatorio</em> despues de cada valor.</li>
                        <li><strong>Llaves (<code>{}</code>):</strong> Encierran todas las declaraciones del selector.</li>
                    </ul>

                    <h4 style="margin-top:16px;">Ejemplo completo HTML + CSS juntos:</h4>
                    <pre class="language-html"><code>&lt;!DOCTYPE html&gt;
&lt;html lang="es"&gt;
&lt;head&gt;
    &lt;meta charset="UTF-8"&gt;
    &lt;title&gt;Mi primera página con CSS&lt;/title&gt;
    &lt;style&gt;

        /* Selector de etiqueta: aplica a TODOS los &lt;h1&gt; */
        h1 {
            color: #6d5dfc;
            font-size: 2rem;
        }

        /* Selector de clase: aplica a todo elemento con class="tarjeta" */
        .tarjeta {
            background: rgba(255, 255, 255, 0.08);
            border: 1px solid rgba(255, 255, 255, 0.15);
            border-radius: 12px;
            padding: 24px;
            margin: 16px 0;
        }

        /* Selector de ID: aplica SOLO al elemento con id="resaltado" */
        #resaltado {
            color: #00d4b4;
            font-weight: bold;
        }

    &lt;/style&gt;
&lt;/head&gt;
&lt;body&gt;

    &lt;h1&gt;Título con estilo CSS&lt;/h1&gt;

    &lt;div class="tarjeta"&gt;
        &lt;p&gt;Esta tarjeta tiene fondo semi-transparente.&lt;/p&gt;
        &lt;p id="resaltado"&gt;Este párrafo es verde y negrita.&lt;/p&gt;
    &lt;/div&gt;

    &lt;div class="tarjeta"&gt;
        &lt;p&gt;Una segunda tarjeta con el mismo estilo de clase.&lt;/p&gt;
    &lt;/div&gt;

&lt;/body&gt;
&lt;/html&gt;</code></pre>
                </div>

                <div class="gl-card border-accent mt-3">
                    <h4>🌊 ¿Qué significa "en Cascada"?</h4>
                    <p>El "C" de CSS significa <em>Cascada</em>: cuando múltiples reglas afectan al mismo elemento, el navegador sigue un orden de prioridad para decidir cuál gana. Este orden es:</p>
                    <ol>
                        <li><strong>Importancia:</strong> <code>!important</code> supera todo (úsalo solo en emergencias).</li>
                        <li><strong>Especificidad:</strong> ID > Clase > Etiqueta (aprenderás esto en el siguiente nivel).</li>
                        <li><strong>Orden del código:</strong> Si dos reglas tienen la misma especificidad, gana la que aparece <em>última</em> en el código.</li>
                    </ol>
                    <pre class="language-css"><code>/* ¿Qué color tendrá el h1? */
h1 { color: red; }    /* Aparece primero */
h1 { color: blue; }   /* Aparece después → ¡GANA! el h1 será azul */</code></pre>
                </div>
            `,
            "guidedExercise": `
                    <h4>Ejercicio: Conecta tu primer CSS a HTML</h4>
                    <p>Crea un archivo <code>index.html</code> con la siguiente estructura y aplica estilos usando CSS interno:</p>
                    <ol>
                        <li>Crea la estructura HTML base con <code>&lt;!DOCTYPE html&gt;</code>, <code>&lt;head&gt;</code> y <code>&lt;body&gt;</code>.</li>
                        <li>Dentro del <code>&lt;head&gt;</code>, añade una etiqueta <code>&lt;style&gt;</code>.</li>
                        <li>Al <code>&lt;body&gt;</code> dale un fondo oscuro: <code>background: #0d1117;</code></li>
                        <li>Crea un <code>&lt;h1&gt;</code> con class="titulo" y dale color morado y font-size de 2rem.</li>
                        <li>Crea un <code>&lt;div&gt;</code> con class="caja" y dale padding de 20px, border-radius de 12px y un fondo semi-transparente.</li>
                    </ol>
                    <div class="gl-card bg-opacity-10 mt-3">
                        <p class="font-bold mb-1">📋 Resultado esperado:</p>
                        <pre class="language-html"><code>&lt;!DOCTYPE html&gt;
&lt;html lang="es"&gt;
&lt;head&gt;
    &lt;meta charset="UTF-8"&gt;
    &lt;title&gt;Mi Práctica CSS&lt;/title&gt;
    &lt;style&gt;
        body { background: #0d1117; color: white; }
        .titulo { color: #6d5dfc; font-size: 2rem; }
        .caja {
            background: rgba(255,255,255,0.08);
            padding: 20px;
            border-radius: 12px;
        }
    &lt;/style&gt;
&lt;/head&gt;
&lt;body&gt;
    &lt;h1 class="titulo"&gt;Mi Primera Página CSS&lt;/h1&gt;
    &lt;div class="caja"&gt;
        &lt;p&gt;Estoy estilizado con CSS.&lt;/p&gt;
    &lt;/div&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
                    </div>
                `,
            "testingSteps": [
                "Abre el archivo en el navegador y verifica que el fondo sea oscuro.",
                "Inspecciona el h1 con DevTools (F12) y confirma que el color viene de CSS.",
                "Intenta cambiar el color directamente en el DevTools para ver la cascada en acción."
            ],
            "deliverables": [
                "Boilerplate Estilizado (Archivo HTML con vinculación correcta a CSS externo)",
                "Página de Presentación (Uso de selectores de etiqueta, clase e ID con propósitos distintos)"
            ],
            "quiz": [
                {
                    "question": "¿Cuál es la forma RECOMENDADA de enlazar CSS a HTML en un proyecto real?",
                    "options": [
                        "Escribir CSS directamente en el atributo style=\"\" de cada elemento",
                        "Usando &lt;link rel=\"stylesheet\" href=\"styles.css\"&gt; en el &lt;head&gt; para un archivo CSS externo",
                        "Escribir todo el CSS dentro de una etiqueta &lt;script&gt;"
                    ],
                    "correct": 1,
                    "explanation": "El archivo CSS externo es el estándar profesional porque: 1) Separa responsabilidades (HTML = estructura, CSS = presentación), 2) Un archivo controla miles de páginas, 3) El navegador lo cachea para mayor velocidad, 4) Es fácil de mantener y colaborar en equipo."
                },
                {
                    "question": "En una regla CSS como '.boton { color: white; }', ¿cuál es el selector?",
                    "options": [
                        "color: white",
                        ".boton",
                        "{ color: white; }"
                    ],
                    "correct": 1,
                    "explanation": "El selector es '.boton' — identifica a qué elementos HTML se aplican los estilos. Cualquier elemento con class='boton' recibirá color blanco. La propiedad es 'color', el valor es 'white' y el punto y coma cierra la declaración."
                },
                {
                    "question": "Si dos reglas CSS afectan el mismo elemento y tienen la misma especificidad, ¿cuál gana?",
                    "options": [
                        "La primera que aparece en el código",
                        "La última que aparece en el código",
                        "Ninguna, hay un error de CSS"
                    ],
                    "correct": 1,
                    "explanation": "La cascada de CSS da prioridad a la regla que aparece DESPUÉS en el código cuando tienen igual especificidad. Esto es el principio de 'orden de sourcecode': la última declaración sobreescribe a las anteriores."
                }
            ]
        },
        {
            "id": "css_selectors_expert",
            "shortTitle": "🎯 Selectores y Especificidad",
            "title": "Arquitectura de Selectores y el Algoritmo de Cascada",
            "content": `
                <div class="gl-card spotlight-target">
                    <div class="quote-icon">🎯</div>
                    <div class="quote-text">"CSS no solo es aplicar estilos, es decidir <em>a qué</em> aplicarlos con precisión quirúrgica."</div>
                </div>
                <div class="gl-card mt-3">
                    <h3>🧬 Jerarquía de Selectores (Especificidad)</h3>
                    <p>Cuando dos reglas chocan, el navegador usa un sistema de puntos:</p>
                    <ul>
                        <li><strong>Etiqueta (h1, p):</strong> 1 punto.</li>
                        <li><strong>Clase (.btn, .card):</strong> 10 puntos.</li>
                        <li><strong>ID (#header):</strong> 100 puntos.</li>
                        <li><strong>Estilo en línea:</strong> 1000 puntos.</li>
                    </ul>
                    <pre class="language-css"><code>/* Combinadores Expertos */
.card > h2 { color: blue; }    /* Hijo directo */
.card h2 { color: red; }       /* Cualquier descendiente */
.btn + .btn { margin-left: 10px; } /* Hermano adyacente */
.input:focus-within { border-color: var(--accent); }</code></pre>
                    <div class="gl-card border-warning mt-3">
                        <p><strong>🚨 Evita !important:</strong> Es la "bomba nuclear" de CSS. Rompe la cascada y dificulta el mantenimiento.</p>
                    </div>
                </div>

                <div class="gl-card mt-3">
                    <h3>📋 Tabla de Referencia Rápida: Selector ↔ HTML</h3>
                    <p>Esta tabla te muestra qué selector CSS corresponde a qué estructura HTML:</p>
                    <pre class="language-html"><code>&lt;!-- Este es el HTML de referencia para todos los ejemplos --&gt;
&lt;section id="mi-seccion"&gt;
    &lt;h2 class="subtitulo"&gt;Título de Sección&lt;/h2&gt;
    &lt;p&gt;Primer párrafo.&lt;/p&gt;
    &lt;p class="destacado"&gt;Párrafo destacado.&lt;/p&gt;
    &lt;ul&gt;
        &lt;li&gt;Item uno&lt;/li&gt;
        &lt;li&gt;Item dos&lt;/li&gt;
        &lt;li&gt;Item tres&lt;/li&gt;
    &lt;/ul&gt;
&lt;/section&gt;</code></pre>
                    <pre class="language-css"><code>/* ① Selector de ETIQUETA — selecciona por nombre de tag */
p { color: white; }          /* ← Aplica a AMBOS los &lt;p&gt; del HTML */

/* ② Selector de CLASE — selecciona por class="" */
.destacado { color: gold; }  /* ← Solo al &lt;p class="destacado"&gt; */
.subtitulo { font-size: 1.5rem; }  /* ← Solo al &lt;h2 class="subtitulo"&gt; */

/* ③ Selector de ID — selecciona por id="" (único en la página) */
#mi-seccion { padding: 20px; }  /* ← Solo al &lt;section id="mi-seccion"&gt; */

/* ④ Selector DESCENDIENTE — un elemento dentro de otro */
section p { margin: 8px 0; }    /* ← Ambos &lt;p&gt; DENTRO de &lt;section&gt; */

/* ⑤ Selector HIJO DIRECTO — solo el primer nivel */
section > h2 { border-bottom: 1px solid; }  /* ← Solo &lt;h2&gt; hijo directo de &lt;section&gt; */

/* ⑥ Selector MÚLTIPLE — aplica el mismo estilo a varios */
h2, p, li { font-family: Inter, sans-serif; }  /* ← A todos a la vez */

/* ⑦ Selector UNIVERSAL — aplica a ABSOLUTAMENTE TODOS */
* { box-sizing: border-box; }   /* ← El reset universal clásico */</code></pre>
                </div>

                <div class="gl-card mt-3">
                    <h3>🔧 Pseudo-clases y Pseudo-elementos</h3>
                    <pre class="language-css"><code>/* Pseudo-clases: estado del elemento */
a:hover { color: var(--accent); }       /* Al pasar el mouse */
input:focus { outline: 2px solid blue; } /* Al enfocar */
li:first-child { font-weight: bold; }   /* Primer hijo */
li:nth-child(2n) { opacity: 0.8; }      /* Pares */

/* Pseudo-elementos: partes del elemento */
p::first-line { font-size: 1.2em; }     /* Primera línea */
.btn::after { content: ' →'; }          /* Contenido decorativo */
.card::before { content: ''; background: gradient; }</code></pre>
                </div>
            `,
            "guidedExercise": `
                    <h4>Ejercicio: El Duelo de Estilos</h4>
                    <ol>
                        <li>Crea una lista <code>&lt;ul&gt;</code> con 3 <code>&lt;li&gt;</code>.</li>
                        <li>Usa el selector <code>li:first-child</code> para poner el primer elemento en color <strong>gold</strong>.</li>
                        <li>Dale a todos los <code>li</code> una clase <code>.item</code> y ponlos en <strong>white</strong>.</li>
                        <li>Observa cómo el pseudo-selector gana por especificidad.</li>
                    </ol>
                    <div class="gl-card bg-opacity-10 mt-3">
                        <p class="font-bold mb-1">📋 Resultado esperado:</p>
                        <pre class="language-css"><code>li:first-child { color: gold; }
.item { color: white; }</code></pre>
                        <p class="text-sm">El primer ítem será dorado, los demás blancos.</p>
                    </div>
                `,
            "testingSteps": [
                "Abre DevTools y verifica qué regla está ganando en el panel 'Computed'.",
                "Verifica que el selector de clase le gane al de etiqueta."
            ],
            "didacticGame": {
                "type": "sorting",
                "title": "El Duelo de Especificidad",
                "pairs": [
                    { "selector": "#id-unico", "points": 100 },
                    { "selector": ".clase-pro", "points": 10 },
                    { "selector": "div", "points": 1 }
                ]
            },
            "deliverables": [
                "Estructura de Selectores (Documento analizando la especificidad calculada de al menos 5 reglas)",
                "Diseño Granular (Uso de combinadores hijo directo y descendiente para control total del layout)"
            ],
            "quiz": [
                {
                    "question": "¿Qué selector tiene más peso o especificidad?",
                    "options": ["p", ".texto-azul", "#titulo-principal"],
                    "correct": 2,
                    "explanation": "La jerarquía es: etiquetas (1pt) < clases (10pt) < IDs (100pt) < estilos en línea (1000pt). El selector #titulo-principal gana con 100 puntos."
                },
                {
                    "question": "¿Qué hace el selector '.card > h2' a diferencia de '.card h2'?",
                    "options": [
                        "Son idénticos, solo es cuestión de estilo de escritura",
                        "'>' selecciona solo hijos directos; sin '>' selecciona cualquier descendiente, sin importar la profundidad",
                        "'>' es más lento en rendimiento"
                    ],
                    "correct": 1,
                    "explanation": "El combinador '>' es el operador de hijo directo. '.card > h2' selecciona solo h2 que son hijos inmediatos de .card. '.card h2' selecciona cualquier h2 dentro de .card sin importar cuántos niveles de profundidad."
                }
            ]
        },
        {
            "id": "css_box_model",
            "shortTitle": "📦 Box Model & GlassLearn",
            "title": "Modelo de Caja y el ADN del Vidrio",
            "content": `
                <div class="gl-card spotlight-target">
                    <div class="quote-icon">📦</div>
                    <div class="quote-text">"El Box Model es la esencia física de toda interfaz. En GlassLearn, lo llevamos al siguiente nivel."</div>
                </div>
                <div class="gl-card mt-3">
                    <h3>📦 El Box Model: Todo elemento HTML es una Caja</h3>
                    <p>En CSS, <strong>absolutamente todo elemento HTML</strong> — un <code>&lt;div&gt;</code>, un <code>&lt;p&gt;</code>, una imagen, un botón — es tratado como una caja rectangular compuesta por 4 capas concéntricas:</p>
                    <pre class="language-css"><code>/*
┌─────────────────────────────────────────┐  ← MARGIN (espacio EXTERIOR)
│   ┌───────────────────────────────────┐  │     Separa el elemento de sus vecinos.
│   │ BORDER (borde visible del elemento)│  │     Totalmente transparente, no tiene color.
│   │  ┌─────────────────────────────┐  │  │
│   │  │ PADDING (espacio INTERIOR)  │  │  │     Espacio entre el borde y el contenido.
│   │  │  ┌───────────────────────┐  │  │  │     Hereda el color de fondo del elemento.
│   │  │  │      CONTENT          │  │  │  │
│   │  │  │   (texto, imágenes)   │  │  │  │     El contenido real del elemento HTML.
│   │  │  └───────────────────────┘  │  │  │
│   │  └─────────────────────────────┘  │  │
│   └───────────────────────────────────┘  │
└─────────────────────────────────────────┘
*/

/* Ejemplo con el HTML: &lt;article class="post"&gt;Texto&lt;/article&gt; */
.post {
    width: 400px;       /* Ancho del CONTENT */
    padding: 20px;      /* Espacio interno entre borde y texto */
    border: 2px solid rgba(109,93,252,0.5);  /* Línea visible */
    margin: 16px auto;  /* 16px arriba/abajo + auto para centrar */
    background: rgba(255,255,255,0.08); /* El padding hereda este color */
}</code></pre>
                    <div class="gl-card border-accent mt-2">
                        <p>🔍 <strong>Inspecciónalo en DevTools:</strong> Abre DevTools (F12), selecciona cualquier elemento HTML, ve a la pestaña "Computed" y verás el diagrama del Box Model con los valores exactos de cada capa en tiempo real.</p>
                    </div>
                </div>
                <div class="gl-card mt-3">
                    <h3>📐 Box-Sizing: Border-Box</h3>
                    <p>Por defecto, el padding y el border aumentan el tamaño de la caja. <code>border-box</code> mantiene el tamaño exacto que definas.</p>
                    <pre class="language-css"><code>/* Reset global recomendado */
* { box-sizing: border-box; }

.glass-card {
    width: 300px;
    padding: 20px;
    border: 1px solid rgba(255,255,255,0.1);
    /* Con border-box: sigue midiendo 300px exactos */
    /* Sin border-box: mediaría 300px + 40px padding + 2px border */
}</code></pre>
                </div>
                <div class="gl-card mt-3">
                    <h3>💎 DNA GlassLearn: Variables CSS y Blur</h3>
                    <p>El secreto del Glassmorphism no es una propiedad, es una combinación:</p>
                    <pre class="language-css"><code>:root {
    --glass-bg: rgba(255, 255, 255, 0.05);
    --glass-border: rgba(255, 255, 255, 0.1);
    --glass-blur: 16px;
    --accent-primary: #6d5dfc;
}

.card-premium {
    background: var(--glass-bg);
    backdrop-filter: blur(var(--glass-blur));
    -webkit-backdrop-filter: blur(var(--glass-blur)); /* Safari */
    border: 1px solid var(--glass-border);
    border-radius: 12px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
}</code></pre>
                </div>
                <div class="gl-card border-accent mt-3">
                    <h4>🎨 Variables CSS vs Preprocesadores</h4>
                    <p>Las variables CSS nativas (<code>--nombre</code>) son reactivas: si cambias el valor en <code>:root</code>, todos los elementos que la usan se actualizan automáticamente. Esto permite temas (dark/light mode) con una sola línea.</p>
                </div>
            `,
            "guidedExercise": `
                    <h4>Ejercicio: Tu Primera Glass Card</h4>
                    <ol>
                        <li>En tu <code>:root</code>, define la variable <code>--card-color: rgba(255,255,255,0.1);</code>.</li>
                        <li>Crea un <code>div</code> con la clase <code>.glass-card</code> sobre un fondo de color.</li>
                        <li>Aplica <code>background: var(--card-color);</code> y <code>backdrop-filter: blur(16px);</code>.</li>
                        <li>Agrega <code>border: 1px solid rgba(255,255,255,0.2);</code> y <code>border-radius: 16px;</code>.</li>
                    </ol>
                    <div class="gl-card bg-opacity-10 mt-3">
                        <p class="font-bold mb-1">📋 Resultado esperado:</p>
                        <pre class="language-css"><code>:root { --card-color: rgba(255,255,255,0.1); }

.glass-card {
    background: var(--card-color);
    backdrop-filter: blur(16px);
    border: 1px solid rgba(255,255,255,0.2);
    border-radius: 16px;
    padding: 24px;
}</code></pre>
                    </div>
                `,
            "deliverables": [
                "Componente Glass Card (Interfaz premium usando backdrop-filter y transparencia controlada)",
                "Sistema de Tokens (Uso de variables CSS para definir colores y desenfoques reutilizables)"
            ],
            "quiz": [
                {
                    "question": "¿Qué diferencia hace 'box-sizing: border-box' en el cálculo del ancho?",
                    "options": [
                        "No cambia nada, es meramente decorativo",
                        "El padding y el border SE INCLUYEN dentro del width declarado, manteniendo el tamaño exacto",
                        "Elimina el padding automáticamente"
                    ],
                    "correct": 1,
                    "explanation": "Con border-box: si dices width: 300px, el elemento medirá exactamente 300px incluyendo el padding y el border. Sin él (content-box), el ancho real = width + padding + border, generando layouts descontrolados."
                },
                {
                    "question": "¿Qué propiedad CSS crea el efecto de desenfoque detrás de un elemento para el Glassmorphism?",
                    "options": [
                        "filter: blur()",
                        "opacity: 0.5",
                        "backdrop-filter: blur()"
                    ],
                    "correct": 2,
                    "explanation": "backdrop-filter aplica efectos al área DETRÁS del elemento (el fondo que hay bajo él). filter: blur() desenfoca el elemento mismo, incluyendo su contenido, lo cual es diferente."
                }
            ]
        },
        {
            "id": "css_flex_grid_expert",
            "shortTitle": "📐 Flexbox vs Grid Master",
            "title": "Maquetación Moderna: El Arte del Layout",
            "content": `
                <div class="gl-card spotlight-target">
                    <div class="quote-icon">🏗️</div>
                    <div class="quote-text">"No elijas entre Flexbox y Grid; usa ambos para dominar el espacio bidimensional."</div>
                </div>
                <div class="gl-card mt-3">
                    <h3>↔️ Flexbox: El Rey del Eje Único</h3>
                    <p>Ideal para componentes lineales: navbars, botones en fila, tarjetas una dimensión.</p>
                    <pre class="language-css"><code>.navbar {
    display: flex;
    justify-content: space-between; /* Eje principal (horizontal) */
    align-items: center;            /* Eje cruzado (vertical) */
    gap: 1.5rem;
}

/* Truco pro: centrar completamente */
.centered-box {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
}

/* flex-wrap: permite que los items salten de línea */
.tag-cloud {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}</code></pre>
                    <h4 style="margin-top:14px;">📌 El HTML que necesita Flexbox:</h4>
                    <pre class="language-html"><code>&lt;!-- REGLA DE ORO: display:flex va en el CONTENEDOR, no en los hijos --&gt;
&lt;nav class="navbar"&gt;                    &lt;!-- ← El contenedor flex --&gt;
    &lt;a href="#" class="logo"&gt;MiSitio&lt;/a&gt;  &lt;!-- ← Flex item 1 --&gt;
    &lt;ul class="nav-links"&gt;                &lt;!-- ← Flex item 2 --&gt;
        &lt;li&gt;&lt;a href="#"&gt;Inicio&lt;/a&gt;&lt;/li&gt;
        &lt;li&gt;&lt;a href="#"&gt;Sobre mí&lt;/a&gt;&lt;/li&gt;
    &lt;/ul&gt;
    &lt;button class="btn-cta"&gt;Contacto&lt;/button&gt;  &lt;!-- ← Flex item 3 --&gt;
&lt;/nav&gt;

&lt;!-- Con display:flex en .navbar, los 3 hijos directos se alinean en fila --&gt;</code></pre>
                </div>
                <div class="gl-card mt-3">
                    <h3>🏁 CSS Grid: El Arquitecto Bidimensional</h3>
                    <p>Ideal para layouts de página, dashboards, galerías. A diferencia de Flexbox (1 eje), Grid controla <strong>filas Y columnas</strong> simultáneamente.</p>
                    <h4 style="margin-top:12px;">📌 El HTML que necesita Grid:</h4>
                    <pre class="language-html"><code>&lt;!-- Grid también va en el CONTENEDOR. Los hijos se llaman "grid items" --&gt;
&lt;div class="dashboard"&gt;
    &lt;aside class="sidebar"&gt;Navegación&lt;/aside&gt;
    &lt;header class="header"&gt;Barra superior&lt;/header&gt;
    &lt;main class="main"&gt;Contenido principal&lt;/main&gt;
    &lt;footer class="footer"&gt;Pie de página&lt;/footer&gt;
&lt;/div&gt;</code></pre>
                    <pre class="language-css"><code>/* Grid auto-adaptable: sin media queries */
.card-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 20px;
}

/* Layout de Dashboard clásico */
.dashboard {
    display: grid;
    grid-template-columns: 250px 1fr;
    grid-template-rows: auto 1fr auto;
    grid-template-areas:
        "sidebar header"
        "sidebar main"
        "sidebar footer";
    height: 100vh;
}

/* Cada hijo se asigna a su área por nombre */
.sidebar { grid-area: sidebar; }
.main-content { grid-area: main; }</code></pre>
                </div>
                <div class="gl-card border-accent mt-3">
                    <h4>📊 ¿Cuándo usar cada uno?</h4>
                    <ul>
                        <li><strong>Flexbox:</strong> Cuando el layout es en <em>una sola dirección</em> (fila O columna).</li>
                        <li><strong>Grid:</strong> Cuando el layout es en <em>dos dimensiones</em> (filas Y columnas simultáneamente).</li>
                    </ul>
                </div>
            `,
            "guidedExercise": `
                    <h4>Ejercicio: Grid Auto-adaptable</h4>
                    <ol>
                        <li>Crea un contenedor con la clase <code>.grid-container</code>.</li>
                        <li>Usa <code>display: grid;</code>.</li>
                        <li>Usa <code>grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));</code>.</li>
                        <li>Agrega 4 divs dentro y observa cómo se acomodan al estirar la ventana.</li>
                    </ol>
                    <div class="gl-card bg-opacity-10 mt-3">
                        <p class="font-bold mb-1">📋 Resultado esperado:</p>
                        <p class="text-sm">Las tarjetas saltarán de fila automáticamente sin necesidad de @media queries.</p>
                        <pre class="language-css"><code>.grid-container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 20px;
    padding: 20px;
}</code></pre>
                    </div>
                `,
            "deliverables": [
                "Dashboard Auto-adaptable (Layout fluido usando Grid repeat/minmax sin media queries)",
                "Componente de Navegación (Uso de Flexbox para alineación perfecta de elementos internos)"
            ],
            "quiz": [
                {
                    "question": "¿Qué valor de justify-content en Flexbox deja el máximo espacio entre los elementos?",
                    "options": ["space-around", "space-between", "center"],
                    "correct": 1,
                    "explanation": "space-between coloca espacio máximo entre los items pero no en los extremos. space-around distribuye espacio alrededor de cada item (incluso en bordes). space-evenly distribuye espacio idéntico en todos lados."
                },
                {
                    "question": "¿Qué hace 'repeat(auto-fit, minmax(200px, 1fr))' en CSS Grid?",
                    "options": [
                        "Crea exactamente 3 columnas de 200px",
                        "Crea columnas que se adaptan automáticamente: mínimo 200px, máximo 1fr del espacio disponible",
                        "Solo funciona en Internet Explorer"
                    ],
                    "correct": 1,
                    "explanation": "auto-fit calcula cuántas columnas caben. minmax(200px, 1fr) define que cada columna tiene mínimo 200px y máximo 1 fracción del espacio. El resultado: columnas que se reorganizan solas sin media queries."
                }
            ]
        },
        {
            "id": "css_animations",
            "shortTitle": "✨ Animaciones y Transiciones",
            "title": "CSS Animations: Micro-interacciones que Enamoran",
            "content": `
                <div class="gl-card spotlight-target">
                    <div class="quote-icon">✨</div>
                    <div class="quote-text">"Las animaciones no son decoración — son comunicación. Le dicen al usuario qué pasó y qué puede pasar."</div>
                </div>

                <h2>1. Transiciones (transition)</h2>
                <p>Las transiciones son la forma más sencilla de animar cambios entre dos estados:</p>
                <pre class="language-css"><code>/* Sintaxis: transition: propiedad duración curva retardo */
.btn-glass {
    background: rgba(255,255,255,0.1);
    transform: translateY(0);
    transition: all 0.3s ease;        /* Anima todo */
}

.btn-glass:hover {
    background: rgba(109, 93, 252, 0.3);
    transform: translateY(-4px);      /* Efecto de elevación */
    box-shadow: 0 12px 40px rgba(109,93,252,0.4);
}

/* Curvas de timing más usadas */
/* ease: lento-rápido-lento (natural) */
/* ease-in-out: gradual entrada y salida */
/* linear: velocidad constante */
/* cubic-bezier(x1,y1,x2,y2): personalizada */</code></pre>

                <h2>2. Animaciones con @keyframes</h2>
                <p>Para movimientos complejos o continuos que no dependen de interacción del usuario:</p>
                <pre class="language-css"><code>/* Definir la animación */
@keyframes float {
    0%   { transform: translateY(0px); }
    50%  { transform: translateY(-12px); }
    100% { transform: translateY(0px); }
}

@keyframes pulse-glow {
    0%, 100% { box-shadow: 0 0 10px rgba(109,93,252,0.2); }
    50%       { box-shadow: 0 0 30px rgba(109,93,252,0.8); }
}

@keyframes slide-in-right {
    from { transform: translateX(100%); opacity: 0; }
    to   { transform: translateX(0);    opacity: 1; }
}

/* Aplicar la animación */
.icon-float {
    animation: float 3s ease-in-out infinite;
}

.card-glow {
    animation: pulse-glow 2s ease-in-out infinite;
}

.notification {
    animation: slide-in-right 0.4s ease-out forwards;
}</code></pre>

                <h2>3. Micro-animaciones GlassLearn</h2>
                <pre class="language-css"><code>/* Aparición elegante al cargar */
@keyframes fade-up {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
}

.gl-card {
    animation: fade-up 0.5s ease-out forwards;
}

/* Escalonar las animaciones por elemento */
.gl-card:nth-child(1) { animation-delay: 0.1s; }
.gl-card:nth-child(2) { animation-delay: 0.2s; }
.gl-card:nth-child(3) { animation-delay: 0.3s; }

/* Respetar las preferencias de accesibilidad */
@media (prefers-reduced-motion: reduce) {
    * { animation-duration: 0.01ms !important; }
}</code></pre>

                <div class="gl-card border-accent mt-3">
                    <h4>⚡ Rendimiento: Anima solo estas propiedades</h4>
                    <ul>
                        <li><code>transform</code> (translate, scale, rotate) — GPU acelerado ✅</li>
                        <li><code>opacity</code> — GPU acelerado ✅</li>
                        <li><code>filter</code> — GPU acelerado ✅</li>
                        <li><code>width</code>, <code>height</code>, <code>margin</code> — Causan reflow ⚠️ Evitar en bucles</li>
                    </ul>
                </div>
            `,
            "guidedExercise": `
                    <h4>Ejercicio: Botón Glass Animado</h4>
                    <ol>
                        <li>Crea un botón con clase <code>.btn-animated</code>.</li>
                        <li>En estado normal: fondo <code>rgba(109,93,252,0.2)</code>, borde <code>1px solid rgba(109,93,252,0.4)</code>, borderRadius: 10px.</li>
                        <li>En <code>:hover</code>: eleva el botón con <code>transform: translateY(-4px)</code> y añade brillo con box-shadow.</li>
                        <li>Añade <code>transition: all 0.3s ease;</code> para suavizar el cambio.</li>
                        <li>Crea una animación <code>@keyframes float</code> y aplícala a un icono decorativo.</li>
                    </ol>
                    <div class="gl-card bg-opacity-10 mt-3">
                        <p class="font-bold mb-1">📋 Resultado esperado:</p>
                        <pre class="language-css"><code>.btn-animated {
    background: rgba(109,93,252,0.2);
    border: 1px solid rgba(109,93,252,0.4);
    border-radius: 10px;
    padding: 12px 24px;
    transition: all 0.3s ease;
    cursor: pointer;
}

.btn-animated:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 40px rgba(109,93,252,0.5);
    background: rgba(109,93,252,0.4);
}</code></pre>
                    </div>
                `,
            "deliverables": [
                "Galería de Micro-interacciones (Conjunto de botones y cards con hover effects de alta calidad)",
                "Framework de Animación (Archivo .css con keyframes reutilizables para efectos de fade y float)"
            ],
            "quiz": [
                {
                    "question": "¿Por qué se prefiere animar 'transform' sobre 'width' o 'margin'?",
                    "options": [
                        "transform no está soportado en Firefox",
                        "transform es procesado por la GPU sin reflow del layout, lo que garantiza animaciones a 60fps",
                        "Es solo una convención estética, el rendimiento es idéntico"
                    ],
                    "correct": 1,
                    "explanation": "Propiedades como width o margin causan 'reflow': el navegador recalcula el layout completo en cada frame. Transform y opacity son composites: solo la GPU los procesa sin afectar al layout, logrando 60fps constantes."
                },
                {
                    "question": "¿Para qué sirve la regla '@media (prefers-reduced-motion: reduce)'?",
                    "options": [
                        "Para reducir el tamaño del archivo CSS",
                        "Para desactivar animaciones en usuarios que lo prefieren por motivos de accesibilidad o salud",
                        "Solo funciona en Android"
                    ],
                    "correct": 1,
                    "explanation": "Algunas personas sufren mareos, epilepsia o problemas vestibulares por animaciones excesivas. prefers-reduced-motion detecta si el usuario ha activado 'Reducir movimiento' en su sistema operativo, y permite desactivar o suavizar las animaciones para ellos."
                },
                {
                    "question": "¿Cuál es la diferencia entre 'transition' y '@keyframes'?",
                    "options": [
                        "Son exactamente lo mismo, solo cambia la sintaxis",
                        "transition anima entre dos estados (ej. hover); @keyframes crea animaciones complejas de muchos pasos que pueden ser continuas",
                        "transition es más rápido pero no funciona en Safari"
                    ],
                    "correct": 1,
                    "explanation": "transition: animación simple entre estado A y estado B (requiere un trigger como :hover). @keyframes: puedes definir múltiples puntos de animación (0%, 50%, 100%), repetición infinita, y ejecutarse sin interacción del usuario."
                }
            ],
            "initScript": (GamesEngine) => {
                GamesEngine.initContainer();
                const gameContent = document.getElementById('game-content');

                const animProps = [
                    { prop: 'transition', code: 'transition: all 0.3s ease;', desc: 'Suaviza cambios entre estados' },
                    { prop: '@keyframes', code: '@keyframes float { 0%{} 50%{transform:translateY(-10px)} 100%{} }', desc: 'Define animación de múltiples pasos' },
                    { prop: 'animation', code: 'animation: float 3s ease-in-out infinite;', desc: 'Aplica un @keyframes al elemento' },
                    { prop: 'transform', code: 'transform: translateY(-4px) scale(1.05);', desc: 'Mueve/escala sin afectar el layout' }
                ];

                let current = 0;
                const shuffled = [...animProps].sort(() => Math.random() - 0.5);

                const render = () => {
                    if (current >= shuffled.length) {
                        GamesEngine.showGameOver("🎬 CSS ANIMATOR PRO", GamesEngine.state.currentScore);
                        return;
                    }
                    const item = shuffled[current];
                    const options = animProps.filter(p => p.desc !== item.desc).sort(() => Math.random() - 0.5).slice(0, 2);
                    options.push(item);
                    const all = options.sort(() => Math.random() - 0.5);

                    gameContent.innerHTML = `
                        <div class="glass-panel p-4">
                            <h4 class="mb-3">🎬 CSS Animation Quiz — ${current + 1}/${shuffled.length}</h4>
                            <div style="background:rgba(0,0,0,0.3); border-radius:8px; padding:12px; margin-bottom:20px; font-family:'Fira Code',monospace; font-size:0.9rem; color:#ffd700;">
                                ${item.code}
                            </div>
                            <p class="text-sm mb-3">¿Qué hace esta propiedad CSS?</p>
                            <div style="display:flex; flex-direction:column; gap:10px;">
                                ${all.map(opt => `
                                    <button class="glass-btn" onclick="
                                        const isCorrect = '${opt.desc.replace(/'/g, "\\'")}' === '${item.desc.replace(/'/g, "\\'")}';
                                        document.querySelectorAll('.glass-btn').forEach(b => b.disabled = true);
                                        this.style.border = isCorrect ? '2px solid #00ffcc' : '2px solid #ff4d4d';
                                        if(isCorrect) { GamesEngine.addPoints(300); GamesEngine.showFlashFeedback('#00ffcc'); }
                                        else GamesEngine.showFlashFeedback('#ff4d4d');
                                        setTimeout(() => { current++; if(typeof render==='function') render_anim_quiz(); }, 900);
                                    " style="text-align:left; padding:12px 16px;">${opt.desc}</button>
                                `).join('')}
                            </div>
                        </div>
                    `;
                };

                window.render_anim_quiz = () => { current++; if (current < shuffled.length) render(); else GamesEngine.showGameOver("🎬 CSS ANIMATOR PRO", GamesEngine.state.currentScore); };
                let current_anim_idx = 0;
                window.current = 0;
                const renderFn = render;
                window.render_anim_quiz = () => { current++; renderFn(); };

                GamesEngine.startTimer();
                render();
            }
        },
        {
            "id": "css_position",
            "shortTitle": "Posicionamiento y Z-Index",
            "title": "CSS Posicionamiento: Controla el Espacio",
            "content": `
                <div class="gl-card spotlight-target">
                    <div class="quote-icon">📍</div>
                    <div class="quote-text">"El posicionamiento CSS te da el control total: saber dónde está cada píxel en la pantalla."</div>
                </div>
                <div class="gl-card mt-3">
                    <h3>📍 Los 5 valores de position — Con HTML de referencia</h3>
                    <p>Por defecto, todos los elementos HTML siguen el <strong>flujo normal del documento</strong>: se apilan de arriba a abajo, uno tras otro. CSS <code>position</code> te permite romper ese flujo y controlar exactamente dónde va cada elemento.</p>
                    <ul>
                        <li><strong>static</strong>: Por defecto. Fluye con el documento. <code>top/left</code> no tienen efecto.</li>
                        <li><strong>relative</strong>: Se desplaza de su posición original sin afectar al resto. El espacio original se conserva.</li>
                        <li><strong>absolute</strong>: Sale del flujo. Se posiciona respecto al <em>ancestro posicionado</em> más cercano.</li>
                        <li><strong>fixed</strong>: Se ancla a la ventana del navegador. Permanece visible al hacer scroll.</li>
                        <li><strong>sticky</strong>: Fluye normalmente hasta alcanzar un umbral de scroll, luego se queda fijo.</li>
                    </ul>
                    <pre class="language-html"><code>&lt;!-- Caso de uso: Tarjeta con badge absoluto --&gt;
&lt;div class="card"&gt;                    &lt;!-- position: relative → es el "padre posicionado" --&gt;
    &lt;span class="badge"&gt;NUEVO&lt;/span&gt;  &lt;!-- position: absolute → se referencia a .card --&gt;
    &lt;h3&gt;Producto Premium&lt;/h3&gt;
    &lt;p&gt;Descripción del producto.&lt;/p&gt;
&lt;/div&gt;

&lt;!-- Caso de uso: Navbar fija al scroll --&gt;
&lt;nav class="navbar-sticky"&gt;
    &lt;a href="#"&gt;Inicio&lt;/a&gt;
    &lt;a href="#"&gt;Galería&lt;/a&gt;
&lt;/nav&gt;
&lt;main&gt;
    &lt;!-- Contenido largo que hace scroll --&gt;
&lt;/main&gt;</code></pre>
                    <pre class="language-css"><code>/* Ejemplo práctico: Navbar sticky */
nav {
    position: sticky;
    top: 0;                  /* Se pega aquí cuando el scroll llega */
    z-index: 100;
    backdrop-filter: blur(12px);
}

/* Badge indicador sobre una tarjeta */
.card { position: relative; }   /* ← Crea el contexto de posicionamiento */
.badge {
    position: absolute;
    top: -8px;               /* Sale 8px hacia arriba del borde de .card */
    right: -8px;             /* Sale 8px a la derecha del borde de .card */
    background: var(--accent);
    border-radius: 50%;
    padding: 4px 8px;
    font-size: 0.7rem;
}</code></pre>

                    <div class="gl-card border-accent mt-3">
                        <h4>🏗️ La Regla de Absolute + Relative (La más importante)</h4>
                        <p>Un elemento con <code>position: absolute</code> busca hacia arriba en el árbol HTML al <strong>primer ancestro que tenga position diferente de static</strong>. Por eso, el patrón clásico es:</p>
                        <pre class="language-css"><code>.contenedor-padre { position: relative; } /* Ancla de referencia */
.hijo-flotante    { position: absolute; top: 0; right: 0; } /* Se ubica dentro del padre */</code></pre>
                        <p style="margin-top:8px;">Si ningún ancestro tiene position, el elemento <code>absolute</code> se referencia al <code>&lt;html&gt;</code> completo (el viewport).</p>
                    </div>
                </div>
            `,
            "guidedExercise": `
                    <h4>Ejercicio: Botón de Pánico Fixed</h4>
                    <ol>
                        <li>Crea un botón con el id <code>#btn-float</code>.</li>
                        <li>Dale <code>position: fixed;</code>.</li>
                        <li>Usa <code>bottom: 20px;</code> y <code>right: 20px;</code> para anclarlo.</li>
                    </ol>
                    <div class="gl-card bg-opacity-10 mt-3">
                        <p class="font-bold mb-1">📋 Resultado esperado:</p>
                        <pre class="language-css"><code>#btn-float {
    position: fixed;
    bottom: 20px;
    right: 20px;
    z-index: 999;
}</code></pre>
                    </div>
                `,
            "deliverables": ["boton_flotante.html"],
            "quiz": [
                {
                    "question": "¿Qué propiedad determina qué elemento queda encima de otro visualmente?",
                    "options": ["depth", "z-index", "layer"],
                    "correct": 1,
                    "explanation": "z-index controla el orden de apilamiento en el eje Z (profundidad visual). Un elemento con z-index: 10 aparece encima de uno con z-index: 1. Solo funciona en elementos que tienen position diferente de 'static'."
                },
                {
                    "question": "¿Cuál es la diferencia entre 'position: fixed' y 'position: sticky'?",
                    "options": [
                        "Son idénticos",
                        "fixed se ancla a la ventana desde el inicio; sticky fluye con el scroll hasta llegar a un umbral (top/left/etc.) donde se queda fijo",
                        "sticky solo funciona en móviles"
                    ],
                    "correct": 1,
                    "explanation": "fixed: el elemento siempre está anclado a la ventana, sin importar el scroll. sticky: fluye normalmente con el documento hasta que el usuario llega a cierto punto de scroll, momento en el cual se 'pega' a su posición definida."
                }
            ]
        },
        {
            "id": "css_practice_master",
            "shortTitle": "🏆 Master Challenge: Glass Dashboard",
            "title": "Proyecto Final CSS: Dashboard Ultra-Premium",
            "content": `
                <div class="gl-card spotlight-target">
                    <div class="quote-icon">🏆</div>
                    <div class="quote-text">"Es hora de demostrar tu nivel. Construirás un Dashboard con Glassmorphism puro."</div>
                </div>
                <div class="gl-card mt-3">
                    <h3>🛠️ Requerimientos Técnicos</h3>
                    <ol>
                        <li><strong>Layout:</strong> Sidebar fija y área de contenido flexible con Grid.</li>
                        <li><strong>Glass:</strong> Mínimo 3 tarjetas con <code>backdrop-filter</code> y bordes semi-transparentes.</li>
                        <li><strong>Variables:</strong> Uso obligatorio de <code>:root</code> para colores y blur.</li>
                        <li><strong>Animaciones:</strong> Hover effects con transition en todas las tarjetas.</li>
                        <li><strong>A11Y:</strong> Contraste adecuado (+4.5:1) en los textos sobre el vidrio.</li>
                    </ol>
                </div>
            `,
            "guidedExercise": `
                    <h4>Desafío Maestro: Dashboard Glass</h4>
                    <p>Crea un layout de Dashboard profesional:</p>
                    <ol>
                        <li><strong>Sidebar:</strong> <code>position: fixed</code>, ancho 250px, altura 100vh.</li>
                        <li><strong>Main Content:</strong> <code>margin-left: 250px</code>, usa <code>display: grid</code> para las estadísticas.</li>
                        <li><strong>Estética:</strong> Aplica Glassmorphism a las tarjetas de estadísticas.</li>
                        <li><strong>Animaciones:</strong> Añade hover effects con transition.</li>
                    </ol>
                    <div class="gl-card bg-opacity-10 mt-3">
                        <p class="font-bold mb-1">📋 Ejemplo de layout:</p>
                        <pre class="language-css"><code>.dashboard {
    display: grid;
    grid-template-columns: 250px 1fr;
    height: 100vh;
}
.stat-card {
    background: rgba(255,255,255,0.05);
    backdrop-filter: blur(16px);
    transition: transform 0.3s ease;
}
.stat-card:hover {
    transform: translateY(-4px);
}</code></pre>
                    </div>
                `,
            "deliverables": [
                "dashboard_glass_final.html",
                "styles_dashboard.css"
            ],
            "projectStep": {
                "title": "🏆 Dashboard Glass CSS — Plantilla completa",
                "description": "Descarga el Dashboard Glass con todas las técnicas CSS del módulo: Grid layout, Glassmorphism, animaciones, variables CSS y posicionamiento.",
                "downloadName": "dashboard_glass_css.html",
                "code": `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>GlassDash | Dashboard Premium CSS</title>
    <style>
        :root {
            --glass-bg: rgba(255,255,255,0.05);
            --glass-border: rgba(255,255,255,0.1);
            --glass-blur: 16px;
            --accent: #6d5dfc;
            --accent-2: #00d4b4;
            --bg: #0d1117;
            --sidebar-w: 240px;
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        body {
            font-family: 'Segoe UI', system-ui, sans-serif;
            background: var(--bg);
            color: #e6edf3;
            min-height: 100vh;
            background-image: radial-gradient(ellipse at 20% 50%, rgba(109,93,252,0.15) 0%, transparent 60%),
                              radial-gradient(ellipse at 80% 20%, rgba(0,212,180,0.1) 0%, transparent 60%);
        }

        /* SIDEBAR */
        .sidebar {
            position: fixed;
            left: 0; top: 0;
            width: var(--sidebar-w);
            height: 100vh;
            background: rgba(13,17,23,0.9);
            backdrop-filter: blur(var(--glass-blur));
            border-right: 1px solid var(--glass-border);
            padding: 28px 16px;
            display: flex;
            flex-direction: column;
            gap: 8px;
            z-index: 50;
        }

        .sidebar-logo {
            font-size: 1.2rem;
            font-weight: 800;
            color: var(--accent);
            padding: 0 12px 24px;
            border-bottom: 1px solid var(--glass-border);
            margin-bottom: 8px;
        }

        .nav-item {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 12px 14px;
            border-radius: 10px;
            cursor: pointer;
            transition: all 0.25s ease;
            font-size: 0.9rem;
            border: 1px solid transparent;
        }

        .nav-item:hover, .nav-item.active {
            background: rgba(109,93,252,0.15);
            border-color: rgba(109,93,252,0.3);
        }

        /* MAIN */
        .main-content {
            margin-left: var(--sidebar-w);
            padding: 32px;
        }

        .topbar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 32px;
        }

        .topbar h1 { font-size: 1.6rem; }
        .topbar h1 span { color: var(--accent); }

        /* STAT CARDS */
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
            margin-bottom: 32px;
        }

        .stat-card {
            background: var(--glass-bg);
            backdrop-filter: blur(var(--glass-blur));
            border: 1px solid var(--glass-border);
            border-radius: 16px;
            padding: 24px;
            transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
            animation: fade-up 0.5s ease-out forwards;
        }

        .stat-card:nth-child(1) { animation-delay: 0.1s; }
        .stat-card:nth-child(2) { animation-delay: 0.2s; }
        .stat-card:nth-child(3) { animation-delay: 0.3s; }
        .stat-card:nth-child(4) { animation-delay: 0.4s; }

        @keyframes fade-up {
            from { opacity: 0; transform: translateY(20px); }
            to   { opacity: 1; transform: translateY(0); }
        }

        .stat-card:hover {
            transform: translateY(-6px);
            border-color: var(--accent);
            box-shadow: 0 16px 40px rgba(109,93,252,0.2);
        }

        .stat-icon { font-size: 2rem; margin-bottom: 12px; }
        .stat-value { font-size: 2rem; font-weight: 800; }
        .stat-label { font-size: 0.8rem; opacity: 0.6; margin-top: 4px; }
        .stat-change { font-size: 0.75rem; color: var(--accent-2); margin-top: 8px; }

        /* CONTENT GRID */
        .content-grid {
            display: grid;
            grid-template-columns: 2fr 1fr;
            gap: 20px;
        }

        .glass-panel {
            background: var(--glass-bg);
            backdrop-filter: blur(var(--glass-blur));
            border: 1px solid var(--glass-border);
            border-radius: 16px;
            padding: 24px;
        }

        .glass-panel h3 { font-size: 1rem; margin-bottom: 16px; opacity: 0.9; }

        /* PROGRESS BARS */
        .progress-item { margin-bottom: 14px; }
        .progress-label { display: flex; justify-content: space-between; font-size: 0.8rem; margin-bottom: 6px; }
        .progress-bar { height: 6px; background: rgba(255,255,255,0.05); border-radius: 3px; overflow: hidden; }
        .progress-fill {
            height: 100%;
            border-radius: 3px;
            background: linear-gradient(90deg, var(--accent), var(--accent-2));
            transition: width 1s ease;
            animation: grow 1.5s ease-out forwards;
        }

        @keyframes grow {
            from { width: 0; }
        }

        @media (max-width: 900px) {
            .sidebar { transform: translateX(-100%); }
            .main-content { margin-left: 0; padding: 20px; }
            .content-grid { grid-template-columns: 1fr; }
        }
    </style>
</head>
<body>

    <aside class="sidebar" aria-label="Navegación principal">
        <div class="sidebar-logo">⚡ GlassDash</div>
        <div class="nav-item active">📊 Dashboard</div>
        <div class="nav-item">📚 Módulos</div>
        <div class="nav-item">🏆 Logros</div>
        <div class="nav-item">⚙️ Ajustes</div>
    </aside>

    <main class="main-content">

        <div class="topbar">
            <div>
                <h1>Mi <span>Progreso</span> Dev</h1>
                <p style="opacity:0.5; font-size:0.85rem; margin-top:4px;">Bienvenido de vuelta, aprendiz 🚀</p>
            </div>
            <div style="width:40px; height:40px; border-radius:50%; background:var(--accent); display:flex; align-items:center; justify-content:center; font-size:1.1rem;">M</div>
        </div>

        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-icon">🌐</div>
                <div class="stat-value">87%</div>
                <div class="stat-label">Módulo HTML</div>
                <div class="stat-change">↑ 12% esta semana</div>
            </div>
            <div class="stat-card">
                <div class="stat-icon">🎨</div>
                <div class="stat-value">65%</div>
                <div class="stat-label">Módulo CSS</div>
                <div class="stat-change">↑ 8% esta semana</div>
            </div>
            <div class="stat-card">
                <div class="stat-icon">⚡</div>
                <div class="stat-value">43%</div>
                <div class="stat-label">Módulo JavaScript</div>
                <div class="stat-change">↑ 15% esta semana</div>
            </div>
            <div class="stat-card">
                <div class="stat-icon">🏅</div>
                <div class="stat-value">1,240</div>
                <div class="stat-label">XP Acumulado</div>
                <div class="stat-change">+300 hoy</div>
            </div>
        </div>

        <div class="content-grid">
            <div class="glass-panel">
                <h3>📈 Progreso por Competencia</h3>
                <div class="progress-item">
                    <div class="progress-label"><span>HTML5 Semántico</span><span>87%</span></div>
                    <div class="progress-bar"><div class="progress-fill" style="width:87%"></div></div>
                </div>
                <div class="progress-item">
                    <div class="progress-label"><span>CSS Grid & Flex</span><span>72%</span></div>
                    <div class="progress-bar"><div class="progress-fill" style="width:72%"></div></div>
                </div>
                <div class="progress-item">
                    <div class="progress-label"><span>JavaScript DOM</span><span>55%</span></div>
                    <div class="progress-bar"><div class="progress-fill" style="width:55%"></div></div>
                </div>
                <div class="progress-item">
                    <div class="progress-label"><span>APIs & Fetch</span><span>30%</span></div>
                    <div class="progress-bar"><div class="progress-fill" style="width:30%"></div></div>
                </div>
            </div>
            <div class="glass-panel">
                <h3>🏆 Logros Recientes</h3>
                <div style="display:flex; flex-direction:column; gap:12px; font-size:0.85rem;">
                    <div style="display:flex; align-items:center; gap:10px;">
                        <span style="font-size:1.3rem;">🌟</span>
                        <span>Primer quiz completado</span>
                    </div>
                    <div style="display:flex; align-items:center; gap:10px;">
                        <span style="font-size:1.3rem;">🔥</span>
                        <span>Racha de 3 días</span>
                    </div>
                    <div style="display:flex; align-items:center; gap:10px;">
                        <span style="font-size:1.3rem;">💎</span>
                        <span>Glass Card creada</span>
                    </div>
                    <div style="display:flex; align-items:center; gap:10px;">
                        <span style="font-size:1.3rem;">🏅</span>
                        <span>1000 XP logrados</span>
                    </div>
                </div>
            </div>
        </div>

    </main>

</body>
</html>`
            },
            "quiz": [
                {
                    "question": "¿Cuál es el valor recomendado de 'backdrop-filter: blur()' para un efecto Glassmorphism equilibrado?",
                    "options": [
                        "2px (Sutil, apenas visible)",
                        "16px (Estándar GlassLearn — equilibrio perfecto)",
                        "100px (Extra opaco, oscurece el fondo)"
                    ],
                    "correct": 1,
                    "explanation": "16px proporciona el desenfoque ideal para separar el contenido del fondo sin perder legibilidad ni oscurecer demasiado. Valores menores de 8px no se perciben; mayores de 30px hacen el efecto demasiado opaco."
                }
            ]
        },
        {
            "id": "css_glass_typer",
            "shortTitle": "🎮 Glass-Typer",
            "title": "🎮 RETO GEN Z: Glass-Typer (Speed Edition)",
            "content": `
                <p class="mb-4">Escribe las propiedades CSS lo más rápido posible para evitar que el componente se vuelva opaco. ¡La precisión cuenta!</p>
                <div id="glasstyper-game-container"></div>
            `,
            "deliverables": ["glass_component_master.css"],
            "initScript": (GamesEngine) => {
                const cssLevels = [
                    { target: 'backdrop-filter: blur(16px);' },
                    { target: 'background: rgba(255, 255, 255, 0.1);' },
                    { target: 'border: 1px solid rgba(255, 255, 255, 0.2);' },
                    { target: 'box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);' }
                ];

                GamesEngine.initContainer();
                const gameContent = document.getElementById('game-content');
                
                let currentLevel = 0;

                function renderLevel() {
                    const level = cssLevels[currentLevel];
                    gameContent.innerHTML = `
                        <style>
                            .glass-preview-env {
                                height: 160px;
                                display: flex;
                                align-items: center;
                                justify-content: center;
                                background: linear-gradient(45deg, #12c2e9, #c471ed, #f64f59);
                                border-radius: 12px;
                                margin-bottom: 20px;
                                position: relative;
                                overflow: hidden;
                            }
                            #glass-card-viz {
                                width: 180px;
                                height: 100px;
                                transition: all 0.4s ease;
                                display: flex;
                                align-items: center;
                                justify-content: center;
                                font-weight: bold;
                                color: white;
                                font-size: 0.8rem;
                            }
                            .typer-control {
                                background: rgba(0,0,0,0.2);
                                border-radius: 10px;
                                padding: 15px;
                                border: 1px solid rgba(255,255,255,0.05);
                            }
                        </style>
                        <div class="glass-panel p-4 text-center">
                            <h4 class="mb-3">🧊 Glassmorphism Master v2.0</h4>
                            <div class="glass-preview-env">
                                <div id="glass-card-viz">TARGET UI</div>
                            </div>
                            <div class="typer-control">
                                <p class="text-xs opacity-70 mb-2">ESCRIBE ESTA PROPIEDAD:</p>
                                <div class="code-font mb-3" style="color: #ffde59; font-size: 1rem;">${level.target}</div>
                                <input type="text" id="master-typer-input" autocomplete="off" autofocus
                                    style="width:100%; background:transparent; border:none; border-bottom:2px solid var(--accent-primary); color:white; font-family:monospace; font-size:1rem; outline:none; text-align:center;">
                            </div>
                            <div class="mt-3 text-xs opacity-50">Componente ${currentLevel + 1} de ${cssLevels.length}</div>
                        </div>
                    `;

                    const input = document.getElementById('master-typer-input');
                    const viz = document.getElementById('glass-card-viz');

                    input.focus();
                    input.addEventListener('input', (e) => {
                        const val = e.target.value;
                        
                        if (val.includes(':')) {
                            const [p, v] = val.split(':');
                            if (p && v) {
                                try { viz.style[p.trim()] = v.replace(';', '').trim(); } catch(e) {}
                            }
                        }

                        if (val === level.target) {
                            GamesEngine.addPoints(400);
                            currentLevel++;
                            if (currentLevel < cssLevels.length) {
                                renderLevel();
                            } else {
                                GamesEngine.stopTimer();
                                GamesEngine.showGameOver("💎 ALQUIMISTA DEL VIDRIO", GamesEngine.state.currentScore);
                            }
                        } else if (!level.target.startsWith(val)) {
                            input.style.color = '#ff4d4d';
                        } else {
                            input.style.color = 'white';
                        }
                    });
                }

                renderLevel();
                GamesEngine.startTimer();
            }
        }
    ]
};

export default mdulo2estticaglasslearncssModule;
