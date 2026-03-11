// ─── Motor de renderizado Jinja simulado ─────────────────────────────────────
window.simpleJinjaRender = function (template, context = {}) {
    let output = template;

    // 1. Eliminar comentarios {# ... #}
    output = output.replace(/\{#[\s\S]*?#\}/g, '');

    // 2. Procesar {% set var = value %}
    output = output.replace(/\{%\s*set\s+(\w+)\s*=\s*(.+?)\s*%\}/g, (_, varName, value) => {
        try {
            context[varName] = new Function('ctx', `with(ctx){return ${value}}`)(context);
        } catch (e) { context[varName] = value.replace(/["']/g, ''); }
        return '';
    });

    // 3. Procesar {% for item in list %}...{% endfor %}
    output = output.replace(/\{%\s*for\s+(\w+)\s+in\s+(\w+)\s*%\}([\s\S]*?)\{%\s*endfor\s*%\}/g, (_, itemVar, listVar, body) => {
        const list = context[listVar];
        if (!Array.isArray(list)) return '';
        return list.map((item, idx) => {
            let rendered = body;
            const loopCtx = { ...context, [itemVar]: item, loop: { index: idx + 1, index0: idx, first: idx === 0, last: idx === list.length - 1, length: list.length } };
            // Nested {{ }} dentro del for
            rendered = rendered.replace(/\{\{\s*loop\.(\w+)\s*\}\}/g, (_, p) => loopCtx.loop[p] !== undefined ? loopCtx.loop[p] : '');
            rendered = rendered.replace(/\{\{\s*(\w+)\.(\w+)\s*\}\}/g, (_, obj, prop) => {
                const val = obj === itemVar ? (typeof item === 'object' ? item[prop] : '') : (context[obj] ? context[obj][prop] : '');
                return val !== undefined ? val : '';
            });
            rendered = rendered.replace(/\{\{\s*(\w+)\s*(?:\|\s*(\w+)(?:\(([^)]*)?\))?)?\s*\}\}/g, (_, v, filter, filterArg) => {
                let val = v === itemVar ? item : (loopCtx[v] !== undefined ? loopCtx[v] : '');
                return applyJinjaFilter(val, filter, filterArg);
            });
            return rendered;
        }).join('');
    });

    // 4. Procesar {% if condition %}...{% elif %}...{% else %}...{% endif %}
    output = output.replace(/\{%\s*if\s+(.+?)\s*%\}([\s\S]*?)\{%\s*endif\s*%\}/g, (_, condition, body) => {
        const parts = body.split(/\{%\s*(?:elif\s+(.+?)|else)\s*%\}/);
        const conditions = [condition];
        const bodies = [parts[0]];
        for (let i = 1; i < parts.length; i++) {
            if (i % 2 === 1) { conditions.push(parts[i] || '__else__'); }
            else { bodies.push(parts[i]); }
        }
        for (let i = 0; i < conditions.length; i++) {
            if (conditions[i] === '__else__') return bodies[i] || '';
            try {
                if (new Function('ctx', `with(ctx){return !!(${conditions[i]})}`)(context)) return bodies[i] || '';
            } catch (e) { /* skip */ }
        }
        return '';
    });

    // 5. Procesar {{ variable.prop }} con acceso a objetos
    output = output.replace(/\{\{\s*(\w+)\.(\w+)\s*(?:\|\s*(\w+)(?:\(([^)]*)?\))?)?\s*\}\}/g, (_, obj, prop, filter, filterArg) => {
        const val = context[obj] ? context[obj][prop] : '';
        return applyJinjaFilter(val !== undefined ? val : '', filter, filterArg);
    });

    // 6. Procesar {{ variable|filter }}
    output = output.replace(/\{\{\s*(\w+)\s*(?:\|\s*(\w+)(?:\(([^)]*)?\))?)?\s*\}\}/g, (_, varName, filter, filterArg) => {
        const val = context[varName] !== undefined ? context[varName] : '';
        return applyJinjaFilter(val, filter, filterArg);
    });

    function applyJinjaFilter(val, filter, arg) {
        if (!filter) return val;
        arg = arg ? arg.replace(/["']/g, '').trim() : null;
        switch (filter) {
            case 'upper': return String(val).toUpperCase();
            case 'lower': return String(val).toLowerCase();
            case 'capitalize': return String(val).charAt(0).toUpperCase() + String(val).slice(1).toLowerCase();
            case 'title': return String(val).replace(/\b\w/g, c => c.toUpperCase());
            case 'length': return Array.isArray(val) ? val.length : String(val).length;
            case 'default': return (val === '' || val === undefined || val === null) ? (arg || '') : val;
            case 'join': return Array.isArray(val) ? val.join(arg || ', ') : val;
            case 'reverse': return Array.isArray(val) ? [...val].reverse() : String(val).split('').reverse().join('');
            case 'trim': return String(val).trim();
            case 'replace': { const [a, b] = (arg || '').split(',').map(s => s.trim()); return String(val).replace(new RegExp(a, 'g'), b || ''); }
            case 'truncate': { const n = parseInt(arg) || 30; return String(val).length > n ? String(val).slice(0, n) + '...' : String(val); }
            case 'safe': return val;
            default: return val;
        }
    }

    return output.trim();
};

// ─── Función global para inicializar tabs de código ──────────────────────────
window.initCodeTabs = function (containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const buttons = container.querySelectorAll('.code-tab-btn');
    const contents = container.querySelectorAll('.code-tab-content');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));
            btn.classList.add('active');
            const target = container.querySelector(`#${btn.dataset.tab}`);
            if (target) target.classList.add('active');
        });
    });
};

document.addEventListener('DOMContentLoaded', () => {
    const navMenu = document.getElementById('navMenu');
    const contentArea = document.getElementById('contentArea');
    const pageTitle = document.getElementById('pageTitle');
    const topbarBadge = document.getElementById('topbarBadge');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const sidebar = document.querySelector('.sidebar');
    const progressFill = document.getElementById('progressBarFill');
    const progressLabel = document.getElementById('progressLabelText');

    // ─── Constantes de progreso ──────────────────────────────────────────────
    const PROGRESS_KEY = 'devguide_progress_v2';
    const TOTAL_MODULES = guideContent.reduce((acc, cat) => acc + cat.items.length, 0);

    let currentModule = guideContent[0].items[0].id;

    // ─── Helpers de progreso ─────────────────────────────────────────────────
    function getProgress() {
        try { return JSON.parse(localStorage.getItem(PROGRESS_KEY) || '[]'); }
        catch (e) { return []; }
    }

    function markAsVisited(moduleId) {
        const progress = getProgress();
        if (!progress.includes(moduleId)) {
            progress.push(moduleId);
            localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
        }
    }

    function updateProgressBar() {
        const visited = getProgress().length;
        const pct = Math.round((visited / TOTAL_MODULES) * 100);
        if (progressFill) progressFill.style.width = pct + '%';
        if (progressLabel) progressLabel.innerHTML = `<strong>${visited}</strong> / ${TOTAL_MODULES} lecciones`;
        // Actualizar checks en el menú
        document.querySelectorAll('.nav-btn').forEach(btn => {
            if (getProgress().includes(btn.dataset.id)) {
                btn.classList.add('completed');
            }
        });

        // ✨ Sincronización Silenciosa (Feedback CAS)
        if (window.cas && pct > 0) {
            console.log(`CAS: Sincronizando progreso (${pct}%)`);
            // Aquí se dispararía el backup remoto vía MCP en el futuro o vía fetch si hay endpoint
        }
    }

    // ─── Sistema de Notificaciones Maestras ──────────────────────────────────
    window.showNotify = function (msg, type = 'info') {
        const notify = document.createElement('div');
        notify.className = `antigravity-notify ${type}`;
        notify.innerHTML = `
            <div class="notify-icon">${type === 'success' ? '🚀' : '🧠'}</div>
            <div class="notify-body">
                <div class="notify-title">Sistema Antigravity</div>
                <div class="notify-text">${msg}</div>
            </div>
        `;
        document.body.appendChild(notify);
        setTimeout(() => notify.classList.add('show'), 100);
        setTimeout(() => {
            notify.classList.remove('show');
            setTimeout(() => notify.remove(), 500);
        }, 4000);
    };

    // ─── Obtener módulo por ID ────────────────────────────────────────────────
    function getModuleById(id) {
        for (let cat of guideContent) {
            for (let item of cat.items) {
                if (item.id === id) return item;
            }
        }
        return null;
    }

    // ─── Lista plana de todos los módulos (para navegación secuencial) ────────
    function getFlatModules() {
        const flat = [];
        guideContent.forEach(cat => cat.items.forEach(item => flat.push(item)));
        return flat;
    }

    function getAdjacentModules(currentId) {
        const flat = getFlatModules();
        const idx = flat.findIndex(m => m.id === currentId);
        return {
            prev: idx > 0 ? flat[idx - 1] : null,
            next: idx < flat.length - 1 ? flat[idx + 1] : null
        };
    }

    // ─── Render de la barra de navegación entre lecciones ─────────────────────
    function renderLessonNav(currentId) {
        const existing = document.getElementById('lessonNavBar');
        if (existing) existing.remove();

        const { prev, next } = getAdjacentModules(currentId);
        if (!prev && !next) return;

        const nav = document.createElement('div');
        nav.id = 'lessonNavBar';
        nav.className = 'lesson-nav';

        if (prev) {
            const btn = document.createElement('button');
            btn.className = 'lesson-nav-btn prev-btn';
            btn.innerHTML = `
                <span class="nav-label">← Lección anterior</span>
                <span class="nav-title">${prev.shortTitle || prev.title}</span>
            `;
            btn.onclick = () => loadContent(prev.id);
            nav.appendChild(btn);
        } else {
            const spacer = document.createElement('div');
            nav.appendChild(spacer);
        }

        if (next) {
            const btn = document.createElement('button');
            btn.className = 'lesson-nav-btn next-btn';
            btn.innerHTML = `
                <span class="nav-label">Siguiente lección →</span>
                <span class="nav-title">${next.shortTitle || next.title}</span>
            `;
            btn.onclick = () => loadContent(next.id);
            nav.appendChild(btn);
        }

        // Insertar después del content-area
        const contentAreaEl = document.getElementById('contentArea');
        if (contentAreaEl && contentAreaEl.parentNode) {
            contentAreaEl.parentNode.insertBefore(nav, contentAreaEl.nextSibling);
        }
    }

    // ─── Motor de Quiz reutilizable ──────────────────────────────────────────
    const escapeHTML = (str) => {
        if (typeof str !== 'string') return str;
        return str.replace(/[&<>"']/g, m => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
        }[m]));
    };

    window.renderQuiz = function (questions) {
        const container = document.getElementById('quizContainer');
        if (!container) return;

        let answered = 0;
        let score = 0;

        container.innerHTML = `
            <div class="quiz-header">
                <h3>📝 Autoevaluación</h3>
                <span class="quiz-progress-text" id="quizProgressText">0 / ${questions.length} respondidas</span>
            </div>
            <div id="quizQuestionsArea"></div>
        `;

        const questionsArea = container.querySelector('#quizQuestionsArea');
        const progressText = container.querySelector('#quizProgressText');

        questions.forEach((q, qi) => {
            const letters = ['A', 'B', 'C', 'D', 'E'];
            const block = document.createElement('div');
            block.className = 'quiz-question-block';
            block.id = `qblock_${qi}`;

            const optionsHTML = q.options.map((opt, oi) => `
                <button class="quiz-option" data-qi="${qi}" data-oi="${oi}">
                    <span class="option-letter">${letters[oi]}</span>
                    <span>${escapeHTML(opt)}</span>
                </button>
            `).join('');

            block.innerHTML = `
                <span class="quiz-question-num">Pregunta ${qi + 1} de ${questions.length}</span>
                <p class="quiz-question-text">${escapeHTML(q.question)}</p>
                <div class="quiz-options">${optionsHTML}</div>
                <div class="quiz-feedback" id="qfeedback_${qi}"></div>
            `;

            questionsArea.appendChild(block);

            // Adjuntar eventos a las opciones
            block.querySelectorAll('.quiz-option').forEach(optBtn => {
                optBtn.addEventListener('click', () => {
                    if (optBtn.disabled) return;
                    const oi = parseInt(optBtn.dataset.oi);
                    const isCorrect = oi === q.correct;

                    // Deshabilitar todas las opciones de esta pregunta
                    block.querySelectorAll('.quiz-option').forEach((ob, idx) => {
                        ob.disabled = true;
                        if (idx === q.correct) ob.classList.add('correct');
                        else if (idx === oi && !isCorrect) ob.classList.add('incorrect');
                    });

                    // Mostrar feedback
                    const feedbackEl = document.getElementById(`qfeedback_${qi}`);
                    if (feedbackEl) {
                        feedbackEl.className = `quiz-feedback ${isCorrect ? 'correct' : 'incorrect'}`;
                        feedbackEl.innerHTML = isCorrect
                            ? `<strong>✓ ¡Correcto!</strong> ${q.explanation}`
                            : `<strong>✗ Incorrecto.</strong> La respuesta correcta era <strong>${letters[q.correct]}: ${escapeHTML(q.options[q.correct])}</strong>. ${q.explanation}`;
                    }

                    if (isCorrect) score++;
                    answered++;
                    if (progressText) progressText.textContent = `${answered} / ${questions.length} respondidas`;

                    // Si respondió todas, mostrar puntuación final
                    if (answered === questions.length) {
                        setTimeout(() => showFinalScore(score, questions.length), 300);
                    }
                });
            });
        });

        function showFinalScore(sc, total) {
            const pct = Math.round((sc / total) * 100);
            let cls, emoji, msg;

            if (pct >= 60 && window.cas) {
                window.cas.triggerEuphoria(); // Disparar Gen de Feedback
            }

            if (pct === 100) {
                cls = 'perfect'; emoji = '🏆';
                msg = '¡Perfecto! Dominaste este módulo completamente.';
            } else if (pct >= 60) {
                cls = 'good'; emoji = '👍';
                msg = 'Buen trabajo. Repasa los conceptos incorrectos para afianzarlos.';
            } else {
                cls = 'needs-work'; emoji = '📚';
                msg = 'Necesitas repasar este módulo. ¡No te rindas, inténtalo de nuevo!';
            }

            const scoreDiv = document.createElement('div');
            scoreDiv.className = `quiz-final-score ${cls}`;
            scoreDiv.innerHTML = `
                <div class="quiz-score-number">${emoji} ${sc}/${total}</div>
                <p class="quiz-score-msg">${msg}</p>
                <button class="quiz-retry-btn" id="quizRetryBtn">Reintentar quiz</button>
            `;

            const qa = container.querySelector('#quizQuestionsArea');
            if (qa) qa.appendChild(scoreDiv);

            document.getElementById('quizRetryBtn')?.addEventListener('click', () => {
                window.renderQuiz(questions);
            });
        }
    };

    // ─── Construcción del menú de navegación ────────────────────────────────
    function initNavigation() {
        navMenu.innerHTML = '';
        const visited = getProgress();
        const fragment = document.createDocumentFragment();

        const diffMap = {
            'Introducción': 'beginner',
            'Módulo 1: HTML Exhaustivo': 'beginner',
            'Módulo 2: CSS Profundo': 'beginner',
            'Módulo 3: JavaScript Core': 'intermediate',
            'Módulo 4: El DOM y Asincronía': 'intermediate',
            'Proyectos Integradores': 'intermediate',
            'Módulo 5: Arquitectura CSS Experta': 'advanced',
            'Módulo 6: JS Under The Hood': 'advanced',
            'Módulo 7: Patrones y APIs': 'advanced',
            'Módulo 8: Rendimiento y Arquitecturas': 'advanced',
            'Módulo 9: Jinja — Motor de Plantillas': 'advanced',
            'Módulo 10: Patrón de Componentes Jinja': 'advanced',
            'Proyecto Final Masterclass': 'advanced',
        };

        guideContent.forEach((catGroup, index) => {
            const diff = diffMap[catGroup.category] || 'beginner';

            const groupDiv = document.createElement('div');
            groupDiv.className = 'category-group';

            const catBtn = document.createElement('button');
            catBtn.className = 'category-btn';
            if (index === 0) catBtn.classList.add('open');
            catBtn.innerHTML = `<span>${catGroup.category}</span><span class="category-icon">▼</span>`;

            const subList = document.createElement('ul');
            subList.className = `category-items ${index === 0 ? 'open' : ''}`;

            catBtn.onclick = () => {
                const isOpen = subList.classList.contains('open');
                document.querySelectorAll('.category-items').forEach(l => l.classList.remove('open'));
                document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('open'));
                if (!isOpen) {
                    subList.classList.add('open');
                    catBtn.classList.add('open');
                }
            };

            catGroup.items.forEach(module => {
                const li = document.createElement('li');
                li.className = 'nav-item';

                const btn = document.createElement('button');
                btn.className = `nav-btn ${module.id === currentModule ? 'active' : ''} ${visited.includes(module.id) ? 'completed' : ''}`;
                btn.dataset.id = module.id;

                btn.innerHTML = `
                    <span>${module.shortTitle || module.title}</span>
                    <span class="nav-btn-icons">
                        <span class="completed-check">✓</span>
                        <span class="diff-dot ${diff}"></span>
                    </span>
                `;
                btn.onclick = () => loadContent(module.id);

                li.appendChild(btn);
                subList.appendChild(li);
            });

            groupDiv.appendChild(catBtn);
            groupDiv.appendChild(subList);
            fragment.appendChild(groupDiv);
        });
        navMenu.appendChild(fragment);
    }

    // ─── Buscador interactivo con Debounce ───────────────────────────────────
    const searchInput = document.getElementById('searchInput');

    function debounce(func, wait) {
        let timeout;
        return function (...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(this, args), wait);
        };
    }

    if (searchInput) {
        const performSearch = (e) => {
            const term = e.target.value.toLowerCase().trim();
            if (!term) {
                initNavigation();
                loadContent(currentModule, false);
                return;
            }

            navMenu.innerHTML = '';
            let hasResults = false;
            const fragment = document.createDocumentFragment();

            const searchGroupDiv = document.createElement('div');
            searchGroupDiv.className = 'category-group';

            const searchCatBtn = document.createElement('button');
            searchCatBtn.className = 'category-btn open';
            searchCatBtn.style.cursor = 'default';
            searchCatBtn.innerHTML = `<span>Resultados: "${term}"</span>`;

            const searchSubList = document.createElement('ul');
            searchSubList.className = 'category-items open';

            guideContent.forEach(catGroup => {
                const matches = catGroup.items.filter(item =>
                    item.title.toLowerCase().includes(term) ||
                    (item.shortTitle && item.shortTitle.toLowerCase().includes(term)) ||
                    item.content.toLowerCase().includes(term)
                );

                if (matches.length > 0) {
                    hasResults = true;
                    matches.forEach(module => {
                        const li = document.createElement('li');
                        li.className = 'nav-item';

                        const btn = document.createElement('button');
                        btn.className = `nav-btn ${module.id === currentModule ? 'active' : ''}`;
                        btn.dataset.id = module.id;
                        btn.innerHTML = `
                            <span>
                                ${module.shortTitle || module.title}
                                <div style="font-size:0.73rem;color:var(--text-secondary);margin-top:2px;font-weight:400">${catGroup.category}</div>
                            </span>
                        `;
                        btn.onclick = () => {
                            loadContent(module.id);
                            if (window.innerWidth <= 992) sidebar.classList.remove('open');
                        };
                        li.appendChild(btn);
                        searchSubList.appendChild(li);
                    });
                }
            });

            if (!hasResults) {
                navMenu.innerHTML = '<div style="padding:1rem;color:var(--text-secondary);text-align:center;font-size:0.9rem">Sin resultados para esa búsqueda</div>';
            } else {
                searchGroupDiv.appendChild(searchCatBtn);
                searchGroupDiv.appendChild(searchSubList);
                fragment.appendChild(searchGroupDiv);
                navMenu.appendChild(fragment);
            }
        };

        searchInput.addEventListener('input', debounce(performSearch, 300));
    }

    // ─── Cargar contenido de un módulo ───────────────────────────────────────
    function loadContent(moduleId, refreshDOM = true) {
        currentModule = moduleId;
        const module = getModuleById(moduleId);
        if (!module) return;

        // Marcar como visitado y actualizar progreso
        markAsVisited(moduleId);
        updateProgressBar();

        if (refreshDOM) {
            // Actualizar título
            pageTitle.textContent = module.title;

            // Actualizar badge de dificultad en topbar
            if (topbarBadge) {
                const diffMap = {
                    'intro_start': 'beginner',
                    'html_basic': 'beginner', 'html_media': 'beginner',
                    'html_forms': 'beginner', 'html_a11y': 'beginner',
                    'html_native_apis': 'beginner',
                    'css_basic': 'beginner', 'css_flex': 'beginner',
                    'css_grid': 'beginner', 'css_position': 'beginner', 'css_fx': 'beginner',
                    'js_basic': 'intermediate', 'js_flow': 'intermediate',
                    'js_functions': 'intermediate', 'js_data': 'intermediate',
                    'js_oop': 'intermediate',
                    'dom_manipulation': 'intermediate',
                    'dom_events': 'intermediate', 'js_async_': 'intermediate',
                    'js_fetch': 'intermediate',
                    'project_todo': 'intermediate', 'project_weather': 'intermediate',
                    'css_expert_bem': 'advanced', 'css_expert_math': 'advanced',
                    'css_expert_nesting_containers': 'advanced',
                    'js_expert_context': 'advanced', 'js_expert_closures': 'advanced',
                    'js_expert_this': 'advanced', 'js_patterns_pubsub': 'advanced',
                    'js_web_components': 'advanced', 'js_expert_modern': 'advanced',
                    'perf_web_vitals': 'advanced', 'perf_web_workers': 'advanced',
                    'perf_lazy_loading': 'advanced',
                    'jinja_intro': 'advanced', 'jinja_variables': 'advanced',
                    'jinja_filters': 'advanced', 'jinja_control': 'advanced',
                    'jinja_inheritance': 'advanced', 'jinja_includes_macros': 'advanced',
                    'jinja_atomic_design': 'advanced', 'jinja_project': 'advanced',
                    'project_vanilla_spa': 'advanced',
                };
                const diffLabels = { beginner: 'Básico', intermediate: 'Intermedio', advanced: 'Avanzado' };
                const diff = diffMap[moduleId] || 'beginner';
                topbarBadge.className = `topbar-badge ${diff}`;
                topbarBadge.textContent = diffLabels[diff];
            }

            // Inyección: Agregar guía interactiva de pruebas al final del contenido
            const testingHTML = getTestingGuideHTML(module, getModuleCategoryName(module));
            contentArea.innerHTML = module.content + testingHTML;

            // Esperar a que el DOM esté listo
            setTimeout(() => {
                // Ejecutar script del módulo
                if (typeof module.initScript === 'function') {
                    module.initScript();
                }

                // Inicializar quiz si existe en el módulo
                if (module.quiz && document.getElementById('quizContainer')) {
                    window.renderQuiz(module.quiz);
                }

                // Botones de copiar en bloques de código
                contentArea.querySelectorAll('pre').forEach(pre => {
                    if (pre.querySelector('.copy-btn')) return;
                    const btn = document.createElement('button');
                    btn.className = 'copy-btn';
                    // Añadir atributo no-drag para no activar el drag accidental o spotlight erróneo
                    btn.textContent = 'Copiar';
                    btn.onclick = () => {
                        const code = pre.querySelector('code');
                        if (code) {
                            navigator.clipboard.writeText(code.innerText).then(() => {
                                btn.textContent = '¡Copiado!';
                                btn.classList.add('copied');
                                setTimeout(() => {
                                    btn.textContent = 'Copiar';
                                    btn.classList.remove('copied');
                                }, 2000);
                            });
                        }
                    };
                    pre.appendChild(btn);
                });
            }, 50);

            // Animación de entrada
            contentArea.style.animation = 'none';
            contentArea.offsetHeight;
            contentArea.style.animation = 'fadeIn 0.45s ease forwards';

            // Scroll-to-top al cambiar de lección
            const mainContent = document.querySelector('.main-content');
            if (mainContent) mainContent.scrollTo({ top: 0, behavior: 'smooth' });
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // Actualizar estado activo en el menú
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.id === moduleId) btn.classList.add('active');
        });

        // Renderizar navegación entre lecciones
        renderLessonNav(moduleId);

        // Abrir el acordeón de la categoría del módulo actual
        document.querySelectorAll('.nav-btn').forEach(btn => {
            if (btn.dataset.id === moduleId) {
                const subList = btn.closest('.category-items');
                const catBtn = btn.closest('.category-group')?.querySelector('.category-btn');
                if (subList && !subList.classList.contains('open')) {
                    document.querySelectorAll('.category-items').forEach(l => l.classList.remove('open'));
                    document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('open'));
                    subList.classList.add('open');
                    if (catBtn) catBtn.classList.add('open');
                }
            }
        });

        // Cerrar sidebar en móviles
        if (window.innerWidth <= 992) sidebar.classList.remove('open');
    }

    // ─── Generador Didáctico de Pruebas ───────────────────────────────────────
    function getModuleCategoryName(moduleTarget) {
        for (let cat of guideContent) {
            if (cat.items.some(item => item.id === moduleTarget.id)) return cat.category;
        }
        return 'General';
    }

    function getTestingGuideHTML(module, category) {
        // Evitar renderizar en el Splash Inicial o intro base (A menos que se quiera)
        if (module.id === 'intro_start') return '';

        const catLower = category.toLowerCase();
        let themeTitle = "Cómo probar este código";
        let themeIcon = "🧪";
        let steps = "";

        if (catLower.includes("html") || catLower.includes("css")) {
            themeTitle = "Laboratorio de Pruebas: HTML & CSS";
            themeIcon = "🎨";
            steps = `
            <ul>
                <li><strong>Crea un archivo local:</strong> Abre VS Code y crea un archivo llamado <code>index.html</code> (o <code>style.css</code> si aplica).</li>
                <li><strong>Copia el código:</strong> Haz clic en el botón "Copiar" de los fragmentos de arriba y pégalos en tu archivo.</li>
                <li><strong>Ejecuta y visualiza:</strong> Instala la extensión <strong>Live Server</strong> en VS Code y haz clic en <em>"Go Live"</em> en la barra de abajo para ver los resultados en vivo. ¡Cualquier cambio que guardes (Ctrl+S) recargará tu navegador!</li>
            </ul>
        `;
        } else if (catLower.includes("js") || catLower.includes("javascript") || catLower.includes("rendimiento") || catLower.includes("dom")) {
            themeTitle = "Laboratorio de Pruebas: JavaScript";
            themeIcon = "⚡";
            steps = `
            <ul>
                <li><strong>Probar rápido en el Navegador:</strong> Presiona <code>F12</code> o <code>Ctrl+Shift+I</code> en tu navegador, ve a la pestaña <strong>Console (Consola)</strong>, pega el código JS y presiona Enter para ver los resultados inmediatos.</li>
                <li><strong>Archivo Externo (Recomendado):</strong> Crea un archivo <code>script.js</code> en VS Code y enlózalo en tu HTML con <code>&lt;script src="script.js" defer&gt;&lt;/script&gt;</code>. Usa <code>console.log()</code> para revisar el resultado en la Consola.</li>
                <li><strong>Cambios en el DOM:</strong> Si la temática altera el HTML (DOM), recuerda hacerlo dentro del HTML con Live Server abierto.</li>
            </ul>
        `;
        } else if (catLower.includes("jinja") || catLower.includes("python")) {
            themeTitle = "Laboratorio de Pruebas: Jinja";
            themeIcon = "🐍";
            steps = `
            <ul>
                <li><strong>Prepárate con Python:</strong> Asegúrate de tener Python instalado y un archivo <code>app.py</code> con Flask o FastAPI inicializado.</li>
                <li><strong>Crea la Plantilla:</strong> Copia el código en una carpeta llamada <code>templates/</code> bajo un archivo (p. ej., <code>base.html</code>).</li>
                <li><strong>Renderiza el Contexto:</strong> En el script de Python, usa <code>render_template('mitema.html', variable="valor")</code> pasando las variables que pide el código Jinja de esta lección para verlo funcionar.</li>
            </ul>
        `;
        } else if (catLower.includes("proyecto")) {
            themeTitle = "Manos a la Obra: Proyectos Integradores";
            themeIcon = "💻";
            steps = `
            <ul>
                <li><strong>Estructura tu Proyecto:</strong> Crea las carpetas <code>css/</code>, <code>js/</code>, un archivo <code>index.html</code>.</li>
                <li><strong>Modularidad:</strong> Enlaza todos los recursos correctamente. Recuerda usar la etiqueta <code>defer</code> en tu JS.</li>
                <li><strong>Modo Desarrollo Completo:</strong> Inicia el Live Server y mantén la Consola (F12) abierta para debuggear cualquier error visual o asíncrono.</li>
            </ul>
        `;
        } else {
            steps = `
            <ul>
                <li>Usa tu entorno de desarrollo, VS Code, y prueba pegar el código en su respectivo archivo para verificar su salida o su vista renderizada.</li>
            </ul>
        `;
        }

        return `
        <div class="test-guide-box glass-panel" style="margin-top: 3rem; background: var(--bg-surface-soft); border-left: 4px solid var(--accent-blue); animation: slideUp 0.5s ease;">
            <div style="display: flex; align-items:center; gap:0.5rem; margin-bottom: 1rem;">
                <span style="font-size: 1.5rem;">${themeIcon}</span>
                <h3 style="margin:0; font-family:var(--font-heading); color: var(--text-primary); font-size:1.2rem;">${themeTitle}</h3>
            </div>
            <p style="color:var(--text-secondary); margin-bottom: 1rem; font-size:0.95rem;">
                Para que puedas ver en acción las herramientas de este módulo, te recomendamos hacer lo siguiente:
            </p>
            <div class="test-guide-steps" style="color:var(--text-secondary); font-size:0.95rem; line-height: 1.6;">
                ${steps}
            </div>
            ${module.guidedExercise ? `
            <div class="guided-exercise-section" style="margin-top: 1.5rem; padding: 1.2rem; background: rgba(0,0,0,0.2); border-radius: 8px; border: 1px solid var(--glass-border);">
                <h4 style="color: var(--accent-primary); margin-top: 0; margin-bottom: 0.8rem; display: flex; align-items: center; gap: 0.5rem; font-size: 1.05rem;">
                    <span>🎯</span> Ejercicio Guiado Paso a Paso
                </h4>
                <div style="color: var(--text-secondary); font-size: 0.95rem; line-height: 1.6;">
                    ${module.guidedExercise}
                </div>
            </div>
            ` : ''}
            <div style="margin-top: 1rem; padding-top: 0.8rem; border-top: 1px dashed var(--glass-border); font-size: 0.85rem; color: var(--accent-cyan); display:flex; align-items:center; gap: 0.5rem;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                <span>¡No temas romper el código! El error es el mejor maestro.</span>
            </div>
        </div>
    `;
    }

    // ─── Toggle menú móvil ───────────────────────────────────────────────────
    mobileMenuBtn.addEventListener('click', () => {
        sidebar.classList.toggle('open');
    });

    // ─── Navegación por teclado (← →) ───────────────────────────────────────
    document.addEventListener('keydown', (e) => {
        // No interferir con inputs, textareas o selects
        const tag = document.activeElement?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            e.preventDefault();
            const { prev, next } = getAdjacentModules(currentModule);
            if (e.key === 'ArrowLeft' && prev) loadContent(prev.id);
            if (e.key === 'ArrowRight' && next) loadContent(next.id);
        }
    });

    // ─── Arrancar la aplicación ──────────────────────────────────────────────
    initNavigation();
    updateProgressBar();
    loadContent(currentModule);

    // ─── Motor de Spotlight Dinámico v4.0 (Inyección Directa) ────────────────
    const spotlightSelector = '.spotlight-target';

    document.addEventListener('mousemove', (e) => {
        if (!e.target || typeof e.target.closest !== 'function') return;
        const target = e.target.closest(spotlightSelector);
        if (target) {
            const rect = target.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;

            // Forzar actualización inmediata de variables CSS
            target.style.setProperty('--mouse-x', `${x}%`);
            target.style.setProperty('--mouse-y', `${y}%`);

            // Debug visual interno (Solo si necesitas confirmar en consola)
            // console.debug(`Spotlight en ${ target.className }: ${ x }% ${ y }% `);
        }
    });

    // Inyectar fallback preventivo en CSS via JS
    const style = document.createElement('style');
    style.textContent = `${spotlightSelector} { --mouse-x: 50%; --mouse-y: 50%; }`;
    document.head.appendChild(style);

    // Ocultar splash screen de carga una vez inicializado
    const splash = document.getElementById('initialSplash');
    if (splash) {
        setTimeout(() => {
            splash.style.opacity = '0';
            setTimeout(() => splash.remove(), 600);
        }, 500);
    }
});
