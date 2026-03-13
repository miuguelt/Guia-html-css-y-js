// Módulo 11: Proyecto Final Masterclass - Enriquecido para el 100% del Masterclass
export const finalProjectModule = {
    "category": "Proyecto Final Masterclass",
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
                `,
            "projectStep": {
                "title": "Hito 40: Micro-Framework Reactive State",
                "description": "Implementa un sistema de gestión de estado usando Proxies para que tu Dashboard se actualice automáticamente sin recargar.",
                "code": "const state = new Proxy({ count: 0 }, {\n  set(target, key, value) {\n    target[key] = value;\n    document.getElementById('display').innerText = value;\n    return true;\n  }\n});",
                "downloadName": "reactive_state.js"
            },
            "quiz": [
                {
                    "question": "¿Qué objeto de JS permite 'interceptar' cambios en un objeto para crear reactividad?",
                    "options": [ "Object.freeze()", "JSON.parse()", "Proxy", "XMLHttpRequest" ],
                    "correct": 2,
                    "explanation": "El objeto Proxy permite definir comportamiento personalizado para operaciones fundamentales (como la asignación de propiedades)."
                }
            ]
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
                                <option value="all">Todos los roles</option>\n                                <option value="admin">Administrador</option>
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
                            <!-- Las tarjetas se inyectan del lado del cliente aquí -->
                        </div>
                    </div>
                `,
            "projectStep": {
                "title": "Hito 41: Integración Final del Dashboard",
                "description": "Une el Backend (Flask), el motor de plantillas (Jinja) y la reactividad del Frontend (JS) en el entregable final de la Masterclass.",
                "code": "/* Renderizado Final */\nasync function init() {\n  const data = await api.get('/projects');\n  render(data);\n  setupInteractivity();\n}",
                "downloadName": "glasslearn_final_project.zip"
            },
            "quiz": [
                {
                    "question": "¿Cual es el beneficio principal de usar DocumentFragment para inyectar múltiples elementos al DOM?",
                    "options": [
                        "Es más fácil de escribir que innerHTML",
                        "No consume memoria RAM",
                        "Minimiza los reflows del navegador al realizar una sola operación de inserción",
                        "Obliga al usuario a recargar la página"
                    ],
                    "correct": 2,
                    "explanation": "Manipular el DOM es costoso. DocumentFragment permite construir el árbol en memoria y aplicarlo de una vez."
                }
            ]
        }
    ]
};
