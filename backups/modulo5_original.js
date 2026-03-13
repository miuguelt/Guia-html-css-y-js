// Backup de mdulo5cssavanzadoyarquitectura_module.js original
const modulo5 = {
    title: "Módulo 5: CSS Avanzado y Arquitectura",
    description: "Domina layouts complejos, variables y metodologías profesionales de CSS.",
    theory: `
        <h3>Flexbox Avanzado</h3>
        <p>Alineación dinámica y distribución de espacio.</p>
        <h3>CSS Grid Layout</h3>
        <p>Grillas bidimensionales para estructuras complejas.</p>
        <h3>Custom Properties (Variables)</h3>
        <p>Sistemas de diseño dinámicos y mantenibles.</p>
        <h3>Metodología BEM</h3>
        <p>Estructura de clases escalables: Block__Element--Modifier.</p>
    `,
    levels: [
        {
            level: 1,
            title: "Flexbox Master",
            description: "Crea una barra de navegación responsive usando Flexbox.",
            task: "Alinea los elementos del menú al centro y distribuye el espacio sobrante.",
            initialCode: "<nav class='nav'>\n  <div class='logo'>Logo</div>\n  <ul class='links'>\n    <li>Inicio</li>\n    <li>Servicios</li>\n    <li>Contacto</li>\n  </ul>\n</nav>",
            solution: ".nav { display: flex; justify-content: space-between; align-items: center; } .links { display: flex; list-style: none; gap: 20px; }",
            check: (code) => code.includes('display: flex') && code.includes('justify-content: space-between')
        },
        {
            level: 2,
            title: "Grid Power",
            description: "Diseña un layout de galería de imágenes con CSS Grid.",
            task: "Crea una grilla de 3 columnas con un espacio de 10px entre ellas.",
            initialCode: "<div class='gallery'>\n  <div class='item'>1</div>\n  <div class='item'>2</div>\n  <div class='item'>3</div>\n  <div class='item'>4</div>\n</div>",
            solution: ".gallery { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }",
            check: (code) => code.includes('display: grid') && code.includes('grid-template-columns')
        },
        {
            level: 3,
            title: "Variables y UX",
            description: "Implementa un sistema de colores usando variables CSS.",
            task: "Define --primary-color y úsalo en el fondo del botón.",
            initialCode: "<style>\n  :root { \n    /* Define variable aquí */\n  }\n  button {\n    /* Usa variable aquí */\n  }\n</style>\n<button>Click me</button>",
            solution: ":root { --primary-color: #3498db; } button { background-color: var(--primary-color); }",
            check: (code) => code.includes('--primary-color') && code.includes('var(--primary-color)')
        }
    ]
};

export default modulo5;
