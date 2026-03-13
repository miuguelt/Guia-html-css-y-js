// Ultimate Dynamic Import Fix for ESM Parser Confusion
(async () => {
    try {
        console.log('--- Attempting to load guideContent via Dynamic Import ---');
        const v = Date.now();
        const contentModule = await import(`./content.js?v=${v}`);
        const guideContent = contentModule.guideContent;
        console.log('--- guideContent loaded successfully ---');
        
        // El resto de la lógica de main.js se ejecutará aquí
        initializeMain(guideContent);
    } catch (e) {
        console.error('CRITICAL LOAD ERROR:', e.message);
        const splash = document.getElementById('initialSplash');
        if (splash) splash.innerHTML = `<h2>Error al Cargar</h2><p>${e.message}</p>`;
    }
})();

function initializeMain(guideContent) {
    // Aquí pegaremos toda la lógica original de main.js
    // ...
}
