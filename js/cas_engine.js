/** 
 * ANITIGRAVITY CAS Engine (v1.0)
 * Este no es un script estático, es el cerebro de la interfaz receptiva.
 * Autoadaptación basada en interacción y rendimiento.
 */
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
    this.createCASOrb();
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

    orb.onclick = () => this.triggerEuphoria();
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
    let start = performance.now();
    let frames = 0;
    const monitor = (time) => {
      frames++;
      if (time - start > 1000) {
        if (frames < 50 && !this._isLowPerformance) {
          console.warn('CAS High Load Detected. Optimizing for performance...');
          this._isLowPerformance = true;
          this.root.style.setProperty('--gl-blur', '8px'); // Mutación adaptativa.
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
