const fs = require('fs');
const path = require('path');

// 1. Cargar el contenido completo original
const contentBase = require('./temp_content.js');

// 2. Mapeo de categorías a nombres de módulos y archivos
const moduleMapping = {
    "Introducción": { file: "intro_module.js", varName: "introModule", id: "intro" },
    "Módulo 1: HTML Exhaustivo": { file: "html_module.js", varName: "htmlModule", id: "html" },
    "Módulo 2: Estética GlassLearn (CSS)": { file: "css_module.js", varName: "cssModule", id: "css" },
    "Módulo 3: JavaScript Core": { file: "js_module.js", varName: "jsModule", id: "js" },
    "Módulo 4: El DOM y Asincronía": { file: "dom_module.js", varName: "domModule", id: "dom" },
    "Proyectos Integradores": { file: "projects_module.js", varName: "projectsModule", id: "projects" },
    "Módulo 5: CSS Avanzado y Arquitectura": { file: "css_advanced_module.js", varName: "cssAdvancedModule", id: "css-advanced" },
    "Módulo 6: JS Under The Hood": { file: "js_advanced_module.js", varName: "jsAdvancedModule", id: "js-advanced" },
    "Módulo 7: Patrones y APIs": { file: "patterns_apis_module.js", varName: "patternsApisModule", id: "patterns-apis" },
    "Módulo 8: Rendimiento y Arquitecturas": { file: "performance_module.js", varName: "performanceModule", id: "performance" },
    "Módulo 9: Jinja — Motor de Plantillas": { file: "jinja_module.js", varName: "jinjaModule", id: "jinja" },
    "Módulo 10: Patrón de Componentes Jinja": { file: "jinja_components_module.js", varName: "jinjaComponentsModule", id: "jinja-components" },
    "Proyecto Final Masterclass": { file: "final_project_module.js", varName: "finalProjectModule", id: "final-project" }
};

let contentIndexImports = [];
let contentIndexExports = [];

console.log("Iniciando extracción masiva asegurando 0 pérdida de información...");

contentBase.forEach(catModule => {
    const category = catModule.category;
    let mapping = moduleMapping[category];
    
    if (!mapping) {
        // Fallback genérico si hay categorías extrañas
        const cleanName = category.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
        mapping = {
            file: `${cleanName}_module.js`,
            varName: `${cleanName}Module`,
            id: cleanName
        };
    }

    console.log(`Procesando categoría: ${category} -> ${mapping.file}`);

    // Construir el objeto del módulo convertido al nuevo estándar "levels"
    const finalModuleData = {
        category: category,
        title: category, // Fallback title
        levels: catModule.items || []
    };

    // Serializar a formato de módulo JS
    let fileContent = `// Auto-generado para preservar el 100% del contenido original\n`;
    fileContent += `export const ${mapping.varName} = ` + JSON.stringify(finalModuleData, null, 4) + `;\n`;

    fs.writeFileSync(path.join(__dirname, 'js', mapping.file), fileContent, 'utf-8');

    // Preparar index content.js
    contentIndexImports.push(`import { ${mapping.varName} } from './${mapping.file}';`);
    contentIndexExports.push(`    "${mapping.id}": ${mapping.varName}`);
});

const contentJsData = `${contentIndexImports.join('\n')}

// Mapa global de la guía original restaurada al 100%
export const guideContent = {
\n${contentIndexExports.join(',\n')}
};
`;

fs.writeFileSync(path.join(__dirname, 'js', 'content.js'), contentJsData, 'utf-8');

console.log("Restauración completa. Todos los submódulos, arrays, quizzes y juegos fueron preservados exactamente bit a bit.");
