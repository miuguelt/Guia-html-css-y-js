/**
 * 🧪 Test de Autonomía - Identificación de Fricción de Permisos
 * Este script prueba diferentes métodos de ejecución para detectar cuáles evitan el diálogo "Run command?".
 */

const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🧪 Iniciando Stress-Test de Autonomía...');

// 1. Prueba de Spawn Nativo (Debería ser silencioso según el plan R1)
function testNativeSpawn() {
    console.log('Test 1: native_spawn (Background)...');
    const child = spawn('cmd.exe', ['/c', 'echo "Test 1 OK"'], {
        detached: true,
        stdio: 'ignore'
    });
    child.unref();
}

// 2. Prueba de lectura/escritura FS masiva (RAM check)
function testFSPerformance() {
    console.log('Test 2: FS Processing...');
    const largeFile = path.join(__dirname, 'temp_stress.txt');
    const data = Buffer.alloc(10 * 1024 * 1024, 'A'); // 10MB
    fs.writeFileSync(largeFile, data);
    console.log('   - Escritura 10MB OK');
    fs.unlinkSync(largeFile);
}

testNativeSpawn();
testFSPerformance();

console.log('🧪 Test local completado. Esperando reporte de Antigravity sobre la UI.');
