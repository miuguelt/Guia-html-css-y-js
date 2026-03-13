// Proyecto Final Masterclass — v3.0 (Boss Fight Final Edition)
export const proyectofinalmasterclassModule = {
    "category": "🏆 Proyecto Final Masterclass",
    "title": "Proyecto Final Masterclass",
    "levels": [
        {
            "id": "project_vanilla_spa",
            "shortTitle": "Dashboard Reactivo MVC",
            "title": "Mini-Framework Vanilla (Estado Reactivo)",
            "content": `
                    <h2>La Ilusión de los Frameworks</h2>
                    <p>Librerías como React o Vue "reaccionan" a cambios de variables (Estado) y repintan la interfaz automáticamente. Vamos a programar nuestro propio <strong>Mini-Framework Reactivo</strong> en puro JS usando el patrón MVC, <code>Proxies</code> de JS y un poco del DOM nativo.</p>
                    
                    <div class="exercise-box" style="border-color: #61dafb; background: rgba(97, 218, 251, 0.05);">
                        <h3 style="color: #61dafb; margin-top:0">⚛️ Reactive JS Counter</h3>
                        <p style="color: var(--text-secondary); margin-bottom: 20px;">Este número está suscrito a un Proxy global de "Estado". Si el "Estado" cambia en la memoria RAM, el HTML se repinta solo, exactamente como React <code>useState()</code>.</p>
                        
                        <div style="font-size: 3rem; font-weight: 700; text-align: center; margin: 2rem 0; color: white;" id="mvc-view-count">
                            Cargando Estado...
                        </div>
                        
                        <div style="display:flex; gap:10px; justify-content:center;">
                            <button class="btn-primary" id="mvc-btn-sub" style="background:#e11d48; max-width:150px">Restar -1</button>
                            <button class="btn-primary" id="mvc-btn-add" style="background:#22c55e; max-width:150px">Sumar +1</button>
                        </div>
                    </div>

                    <h3>¿Cómo está construido este componente?</h3>
                    <p>1. <strong>El Modelo (State):</strong> Un Objeto que guarda la cuenta literal.</p>
                    <p>2. <strong>El Controlador (Proxy):</strong> Una trampa en la memoria. Cuando detecta que el Modelo cambió, le grita a la Vista que debe actualizarse.</p>
                    <p>3. <strong>La Vista (UI):</strong> Solamente dibuja lo que el Modelo le dice. No tiene lógica de matemáticas en sus botones, sus botones solo ordenan cambios al Estado Global.</p>

                    <div class="tip-box">
                        <p class="box-title">💡 El Patrón MVC en React vs. Vanilla</p>
                        <ul style="font-size:0.9rem;">
                            <li><strong>React useState():</strong> Internamente usa una cola de re-renderizado (Fiber).</li>
                            <li><strong>Nuestro Proxy:</strong> Intercepta cada <code>set</code> y llama al render manualmente.</li>
                            <li><strong>Conclusión:</strong> React hace lo mismo, con más optimizaciones de batching.</li>
                        </ul>
                    </div>
                `,
            "quiz": {
                "question": "En el patrón MVC con Proxies, ¿qué componente intercepta los cambios de estado y notifica a la Vista?",
                "options": [
                    "El Modelo, porque tiene los datos",
                    "El Proxy (Controlador), porque tiene el trap 'set'",
                    "La Vista, porque escucha eventos del DOM",
                    "El LocalStorage, porque es persistente"
                ],
                "correct": 1,
                "explanation": "El Proxy actúa como Controlador: su trap 'set' se dispara cada vez que el Modelo cambia, y desde ahí llama a la función de renderizado de la Vista. Separa la lógica de datos de la presentación."
            },
            "projectStep": {
                "title": "Hito 1: mini-framework.html — Tu propio React",
                "description": "Descarga el boilerplate del Mini-Framework MVC Reactivo con Proxy. Estúdialo, cambia los datos del Estado y observa cómo la Vista reacciona automáticamente.",
                "downloadName": "mini-framework-mvc.html",
                "code": `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Mini-Framework MVC con Proxy</title>
    <style>
        body { font-family: 'Inter', sans-serif; background: #0f0f1a; color: white; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100vh; margin: 0; }
        .counter { font-size: 5rem; font-weight: 700; margin: 2rem; color: #61dafb; }
        .btn-group { display: flex; gap: 1rem; }
        button { padding: 0.8rem 2rem; border: none; border-radius: 8px; font-size: 1.1rem; cursor: pointer; font-weight: 700; }
        .btn-sub { background: #e11d48; color: white; }
        .btn-add { background: #22c55e; color: white; }
        .state-monitor { margin-top: 2rem; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; padding: 1rem 2rem; font-family: monospace; font-size: 0.85rem; color: #94a3b8; }
    </style>
</head>
<body>
    <h1>⚛️ Mini-Framework MVC + Proxy</h1>
    <div class="counter" id="view-count">0</div>
    <div class="btn-group">
        <button class="btn-sub" id="btn-sub">− Restar</button>
        <button class="btn-add" id="btn-add">+ Sumar</button>
    </div>
    <div class="state-monitor" id="state-monitor">Estado: { count: 0 }</div>

    <script>
        const model = { count: 0 };
        const view = {
            render(state) {
                document.getElementById('view-count').textContent = state.count;
                document.getElementById('state-monitor').textContent = 'Estado: ' + JSON.stringify(state);
            }
        };
        const state = new Proxy(model, {
            set(target, key, value) {
                target[key] = value;
                view.render(target);
                return true;
            }
        });
        document.getElementById('btn-add').onclick = () => state.count++;
        document.getElementById('btn-sub').onclick = () => state.count--;
        view.render(model);
    </script>
</body>
</html>`
            },
            "initScript": function() {
                const countEl = document.getElementById('mvc-view-count');
                const btnAdd = document.getElementById('mvc-btn-add');
                const btnSub = document.getElementById('mvc-btn-sub');
                if (!countEl || !btnAdd || !btnSub) return;
                const model = { count: 0 };
                const state = new Proxy(model, {
                    set(target, key, value) {
                        target[key] = value;
                        countEl.textContent = target.count;
                        countEl.style.color = target.count > 0 ? '#22c55e' : target.count < 0 ? '#e11d48' : 'white';
                        return true;
                    }
                });
                btnAdd.onclick = () => state.count++;
                btnSub.onclick = () => state.count--;
                state.count = 0;
            }
        },
        {
            "id": "project_api_dashboard",
            "shortTitle": "Dashboard API en Vanilla JS",
            "title": "Proyecto: Dashboard SPA de Usuarios",
            "content": `
                    <h2>Consumiendo APIs y Renderizando a Gran Escala</h2>
                    <p>Vamos a unir todo lo aprendido: <code>fetch</code>, promesas <code>async/await</code>, eventos y DOM Avanzado (DocumentFragment), con una UI arquitecturada en Glassmorphism usando CSS Flexbox/Grid. Esta es la base de cómo funciona cualquier panel de administración moderno.</p>
                    
                    <div class="app-dashboard-demo glass-panel" style="padding: 1.5rem; margin: 2rem 0;">
                        <div style="display: flex; gap: 1rem; margin-bottom: 1.5rem; flex-wrap: wrap;">
                            <input type="text" id="dash-search" placeholder="Buscar por nombre..." style="flex: 1; padding: 0.8rem 1rem; border-radius: 8px; border: 1px solid var(--glass-border); background: rgba(0,0,0,0.3); color: white; min-width: 200px;">
                            <select id="dash-filter" style="padding: 0.8rem 1rem; border-radius: 8px; border: 1px solid var(--glass-border); background: rgba(0,0,0,0.3); color: white;">
                                <option value="all">Todos los roles</option>
                                <option value="admin">Administrador</option>
                                <option value="user">Usuario normal</option>
                            </select>
                            <button id="dash-refresh-btn" class="btn-primary" style="margin: 0; padding: 0.8rem 1.5rem;">Cargar API</button>
                        </div>

                        <div id="dash-loader" style="display: none; text-align: center; padding: 2rem; color: var(--accent-primary);">
                            <div style="width: 40px; height: 40px; border: 4px solid var(--accent-primary); border-top-color: transparent; border-radius: 50%; animation: dashSpin 1s linear infinite; margin: 0 auto 1rem;"></div>
                            Descargando base de datos segura...
                        </div>

                        <div id="dash-error" style="display: none; color: #ef4444; background: rgba(239,68,68,0.1); padding: 1rem; border-radius: 8px; text-align: center;"></div>

                        <div id="dash-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 1rem;">
                        </div>
                    </div>

                    <style>
                        @keyframes dashSpin { to { transform: rotate(360deg); } }
                        .dash-card { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; padding: 1.25rem; transition: transform 0.3s ease; display: flex; align-items: center; gap: 1rem; }
                        .dash-avatar { width: 50px; height: 50px; border-radius: 50%; background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary)); display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 1.2rem; color: white; flex-shrink: 0; }
                    </style>
                `,
            "initScript": function() {
                const refreshBtn = document.getElementById('dash-refresh-btn');
                const loader = document.getElementById('dash-loader');
                const grid = document.getElementById('dash-grid');
                const errorEl = document.getElementById('dash-error');
                const searchInput = document.getElementById('dash-search');
                const filterSelect = document.getElementById('dash-filter');
                if (!refreshBtn || !grid) return;
                let allUsers = [];
                async function loadDashUsers() {
                    loader.style.display = 'block'; errorEl.style.display = 'none'; grid.innerHTML = '';
                    try {
                        const res = await fetch('https://jsonplaceholder.typicode.com/users');
                        if (!res.ok) throw new Error('Error ' + res.status);
                        const data = await res.json();
                        allUsers = data.map(u => ({ ...u, role: u.id % 3 === 0 ? 'admin' : 'user', initials: u.name.split(' ').map(n => n[0]).join('').slice(0,2).toUpperCase() }));
                        renderDashCards(allUsers);
                    } catch (e) { errorEl.textContent = '⚠️ ' + e.message; errorEl.style.display = 'block'; }
                    finally { loader.style.display = 'none'; }
                }
                function renderDashCards(users) {
                    grid.innerHTML = '';
                    if (!users.length) { grid.innerHTML = '<p style="color:var(--text-secondary); text-align:center; padding:1rem;">Sin resultados.</p>'; return; }
                    const frag = document.createDocumentFragment();
                    users.forEach(u => {
                        const card = document.createElement('div');
                        card.className = 'dash-card';
                        card.innerHTML = `<div class="dash-avatar">${u.initials}</div><div class="dash-info"><h4>${u.name}</h4><p>${u.email}</p><span class="dash-badge badge-${u.role}">${u.role.toUpperCase()}</span></div>`;
                        frag.appendChild(card);
                    });
                    grid.appendChild(frag);
                }
                function applyFilters() {
                    const q = searchInput.value.toLowerCase(); const role = filterSelect.value;
                    renderDashCards(allUsers.filter(u => (u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)) && (role === 'all' || u.role === role)));
                }
                refreshBtn.onclick = loadDashUsers;
                if (searchInput) searchInput.addEventListener('input', applyFilters);
                if (filterSelect) filterSelect.addEventListener('change', applyFilters);
                loadDashUsers();
            }
        },
        {
            "id": "project_final_boss",
            "shortTitle": "🔥 MASTERCLASS BOSS FIGHT",
            "title": "EL GRAN FINAL: Defensa del Núcleo Antigravity",
            "content": `
                    <div class="boss-intro-glitch" style="text-align: center; padding: 3rem 1rem;">
                        <div class="glitch-text" data-text="SISTEMA CORRUPTO" style="font-size: 3.5rem; font-weight: 900; color: #ff4d4d; letter-spacing: 5px; margin-bottom: 20px;">SISTEMA CORRUPTO</div>
                        <p style="font-size: 1.2rem; max-width: 700px; margin: 0 auto 2rem; color: #94a3b8;">Un error asíncrono está desintegrando la Guía. Solo un Masterclass puede reparar el Núcleo en tiempo real.</p>
                        <button class="btn-primary" id="start-boss-btn" style="background: linear-gradient(90deg, #e11d48, #6d5dfc); font-size: 1.5rem; padding: 1.5rem 3rem; border-radius: 50px; cursor: pointer;">⚡ RECONSTRUIR NÚCLEO</button>
                    </div>
                    <div id="project-game-container"></div>
                    <style>
                        .glitch-text { position: relative; }
                        .glitch-text::before, .glitch-text::after { content: attr(data-text); position: absolute; top: 0; left: 0; width: 100%; height: 100%; }
                        .glitch-text::before { left: 2px; text-shadow: -2px 0 #ff00c1; animation: glitch-1 5s infinite; }
                        .glitch-text::after { left: -2px; text-shadow: 2px 0 #00fff9; animation: glitch-2 5s infinite; }
                        @keyframes glitch-1 { 0% { clip: rect(20px, 9999px, 10px, 0); } 10% { clip: rect(40px, 9999px, 50px, 0); } 20% { clip: rect(10px, 9999px, 30px, 0); } 30% { clip: rect(80px, 9999px, 90px, 0); } 100% { clip: rect(10px, 9999px, 30px, 0); } }
                        @keyframes glitch-2 { 0% { clip: rect(10px, 9999px, 30px, 0); } 100% { clip: rect(80px, 9999px, 90px, 0); } }
                        @keyframes glitch-border { 0% { border-color: #ff4d4d; } 50% { border-color: #6d5dfc; } 100% { border-color: #ff4d4d; } }
                    </style>
                `,
            "initScript": function(GamesEngine) {
                const startBtn = document.getElementById('start-boss-btn');
                const introBox = document.querySelector('.boss-intro-glitch');
                if (!startBtn) return;
                startBtn.onclick = () => {
                    introBox.style.display = 'none';
                    GamesEngine.startBossFight([
                        { 
                            title: "DOM RECONSTRUCTION (Performance)", 
                            line: "42",
                            code: "const updateUI = () => {\n  const frag = document.<ERROR>;\n  users.forEach(u => frag.appendChild(render(u)));\n  grid.appendChild(frag);\n};", 
                            options: ["createDocumentFragment()", "createElement('fragment')"], 
                            correct: 0, 
                            explanation: "DocumentFragment evita múltiples reflows en el DOM." 
                        },
                        { 
                            title: "ASYNC RACE CONDITION", 
                            line: "108",
                            code: "async function syncData() {\n  const local = await getLocal();\n  const remote = <ERROR> fetch('/api/sync');\n  return reconcile(local, await remote.json());\n}", 
                            options: ["await", "Promise.race()"], 
                            correct: 0, 
                            explanation: "Await detiene la ejecución hasta que la promesa resuelva." 
                        },
                        { 
                            title: "CSS ARCHITECTURE (GlassLearn)", 
                            line: "15",
                            code: ".glass-panel {\n  background: rgba(255,255,255,0.1);\n  <ERROR>: blur(20px);\n  border: 1px solid rgba(255,255,255,0.2);\n}", 
                            options: ["backdrop-filter", "filter-blur"], 
                            correct: 0, 
                            explanation: "backdrop-filter aplica desenfoque al fondo del elemento." 
                        },
                        { 
                            title: "LOGICAL DATA FILTERING", 
                            line: "256",
                            code: "// Obtener solo usuarios activos con XP Senior\nconst elite = users.<ERROR>(u => u.status === 'active' && u.xp > 5000);", 
                            options: ["filter()", "map()"], 
                            correct: 0, 
                            explanation: "Filter crea un nuevo array con elementos que pasan el test." 
                        },
                        { 
                            title: "MEMORY LEAK PREVENTION", 
                            line: "312",
                            code: "function setupListener() {\n  const handler = () => console.log('Ping');\n  window.addEventListener('click', handler);\n  return () => window.<ERROR>('click', handler);\n}", 
                            options: ["removeEventListener", "deleteEventListener"], 
                            correct: 0, 
                            explanation: "Siempre hay que limpiar eventos globales para evitar fugas de memoria." 
                        }
                    ]);
                };
            }
        }
    ]
};
