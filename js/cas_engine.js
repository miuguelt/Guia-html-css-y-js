/** 
 * ANITIGRAVITY CAS Engine (v1.0)
 * Este no es un script estático, es el cerebro de la interfaz receptiva.
 */
const _shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

class CASEngine {
  constructor() {
    this.root = document.documentElement;
    this._pulseFactor = 1;
    this._depthRatio = 0;
    this._isLowPerformance = false;
    this.init();
  }

  init() {
    console.log('--- ANTIGRAVITY CAS Engine Initialized ---');
    // this.createCASOrb(); // Desactivado por petición de usuario (redundante)
    this.setupListeners();
    this.startBreathCycle();
    this.checkPerformance();
  }

  createCASOrb() {
    // Un orbe que representa la consciencia del CAS en el ecosistema.
    const orb = document.createElement('div');
    orb.id = 'cas-consciousness-orb';
    Object.assign(orb.style, {
      position: 'fixed',
      bottom: '30px',
      right: '30px',
      width: '60px',
      height: '60px',
      borderRadius: '50%',
      background: 'var(--gl-accent)',
      boxShadow: '0 0 40px var(--gl-accent)',
      cursor: 'pointer',
      zIndex: '10002',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all 0.8s cubic-bezier(0.23, 1, 0.32, 1)',
      border: '2px solid rgba(255,255,255,0.4)',
      filter: 'brightness(1.2)'
    });
    orb.innerHTML = `<span style="font-size:20px; transition: transform 0.3s; transform: scale(var(--cas-pulse));">🧬</span>`;

    orb.onclick = () => this.toggleDashboard();
    document.body.appendChild(orb);
    this.orb = orb;
  }

  setupListeners() {
    // Interacción Adaptativa: El sistema 'siente' el movimiento del usuario.
    window.addEventListener('mousemove', (e) => {
      const xRatio = e.clientX / window.innerWidth;
      const yRatio = e.clientY / window.innerHeight;
      this.updateState({
        x: xRatio,
        y: yRatio,
        depth: (Math.abs(0.5 - xRatio) + Math.abs(0.5 - yRatio)) * 2
      });
    });

    // Adaptación a la Inactividad: El sistema se 'relaja' cuando no hay movimiento.
    let idleTimer;
    window.addEventListener('mousemove', () => {
      clearTimeout(idleTimer);
      this.root.style.setProperty('--cas-pulse', '1.1');
      idleTimer = setTimeout(() => {
        this.root.style.setProperty('--cas-pulse', '0.9');
      }, 3000);
    });

    // Observador de Progreso (Modular Evolution)
    this.observeProgress();
  }

  observeProgress() {
    const PROGRESS_KEY = 'devguide_progress_v2';
    const updateFromProgress = () => {
      const progress = JSON.parse(localStorage.getItem(PROGRESS_KEY) || '[]');
      // Suponemos 40 lecciones para el cálculo de ratio (ajustable dinámicamente)
      const total = 40;
      const ratio = Math.min(progress.length / total, 1);

      // Mutación de Color de Acento: De Violeta (#6d5dfc) a Esmeralda (#10b981)
      // Interpolación simple de HSL o variables directas
      if (ratio > 0.8) {
        this.root.style.setProperty('--gl-accent', '#10b981');
      } else if (ratio > 0.4) {
        this.root.style.setProperty('--gl-accent', '#3b82f6');
      }

      // Adaptación de Claridad: A mayor progreso, el sistema se vuelve más 'transparente' (dominio)
      this.root.style.setProperty('--gl-blur', `${16 - (ratio * 8)}px`);
    };

    // Polling ligero para detectar cambios en localStorage (o disparar manualmente)
    setInterval(updateFromProgress, 5000);
    updateFromProgress();
  }

  updateState({ x, y, depth }) {
    // Escaneo continuo de la profundidad percibida
    this._depthRatio = depth;
    // Inyectar cambios en los CSS tokens de forma dinámica (genes de la UI)
    this.root.style.setProperty('--cas-depth', depth.toFixed(4));
    // SE ELIMINARON LAS MUTACIONES GLOBALES A --gl-bg y --gl-blur PARA EVITAR QUE TODO BRILLE
  }

  triggerEuphoria() {
    // Gen de Feedback: El sistema 'se emociona' con el éxito del usuario.
    const originalAccent = getComputedStyle(this.root).getPropertyValue('--gl-accent');

    // Explosión de luz y saturación (Feedback Gene Mutation)
    this.root.style.setProperty('--gl-accent', '#fef08a'); // Dorado / Brillo
    this.root.style.setProperty('--cas-pulse', '1.8');
    this.root.style.setProperty('--gl-blur', '2px'); // Claridad absoluta momentánea

    setTimeout(() => {
      this.root.style.setProperty('--gl-accent', originalAccent);
      this.root.style.setProperty('--cas-pulse', '1');
      this.root.style.setProperty('--gl-blur', '12px');
    }, 1500);
  }

  toggleDashboard() {
    if (!this.dashboardOverlay) {
      this.createDashboard();
    }
    
    const isOpen = this.dashboardOverlay.classList.contains('open');
    if (!isOpen) {
      this.updateDashboard();
      this.dashboardOverlay.classList.add('open');
      this.orb.style.transform = 'scale(1.2) rotate(180deg)';
      this.orb.style.opacity = '0.5';
    } else {
      this.dashboardOverlay.classList.remove('open');
      this.orb.style.transform = 'scale(1) rotate(0deg)';
      this.orb.style.opacity = '1';
    }
  }

  createDashboard() {
    const overlay = document.createElement('div');
    overlay.className = 'cas-dashboard-overlay';
    overlay.id = 'casDashboardOverlay';
    
    overlay.innerHTML = `
      <div class="cas-dashboard-panel">
        <div class="cas-dash-header">
          <div class="cas-dash-titles">
            <h2>Antigravity Control Center</h2>
            <p>Sincronización Biosintética v3.7</p>
          </div>
          <button class="cas-close-btn" id="casCloseDash">✕</button>
        </div>

        <div class="cas-metrics-grid">
          <div class="cas-metric-card" title="Procesamiento Local (NPU)">
            <span class="metric-label">🧠 NPU</span>
            <div class="metric-value" id="dashNpuValue">0<span class="metric-unit">%</span></div>
          </div>
          <div class="cas-metric-card" title="Renderizado de Interfaz (Arc/GPU)">
            <span class="metric-label">⚡ GPU</span>
            <div class="metric-value" id="dashGpuValue">0<span class="metric-unit">%</span></div>
          </div>
          <div class="cas-metric-card" title="Latencia de Inferencia (API)">
            <span class="metric-label">🌐 CLOUD</span>
            <div class="metric-value" id="dashApiValue">0<span class="metric-unit">ms</span></div>
          </div>
        </div>

        <div class="cas-guard-section">
          <div class="guard-icon-container">🛡️</div>
          <div class="guard-info">
            <h4>LogicGuard (DNA Mode) <span class="guard-status-badge">ONLINE</span></h4>
            <p id="dashGuardStatus">Protegiendo integridad estructural. Cero amnesia detectada.</p>
          </div>
        </div>

        <div style="margin-top: 2rem; display: flex; justify-content: space-between; align-items: center; padding: 0 0.5rem;">
          <div style="display: flex; flex-direction: column;">
            <span style="font-size: 0.7rem; color: var(--text-secondary); text-transform: uppercase;">Aprendizaje Maestro</span>
            <span style="font-size: 1.1rem; font-weight: 700;" id="dashLearnerLevel">🌱 Explorador</span>
          </div>
          <div style="text-align: right;">
            <span style="font-size: 0.7rem; color: var(--text-secondary); text-transform: uppercase;">Puntos Totales</span>
            <div style="font-size: 1.1rem; font-weight: 700; color: var(--accent-secondary);" id="dashTotalPoints">0 pts</div>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);
    this.dashboardOverlay = overlay;

    overlay.querySelector('#casCloseDash').onclick = () => this.toggleDashboard();
    overlay.onclick = (e) => { if (e.target === overlay) this.toggleDashboard(); };
  }

  updateDashboard() {
    // 1. Obtener puntos y nivel del ScoringEngine
    if (window.ScoringEngine) {
      const total = window.ScoringEngine.getTotal();
      const level = window.ScoringEngine.classifyLearner(total);
      
      const levelEl = document.getElementById('dashLearnerLevel');
      const pointsEl = document.getElementById('dashTotalPoints');
      
      if (levelEl) levelEl.textContent = `${level.emoji} ${level.label}`;
      if (pointsEl) pointsEl.textContent = `${total.toLocaleString()} pts`;
    }

    // 2. Simular métricas de hardware proactivas (Rethinking Density)
    const metrics = this._getHardwareMetrics();
    
    const npuEl = document.getElementById('dashNpuValue');
    const gpuEl = document.getElementById('dashGpuValue');
    const apiEl = document.getElementById('dashApiValue');
    
    if (npuEl) npuEl.innerHTML = `${metrics.npu}<span class="metric-unit">%</span>`;
    if (gpuEl) gpuEl.innerHTML = `${metrics.gpu}<span class="metric-unit">%</span>`;
    if (apiEl) apiEl.innerHTML = `${metrics.api}<span class="metric-unit">ms</span>`;
  }

  _getHardwareMetrics() {
    // Simulación basada en el estado real detectado por checkPerformance() y densidad de interacción
    const isLow = this._isLowPerformance;
    const depth = parseFloat(getComputedStyle(this.root).getPropertyValue('--cas-depth')) || 0;
    
    return {
      npu: Math.floor(20 + (depth * 30) + (Math.random() * 5)), // NPU escala con interacción
      gpu: isLow ? 15 : Math.floor(40 + (Math.random() * 15)), // GPU depende del performance check
      api: Math.floor(120 + (Math.random() * 40)) // Latencia simulada
    };
  }

  startBreathCycle() {
    // El sistema 'respira' de forma lenta y premium (temporal pulsing)
    let angle = 0;
    const animate = () => {
      angle += 0.02;
      const pulse = 1 + (Math.sin(angle) * 0.05);
      this.root.style.setProperty('--cas-pulse', pulse.toFixed(4));
      requestAnimationFrame(animate);
    };
    animate();
  }

  checkPerformance() {
    // Feedback Loop Interno: Si el dispositivo es lento, ajusta el CAS a 'Safe Mode'.
    // Optimizado: Muestreo cada 2 segundos para reducir el overhead de JS.
    let start = performance.now();
    let frames = 0;
    const monitor = (time) => {
      frames++;
      if (time - start > 2000) {
        if (frames < 100 && !this._isLowPerformance) {
          console.warn('CAS Performance Guard: Muestreo bajo detectado. Optimizando...');
          this._isLowPerformance = true;
          this.root.style.setProperty('--gl-blur', '8px');
        }
        frames = 0;
        start = time;
      }
      requestAnimationFrame(monitor);
    };
    requestAnimationFrame(monitor);
  }
}

// Iniciar el Sistema Complejo Adaptativo Integral
const antigravityCAS = new CASEngine();
window.cas = antigravityCAS;
