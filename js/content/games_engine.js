/**
 * @file games_engine.js
 * @description Motor central de gamificación para la Guía HTML, CSS y JS.
 * Diseñado para la Generación Z con estética GlassLearn y feedback dinámico.
 */

export const GamesEngine = {
    state: {
        currentScore: 0,
        streak: 0,
        energy: 100, // Sistema de salud
        timer: null,
        startTime: null,
        isGameActive: false
    },

    /**
     * Inicializa un contenedor de juego con estética GlassLearn
     * @param {HTMLElement} container - El elemento donde se renderizará el juego (opcional)
     */
    initContainer(container) {
        if (!container) {
            container = document.querySelector('[id*="-game-container"]') || 
                        document.querySelector('#game-container') ||
                        document.querySelector('#boolean-game-container') ||
                        document.querySelector('#fetch-game-container') ||
                        document.querySelector('#v8-game-container') ||
                        document.querySelector('#lighthouse-game-container') ||
                        document.querySelector('#jinja-game-container') ||
                        document.querySelector('#atomic-game-container') ||
                        document.querySelector('#project-game-container');
        }

        if (!container) {
            const contentArea = document.getElementById('contentArea');
            if (contentArea) {
                container = document.createElement('div');
                container.id = "dynamic-game-container";
                container.style.marginTop = "2rem";
                contentArea.appendChild(container);
            } else {
                return null;
            }
        }

        // Importante: No limpiar el contenedor si es el del Boss Fight y ya tiene la intro
        // Pero para inicializar la UI del motor, necesitamos un wrapper limpio
        container.innerHTML = `
            <div class="game-wrapper glass-panel" style="padding: 1.5rem; position: relative; overflow: hidden; border-radius: 20px; background: rgba(255, 255, 255, 0.03); backdrop-filter: blur(16px); border: 1px solid rgba(255, 255, 255, 0.1); box-shadow: 0 10px 30px rgba(0,0,0,0.2);">
                <div class="game-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.2rem; font-family: 'Outfit', sans-serif; font-size: 0.85rem;">
                    <div style="display: flex; gap: 10px;">
                        <div class="score-badge" style="background: rgba(0,255,204,0.1); padding: 5px 12px; border-radius: 20px; border: 1px solid rgba(0,255,204,0.2);">SCORE: <span id="game-score" style="color: #00ffcc; font-weight: bold;">0</span></div>
                        <div class="streak-badge" style="color: #ffde59; background: rgba(255,222,89,0.1); padding: 5px 12px; border-radius: 20px; border: 1px solid rgba(255,222,89,0.2);">🔥 x<span id="game-streak">0</span></div>
                    </div>
                    
                    <div class="energy-container" style="flex: 1; max-width: 200px; margin: 0 20px;">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 4px; font-size: 0.7rem; opacity: 0.8;">
                            <span>SYSTEM STABILITY</span>
                            <span id="energy-val">100%</span>
                        </div>
                        <div style="height: 6px; background: rgba(255,255,255,0.1); border-radius: 10px; overflow: hidden;">
                            <div id="energy-bar" style="height: 100%; width: 100%; background: linear-gradient(90deg, #00ffcc, #3399ff); transition: width 0.3s ease, background 0.3s ease;"></div>
                        </div>
                    </div>

                    <div class="timer-badge" style="background: rgba(255,255,255,0.05); padding: 5px 12px; border-radius: 20px; border: 1px solid rgba(255,255,255,0.1); font-family: 'Fira Code', monospace;">⏲️ <span id="game-timer">00:00</span></div>
                </div>
                <!-- HUD de Batalla Personalizado -->
                <div id="boss-hud" style="display: none; margin-bottom: 1rem; padding: 10px; border-radius: 12px; background: rgba(255, 0, 77, 0.05); border: 1px solid rgba(255, 0, 77, 0.2); animation: pulse-red 2s infinite;">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span style="color: #ff004d; font-weight: 900; font-size: 0.7rem; letter-spacing: 2px;">STATUS: CORE_OVERLOAD_DETECTION</span>
                        <div id="stability-alert" style="color: #ffde59; font-size: 0.65rem; font-weight: bold; animation: blink 0.5s infinite;">⚠️ INYECTANDO PARCHES...</div>
                    </div>
                </div>
                <div id="game-content" style="min-height: 250px; position: relative; width: 100%; display: flex; align-items: center; justify-content: center;">
                </div>
                <!-- Snippet de Aprendizaje (Modal Interno) -->
                <div id="learning-snippet" style="display: none; position: absolute; bottom: 15px; left: 15px; right: 15px; background: rgba(0, 255, 204, 0.1); backdrop-filter: blur(20px); border: 1px solid rgba(0, 255, 204, 0.3); border-radius: 12px; padding: 10px 15px; z-index: 80; animation: slideUp 0.4s ease-out;">
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <span style="font-size: 1.2rem;">💡</span>
                        <div style="flex: 1;">
                            <strong id="snippet-title" style="color: #00ffcc; font-size: 0.8rem; display: block;">TIP SENIOR</strong>
                            <span id="snippet-text" style="color: white; font-size: 0.75rem; line-height: 1.2;"></span>
                        </div>
                    </div>
                </div>
                <div id="game-overlay" style="display: none; position: absolute; top:0; left:0; width:100%; height:100%; background: rgba(0,0,0,0.85); backdrop-filter: blur(12px); align-items: center; justify-content: center; z-index: 100; border-radius: 20px;">
                    <div class="overlay-content text-center" style="padding: 2rem;">
                        <h2 id="overlay-title" style="font-size: 2rem; margin-bottom: 0.5rem; color: #ffde59; font-family: 'Outfit', sans-serif;"></h2>
                        <p id="overlay-msg" style="color: rgba(255,255,255,0.7); margin-bottom: 1.5rem; font-size: 0.9rem;"></p>
                        <div class="final-score-box mb-4" style="font-size: 1.2rem; color: white;">PUNTOS OBTENIDOS: <span id="final-score-val" style="color: #00ffcc; font-weight: bold;">0</span></div>
                        <button id="restart-btn" class="glass-button" style="background: #00ffcc; color: #000; font-weight: bold; border: none; box-shadow: 0 0 15px rgba(0,255,204,0.4);">VOLVER A INTENTAR</button>
                    </div>
                </div>
            </div>
        `;
        this.bindEvents();
        return document.getElementById('game-content');
    },

    subtractEnergy(amount) {
        this.state.energy = Math.max(0, this.state.energy - amount);
        this.updateUI();
        const wrapper = document.querySelector('.game-wrapper');
        if (wrapper) {
            wrapper.style.borderColor = '#ff4d4d';
            wrapper.style.boxShadow = '0 0 20px rgba(255,77,77,0.3)';
            setTimeout(() => {
                wrapper.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                wrapper.style.boxShadow = '0 10px 30px rgba(0,0,0,0.2)';
            }, 300);
            this.flashScreen('rgba(255, 77, 77, 0.2)');
        }
        if (this.state.energy <= 0) {
            this.stopTimer();
            this.showGameOver("🏁 SYSTEM CRASH", this.state.currentScore, "¡El servidor ha colapsado! Repasa los conceptos y vuelve a intentarlo.");
        }
    },

    flashScreen(color) {
        const flash = document.createElement('div');
        flash.style.cssText = `position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: ${color}; pointer-events: none; z-index: 50; animation: flashFade 0.4s ease-out forwards;`;
        const wrapper = document.querySelector('.game-wrapper');
        if (wrapper) wrapper.appendChild(flash);
        setTimeout(() => flash.remove(), 400);
    },

    bindEvents() {
        const restartBtn = document.getElementById('restart-btn');
        if (restartBtn) {
            restartBtn.onclick = () => {
                const overlay = document.getElementById('game-overlay');
                if (overlay) overlay.style.display = 'none';
                this.resetState();
                if (window.app) window.app.render();
            };
        }
    },

    resetState() {
        this.stopTimer();
        this.state = { currentScore: 0, streak: 0, energy: 100, timer: null, startTime: null, isGameActive: false };
    },

    startTimer(callback) {
        this.state.startTime = Date.now();
        this.state.timer = setInterval(() => {
            const elapsed = Date.now() - this.state.startTime;
            const seconds = Math.floor(elapsed / 1000);
            const ms = Math.floor((elapsed % 1000) / 10);
            const timerEl = document.getElementById('game-timer');
            if (timerEl) timerEl.innerText = `${seconds.toString().padStart(2, '0')}:${ms.toString().padStart(2, '0')}`;
            if (callback) callback(elapsed);
        }, 10);
    },

    stopTimer() { clearInterval(this.state.timer); },

    addPoints(points) {
        this.state.streak++;
        const multiplier = Math.min(Math.floor(this.state.streak / 5) + 1, 5);
        this.state.currentScore += points * multiplier;
        this.state.energy = Math.min(100, this.state.energy + 2);
        this.updateUI();
        this.showFlashFeedback(points * multiplier);
    },

    resetStreak() { this.state.streak = 0; this.updateUI(); },

    updateUI() {
        const scoreEl = document.getElementById('game-score');
        const streakEl = document.getElementById('game-streak');
        const energyBar = document.getElementById('energy-bar');
        const energyVal = document.getElementById('energy-val');
        if (scoreEl) scoreEl.innerText = this.state.currentScore;
        if (streakEl) streakEl.innerText = this.state.streak;
        if (energyBar && energyVal) {
            energyBar.style.width = `${this.state.energy}%`;
            energyVal.innerText = `${Math.ceil(this.state.energy)}%`;
            energyBar.style.background = this.state.energy < 30 ? '#ff4d4d' : this.state.energy < 60 ? '#ffde59' : 'linear-gradient(90deg, #00ffcc, #3399ff)';
        }
    },

    showFlashFeedback(amount) {
        const wrapper = document.querySelector('.game-wrapper');
        if (!wrapper) return;
        const feedback = document.createElement('div');
        feedback.innerText = `+${amount}`;
        feedback.style.cssText = `position: absolute; color: #00ffcc; font-weight: bold; font-size: 1.5rem; pointer-events: none; left: 50%; top: 50%; transform: translate(-50%, -50%); z-index: 90;`;
        feedback.classList.add('animate-float-up');
        wrapper.appendChild(feedback);
        setTimeout(() => feedback.remove(), 1000);
    },

    /**
     * Muestra un pequeño tip o fragmento de aprendizaje durante el juego
     */
    showLearningSnippet(title, text) {
        const snippet = document.getElementById('learning-snippet');
        const sTitle = document.getElementById('snippet-title');
        const sText = document.getElementById('snippet-text');
        
        if (snippet && sTitle && sText) {
            sTitle.innerText = title.toUpperCase();
            sText.innerText = text;
            snippet.style.display = 'block';
            
            if (this._snippetTimeout) clearTimeout(this._snippetTimeout);
            this._snippetTimeout = setTimeout(() => {
                snippet.style.display = 'none';
            }, 6000);
        }
    },

    showGameOver(title, finalScore, summary = "") {
        const overlay = document.getElementById('game-overlay');
        const titleEl = document.getElementById('overlay-title');
        const scoreEl = document.getElementById('final-score-val');
        if (titleEl) titleEl.innerText = title;
        if (scoreEl) scoreEl.innerText = finalScore;
        if (summary) {
            const summaryEl = document.createElement('div');
            summaryEl.id = "game-over-summary";
            summaryEl.style.cssText = "margin-top: 15px; font-size: 0.9rem; color: rgba(255,255,255,0.7); max-width: 400px; line-height: 1.4; margin-left: auto; margin-right: auto;";
            summaryEl.innerHTML = `<span style="color: #ffde59; display: block; margin-bottom: 5px;">RESULTADO DEL ANÁLISIS:</span> ${summary}`;
            const target = document.querySelector('.overlay-content .final-score-box');
            if (target) {
                // Limpiar resumen previo si existe
                const oldSummary = document.getElementById('game-over-summary');
                if (oldSummary) oldSummary.remove();
                target.after(summaryEl);
            }
        }
        if (overlay) overlay.style.display = 'flex';
        
        // Integración con ScoringEngine (Global)
        if (window.ScoringEngine) {
            window.ScoringEngine.addPoints('game_completed', { points: finalScore });
            if (typeof window.ScoringEngine.addXP === 'function') {
                window.ScoringEngine.addXP(Math.floor(finalScore / 10));
            }
        }
    },

    startBossFight(challenges) {
        this.resetState();
        const container = this.initContainer();
        if (!container) return;
        
        this.state.isGameActive = true;
        this.state.energy = 100;
        let currentChallengeIdx = 0;

        const renderChallenge = () => {
            const c = challenges[currentChallengeIdx];
            const content = document.getElementById('game-content');
            if (!content) return;

            content.innerHTML = `
                <div class="boss-fight-ui" style="width: 100%; padding: 10px; position: relative;">
                    <!-- Terminal de Hacking -->
                    <div class="terminal-container" style="background: #0d1117; border-radius: 12px; border: 1px solid rgba(255,255,255,0.1); overflow: hidden; margin-bottom: 1rem; box-shadow: 0 20px 50px rgba(0,0,0,0.5);">
                        <div class="terminal-header" style="background: #161b22; padding: 8px 15px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid rgba(255,255,255,0.05);">
                            <div style="display: flex; gap: 6px;">
                                <div style="width: 10px; height: 10px; border-radius: 50%; background: #ff5f56;"></div>
                                <div style="width: 10px; height: 10px; border-radius: 50%; background: #ffbd2e;"></div>
                                <div style="width: 10px; height: 10px; border-radius: 50%; background: #27c93f;"></div>
                            </div>
                            <span style="color: #8b949e; font-size: 0.65rem; font-family: 'Fira Code', monospace;">antigravity_core_v2.sh</span>
                        </div>
                        <div class="terminal-body" id="boss-terminal-body" style="padding: 1.5rem; max-height: 300px; overflow-y: auto; font-family: 'Fira Code', monospace; line-height: 1.4;">
                            <div style="color: #27c93f; margin-bottom: 5px;">[SYSTEM] Iniciando secuencia de restauración...</div>
                            <div style="color: #8b949e; margin-bottom: 5px;">[OS] Analizando fragmentos del DOM corrupted...</div>
                            <div style="color: #ff4d4d; margin-bottom: 10px; animation: blink 1s infinite;">[CRITICAL] Error detectado en la línea: ${c.line || '??'}</div>
                            <pre style="margin: 0; white-space: pre-wrap;"><code style="color: #c9d1d9; font-size: 0.9rem;">${c.code.replace('<ERROR>', '<span class="glitch-error-code" style="color: #ff004d; font-weight: bold; background: rgba(255,0,77,0.2); padding: 0 4px; border-radius: 3px; cursor: help;">&nbsp;< ERROR_DETECTED >&nbsp;</span>')}</code></pre>
                        </div>
                    </div>
                    
                    <div class="boss-actions" style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                        ${c.options.map((opt, i) => `
                            <button class="boss-cyber-btn" onclick="GamesEngine.checkBossAction(${i}, ${c.correct}, '${c.explanation}')">
                                <span class="btn-scanline"></span>
                                <span class="btn-text" style="position: relative; z-index: 2;">${opt}</span>
                            </button>
                        `).join('')}
                    </div>
                </div>
            `;
        };

        // Exportar a window para onclick
        window.GamesEngine = this;
        this.checkBossAction = (selected, correct, explanation) => {
            if (!this.state.isGameActive) return;
            const terminal = document.getElementById('boss-terminal-body');
            
            if (selected === correct) {
                this.addPoints(250); // Puntos Senior
                if (terminal) {
                    const log = document.createElement('div');
                    log.style.color = '#27c93f';
                    log.style.marginTop = '10px';
                    log.innerHTML = `[SUCCESS] Parche Aplicado: ${explanation}`;
                    terminal.appendChild(log);
                    terminal.scrollTop = terminal.scrollHeight;
                }
                
                setTimeout(() => {
                    currentChallengeIdx++;
                    if (currentChallengeIdx < challenges.length) {
                        renderChallenge();
                    } else {
                        this.state.isGameActive = false;
                        this.stopTimer();
                        if (document.getElementById('boss-hud')) document.getElementById('boss-hud').style.display = 'none';
                        this.showGameOver("🏆 CORE RESTORED v2.0", this.state.currentScore, "¡Has salvado el Núcleo de Antigravity! El sistema ha sido reiniciado con éxito. Eres oficialmente un Antigravity Master.");
                        if (window.app && typeof window.app.createConfetti === 'function') {
                            window.app.createConfetti();
                        }
                    }
                }, 1500);
            } else {
                this.subtractEnergy(20);
                this.resetStreak();
                if (terminal) {
                    const log = document.createElement('div');
                    log.style.color = '#ff004d';
                    log.style.marginTop = '10px';
                    log.innerHTML = `[ERROR] Rechazo de Núcleo. Estabilidad Crítica...`;
                    terminal.appendChild(log);
                    terminal.scrollTop = terminal.scrollHeight;
                }
            }
        };

        if (document.getElementById('boss-hud')) document.getElementById('boss-hud').style.display = 'block';
        this.startTimer();
        renderChallenge();
    },
    
    startArchitectGame(challenges) {
        this.initContainer();
        const container = document.getElementById('game-container');
        
        container.innerHTML = `
            <div id="architect-hud" class="glass-panel" style="position: absolute; top: 0; left: 0; width: 100%; padding: 15px; display: flex; justify-content: space-between; align-items: center; z-index: 1000; background: rgba(15, 23, 42, 0.9); border-bottom: 2px solid #00ffcc;">
                <div>
                    <span style="color: #00ffcc; font-weight: bold;">ARCHITECT MODE</span>
                    <span id="arch-stats" style="margin-left: 20px; font-size: 12px; opacity: 0.8;">[CPU: 15% | RAM: 1.2GB]</span>
                </div>
                <div id="arch-timer" style="font-family: monospace; font-size: 18px; color: #ffbd2e;">00:00</div>
            </div>
            
            <div id="architect-workspace" style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; padding: 70px 20px 20px 20px; height: 100%; box-sizing: border-box;">
                <div class="code-editor glass-panel" style="display: flex; flex-direction: column;">
                    <div style="padding: 10px; background: rgba(255,50,50,0.1); border-bottom: 1px solid rgba(255,0,0,0.3); font-size: 11px; color: #ff5f56; font-weight: bold;">[!] LEGACY CODE (CORRUPT)</div>
                    <pre id="legacy-code" style="flex: 1; margin: 0; padding: 15px; font-family: 'Fira Code', monospace; font-size: 12px; color: #94a3b8; overflow: auto; line-height: 1.5;"></pre>
                </div>
                <div class="code-editor glass-panel" style="display: flex; flex-direction: column;">
                    <div style="padding: 10px; background: rgba(0,255,204,0.1); border-bottom: 1px solid rgba(0,255,204,0.3); font-size: 11px; color: #00ffcc; font-weight: bold;">[/] REFACTOR PROPOSAL</div>
                    <div id="refactor-options" style="flex: 1; padding: 15px; display: flex; flex-direction: column; gap: 10px; overflow-y: auto;"></div>
                </div>
            </div>

            <div id="arch-feedback" class="glass-panel" style="position: absolute; bottom: 20px; left: 50%; transform: translateX(-50%); padding: 10px 30px; border-radius: 50px; background: rgba(0,255,204,0.1); border: 1px solid #00ffcc; display: none; color: #00ffcc; font-weight: bold; font-size: 14px; text-transform: uppercase; animation: winPop 0.3s ease-out;">PERFECT REFACTOR!</div>
        `;

        let currentStep = 0;
        const totalSteps = challenges.length;

        const updateHUD = () => {
            const cpu = 10 + (Math.random() * 5);
            const ram = (1.1 + (Math.random() * 0.2)).toFixed(1);
            const stats = document.getElementById('arch-stats');
            if (stats) stats.textContent = `[CPU: ${cpu.toFixed(0)}% | RAM: ${ram}GB]`;
        };

        const renderChallenge = () => {
            if (currentStep >= totalSteps) {
                this.state.isGameActive = false;
                this.stopTimer();
                this.showGameOver(`¡Arquitectura Restaurada! El sistema ahora es Senior.`, this.state.currentScore, "Has optimizado el núcleo del WebOS. Tu dominio de patrones de diseño es excepcional.");
                return;
            }

            const challenge = challenges[currentStep];
            document.getElementById('legacy-code').textContent = challenge.legacy;
            
            const optionsBox = document.getElementById('refactor-options');
            optionsBox.innerHTML = '';
            
            challenge.options.forEach((opt, idx) => {
                const btn = document.createElement('button');
                btn.className = 'boss-cyber-btn';
                btn.style.width = '100%';
                btn.style.textAlign = 'left';
                btn.style.fontSize = '12px';
                btn.style.padding = '15px';
                btn.style.lineHeight = '1.4';
                btn.innerHTML = `<span style="color: #00ffcc; margin-right: 10px;">${idx + 1}.</span> ${opt.text}`;
                
                btn.onclick = () => {
                    if (opt.correct) {
                        this.addPoints(100);
                        const fb = document.getElementById('arch-feedback');
                        fb.style.display = 'block';
                        fb.textContent = "¡REFACTORIZACIÓN OPTIMIZADA!";
                        
                        setTimeout(() => {
                            fb.style.display = 'none';
                            currentStep++;
                            renderChallenge();
                        }, 1500);
                    } else {
                        this.subtractEnergy(15);
                        this.showToast(opt.feedback || "Esa solución degradaría el rendimiento.", "error");
                        const ws = document.getElementById('architect-workspace');
                        if (ws) {
                            ws.classList.add('mini-glitch');
                            setTimeout(() => ws.classList.remove('mini-glitch'), 500);
                        }
                    }
                };
                optionsBox.appendChild(btn);
            });
        };

        this.state.isGameActive = true;
        this.state.currentScore = 0;
        this.state.energy = 100;
        
        renderChallenge();
        const hudInterval = setInterval(() => {
            if (!this.state.isGameActive) {
                clearInterval(hudInterval);
                return;
            }
            updateHUD();
        }, 2000);
        this.startTimer();
    }
};

// Inyectar estilos necesarios para las animaciones del motor
const style = document.createElement('style');
style.textContent = `
    @keyframes float-up { 
        0% { transform: translate(-50%, -50%); opacity: 1; } 
        100% { transform: translate(-50%, -200%); opacity: 0; } 
    }
    .animate-float-up { animation: float-up 1s ease-out forwards; }
    
    .glass-button { 
        background: rgba(255, 255, 255, 0.05); 
        border: 1px solid rgba(255, 255, 255, 0.1); 
        color: white; 
        padding: 0.8rem 1.5rem; 
        border-radius: 12px; 
        cursor: pointer; 
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); 
        text-transform: uppercase; 
        letter-spacing: 1px;
        font-family: 'Outfit', sans-serif;
    }
    .glass-button:hover { 
        background: rgba(255, 255, 255, 0.15); 
        box-shadow: 0 0 20px rgba(0, 255, 204, 0.2); 
        border-color: rgba(0, 255, 204, 0.4);
        transform: translateY(-2px);
    }
    
    @keyframes slideUp { 
        from { transform: translateY(20px); opacity: 0; } 
        to { transform: translateY(0); opacity: 1; } 
    }
    
    @keyframes flashFade { 
        0% { opacity: 1; } 
        100% { opacity: 0; } 
    }
    
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
    
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }

    @keyframes glitch-border {
        0% { border-color: rgba(255, 77, 77, 0.3); box-shadow: 0 0 5px rgba(255, 77, 77, 0.2); }
        50% { border-color: rgba(109, 93, 252, 0.5); box-shadow: 0 0 15px rgba(109, 93, 252, 0.3); }
        100% { border-color: rgba(255, 77, 77, 0.3); box-shadow: 0 0 5px rgba(255, 77, 77, 0.2); }
    }

    @keyframes pulse-red {
        0%, 100% { box-shadow: 0 0 5px rgba(255, 0, 77, 0.2); }
        50% { box-shadow: 0 0 15px rgba(255, 0, 77, 0.4); }
    }

    @keyframes blink {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.3; }
    }

    .boss-cyber-btn {
        background: #000;
        border: 1px solid #ff004d;
        color: #ff004d;
        padding: 1rem;
        border-radius: 4px;
        font-family: 'Fira Code', monospace;
        font-size: 0.8rem;
        cursor: pointer;
        position: relative;
        overflow: hidden;
        transition: all 0.2s ease;
        text-transform: uppercase;
        letter-spacing: 1px;
    }

    .boss-cyber-btn:hover {
        background: #ff004d;
        color: #000;
        box-shadow: 0 0 20px #ff004d;
        transform: scale(1.02);
    }

    .btn-scanline {
        position: absolute;
        top: 0; left: 0; width: 100%; height: 2px;
        background: rgba(255,255,255,0.2);
        animation: scanline 2s linear infinite;
        pointer-events: none;
    }

    @keyframes scanline {
        0% { top: 0; }
        100% { top: 100%; }
    }

    .glitch-error-code {
        animation: mini-glitch 0.3s infinite;
    }

    @keyframes mini-glitch {
        0% { transform: translate(0); }
        20% { transform: translate(-2px, 2px); }
        40% { transform: translate(-2px, -2px); }
        60% { transform: translate(2px, 2px); }
        80% { transform: translate(2px, -2px); }
        100% { transform: translate(0); }
    }
`;
document.head.appendChild(style);

// Exposición Global para compatibilidad absoluta
window.GamesEngine = GamesEngine;
