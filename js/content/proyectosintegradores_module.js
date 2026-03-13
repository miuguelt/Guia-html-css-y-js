// Proyectos Integradores — v2.0 (Mejorado con Quizzes, ProjectSteps y Nivel 3)
export const proyectosintegradoresModule = {
    "category": "🔗 Proyectos Integradores",
    "title": "Proyectos Integradores",
    "levels": [
        {
            "id": "project_todo",
            "shortTitle": "To-Do App Pro",
            "title": "Integración Final y LocalStorage",
            "content": `
            <div class="motivational-quote-card spotlight-target">
                <div class="quote-icon">🏆</div>
                <div class="quote-text">"¡Felicidades por llegar hasta aquí! Aplica todo lo aprendido y construye el futuro de la web."</div>
            </div>
            <h2>LocalStorage Master Class</h2>
                    <p>LocalStorage te permite guardar datos en el navegador que <strong>no se borran al recargar la página</strong>. Es como una pequeña base de datos personal para tu usuario.</p>
                    
                    <div class="ls-master-steps">
                        <div class="step-card">
                            <h4>1. Capturar e Inyectar</h4>
                            <p>Escribe algo y presiona Agregar para ver cómo JS lo inserta en el DOM.</p>
                        </div>
                    </div>

                    <div class="exercise-box" style="border-color: var(--accent-primary); background: rgba(139, 92, 246, 0.05);">
                        <div class="input-group" style="display: flex; gap: 10px; margin-bottom: 0.5rem;">
                            <input type="text" id="nuevaTareaPro" placeholder="Tengo que hacer..." style="flex: 1; margin-bottom: 0;">
                            <button class="btn-primary" id="btnPro" style="margin-top: 0; white-space: nowrap;">Agregar</button>
                        </div>
                        <ul id="listaPro" style="list-style: none; padding: 0; margin-top: 1.5rem;"></ul>
                    </div>

                    <!-- MONITOR VISUAL -->
                    <div class="ls-monitor" id="lsMonitor">
                        <div class="monitor-header">
                            <h4><span style="animation: latido 2s infinite">💾</span> Monitor de Almacenamiento</h4>
                            <div class="monitor-badge">Key: todo_app_data_pro</div>
                        </div>
                        <div class="monitor-body" id="monitorContent">
                            <div class="monitor-empty">// LocalStorage está vacío...</div>
                        </div>
                        <p style="font-size: 0.75rem; color: var(--text-secondary); margin-top: 0.5rem; text-align: right;">
                            JSON.stringify() convierte tu Array en esta cadena de texto.
                        </p>
                    </div>

                    <div class="tip-box" style="margin-top: 2rem;">
                        <p class="box-title">💡 ¿Cómo funciona "bajo el capó"?</p>
                        <ul style="font-size: 0.9rem;">
                            <li><strong>JSON.stringify(lista)</strong>: Convierte objetos/arrays de JS en una <em>String</em> (texto), porque LocalStorage solo entiende texto.</li>
                            <li><strong>localStorage.setItem(key, value)</strong>: Guarda esa String en el disco duro del navegador.</li>
                            <li><strong>JSON.parse(texto)</strong>: Al recargar, convierte el texto guardado de nuevo en un Array de JS.</li>
                        </ul>
                    </div>
                `,
            "quiz": {
                "question": "¿Por qué debemos usar `JSON.stringify()` antes de guardar un array en LocalStorage?",
                "options": [
                    "Porque JSON es más rápido que los arrays nativos",
                    "Porque localStorage.setItem() solo acepta strings, y JSON.stringify() convierte el array en texto",
                    "Para comprimir los datos y que ocupen menos espacio",
                    "Es opcional, localStorage puede guardar arrays directamente"
                ],
                "correct": 1,
                "explanation": "LocalStorage solo puede almacenar strings (texto). Si intentas guardar un array directamente, JS lo convierte a '[object Object]', perdiendo toda la información. JSON.stringify() serializa el array/objeto a texto JSON y JSON.parse() lo restaura al recargar."
            },
            "projectStep": {
                "title": "Hito 1: todo-app-pro.html — Tu gestor de tareas completo",
                "description": "Descarga la To-Do App Pro completa con LocalStorage, eliminación de tareas, filtros y un monitor visual del almacenamiento. Lista para personalizar y publicar.",
                "downloadName": "todo-app-pro.html",
                "code": `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>To-Do App Pro — LocalStorage</title>
    <style>
        :root { --accent: #6d5dfc; --bg: #0f0f1a; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Inter', sans-serif; background: var(--bg); color: #e2e8f0; min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 1rem; }
        .app { width: 100%; max-width: 520px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.1); border-radius: 20px; padding: 2rem; backdrop-filter: blur(16px); }
        h1 { font-size: 1.5rem; margin-bottom: 1.5rem; display: flex; align-items: center; gap: 0.5rem; }
        .input-row { display: flex; gap: 0.75rem; margin-bottom: 1.5rem; }
        input[type=text] { flex: 1; padding: 0.75rem 1rem; border-radius: 10px; border: 1px solid rgba(255,255,255,0.1); background: rgba(255,255,255,0.05); color: white; font-size: 0.95rem; }
        input[type=text]:focus { outline: none; border-color: var(--accent); }
        button { padding: 0.75rem 1.25rem; border-radius: 10px; border: none; background: var(--accent); color: white; font-weight: 700; cursor: pointer; transition: opacity 0.2s; }
        button:hover { opacity: 0.85; }
        .filters { display: flex; gap: 0.5rem; margin-bottom: 1.25rem; }
        .filter-btn { padding: 0.35rem 1rem; border-radius: 99px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: #94a3b8; font-size: 0.8rem; cursor: pointer; }
        .filter-btn.active { background: var(--accent); border-color: var(--accent); color: white; }
        ul { list-style: none; display: flex; flex-direction: column; gap: 0.6rem; min-height: 60px; }
        .todo-item { display: flex; align-items: center; gap: 0.75rem; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07); border-radius: 10px; padding: 0.75rem 1rem; transition: background 0.2s; }
        .todo-item.done { opacity: 0.5; }
        .todo-item.done .todo-text { text-decoration: line-through; color: #64748b; }
        .todo-cb { width: 18px; height: 18px; accent-color: var(--accent); cursor: pointer; }
        .todo-text { flex: 1; font-size: 0.9rem; }
        .todo-del { background: rgba(239,68,68,0.2); border-radius: 6px; padding: 0.3rem 0.6rem; font-size: 0.75rem; color: #fca5a5; border: none; cursor: pointer; transition: background 0.2s; }
        .todo-del:hover { background: rgba(239,68,68,0.4); }
        .monitor { margin-top: 1.5rem; background: rgba(0,0,0,0.4); border-radius: 10px; padding: 1rem; font-family: monospace; font-size: 0.75rem; color: #94a3b8; }
        .monitor-key { color: #6d5dfc; font-weight: bold; }
        .stats { display: flex; justify-content: space-between; margin-top: 1rem; font-size: 0.8rem; color: #64748b; }
    </style>
</head>
<body>
    <div class="app">
        <h1>✅ To-Do App Pro</h1>
        <div class="input-row">
            <input type="text" id="taskInput" placeholder="Nueva tarea..." autofocus>
            <button id="addBtn">+ Agregar</button>
        </div>
        <div class="filters">
            <button class="filter-btn active" data-filter="all">Todas</button>
            <button class="filter-btn" data-filter="pending">Pendientes</button>
            <button class="filter-btn" data-filter="done">Completadas</button>
        </div>
        <ul id="taskList"></ul>
        <div class="stats">
            <span id="pendingCount">0 pendientes</span>
            <button id="clearDone" style="background:transparent; color:#ef4444; font-size:0.8rem; border:none; cursor:pointer; padding:0;">Limpiar completadas</button>
        </div>
        <div class="monitor">
            <div><span class="monitor-key">localStorage["todo_app_data_pro"]</span> =</div>
            <div id="monitorVal" style="margin-top:0.5rem; word-break:break-all; color:#cbd5e1;">[]</div>
        </div>
    </div>

    <script>
        const KEY = 'todo_app_data_pro';
        let tasks = JSON.parse(localStorage.getItem(KEY) || '[]');
        let currentFilter = 'all';

        function save() {
            localStorage.setItem(KEY, JSON.stringify(tasks));
            document.getElementById('monitorVal').textContent = JSON.stringify(tasks, null, 2);
        }

        function render() {
            const list = document.getElementById('taskList');
            const filtered = tasks.filter(t => {
                if (currentFilter === 'pending') return !t.done;
                if (currentFilter === 'done') return t.done;
                return true;
            });

            list.innerHTML = filtered.length === 0
                ? \`<li style="text-align:center; color:#475569; padding:1rem;">Sin tareas aquí...</li>\`
                : filtered.map(t => \`
                    <li class="todo-item \${t.done ? 'done' : ''}">
                        <input class="todo-cb" type="checkbox" \${t.done ? 'checked' : ''} onchange="toggle('\${t.id}')">
                        <span class="todo-text">\${t.text}</span>
                        <button class="todo-del" onclick="remove('\${t.id}')">✕</button>
                    </li>\`).join('');

            const pending = tasks.filter(t => !t.done).length;
            document.getElementById('pendingCount').textContent = \`\${pending} pendiente\${pending !== 1 ? 's' : ''}\`;
            save();
        }

        function addTask() {
            const input = document.getElementById('taskInput');
            const text = input.value.trim();
            if (!text) return;
            tasks.push({ id: Date.now().toString(), text, done: false, createdAt: new Date().toISOString() });
            input.value = '';
            render();
        }

        window.toggle = (id) => { const t = tasks.find(t => t.id === id); if (t) { t.done = !t.done; render(); } };
        window.remove = (id) => { tasks = tasks.filter(t => t.id !== id); render(); };

        document.getElementById('addBtn').onclick = addTask;
        document.getElementById('taskInput').onkeydown = e => e.key === 'Enter' && addTask();
        document.getElementById('clearDone').onclick = () => { tasks = tasks.filter(t => !t.done); render(); };
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.onclick = () => {
                currentFilter = btn.dataset.filter;
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                render();
            };
        });

        render();
    </script>
</body>
</html>`
            },
            "initScript": function() {
                const KEY = 'todo_app_data_pro';
                const input = document.getElementById('nuevaTareaPro');
                const btn = document.getElementById('btnPro');
                const lista = document.getElementById('listaPro');
                const monitor = document.getElementById('monitorContent');
                if (!input || !btn || !lista) return;

                let tareas = JSON.parse(localStorage.getItem(KEY) || '[]');

                function syncMonitor() {
                    if (!monitor) return;
                    if (tareas.length === 0) {
                        monitor.innerHTML = '<div class="monitor-empty">// LocalStorage está vacío...</div>';
                    } else {
                        monitor.innerHTML = `<code style="color:#a5b4fc; white-space:pre-wrap; font-size:0.75rem; overflow-wrap:anywhere;">${JSON.stringify(tareas, null, 2)}</code>`;
                    }
                }

                function renderLista() {
                    lista.innerHTML = '';
                    tareas.forEach((t, i) => {
                        const li = document.createElement('li');
                        li.style.cssText = 'display:flex; align-items:center; gap:0.6rem; padding:0.6rem 0; border-bottom:1px solid rgba(255,255,255,0.05);';
                        li.innerHTML = `<span style="flex:1; font-size:0.9rem; ${t.done ? 'text-decoration:line-through; opacity:0.5;' : ''}">${t.text}</span>
                            <button style="background:rgba(239,68,68,0.15); border:none; color:#fca5a5; border-radius:6px; padding:0.25rem 0.6rem; cursor:pointer; font-size:0.75rem;" data-i="${i}">✕</button>`;
                        li.querySelector('button').onclick = () => { tareas.splice(i, 1); localStorage.setItem(KEY, JSON.stringify(tareas)); renderLista(); syncMonitor(); };
                        lista.appendChild(li);
                    });
                    syncMonitor();
                }

                btn.onclick = () => {
                    const v = input.value.trim();
                    if (!v) return;
                    tareas.push({ text: v, done: false });
                    localStorage.setItem(KEY, JSON.stringify(tareas));
                    input.value = '';
                    renderLista();
                };
                input.addEventListener('keydown', e => e.key === 'Enter' && btn.click());
                renderLista();
            }
        },
        {
            "id": "project_weather",
            "shortTitle": "App del Clima (Fetch)",
            "title": "App Asíncrona del Clima (Fetch)",
            "content": `
                    <h2>Integrando Fetch asíncrono con el DOM</h2>
                    <p>Esta aplicación consultará la temperatura real de una capital en un servidor externo gratuito (Open-Meteo API) aplicando Async/Await para esperar los datos y luego procesarlos en JS, actualizando el HTML del DOM en consecuencia.</p>

                    <div class="exercise-box" id="weatherAppBox" style="background: linear-gradient(135deg, rgba(59,130,246,0.1), rgba(139,92,246,0.1)); border-color: var(--accent-secondary); text-align:center;">
                        <h3 style="margin-top:0">⛅ Weather Fetcher</h3>
                        <p style="color:var(--text-secondary); margin-bottom: 20px;">Llamando API meteorológica en tiempo real:</p>
                        
                        <div id="weatherLoader" style="opacity: 1;">
                            <span style="display:inline-block; font-size:2rem; animation: latido 1.5s infinite">⏳</span><br>
                            Obteniendo datos de Open-Meteo...
                        </div>
                        
                        <div id="weatherDataUI" style="display:none; transform: scale(0.9); transition: all 0.5s;">
                            <h2 style="font-size: 3rem; margin:1rem 0; color:var(--text-primary)" id="wTemp">--°C</h2>
                            <p style="text-transform: uppercase; font-weight:700; color:var(--accent-secondary);" id="wStatus">Status...</p>
                            <p style="font-size:0.9rem; color:var(--text-secondary)" id="wWind">Viento: -- km/h</p>
                            <p style="font-size:0.8rem; margin-top:0.5rem; color:var(--text-secondary)" id="wCity">Capital: --</p>
                        </div>
                        
                        <button class="btn-primary" id="wRefreshBtn" style="margin-top:20px;">Obtener Clima de otra Capital</button>
                    </div>
                    
                    <h3>Análisis Técnico del Fetch</h3>
                    <pre><code>// Coordenadas de Madrid, España
const url = "https://api.open-meteo.com/v1/forecast?latitude=40.41&longitude=-3.70&current_weather=true";

async function fetchWeather(url, cityName) {
    const response = await fetch(url);         // Espera HTTP
    const data = await response.json();        // Espera parseo JSON
    const { temperature, windspeed } = data.current_weather;
    
    document.getElementById('wTemp').textContent = temperature + '°C';
    document.getElementById('wWind').textContent = 'Viento: ' + windspeed + ' km/h';
}</code></pre>

                    <div class="tip-box">
                        <p class="box-title">🚀 El Flujo Async/Await</p>
                        <ol style="font-size:0.9rem; display:flex; flex-direction:column; gap:0.5rem;">
                            <li><strong>fetch(url)</strong> → Inicia la petición HTTP sin bloquear el hilo principal.</li>
                            <li><strong>await</strong> → JS pausa esa función (no todo el programa) hasta recibir respuesta.</li>
                            <li><strong>response.json()</strong> → Parsea el cuerpo de la respuesta como JSON (también es async).</li>
                            <li><strong>DOM Update</strong> → Con los datos, actualizamos el HTML y el usuario ve el resultado.</li>
                        </ol>
                    </div>
                `,
            "quiz": {
                "question": "¿Qué hace `await response.json()` en una función async?",
                "options": [
                    "Descarga el JSON del servidor directamente a un archivo",
                    "Pausa la función async hasta que el cuerpo de la respuesta HTTP sea completamente leído y parseado como objeto JS",
                    "Convierte la URL en formato JSON para la petición",
                    "Solo funciona con APIs que tienen Content-Type: application/json en el body"
                ],
                "correct": 1,
                "explanation": "response.json() es un método asíncrono que lee el stream del cuerpo de la respuesta HTTP y lo parsea como JSON. El 'await' hace que la función async espere a que esta operación termine antes de continuar, sin bloquear el hilo principal de JavaScript."
            },
            "projectStep": {
                "title": "Hito 2: weather-app.html — Clima en tiempo real",
                "description": "Descarga la Weather App completa con múltiples capitales, selector interactivo, indicador del tipo de clima y manejo de errores. Código listo para publicar.",
                "downloadName": "weather-app.html",
                "code": `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Weather App — Fetch API</title>
    <style>
        :root { --accent: #06b6d4; --bg: #0f1622; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Inter', sans-serif; background: var(--bg); color: #e2e8f0; min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 1rem; }
        .card { width: 100%; max-width: 420px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.1); border-radius: 24px; padding: 2.5rem; text-align: center; backdrop-filter: blur(16px); }
        h1 { font-size: 1.2rem; margin-bottom: 1.5rem; color: #94a3b8; text-transform: uppercase; letter-spacing: 2px; }
        select { width: 100%; padding: 0.75rem 1rem; border-radius: 10px; border: 1px solid rgba(255,255,255,0.1); background: rgba(255,255,255,0.05); color: white; font-size: 0.95rem; margin-bottom: 1.5rem; cursor: pointer; }
        .weather-icon { font-size: 5rem; margin: 1.5rem 0; display: block; transition: transform 0.5s; }
        .temp { font-size: 4.5rem; font-weight: 800; color: white; margin-bottom: 0.5rem; }
        .status { font-size: 1rem; text-transform: uppercase; letter-spacing: 2px; color: var(--accent); font-weight: 700; margin-bottom: 1.5rem; }
        .details { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        .detail { background: rgba(255,255,255,0.04); border-radius: 12px; padding: 1rem; }
        .detail-label { font-size: 0.7rem; text-transform: uppercase; color: #64748b; margin-bottom: 0.4rem; }
        .detail-val { font-size: 1.1rem; font-weight: 700; }
        .loader { font-size: 2.5rem; animation: pulse 1.5s ease-in-out infinite; padding: 2rem; }
        @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.3; } }
        .error { color: #ef4444; padding: 1rem; background: rgba(239,68,68,0.1); border-radius: 10px; font-size: 0.9rem; }
    </style>
</head>
<body>
    <div class="card">
        <h1>⛅ Weather App</h1>
        <select id="citySelect">
            <option value="40.41,-3.70,Madrid">Madrid, España</option>
            <option value="4.71,-74.07,Bogotá">Bogotá, Colombia</option>
            <option value="40.71,-74.01,New York">New York, EEUU</option>
            <option value="51.51,-0.12,London">London, UK</option>
            <option value="35.69,139.69,Tokyo">Tokyo, Japón</option>
            <option value="-33.87,151.21,Sydney">Sydney, Australia</option>
        </select>
        <div id="weather-output"><div class="loader">⏳</div></div>
    </div>

    <script>
        const WEATHER_CODES = {
            0: { label: 'Despejado', icon: '☀️' },
            1: { label: 'Mayormente despejado', icon: '🌤️' },
            2: { label: 'Parcialmente nublado', icon: '⛅' },
            3: { label: 'Nublado', icon: '☁️' },
            51: { label: 'Llovizna', icon: '🌦️' },
            61: { label: 'Lluvia', icon: '🌧️' },
            80: { label: 'Chubascos', icon: '⛈️' },
            95: { label: 'Tormenta', icon: '🌩️' }
        };

        async function fetchWeather(lat, lon, city) {
            const output = document.getElementById('weather-output');
            output.innerHTML = \`<div class="loader">⏳</div>\`;

            try {
                const url = \`https://api.open-meteo.com/v1/forecast?latitude=\${lat}&longitude=\${lon}&current_weather=true\`;
                const res = await fetch(url);
                if (!res.ok) throw new Error('Error HTTP ' + res.status);
                const data = await res.json();
                const { temperature, windspeed, weathercode } = data.current_weather;
                const weather = WEATHER_CODES[weathercode] || { label: 'Desconocido', icon: '🌍' };

                output.innerHTML = \`
                    <span class="weather-icon">\${weather.icon}</span>
                    <div class="temp">\${temperature}°C</div>
                    <div class="status">\${weather.label}</div>
                    <div class="details">
                        <div class="detail">
                            <div class="detail-label">💨 Viento</div>
                            <div class="detail-val">\${windspeed} km/h</div>
                        </div>
                        <div class="detail">
                            <div class="detail-label">📍 Capital</div>
                            <div class="detail-val">\${city}</div>
                        </div>
                    </div>
                \`;
            } catch (err) {
                output.innerHTML = \`<div class="error">⚠️ \${err.message}. Verifica tu conexión.</div>\`;
            }
        }

        function loadSelected() {
            const [lat, lon, city] = document.getElementById('citySelect').value.split(',');
            fetchWeather(lat, lon, city);
        }

        document.getElementById('citySelect').addEventListener('change', loadSelected);
        loadSelected();
    </script>
</body>
</html>`
            },
            "initScript": function() {
                const CITIES = [
                    { name: 'Madrid, España', lat: 40.41, lon: -3.70 },
                    { name: 'Bogotá, Colombia', lat: 4.71, lon: -74.07 },
                    { name: 'New York, EEUU', lat: 40.71, lon: -74.01 },
                    { name: 'London, UK', lat: 51.51, lon: -0.12 },
                    { name: 'Tokyo, Japón', lat: 35.69, lon: 139.69 }
                ];
                const CODES = { 0:'☀️', 1:'🌤️', 2:'⛅', 3:'☁️', 51:'🌦️', 61:'🌧️', 80:'⛈️', 95:'🌩️' };
                let cityIdx = 0;
                const btn = document.getElementById('wRefreshBtn');
                const loader = document.getElementById('weatherLoader');
                const dataUI = document.getElementById('weatherDataUI');
                const tempEl = document.getElementById('wTemp');
                const statusEl = document.getElementById('wStatus');
                const windEl = document.getElementById('wWind');
                const cityEl = document.getElementById('wCity');
                if (!btn || !loader) return;

                async function doFetch() {
                    const city = CITIES[cityIdx % CITIES.length];
                    cityIdx++;
                    loader.style.opacity = '1';
                    if (dataUI) dataUI.style.display = 'none';
                    try {
                        const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current_weather=true`);
                        const d = await r.json();
                        const { temperature, windspeed, weathercode } = d.current_weather;
                        if (tempEl) tempEl.textContent = `${CODES[weathercode] || '🌍'} ${temperature}°C`;
                        if (statusEl) statusEl.textContent = weathercode <= 1 ? 'Despejado' : weathercode <= 3 ? 'Nublado' : 'Lluvia/Tormentas';
                        if (windEl) windEl.textContent = `Viento: ${windspeed} km/h`;
                        if (cityEl) cityEl.textContent = `Capital: ${city.name}`;
                        loader.style.opacity = '0';
                        if (dataUI) { dataUI.style.display = 'block'; dataUI.style.transform = 'scale(1)'; }
                    } catch (e) {
                        loader.innerHTML = `<span style="color:#ef4444;">⚠️ Error de red. Intenta de nuevo.</span>`;
                    }
                }
                btn.onclick = doFetch;
                doFetch();
            }
        },
        {
            "id": "project_portfolio",
            "shortTitle": "🌟 Tu Portfolio Personal",
            "title": "Proyecto Final: Portfolio que Impresiona",
            "content": `
                    <h2>Tu Carta de Presentación al Mundo</h2>
                    <p>Un portfolio profesional es tu primera impresión ante reclutadores y clientes. En este proyecto integrador construirás uno desde cero aplicando <strong>todo lo que aprendiste</strong>: HTML semántico, CSS Grid + Variables, JavaScript DOM y estética Glassmorphism.</p>

                    <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap:1rem; margin: 2rem 0;">
                        <div class="exercise-box" style="text-align:center; padding:1.5rem;">
                            <div style="font-size:2rem; margin-bottom:0.5rem;">🌐</div>
                            <strong>HTML Semántico</strong>
                            <p style="font-size:0.8rem; color:var(--text-secondary); margin-top:0.5rem;">&#60;header&#62;, &#60;section&#62;, &#60;article&#62;, &#60;footer&#62; para SEO</p>
                        </div>
                        <div class="exercise-box" style="text-align:center; padding:1.5rem;">
                            <div style="font-size:2rem; margin-bottom:0.5rem;">🎨</div>
                            <strong>CSS Variables + Grid</strong>
                            <p style="font-size:0.8rem; color:var(--text-secondary); margin-top:0.5rem;">Layout responsivo sin frameworks</p>
                        </div>
                        <div class="exercise-box" style="text-align:center; padding:1.5rem;">
                            <div style="font-size:2rem; margin-bottom:0.5rem;">⚡</div>
                            <strong>JS Interactivo</strong>
                            <p style="font-size:0.8rem; color:var(--text-secondary); margin-top:0.5rem;">Animaciones y renderizado dinámico</p>
                        </div>
                        <div class="exercise-box" style="text-align:center; padding:1.5rem;">
                            <div style="font-size:2rem; margin-bottom:0.5rem;">💎</div>
                            <strong>Glassmorphism</strong>
                            <p style="font-size:0.8rem; color:var(--text-secondary); margin-top:0.5rem;">Blur, transparencias y estética premium</p>
                        </div>
                    </div>

                    <h3>Las 5 Secciones de un Portfolio Efectivo</h3>
                    <div id="portfolio-sections-list" style="display:flex; flex-direction:column; gap:0.75rem; margin: 1rem 0;">
                    </div>

                    <div class="tip-box" style="border-color:#22c55e;">
                        <p class="box-title">🎯 El Truco del Reclutador</p>
                        <p style="font-size:0.9rem;">Un reclutador invierte <strong>menos de 10 segundos</strong> en decidir si lee tu portfolio. Tu Hero Section debe comunicar en 1 frase quién eres, qué haces y qué te diferencia. Descarga el template y personaliza esa sección primero.</p>
                    </div>

                    <h3>Técnica Pro: Scroll Reveal con IntersectionObserver</h3>
                    <pre><code>// Las tarjetas de proyectos aparecen cuando el usuario hace scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 }); // Se activa cuando el 10% es visible

document.querySelectorAll('.project-card').forEach(card => {
    observer.observe(card);
});</code></pre>
                `,
            "quiz": {
                "question": "¿Qué ventaja tiene usar `IntersectionObserver` para revelar elementos al hacer scroll vs. escuchar el evento `window.scroll`?",
                "options": [
                    "IntersectionObserver es más colorido visualmente",
                    "No hay diferencia, ambos producen el mismo rendimiento",
                    "IntersectionObserver no bloquea el hilo principal — el navegador calcula la visibilidad de forma asíncrona y eficiente",
                    "window.scroll es más moderno y recomendado"
                ],
                "correct": 2,
                "explanation": "El evento 'scroll' se dispara decenas de veces por segundo y ejecuta JS en el hilo principal, pudiendo causar lag. IntersectionObserver delega el cálculo al navegador (fuera del hilo JS), notificándote solo cuando el elemento entra/sale del viewport. Esto es mucho más eficiente para animaciones de entrada."
            },
            "projectStep": {
                "title": "Hito Final: portfolio-personal.html — Tu identidad digital",
                "description": "Descarga el template completo del Portfolio Personal con las 5 secciones, Glassmorphism, scroll reveal con IntersectionObserver y diseño completamente responsivo. Solo debes personalizar el contenido.",
                "downloadName": "portfolio-personal.html",
                "code": `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Portfolio profesional de [Tu Nombre] — Desarrollador Web especializado en HTML, CSS y JavaScript">
    <title>Portfolio — [Tu Nombre]</title>
    <style>
        :root {
            --accent: #6d5dfc;
            --accent2: #06b6d4;
            --bg: #0b0b18;
            --glass: rgba(255,255,255,0.04);
            --border: rgba(255,255,255,0.08);
            --text: #e2e8f0;
            --muted: #94a3b8;
        }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { font-family: 'Inter', system-ui, sans-serif; background: var(--bg); color: var(--text); overflow-x: hidden; }

        /* NAV */
        nav { position: fixed; top: 0; left: 0; right: 0; z-index: 100; background: rgba(11,11,24,0.8); backdrop-filter: blur(16px); border-bottom: 1px solid var(--border); padding: 1rem 2rem; display: flex; justify-content: space-between; align-items: center; }
        .nav-logo { font-weight: 800; font-size: 1.2rem; background: linear-gradient(135deg, var(--accent), var(--accent2)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .nav-links { display: flex; gap: 2rem; }
        .nav-links a { color: var(--muted); text-decoration: none; font-size: 0.9rem; transition: color 0.2s; }
        .nav-links a:hover { color: white; }

        /* HERO */
        .hero { min-height: 100vh; display: flex; align-items: center; justify-content: center; text-align: center; padding: 6rem 2rem 2rem; position: relative; }
        .hero::before { content: ''; position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 40%, rgba(109,93,252,0.15) 0%, transparent 60%); }
        .hero-content { position: relative; max-width: 700px; }
        .hero-tag { display: inline-block; padding: 0.35rem 1rem; border-radius: 99px; background: rgba(109,93,252,0.15); border: 1px solid rgba(109,93,252,0.3); color: #a5b4fc; font-size: 0.8rem; font-weight: 700; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 1.5rem; }
        .hero h1 { font-size: clamp(2.5rem, 8vw, 5rem); font-weight: 800; line-height: 1.1; margin-bottom: 1.5rem; }
        .hero h1 span { background: linear-gradient(135deg, var(--accent), var(--accent2)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .hero p { font-size: 1.15rem; color: var(--muted); line-height: 1.7; margin-bottom: 2.5rem; }
        .hero-btns { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }
        .btn-primary { padding: 0.85rem 2rem; background: var(--accent); color: white; border: none; border-radius: 50px; font-weight: 700; cursor: pointer; text-decoration: none; transition: transform 0.3s, box-shadow 0.3s; font-size: 0.95rem; }
        .btn-primary:hover { transform: translateY(-3px); box-shadow: 0 12px 30px rgba(109,93,252,0.35); }
        .btn-outline { padding: 0.85rem 2rem; background: transparent; color: white; border: 1px solid var(--border); border-radius: 50px; font-weight: 700; cursor: pointer; text-decoration: none; transition: border-color 0.3s, background 0.3s; font-size: 0.95rem; }
        .btn-outline:hover { border-color: var(--accent); background: rgba(109,93,252,0.1); }

        /* SECTIONS */
        section { padding: 6rem 2rem; max-width: 1100px; margin: 0 auto; }
        .section-title { font-size: 2rem; font-weight: 800; margin-bottom: 0.75rem; }
        .section-sub { color: var(--muted); margin-bottom: 3rem; }

        /* PROJECTS */
        .projects-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1.5rem; }
        .project-card { background: var(--glass); border: 1px solid var(--border); border-radius: 20px; padding: 2rem; transition: transform 0.4s, border-color 0.4s; opacity: 0; transform: translateY(30px); }
        .project-card.visible { opacity: 1; transform: translateY(0); transition: opacity 0.5s ease, transform 0.5s ease, border-color 0.3s; }
        .project-card:hover { transform: translateY(-6px) !important; border-color: var(--accent); }
        .project-icon { font-size: 2.5rem; margin-bottom: 1rem; }
        .project-card h3 { font-size: 1.2rem; margin-bottom: 0.75rem; }
        .project-card p { color: var(--muted); font-size: 0.9rem; line-height: 1.6; }
        .tags { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 1.25rem; }
        .tag { padding: 0.25rem 0.75rem; background: rgba(109,93,252,0.15); border: 1px solid rgba(109,93,252,0.25); border-radius: 99px; font-size: 0.72rem; color: #a5b4fc; font-weight: 700; }

        /* SKILLS */
        .skills-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 1rem; }
        .skill-card { background: var(--glass); border: 1px solid var(--border); border-radius: 16px; padding: 1.5rem 1rem; text-align: center; transition: transform 0.3s, border-color 0.3s; opacity: 0; transform: scale(0.9); }
        .skill-card.visible { opacity: 1; transform: scale(1); transition: opacity 0.4s ease, transform 0.4s ease, border-color 0.3s; }
        .skill-card:hover { transform: scale(1.05) !important; border-color: var(--accent2); }
        .skill-card span { font-size: 2rem; display: block; margin-bottom: 0.5rem; }
        .skill-card p { font-size: 0.82rem; color: var(--muted); font-weight: 600; }

        /* CONTACT */
        .contact-card { background: var(--glass); border: 1px solid var(--border); border-radius: 24px; padding: 3rem; text-align: center; }
        .contact-card h3 { font-size: 1.8rem; margin-bottom: 1rem; }
        .contact-card p { color: var(--muted); margin-bottom: 2rem; max-width: 500px; margin-left: auto; margin-right: auto; line-height: 1.7; }

        /* FOOTER */
        footer { text-align: center; padding: 2rem; border-top: 1px solid var(--border); color: #475569; font-size: 0.85rem; }
    </style>
</head>
<body>
    <!-- Navegación -->
    <nav>
        <span class="nav-logo">&lt;TuNombre /&gt;</span>
        <div class="nav-links">
            <a href="#proyectos">Proyectos</a>
            <a href="#habilidades">Habilidades</a>
            <a href="#contacto">Contacto</a>
        </div>
    </nav>

    <!-- Hero -->
    <header class="hero">
        <div class="hero-content">
            <span class="hero-tag">Disponible para proyectos</span>
            <h1>Hola, soy <span>[Tu Nombre]</span></h1>
            <p>Desarrollador Web Front-End apasionado por crear experiencias digitales rápidas, accesibles y con diseño premium. Especializado en HTML, CSS y JavaScript puro.</p>
            <div class="hero-btns">
                <a href="#proyectos" class="btn-primary">Ver mis proyectos →</a>
                <a href="mailto:tu@email.com" class="btn-outline">Contáctame</a>
            </div>
        </div>
    </header>

    <!-- Proyectos -->
    <section id="proyectos">
        <h2 class="section-title">✨ Proyectos Destacados</h2>
        <p class="section-sub">Aplicaciones construidas con tecnología web moderna.</p>
        <div class="projects-grid" id="projects-grid"></div>
    </section>

    <!-- Habilidades -->
    <section id="habilidades" style="background: rgba(255,255,255,0.01);">
        <h2 class="section-title">🛠️ Stack Tecnológico</h2>
        <p class="section-sub">Herramientas con las que construyo cada día.</p>
        <div class="skills-grid" id="skills-grid"></div>
    </section>

    <!-- Contacto -->
    <section id="contacto">
        <div class="contact-card">
            <h3>📬 ¿Trabajamos juntos?</h3>
            <p>Estoy abierto a oportunidades de empleo, proyectos freelance y colaboraciones open source.</p>
            <a href="mailto:tu@email.com" class="btn-primary">Enviar un correo →</a>
        </div>
    </section>

    <footer>
        <p>Construido con HTML, CSS y JavaScript · Sin frameworks · Solo habilidad. 🚀</p>
    </footer>

    <script>
        const projects = [
            { icon: '📊', title: 'Dashboard SPA', desc: 'Panel de administración con Fetch API, búsqueda en tiempo real y renderizado con DocumentFragment.', tags: ['JS', 'Fetch', 'DOM', 'Grid'] },
            { icon: '⚛️', title: 'Mini-Framework MVC', desc: 'Estado reactivo implementado con Proxy de JavaScript — sin React ni Vue.', tags: ['Proxy', 'MVC', 'ES6+'] },
            { icon: '✅', title: 'To-Do App Pro', desc: 'Gestor de tareas con LocalStorage, filtros dinámicos y animaciones CSS.', tags: ['LocalStorage', 'CSS', 'UX'] },
            { icon: '⛅', title: 'Weather App', desc: 'App del clima con Open-Meteo API, múltiples capitales y diseño adaptativo.', tags: ['API REST', 'Async/Await', 'JSON'] },
            { icon: '🎨', title: 'GlassLearn UI Kit', desc: 'Sistema de diseño Glassmorphism con componentes reutilizables y variables CSS.', tags: ['CSS Variables', 'Glassmorphism', 'Design System'] },
            { icon: '🤖', title: 'Próximo Proyecto', desc: 'En construcción — descúbrelo pronto en mi GitHub.', tags: ['Próximamente'] }
        ];

        const skills = [
            { name: 'HTML5', emoji: '🌐' }, { name: 'CSS3 / Grid', emoji: '🎨' },
            { name: 'JavaScript', emoji: '⚡' }, { name: 'Fetch API', emoji: '🌍' },
            { name: 'Git & GitHub', emoji: '🐙' }, { name: 'DOM', emoji: '🔧' },
            { name: 'Glassmorphism', emoji: '💎' }, { name: 'Responsive', emoji: '📱' }
        ];

        // Renderizar proyectos
        const projectsGrid = document.getElementById('projects-grid');
        const frag = document.createDocumentFragment();
        projects.forEach(p => {
            const card = document.createElement('div');
            card.className = 'project-card';
            card.innerHTML = \`
                <div class="project-icon">\${p.icon}</div>
                <h3>\${p.title}</h3>
                <p>\${p.desc}</p>
                <div class="tags">\${p.tags.map(t => \`<span class="tag">\${t}</span>\`).join('')}</div>
            \`;
            frag.appendChild(card);
        });
        projectsGrid.appendChild(frag);

        // Renderizar skills
        document.getElementById('skills-grid').innerHTML = skills.map(s =>
            \`<div class="skill-card"><span>\${s.emoji}</span><p>\${s.name}</p></div>\`
        ).join('');

        // Scroll reveal con IntersectionObserver (eficiente)
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.project-card, .skill-card').forEach(el => observer.observe(el));
    </script>
</body>
</html>`
            },
            "deliverables": [
                "To-Do App Pro (Código HTML/JS con persistencia en LocalStorage y filtros funcionales)",
                "Weather App (Consumo de API Open-Meteo en tiempo real con Async/Await y manejo de estados)",
                "Portfolio Personal (URL o código del proyecto con 5 secciones semánticas y animaciones de scroll)"
            ],
            "initScript": function() {
                const container = document.getElementById('portfolio-sections-list');
                if (!container) return;
                const sections = [
                    { num: '1', name: 'Hero Section', desc: '1 frase que define quién eres y qué construyes', color: '#6d5dfc', done: false },
                    { num: '2', name: 'Proyectos Destacados', desc: '3-4 proyectos con descripción, tech stack y link', color: '#06b6d4', done: false },
                    { num: '3', name: 'Stack Tecnológico', desc: 'Tus habilidades con íconos visuales atractivos', color: '#22c55e', done: false },
                    { num: '4', name: 'Sobre Mí', desc: 'Párrafo breve de perfil profesional y diferenciador', color: '#f59e0b', done: false },
                    { num: '5', name: 'Contacto', desc: 'Email, LinkedIn, GitHub — fáciles de encontrar', color: '#e11d48', done: false }
                ];
                sections.forEach((s, i) => {
                    const el = document.createElement('label');
                    el.style.cssText = 'display:flex; align-items:center; gap:1rem; cursor:pointer; padding:0.75rem 1rem; border-radius:10px; border:1px solid rgba(255,255,255,0.07); background:rgba(255,255,255,0.02); transition:background 0.2s;';
                    el.onmouseenter = () => el.style.background = 'rgba(255,255,255,0.05)';
                    el.onmouseleave = () => el.style.background = 'rgba(255,255,255,0.02)';
                    const cb = document.createElement('input');
                    cb.type = 'checkbox';
                    cb.style.cssText = 'width:18px; height:18px; accent-color:' + s.color + '; cursor:pointer; flex-shrink:0;';
                    const badge = document.createElement('span');
                    badge.textContent = s.num;
                    badge.style.cssText = `background:${s.color}22; border:1px solid ${s.color}44; color:${s.color}; width:28px; height:28px; display:flex; align-items:center; justify-content:center; border-radius:50%; font-size:0.8rem; font-weight:700; flex-shrink:0;`;
                    const info = document.createElement('div');
                    info.innerHTML = `<strong style="font-size:0.9rem;">${s.name}</strong><p style="font-size:0.8rem; color:var(--text-secondary); margin:0;">${s.desc}</p>`;
                    cb.onchange = () => { info.style.opacity = cb.checked ? '0.4' : '1'; };
                    el.appendChild(cb);
                    el.appendChild(badge);
                    el.appendChild(info);
                    container.appendChild(el);
                });
            }
        }
    ]
};
