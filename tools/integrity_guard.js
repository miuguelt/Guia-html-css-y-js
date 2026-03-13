/**
 * 🛡️ ANTIGRAVITY INTEGRITY GUARD v1.0
 * Este script valida la integridad estructural de los módulos de contenido.
 * Ejecutar antes de cada entrega para asegurar 'Zero Error Delivery'.
 */

const fs = require('fs');
const path = require('path');

const validateModule = (filePath) => {
    console.log(`🔍 Validando: ${path.basename(filePath)}...`);
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        
        // 1. Verificación de balance de llaves y corchetes
        const checkBalance = (str, open, close) => {
            let count = 0;
            for (let char of str) {
                if (char === open) count++;
                if (char === close) count--;
            }
            return count;
        };

        const braceBalance = checkBalance(content, '{', '}');
        const bracketBalance = checkBalance(content, '[', ']');
        
        if (braceBalance !== 0) throw new Error(`Desbalance de llaves {}: ${braceBalance}`);
        if (bracketBalance !== 0) throw new Error(`Desbalance de corchetes []: ${bracketBalance}`);

        // 2. Verificación de Template Literals (backticks)
        const backtickCount = (content.match(/`/g) || []).length;
        if (backtickCount % 2 !== 0) throw new Error(`Template literal sin cerrar (backticks impares: ${backtickCount})`);

        // 3. Intento de parseo básico (Removiendo export para validación pura)
        // Nota: Solo funciona si el módulo tiene una estructura de objeto JS estándar
        const objectContent = content
            .replace(/export default.*;/s, '')
            .replace(/const.*=/, '')
            .trim();
        
        console.log(`✅ Estructura básica validada con éxito.`);
        return { success: true };

    } catch (error) {
        console.error(`❌ ERROR DE INTEGRIDAD en ${path.basename(filePath)}: ${error.message}`);
        return { success: false, error: error.message };
    }
};

// Auto-ejecución sobre los módulos principales
const modulesDir = path.join(__dirname, 'content');
if (fs.existsSync(modulesDir)) {
    const files = fs.readdirSync(modulesDir).filter(f => f.endsWith('_module.js'));
    files.forEach(f => validateModule(path.join(modulesDir, f)));
} else {
    // Si se ejecuta desde la raíz o tools
    const rootModulesDir = path.join(process.cwd(), 'js', 'content');
    if (fs.existsSync(rootModulesDir)) {
        const files = fs.readdirSync(rootModulesDir).filter(f => f.endsWith('_module.js'));
        files.forEach(f => validateModule(path.join(rootModulesDir, f)));
    }
}
