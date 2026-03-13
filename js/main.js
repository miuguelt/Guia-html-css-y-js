import { guideContent } from './content.js?v=13.0';
import { GamesEngine } from './content/games_engine.js';

// ─── Motor de renderizado Jinja simulado (v13.0) ─────────────────────────────
window.simpleJinjaRender = function (template, context = {}) {
    let output = template;
    output = output.replace(/\{#[\s\S]*?#\}/g, '');
    output = output.replace(/\{%\s*set\s+(\w+)\s*=\s*(.+?)\s*%\}/g, (_, varName, value) => {
        try { context[varName] = new Function('ctx', `with(ctx){return ${value}}`)(context); } 
        catch (e) { context[varName] = value.replace(/["']/g, ''); }
        return '';
    });
    output = output.replace(/\{%\s*for\s+(\w+)\s+in\s+(\w+)\s*%\}([\s\S]*?)\{%\s*endfor\s*%\}/g, (_, itemVar, listVar, body) => {
        const list = context[listVar];
        if (!Array.isArray(list)) return '';
        return list.map((item, idx) => {
            let rendered = body;
            const loopCtx = { ...context, [itemVar]: item, loop: { index: idx + 1, index0: idx, first: idx === 0, last: idx === list.length - 1, length: list.length } };
            rendered = rendered.replace(/\{\{\s*loop\.(\w+)\s*\}\}/g, (_, p) => loopCtx.loop[p] !== undefined ? loopCtx.loop[p] : '');
            rendered = rendered.replace(/\{\{\s*(\w+)\.(\w+)\s*\}\}/g, (_, obj, prop) => {
                const val = obj === itemVar ? (typeof item === 'object' ? item[prop] : '') : (context[obj] ? context[obj][prop] : '');
                return val !== undefined ? val : '';
            });
            rendered = rendered.replace(/\{\{\s*(\w+)\s*(?:\|\s*(\w+)(?:\(([^)]*)?\))?)?\s*\}\}/g, (_, v, filter, filterArg) => {
                let val = v === itemVar ? item : (loopCtx[v] !== undefined ? loopCtx[v] : '');
                return applyFilters(val, filter, filterArg);
            });
            return rendered;
        }).join('');
    });
    output = output.replace(/\{%\s*if\s+(.+?)\s*%\}([\s\S]*?)\{%\s*endif\s*%\}/g, (_, condition, body) => {
        try { if (new Function('ctx', `with(ctx){return !!(${condition})}`)(context)) return body; } catch (e) {}
        return '';
    });
    output = output.replace(/\{\{\s*(\w+)\s*(?:\|\s*(\w+)(?:\(([^)]*)?\))?)?\s*\}\}/g, (_, varName, filter, filterArg) => {
        const val = context[varName] !== undefined ? context[varName] : '';
        return applyFilters(val, filter, filterArg);
    });
    function applyFilters(val, filter, arg) {
        if (!filter) return val;
        switch (filter) {
            case 'upper': return String(val).toUpperCase();
            case 'lower': return String(val).toLowerCase();
            case 'capitalize': return String(val).charAt(0).toUpperCase() + String(val).slice(1).toLowerCase();
            case 'safe': return val;
            default: return val;
        }
    }
    return output.trim();
};

// ─── Score Manager (v14.0) ──────────────────────────────────────────────────
class ScoreManager {
    constructor() {
        this.xp = parseInt(localStorage.getItem('antigravity_xp')) || 0;
        this.levelData = [
            { name: 'Explorador', min: 0, max: 199, icon: '🌱' },
            { name: 'Constructor', min: 200, max: 499, icon: '🔧' },
            { name: 'Desarrollador', min: 500, max: 999, icon: '⚡' },
            { name: 'Senior Dev', min: 1000, max: 1999, icon: '🚀' },
            { name: 'Masterclass', min: 2000, max: Infinity, icon: '🏆' }
        ];
    }

    addXP(amount) {
        this.xp += amount;
        localStorage.setItem('antigravity_xp', this.xp);
        this.updateUI();
        window.showNotify(`+${amount} XP ganado!`, 'success');
    }

    jumpToModule(moduleId, levelIndex = 0) {
        if (!guideContent[moduleId]) {
            window.showNotify(`Módulo ${moduleId} no encontrado`, 'warning');
            return;
        }
        this.currentModuleId = moduleId;
        this.currentLevelIndex = levelIndex;
        this.renderSidebar();
        this.render();
        window.showNotify(`Saltando a: ${guideContent[moduleId].category || moduleId}`, 'info');
    }

    getCurrentLevel() {
        return this.levelData.find(l => this.xp >= l.min && this.xp <= l.max) || this.levelData[0];
    }

    getProgressToNext() {
        const current = this.getCurrentLevel();
        if (current.max === Infinity) return 100;
        const totalNeeded = current.max - current.min;
        const earnedInLevel = this.xp - current.min;
        return Math.min((earnedInLevel / totalNeeded) * 100, 100);
    }

    updateUI() {
        const xpText = document.getElementById('xp-count');
        const progress = document.getElementById('level-progress');
        
        if (xpText) xpText.textContent = `${this.xp} pts`;
        if (progress) progress.style.width = `${this.getProgressToNext()}%`;
    }
}

// ─── Clase Principal Antigravity v13.0 ───────────────────────────────────────
class DevGuideApp {
    constructor() {
        this.scoreManager = new ScoreManager();
        this.contentArea = document.getElementById('contentArea');
        this.breadcrumb = document.getElementById('breadcrumb');
        this.searchTrigger = document.getElementById('search-trigger');
        this.navMenu = document.getElementById('nav-menu');
        
        this.currentModuleId = 'intro';
        this.currentLevelIndex = 0;
        
        this.visitedLevels = new Set(JSON.parse(localStorage.getItem('devguide_visited_v1') || '[]'));

        this.initCommandPalette();
        this.renderSidebar();
        this.initAccentController(); 
        this.initBackToTop();
        this.initEventListeners(); // ← FIX: Menú móvil y búsqueda
        this.render();
        this.updateGlobalProgress();
        this.scoreManager.updateUI();
        this.hideSplash();
    }

    initCommandPalette() {
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                this.toggleSearch();
            }
        });
    }


    hideSplash() {
        const splash = document.getElementById('initialSplash');
        if (splash) {
            splash.style.opacity = '0';
            setTimeout(() => splash.style.display = 'none', 500);
        }
    }

    markLevelVisited(moduleId, levelId) {
        const key = `${moduleId}::${levelId}`;
        if (!this.visitedLevels.has(key)) {
            this.visitedLevels.add(key);
            localStorage.setItem('devguide_visited_v1', JSON.stringify([...this.visitedLevels]));
            this.scoreManager.addXP(25); // +25 XP por tema nuevo visto
            
            // Actualizar visualmente el check en el sidebar
            const activeBtn = document.querySelector('.nav-btn.active');
            if (activeBtn) {
                const check = activeBtn.querySelector('.completed-check');
                if (check) check.classList.add('visible');
            }
        }
    }

    updateGlobalProgress() {
        let totalLevels = 0;
        Object.values(guideContent).forEach(mod => { totalLevels += mod.levels.length; });
        const progressPercent = Math.min((this.visitedLevels.size / totalLevels) * 100, 100);
        const progressFill = document.getElementById('level-progress');
        if (progressFill) progressFill.style.width = `${progressPercent}%`;
    }

    renderSidebar() {
        if (!this.navMenu) return;
        this.navMenu.innerHTML = '';
        
        Object.entries(guideContent).forEach(([id, module]) => {
            const group = document.createElement('div');
            group.className = `category-group ${id === this.currentModuleId ? 'active' : ''}`;
            
            const btn = document.createElement('button');
            btn.className = `category-btn ${id === this.currentModuleId ? 'open' : ''}`;
            btn.innerHTML = `
                <span>${module.category || module.title}</span>
                <i class="fas fa-chevron-down category-icon"></i>
            `;
            btn.onclick = () => {
                const items = group.querySelector('.category-items');
                btn.classList.toggle('open');
                items.classList.toggle('open');
            };
            
            const list = document.createElement('ul');
            list.className = `category-items ${id === this.currentModuleId ? 'open' : ''}`;
            
            module.levels.forEach((level, idx) => {
                const li = document.createElement('li');
                li.className = 'nav-item';
                
                const key = `${id}::${level.id || idx}`;
                const isVisited = this.visitedLevels.has(key);
                
                const navBtn = document.createElement('button');
                navBtn.className = `nav-btn ${id === this.currentModuleId && idx === this.currentLevelIndex ? 'active' : ''}`;
                navBtn.innerHTML = `
                    <span class="nav-title">${level.shortTitle}</span>
                    <div class="nav-btn-icons">
                        <span class="completed-check ${isVisited ? 'visible' : ''}">✓</span>
                        <div class="diff-dot beginner"></div>
                    </div>
                `;
                navBtn.onclick = (e) => {
                    e.stopPropagation();
                    this.currentModuleId = id;
                    this.currentLevelIndex = idx;
                    this.render();
                    this.updateGlobalProgress();
                    // Sync active state in sidebar
                    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
                    navBtn.classList.add('active');
                };
                
                li.appendChild(navBtn);
                list.appendChild(li);
            });
            
            group.appendChild(btn);
            group.appendChild(list);
            this.navMenu.appendChild(group);
        });
    }

    /**
     * Carga un módulo y opcionalmente un nivel
     * @param {string} moduleId 
     * @param {number} levelIndex 
     */
    loadModule(moduleId, levelIndex = 0) {
        if (!guideContent[moduleId]) {
            console.error(`Módulo no encontrado: ${moduleId}`);
            window.showNotify(`Módulo ${moduleId} no encontrado`, 'warning');
            return;
        }
        console.log(`[Antigravity Navigation] Cargando módulo: ${moduleId}, Nivel: ${levelIndex}`);
        this.currentModuleId = moduleId;
        this.currentLevelIndex = levelIndex;
        this.renderSidebar();
        this.render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    initEventListeners() {
        if (this.searchTrigger) {
            this.searchTrigger.addEventListener('click', () => this.toggleSearch());
        }
        
        // Mobile Menu
        const mobileBtn = document.getElementById('mobileMenuBtn');
        const sidebar = document.querySelector('.sidebar-elite');
        if (mobileBtn && sidebar) {
            mobileBtn.onclick = () => sidebar.classList.toggle('active');
        }
    }

    initBackToTop() {
        const btn = document.getElementById('backToTop');
        if (!btn) return;

        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                btn.classList.add('visible');
            } else {
                btn.classList.remove('visible');
            }
        });

        btn.onclick = () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        };
    }

    initAccentController() {
        const dots = document.querySelectorAll('.accent-dot');
        const savedColor = localStorage.getItem('antigravity_accent') || '#6d5dfc';
        
        document.documentElement.style.setProperty('--accent-primary', savedColor);
        
        dots.forEach(dot => {
            if (dot.dataset.color === savedColor) dot.classList.add('active');
            else dot.classList.remove('active');

            dot.addEventListener('click', () => {
                const color = dot.dataset.color;
                document.documentElement.style.setProperty('--accent-primary', color);
                localStorage.setItem('antigravity_accent', color);
                
                dots.forEach(d => d.classList.remove('active'));
                dot.classList.add('active');
                
                window.showNotify(`Color de acento actualizado`, 'info');
            });
        });
    }

    render() {
        const module = guideContent[this.currentModuleId];
        if (!module) return;
        const level = module.levels[this.currentLevelIndex];

        // Update Breadcrumb & Page Title
        if (this.breadcrumb) {
            this.breadcrumb.textContent = `${module.category || module.title || 'Guía'} / ${level.shortTitle}`;
        }
        const pageTitle = document.getElementById('pageTitle');
        if (pageTitle) {
            pageTitle.textContent = level.title;
        }

        // Update Sidebar Active State
        document.querySelectorAll('.category-group').forEach(g => g.classList.remove('active'));
        const activeGroup = this.navMenu.querySelector(`.category-group:nth-child(${Object.keys(guideContent).indexOf(this.currentModuleId) + 1})`);
        if (activeGroup) {
            activeGroup.classList.add('active');
            activeGroup.querySelector('.category-btn').classList.add('open');
            activeGroup.querySelector('.category-items').classList.add('open');
        }

        document.querySelectorAll('.nav-btn').forEach((btn, idx) => {
             // This is a bit expensive, but ensures sync if we navigate via 'nextLevel'
        });
        // More efficient sync for performance
        const allNavBtns = this.navMenu.querySelectorAll('.nav-btn');
        let globalIdx = 0;
        Object.entries(guideContent).forEach(([id, mod]) => {
            mod.levels.forEach((l, i) => {
                if (id === this.currentModuleId && i === this.currentLevelIndex) {
                    allNavBtns[globalIdx].classList.add('active');
                    allNavBtns[globalIdx].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                } else {
                    allNavBtns[globalIdx].classList.remove('active');
                }
                globalIdx++;
            });
        });

        // Glassmorphism Bento Rendering
        this.contentArea.innerHTML = `
            <div class="bento-grid">
                <!-- Main Content Card -->
                <div class="bento-card large glass-card spotlight-target animate-slide-up" style="animation-delay: 0.1s">
                    <div class="card-header">
                        <span class="badge">Lección ${this.currentLevelIndex + 1}</span>
                        <h2>${level.title}</h2>
                    </div>
                    <div class="content-body">${level.content}</div>
                    
                    ${level.projectStep ? `
                        <div class="project-step-box glass-panel mt-4 animate-reveal">
                            <div class="step-badge">🚀 Masterclass: Paso del Proyecto</div>
                            <h4>${level.projectStep.title}</h4>
                            <p>${level.projectStep.description}</p>
                            <div class="code-header">
                                <span><i class="fas fa-code"></i> Fragmento del Hito</span>
                                <button class="copy-btn mini" onclick="app.downloadStep(\`${(level.projectStep.code || '').replace(/`/g, '\\`').replace(/"/g, '&quot;')}\`, '${level.projectStep.downloadName}')">
                                    <i class="fas fa-download"></i> Descargar .html
                                </button>
                            </div>
                            <pre class="language-html"><code>${this.escapeHTML(level.projectStep.code)}</code></pre>
                        </div>
                    ` : ''}

                    ${level.quiz ? this.renderQuiz(level.quiz) : ''}

                    <div class="card-footer mt-4">
                        <button class="glass-btn btn-primary" onclick="app.nextLevel()">Siguiente Nivel <i class="fas fa-arrow-right"></i></button>
                    </div>
                </div>

                <!-- Sidebar Info Cards -->
                <div class="bento-sidebar">
                    ${level.deliverables && level.deliverables.length > 0 ? `
                        <div class="bento-card small glass-card spotlight-target animate-slide-up" style="animation-delay: 0.2s">
                            <h3>Entregables</h3>
                            <ul class="deliverable-list">
                                ${level.deliverables.map(d => `<li><i class="fas fa-check-circle"></i> ${d}</li>`).join('')}
                            </ul>
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
        
        window.scrollTo(0, 0);
        this.markLevelVisited(this.currentModuleId, level.id || this.currentLevelIndex);
        this.updateGlobalProgress();
        this.initScripts(level);
    }

    renderQuiz(quiz) {
        const quizList = Array.isArray(quiz) ? quiz : [quiz];
        
        return quizList.map((q, qIdx) => {
            if (!q || !q.question) return '';
            return `
                <div class="quiz-container glass-panel mt-4 animate-reveal">
                    <div class="quiz-header">
                        <h4><i class="fas fa-brain"></i> Reto Maestro ${quizList.length > 1 ? (qIdx + 1) : ''}</h4>
                    </div>
                    <p class="quiz-question">${this.escapeHTML(q.question)}</p>
                    <div class="quiz-options">
                        ${q.options.map((opt, i) => {
                            const cleanExp = (q.explanation || '').replace(/`/g, '\\`').replace(/"/g, '&quot;');
                            const escapedOpt = this.escapeHTML(opt);
                            return `
                                <button class="quiz-opt spotlight-target" onclick="app.checkQuiz(${i}, ${q.correct}, \`${cleanExp}\`, this)">
                                    ${escapedOpt}
                                </button>
                            `;
                        }).join('')}
                    </div>
                    <div id="quiz-feedback-${qIdx}" class="quiz-feedback-box mt-2"></div>
                </div>
            `;
        }).join('');
    }

    checkQuiz(selected, correct, explanation = '', btnElement) {
        const feedbackContainer = btnElement.closest('.quiz-container').querySelector('.quiz-feedback-box');
        const allOpts = btnElement.closest('.quiz-options').querySelectorAll('.quiz-opt');

        if (selected === correct) {
            btnElement.classList.add('correct-pulse');
            feedbackContainer.innerHTML = `
                <div class="feedback-success animate-pop-in">
                    <i class="fas fa-check-circle"></i>
                    <span>¡Excelencia Técnica! +25 XP</span>
                    ${explanation ? `<p class="explanation-text">${explanation}</p>` : ''}
                </div>
            `;
            this.scoreManager.addXP(25);
            allOpts.forEach(b => {
                b.disabled = true;
                if(b !== btnElement) b.style.opacity = '0.5';
            });
            this.createMiniConfetti(btnElement);
        } else {
            btnElement.classList.add('error-shake');
            feedbackContainer.innerHTML = `
                <div class="feedback-error animate-shake">
                    <i class="fas fa-times-circle"></i>
                    <span>No es correcto, revisa el concepto Maestro.</span>
                </div>
            `;
            setTimeout(() => btnElement.classList.remove('error-shake'), 500);
        }
    }

    createMiniConfetti(origin) {
        const rect = origin.getBoundingClientRect();
        for(let i=0; i<10; i++) {
            const p = document.createElement('div');
            p.className = 'confetti-mini';
            p.style.left = (rect.left + rect.width/2) + 'px';
            p.style.top = (rect.top + rect.height/2) + 'px';
            p.style.backgroundColor = `var(--accent-primary)`;
            document.body.appendChild(p);
            setTimeout(() => p.remove(), 1000);
        }
    }

    nextLevel() {
        const moduleIds = Object.keys(guideContent);
        const currentModuleIndex = moduleIds.indexOf(this.currentModuleId);
        const module = guideContent[this.currentModuleId];

        if (this.currentLevelIndex < module.levels.length - 1) {
            // Avanzar al siguiente nivel dentro del mismo módulo
            this.currentLevelIndex++;
            this.scoreManager.addXP(50);
            this.render();
        } else {
            // Intentar saltar al siguiente módulo
            if (currentModuleIndex < moduleIds.length - 1) {
                const nextModuleId = moduleIds[currentModuleIndex + 1];
                this.currentModuleId = nextModuleId;
                this.currentLevelIndex = 0;
                
                this.scoreManager.addXP(100); // Bonificación por completar módulo
                window.showNotify(`¡Módulo Completado! Iniciando: ${guideContent[nextModuleId].category || nextModuleId}`, "success");
                
                this.renderSidebar(); // Refrescar sidebar para mostrar el nuevo módulo activo
                this.render();
            } else {
                // Fin de la guía
                this.scoreManager.addXP(200);
                window.showNotify("¡Has completado toda la guía! Eres un Masterclass! 🏆", "success");
            }
        }
        this.updateGlobalProgress();
    }

    toggleSearch() {
        const query = prompt("🔍 Buscar lección (ej: Tablas, Selectores):");
        if (!query) return;

        for (const [modId, module] of Object.entries(guideContent)) {
            const foundIdx = module.levels.findIndex(l => 
                l.title.toLowerCase().includes(query.toLowerCase()) || 
                l.shortTitle.toLowerCase().includes(query.toLowerCase()) ||
                l.content.toLowerCase().includes(query.toLowerCase())
            );
            if (foundIdx !== -1) {
                this.currentModuleId = modId;
                this.currentLevelIndex = foundIdx;
                this.render();
                window.showNotify(`Saltando a: ${module.levels[foundIdx].shortTitle}`, "success");
                return;
            }
        }
        window.showNotify("No se encontró ninguna lección", "warning");
    }

    initScripts(level) {
        if (typeof level.initScript === 'function') level.initScript(GamesEngine);
        
        // Sync Visuals
        if (level.visuals && level.visuals.includes('box_model_3d')) {
            const container = document.getElementById('box-model-viz');
            if (container) this.renderBoxModelViz(container);
        }
    }

    renderBoxModelViz(container) {
        container.innerHTML = '<div class="box-model-3d">Visualización 3D Activa</div>';
    }

    downloadStep(code, filename) {
        const blob = new Blob([code], { type: 'text/html' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
        
        // Feedback WOW: Confetti
        this.createConfetti();
        this.scoreManager.addXP(50);
        window.showNotify(`¡Hito Descargado! +50 XP ganado`, 'success');
    }

    createConfetti() {
        for(let i=0; i<30; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti-particle';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 70%, 60%)`;
            confetti.style.animationDuration = (Math.random() * 2 + 1) + 's';
            document.body.appendChild(confetti);
            setTimeout(() => confetti.remove(), 3000);
        }
    }

    escapeHTML(str) {
        if (!str) return '';
        return str.replace(/[&<>"']/g, m => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        }[m]));
    }
}

// ─── Global Helpers ─────────────────────────────────────────────────────────
window.showNotify = function (msg, type = 'info') {
    const notify = document.createElement('div');
    notify.className = `antigravity-notify ${type} glass-card`;
    notify.style.cssText = "position:fixed; top:20px; right:20px; padding:15px 25px; z-index:2000; animation:slideIn 0.5s forwards;";
    notify.innerHTML = `<strong>${type === 'success' ? '🚀' : '🧠'}</strong> ${msg}`;
    document.body.appendChild(notify);
    setTimeout(() => notify.remove(), 4000);
};

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    window.app = new DevGuideApp();
    
    // Exposición Global de Navegación (DNA Antigravity v14.0)
    window.loadModule = (id, idx = 0) => window.app.loadModule(id, idx);
    window.jumpToModule = (id, idx = 0) => window.app.loadModule(id, idx); // Alias para compatibilidad
    
    // Inyección de Herramientas Premium: X-Ray Debugger
    window.XRayDebugger = {
        active: false,
        tooltip: null,
        init() {
            this.tooltip = document.createElement('div');
            this.tooltip.className = 'glass-panel';
            this.tooltip.style.cssText = `
                position: fixed; pointer-events: none; z-index: 10000;
                padding: 12px; font-family: 'Fira Code', monospace;
                font-size: 11px; background: rgba(13, 17, 23, 0.9);
                border: 1px solid var(--accent-primary); color: var(--accent-primary);
                display: none; max-width: 350px; white-space: pre-wrap;
                box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);
                backdrop-filter: blur(12px); border-radius: 10px;
                line-height: 1.4;
            `;
            document.body.appendChild(this.tooltip);

            window.addEventListener('mousemove', (e) => {
                if (!this.active) return;
                this.tooltip.style.left = (e.clientX + 20) + 'px';
                this.tooltip.style.top = (e.clientY + 20) + 'px';
                
                const target = e.target;
                if (target && target !== this.tooltip && !target.closest('.glass-panel')) {
                    const tag = target.tagName.toLowerCase();
                    const id = target.id ? `#${target.id}` : '';
                    const classes = target.className ? `.${Array.from(target.classList).join('.')}` : '';
                    this.tooltip.innerHTML = `<span style="color: #ffde59;">&lt;${tag}${id}${classes}&gt;</span>\n<span style="color: #888;">${target.innerText.substring(0, 50)}...</span>`;
                    this.tooltip.style.display = 'block';
                } else {
                    this.tooltip.style.display = 'none';
                }
            });

            window.addEventListener('keydown', (e) => {
                if (e.shiftKey && e.key.toLowerCase() === 'x') this.toggle();
            });
        },
        toggle() {
            this.active = !this.active;
            this.tooltip.style.display = 'none';
            window.showNotify(`X-RAY MODE: ${this.active ? 'ACTIVADO 🟢' : 'DESACTIVADO 🔴'}`, this.active ? 'success' : 'warning');
        }
    };
    window.XRayDebugger.init();
});
