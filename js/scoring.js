// ═══════════════════════════════════════════════════════════════════════════
//  GlassLearn — Motor de Puntuación v1.0
//  Antigravity Scoring Engine
//  Persiste en: localStorage['gl_scoring_v1']
// ═══════════════════════════════════════════════════════════════════════════

window.ScoringEngine = (function () {

    // ── Constantes de puntos ──────────────────────────────────────────────
    const POINTS = {
        quiz_correct:       10,   // Por cada respuesta correcta en quiz
        quiz_perfect_bonus:  5,   // Bonus si TODAS las respuestas del quiz son correctas
        quiz_first_try:      5,   // Bonus primera vez (sin fallo previo)
        game_completed:     20,   // Juego didáctico completado
        exercise_completed: 15,   // Ejercicio guiado marcado como completado
        deliverable_done:   10,   // Entregable marcado como completado
    };

    // ── Niveles del Aprendiz ──────────────────────────────────────────────
    const LEVELS = [
        {
            id: 'explorador',
            emoji: '🌱',
            label: 'Explorador',
            min: 0,
            max: 199,
            color: '#22c55e',
            description: 'Estás dando tus primeros pasos. ¡Cada línea de código cuenta!',
            badge: 'Nivel 1 — Iniciando el Camino',
            tip: 'Completa más ejercicios y quizzes para subir de nivel.',
        },
        {
            id: 'constructor',
            emoji: '🔧',
            label: 'Constructor',
            min: 200,
            max: 499,
            color: '#3b82f6',
            description: 'Ya sabes construir cosas reales. ¡Tienes los fundamentos sólidos!',
            badge: 'Nivel 2 — Manos en el Código',
            tip: 'Sigue practicando para convertirte en Desarrollador.',
        },
        {
            id: 'desarrollador',
            emoji: '⚡',
            label: 'Desarrollador',
            min: 500,
            max: 999,
            color: '#8b5cf6',
            description: 'Tienes flujo de trabajo real. Resuelves problemas con código limpio.',
            badge: 'Nivel 3 — Flujo Profesional',
            tip: 'Estás a muy poco de alcanzar el nivel Senior Dev.',
        },
        {
            id: 'senior_dev',
            emoji: '🚀',
            label: 'Senior Dev',
            min: 1000,
            max: 1999,
            color: '#f59e0b',
            description: 'Eres un arquitecto de soluciones. Dominas patrones y buenas prácticas.',
            badge: 'Nivel 4 — Arquitecto de Soluciones',
            tip: '¡Solo el Masterclass te espera arriba!',
        },
        {
            id: 'masterclass',
            emoji: '🏆',
            label: 'Masterclass',
            min: 2000,
            max: Infinity,
            color: '#e11d48',
            description: '¡Eres de la élite del desarrollo! Dominas HTML, CSS y JavaScript a fondo.',
            badge: 'Nivel 5 — Élite del Desarrollo',
            tip: 'Comparte tu conocimiento. Los maestros enseñan.',
        },
    ];

    const STORAGE_KEY = 'gl_scoring_v1';

    // ── Estado interno ────────────────────────────────────────────────────
    function loadState() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return { total: 0, breakdown: {}, completedGames: [], completedExercises: [], completedDeliverables: [], stability: 100, xp: 0, badges: [] };
            const state = JSON.parse(raw);
            if (state.stability === undefined) state.stability = 100;
            return state;
        } catch (e) {
            return { total: 0, breakdown: {}, completedGames: [], completedExercises: [], completedDeliverables: [], stability: 100, xp: 0, badges: [] };
        }
    }

    function saveState(state) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (e) { /* silencioso */ }
    }

    // Sistema de XP y Logros (v2.0 Gen Z)
    function addXP(amount) {
        const state = loadState();
        state.xp = (state.xp || 0) + amount;
        saveState(state);
        checkBadges();
        updateXPUI();
    }

    function checkBadges() {
        const state = loadState();
        if (!state.badges) state.badges = [];

        if (state.xp >= 1000 && !state.badges.includes('html_master')) {
            state.badges.push('html_master');
            notifyBadge('HTML Master 🧱');
            saveState(state);
        }
        if (state.xp >= 2500 && !state.badges.includes('css_ninja')) {
            state.badges.push('css_ninja');
            notifyBadge('CSS Ninja 🎨');
            saveState(state);
        }
    }

    function notifyBadge(name) {
        const toast = document.createElement('div');
        toast.className = 'glass-panel badge-toast';
        toast.innerHTML = `🎉 ¡NUEVO LOGRO! <br> <strong>${name}</strong>`;
        toast.style.cssText = `
            position: fixed; bottom: 20px; right: 20px; 
            padding: 1.5rem; background: rgba(0, 255, 204, 0.2);
            border: 1px solid #00ffcc; border-radius: 15px;
            backdrop-filter: blur(16px); z-index: 9999;
            animation: slideIn 0.5s ease-out;
        `;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 5000);
    }

    function updateXPUI() {
        const xpEl = document.getElementById('global-xp');
        if (xpEl) xpEl.innerText = loadState().xp || 0;
    }

    // ── API Pública ───────────────────────────────────────────────────────
    function addPoints(type, meta = {}) {
        const pts = POINTS[type];
        if (!pts) return 0;

        const state = loadState();
        state.total = (state.total || 0) + pts;
        state.breakdown[type] = (state.breakdown[type] || 0) + pts;
        
        // Bonus de estabilidad: Recuperar un poco de estabilidad al acertar
        state.stability = Math.min(100, (state.stability || 100) + 2);
        
        saveState(state);

        _updateHUD();
        _spawnFloatingPoints(pts, meta.originEl);
        return pts;
    }

    function removeStability(amount) {
        const state = loadState();
        state.stability = Math.max(0, (state.stability || 100) - amount);
        saveState(state);
        _updateHUD();
        
        if (state.stability <= 0) {
            _triggerSystemCollapse();
        } else {
            _triggerWarningEffect();
        }
    }

    function _triggerWarningEffect() {
        document.body.classList.add('system-warning');
        setTimeout(() => document.body.classList.remove('system-warning'), 500);
    }

    function _triggerSystemCollapse() {
        const overlay = document.createElement('div');
        overlay.className = 'collapse-overlay';
        overlay.innerHTML = `
            <div class="collapse-box glass-panel">
                <h1 class="collapse-title">⚠️ SYSTEM COLLAPSE</h1>
                <p>La estabilidad del núcleo ha llegado a 0%. El entorno de aprendizaje se ha corrompido.</p>
                <button onclick="window.ScoringEngine.reset(); location.reload();" class="collapse-btn">REBOOT SYSTEM</button>
            </div>
        `;
        document.body.appendChild(overlay);
    }

    function getTotal() {
        return loadState().total || 0;
    }

    function getBreakdown() {
        return loadState().breakdown || {};
    }

    function isGameCompleted(gameId) {
        return (loadState().completedGames || []).includes(gameId);
    }

    function markGameCompleted(gameId) {
        const state = loadState();
        if (!state.completedGames) state.completedGames = [];
        if (state.completedGames.includes(gameId)) return false;
        state.completedGames.push(gameId);
        saveState(state);
        addPoints('game_completed');
        return true;
    }

    function isExerciseCompleted(xId) {
        return (loadState().completedExercises || []).includes(xId);
    }

    function markExerciseCompleted(xId) {
        const state = loadState();
        if (!state.completedExercises) state.completedExercises = [];
        if (state.completedExercises.includes(xId)) return false;
        state.completedExercises.push(xId);
        saveState(state);
        addPoints('exercise_completed');
        return true;
    }

    function isDeliverableCompleted(dId) {
        return (loadState().completedDeliverables || []).includes(dId);
    }

    function markDeliverableCompleted(dId) {
        const state = loadState();
        if (!state.completedDeliverables) state.completedDeliverables = [];
        if (state.completedDeliverables.includes(dId)) return false;
        state.completedDeliverables.push(dId);
        saveState(state);
        addPoints('deliverable_done');
        return true;
    }

    function classifyLearner(pts) {
        const total = (pts !== undefined) ? pts : getTotal();
        return LEVELS.find(l => total >= l.min && total <= l.max) || LEVELS[0];
    }

    function reset() {
        localStorage.removeItem(STORAGE_KEY);
        _updateHUD();
    }

    // ── HUD de Puntos (Topbar) ────────────────────────────────────────────
    function _updateHUD() {
        const state = loadState();
        const total = state.total || 0;
        const stability = state.stability || 100;
        const level = classifyLearner(total);
        
        // Actualizar HUD de Puntos
        const hud = document.getElementById('scoreHUD');
        if (hud) {
            hud.innerHTML = `
                <span class="hud-points-icon">⚡</span>
                <span class="hud-points-value">${total.toLocaleString()}</span>
                <span class="hud-points-label">pts</span>
                <span class="hud-level-sep">·</span>
                <span class="hud-level-emoji">${level.emoji}</span>
                <span class="hud-level-name">${level.label}</span>
            `;
            hud.title = `${total} puntos acumulados — Nivel: ${level.label}`;
            hud.style.setProperty('--hud-color', level.color);
        }

        // Actualizar HUD de Estabilidad
        const stabFill = document.getElementById('stability-fill');
        const stabText = document.getElementById('stability-percent');
        if (stabFill && stabText) {
            stabFill.style.width = `${stability}%`;
            stabText.innerText = `${Math.round(stability)}%`;
            
            if (stability < 30) {
                stabFill.style.background = 'linear-gradient(90deg, #ff4b2b, #ff416c)';
                stabFill.classList.add('critical-stability');
            } else {
                stabFill.style.background = 'linear-gradient(90deg, #00d2ff, #3a7bd5)';
                stabFill.classList.remove('critical-stability');
            }
        }
    }

    // ── Puntos flotantes (animación +N pts) ──────────────────────────────
    function _spawnFloatingPoints(pts, originEl) {
        const el = document.createElement('div');
        el.className = 'points-float';
        el.textContent = `+${pts} pts`;

        let x = window.innerWidth / 2;
        let y = window.innerHeight / 3;

        if (originEl) {
            const rect = originEl.getBoundingClientRect();
            x = rect.left + rect.width / 2;
            y = rect.top;
        }

        el.style.left = x + 'px';
        el.style.top = y + 'px';
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 1600);
    }

    // ── Modal de Clasificación ────────────────────────────────────────────
    function showLevelModal() {
        const total = getTotal();
        const current = classifyLearner(total);
        const bd = getBreakdown();

        // Calcular progreso al siguiente nivel
        const nextLevel = LEVELS.find(l => l.min > total);
        const pctToNext = nextLevel
            ? Math.round(((total - current.min) / (nextLevel.min - current.min)) * 100)
            : 100;

        // Tabla de desglose
        const breakdownRows = [
            { label: 'Respuestas de quiz', key: 'quiz_correct', icon: '📝' },
            { label: 'Bonus quiz perfecto', key: 'quiz_perfect_bonus', icon: '🎯' },
            { label: 'Bonus primer intento', key: 'quiz_first_try', icon: '⚡' },
            { label: 'Juegos completados', key: 'game_completed', icon: '🎮' },
            { label: 'Ejercicios completados', key: 'exercise_completed', icon: '✅' },
            { label: 'Entregables completados', key: 'deliverable_done', icon: '📁' },
        ].filter(r => bd[r.key] > 0);

        const breakdownHTML = breakdownRows.length > 0
            ? breakdownRows.map(r => `
                <div class="level-breakdown-row">
                    <span class="lbr-icon">${r.icon}</span>
                    <span class="lbr-label">${r.label}</span>
                    <span class="lbr-pts">+${bd[r.key]} pts</span>
                </div>`).join('')
            : `<p style="text-align:center;opacity:0.5;margin:1rem 0;">Completa retos para acumular puntos.</p>`;

        // Render de todos los niveles
        const levelsHTML = LEVELS.map(l => {
            const isActive = l.id === current.id;
            const isUnlocked = total >= l.min;
            return `
            <div class="level-tier ${isActive ? 'active' : ''} ${isUnlocked && !isActive ? 'unlocked' : ''}">
                <span class="tier-emoji">${l.emoji}</span>
                <div class="tier-info">
                    <strong>${l.label}</strong>
                    <span>${l.min === 0 ? '0' : l.min.toLocaleString()}${l.max === Infinity ? '+' : ` – ${l.max.toLocaleString()}`} pts</span>
                </div>
                ${isActive ? '<span class="tier-badge-active">ACTUAL</span>' : ''}
            </div>`;
        }).join('');

        // Destruir modal previo
        const prev = document.getElementById('levelModalOverlay');
        if (prev) prev.remove();

        const overlay = document.createElement('div');
        overlay.id = 'levelModalOverlay';
        overlay.className = 'level-modal-overlay';
        overlay.innerHTML = `
        <div class="level-modal glass-panel" role="dialog" aria-label="Tu nivel de aprendiz">
            <button class="level-modal-close" id="levelModalClose" title="Cerrar">✕</button>

            <div class="level-modal-header" style="--level-color:${current.color}">
                <div class="level-big-emoji">${current.emoji}</div>
                <div class="level-modal-titles">
                    <span class="level-modal-sublabel">Tu nivel actual</span>
                    <h2 class="level-modal-name">${current.label}</h2>
                    <span class="level-modal-badge">${current.badge}</span>
                </div>
                <div class="level-total-pts">
                    <span class="ltp-num">${total.toLocaleString()}</span>
                    <span class="ltp-unit">puntos</span>
                </div>
            </div>

            <p class="level-description">${current.description}</p>

            ${nextLevel ? `
            <div class="level-progress-section">
                <div class="lps-label">
                    <span>Progreso hacia <strong>${nextLevel.emoji} ${nextLevel.label}</strong></span>
                    <span>${pctToNext}%</span>
                </div>
                <div class="lps-bar-track">
                    <div class="lps-bar-fill" style="width:${pctToNext}%; background:${current.color}"></div>
                </div>
                <span class="lps-remaining">${(nextLevel.min - total).toLocaleString()} pts para el siguiente nivel</span>
            </div>` : `<div class="level-max-reached">🏆 ¡Alcanzaste el nivel máximo!</div>`}

            <div class="level-tiers-section">
                <h4>Todos los niveles</h4>
                <div class="level-tiers-list">${levelsHTML}</div>
            </div>

            ${breakdownRows.length > 0 ? `
            <div class="level-breakdown-section">
                <h4>Desglose de puntos</h4>
                <div class="level-breakdown-list">${breakdownHTML}</div>
            </div>` : ''}

            <div class="level-tip-footer">
                <span>💡</span>
                <span>${current.tip}</span>
            </div>

            <div class="level-modal-actions">
                <button class="level-action-btn secondary" id="levelResetBtn">🔄 Reiniciar puntos</button>
                <button class="level-action-btn primary" id="levelModalCloseBtn">¡Seguir aprendiendo! 🚀</button>
            </div>
        </div>`;

        document.body.appendChild(overlay);

        // Animación de entrada
        requestAnimationFrame(() => overlay.classList.add('open'));

        // Cerrar modal
        const close = () => {
            overlay.classList.remove('open');
            setTimeout(() => overlay.remove(), 350);
        };
        overlay.querySelector('#levelModalClose').addEventListener('click', close);
        overlay.querySelector('#levelModalCloseBtn').addEventListener('click', close);
        overlay.addEventListener('click', e => { if (e.target === overlay) close(); });

        // Resetear puntos
        overlay.querySelector('#levelResetBtn').addEventListener('click', () => {
            if (confirm('¿Seguro que quieres reiniciar todos tus puntos? Esta acción no se puede deshacer.')) {
                reset();
                close();
                if (window.showNotify) window.showNotify('Puntos reiniciados. ¡A empezar de nuevo!', 'info');
            }
        });
    }

    // ── Init: actualizar HUD al cargar ────────────────────────────────────
    document.addEventListener('DOMContentLoaded', () => {
        setTimeout(_updateHUD, 200);
    });

    return {
        POINTS,
        LEVELS,
        addPoints,
        getTotal,
        getBreakdown,
        isGameCompleted,
        markGameCompleted,
        isExerciseCompleted,
        markExerciseCompleted,
        isDeliverableCompleted,
        markDeliverableCompleted,
        classifyLearner,
        showLevelModal,
        reset,
        updateHUD: _updateHUD,
        removeStability,
    };

})();
