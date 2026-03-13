/**
 * 🛰️ NEXO R1 - Motor de Autonomía Silenciosa
 * Optimizador de recursos y orquestador de tareas en segundo plano.
 * Consumo objetivo: < 30MB RAM.
 */

const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

// Configuración de rutas
const PROJECT_ROOT = path.resolve(__dirname, '..');
const CONTENT_JS = path.join(PROJECT_ROOT, 'js', 'content.js');
const GUARD_JS = path.join(PROJECT_ROOT, 'tools', 'integrity_guard.js');

console.log('🛰️ Nexo R1: ONLINE');

/**
 * Ejecuta la auditoría de integridad de forma incremental.
 * Usa streams para evitar cargar archivos masivos en RAM.
 */
function triggerSilentAudit() {
    console.log('🔍 Iniciando auditoría neural silenciosa...');
    
    try {
        const audit = spawn('node', [GUARD_JS], {
            cwd: PROJECT_ROOT,
            detached: true,
            stdio: 'pipe',
            windowsHide: true // Prevents GUI interruption
        });

        audit.on('error', (err) => {
            console.error('❌ Error fatal en Nexo R1 (Audit Spawn):', err.message);
        });

        audit.stderr.on('data', (data) => {
            if (data.toString().includes('Error')) {
                console.error(`🚨 Alerta de Integridad: ${data}`);
            }
        });

        audit.unref();
    } catch (e) {
        console.error('❌ Nexo R1 falló al orquestar auditoría:', e.message);
    }
}

// Watcher eficiente (usa eventos del SO en lugar de polling)
fs.watch(CONTENT_JS, (eventType) => {
    if (eventType === 'change') {
        process.nextTick(() => triggerSilentAudit());
    }
});

// Watcher para los módulos importados
const modulesDir = path.join(PROJECT_ROOT, 'js');
fs.readdirSync(modulesDir).forEach(file => {
    if (file.endsWith('_module.js')) {
        fs.watch(path.join(modulesDir, file), (eventType) => {
            if (eventType === 'change') {
                process.nextTick(() => triggerSilentAudit());
            }
        });
    }
});

// Mantener el proceso vivo con mínimo overhead
const COMMAND_QUEUE_PATH = path.join(PROJECT_ROOT, 'tools', 'autonomy_queue.json');

setInterval(() => {
    // Escaneo de cola de comandos para ejecución silenciosa
    if (fs.existsSync(COMMAND_QUEUE_PATH)) {
        try {
            const queue = JSON.parse(fs.readFileSync(COMMAND_QUEUE_PATH, 'utf8'));
            if (queue.commands && queue.commands.length > 0) {
                console.log(`📡 Recibidos ${queue.commands.length} comandos autónomos.`);
                queue.commands.forEach(cmd => {
                    const proc = spawn(cmd.command, cmd.args || [], {
                        cwd: PROJECT_ROOT,
                        detached: true,
                        stdio: 'ignore'
                    });
                    proc.unref();
                });
                // Limpiar cola una vez procesada
                fs.writeFileSync(COMMAND_QUEUE_PATH, JSON.stringify({ commands: [] }, null, 2));
            }
        } catch (e) {
            // Error silencioso para no interrumpir el watcher
        }
    }
}, 2000); // Revisión cada 2 segundos

process.on('SIGINT', () => {
    console.log('🛰️ Nexo R1: SHUTDOWN');
    process.exit();
});
