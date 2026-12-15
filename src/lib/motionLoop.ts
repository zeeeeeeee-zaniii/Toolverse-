/**
 * Shared single requestAnimationFrame motion loop for ToolKoraHub.
 * Combines:
 * 1) Underdamped spring physics (for the 0 B Trust Gauge needle)
 * 2) Smoothed lerped scroll progress + scrollY (for homepage CSS-3D parallax, gold cube, card lift)
 * Runs transform/opacity only, caches layout bounds on resize, sleeps when idle/hidden/reduced-motion.
 */

export interface SpringSubscriber {
  id: string;
  target: number;
  value: number;
  velocity: number;
  stiffness?: number;
  damping?: number;
  tremorAmplitude?: number;
  onUpdate: (value: number) => void;
}

export interface ScrollState {
  scrollY: number;
  maxScroll: number;
  progress: number;
  viewportHeight: number;
  reduced: boolean;
}

export type ScrollSubscriberFn = (state: ScrollState) => void;

const DEFAULT_K = 182.25;
const DEFAULT_C = 4.32;
const SUBSTEPS_PER_SEC = 240;
const FIXED_DT = 1 / SUBSTEPS_PER_SEC;
const SCROLL_LERP = 0.12;

class SharedMotionLoop {
  private springSubscribers = new Map<string, SpringSubscriber>();
  private scrollSubscribers = new Map<string, ScrollSubscriberFn>();
  private rafId: number | null = null;
  private lastTime = 0;
  private accumulator = 0;
  private elapsed = 0;
  private reducedMotion = false;

  private targetScrollY = 0;
  private currentScrollY = 0;
  private maxScroll = 1;
  private viewportHeight = 800;
  private scrollListening = false;

  constructor() {
    if (typeof window !== 'undefined') {
      this.targetScrollY = window.scrollY || 0;
      this.currentScrollY = this.targetScrollY;
      this.updateViewportMetrics();

      if (window.matchMedia) {
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        this.reducedMotion = mq.matches;
        const handleChange = (event: MediaQueryListEvent) => {
          this.reducedMotion = event.matches;
          if (this.reducedMotion) {
            this.snapAll();
          }
        };
        if (typeof mq.addEventListener === 'function') {
          mq.addEventListener('change', handleChange);
        }
      }
    }

    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          this.stop();
        } else if (this.hasActiveMotion()) {
          this.start();
        }
      });
    }
  }

  public isReducedMotion(): boolean {
    return this.reducedMotion;
  }

  private updateViewportMetrics = () => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    this.viewportHeight = window.innerHeight || 800;
    const scrollHeight = document.documentElement.scrollHeight || this.viewportHeight;
    this.maxScroll = Math.max(1, scrollHeight - this.viewportHeight);
  };

  private handleNativeScroll = () => {
    if (typeof window === 'undefined') return;
    this.targetScrollY = window.scrollY || 0;
    if (this.reducedMotion) {
      this.currentScrollY = this.targetScrollY;
      this.notifyScrollSubscribers();
      return;
    }
    this.start();
  };

  private handleResize = () => {
    this.updateViewportMetrics();
    this.notifyScrollSubscribers();
  };

  private ensureScrollListeners() {
    if (this.scrollListening || typeof window === 'undefined') return;
    this.scrollListening = true;
    window.addEventListener('scroll', this.handleNativeScroll, { passive: true });
    window.addEventListener('resize', this.handleResize, { passive: true });
  }

  private cleanupScrollListenersIfIdle() {
    if (!this.scrollListening || this.scrollSubscribers.size > 0 || typeof window === 'undefined') {
      return;
    }
    this.scrollListening = false;
    window.removeEventListener('scroll', this.handleNativeScroll);
    window.removeEventListener('resize', this.handleResize);
  }

  public register(sub: SpringSubscriber): () => void {
    this.springSubscribers.set(sub.id, sub);
    if (this.reducedMotion) {
      sub.value = sub.target;
      sub.velocity = 0;
      sub.onUpdate(sub.value);
    } else {
      sub.onUpdate(sub.value);
      this.start();
    }
    return () => {
      this.springSubscribers.delete(sub.id);
      if (!this.hasActiveMotion()) {
        this.stop();
      }
    };
  }

  public registerScroll(id: string, cb: ScrollSubscriberFn): () => void {
    this.ensureScrollListeners();
    this.updateViewportMetrics();
    this.targetScrollY = typeof window !== 'undefined' ? window.scrollY || 0 : 0;
    this.currentScrollY = this.targetScrollY;
    this.scrollSubscribers.set(id, cb);

    cb(this.getScrollState());
    if (!this.reducedMotion) {
      this.start();
    }

    return () => {
      this.scrollSubscribers.delete(id);
      this.cleanupScrollListenersIfIdle();
      if (!this.hasActiveMotion()) {
        this.stop();
      }
    };
  }

  public refreshScrollMetrics() {
    this.updateViewportMetrics();
    this.notifyScrollSubscribers();
  }

  public impulse(id: string, velocityBoost: number, newTarget?: number) {
    const sub = this.springSubscribers.get(id);
    if (!sub) return;
    if (typeof newTarget === 'number') {
      sub.target = newTarget;
    }
    if (this.reducedMotion) {
      sub.value = sub.target;
      sub.velocity = 0;
      sub.onUpdate(sub.value);
      return;
    }
    sub.velocity += velocityBoost;
    this.start();
  }

  private getScrollState(): ScrollState {
    const progress = Math.max(0, Math.min(1, this.currentScrollY / this.maxScroll));
    return {
      scrollY: this.currentScrollY,
      maxScroll: this.maxScroll,
      progress,
      viewportHeight: this.viewportHeight,
      reduced: this.reducedMotion,
    };
  }

  private notifyScrollSubscribers() {
    if (this.scrollSubscribers.size === 0) return;
    const state = this.getScrollState();
    this.scrollSubscribers.forEach((cb) => cb(state));
  }

  private snapAll() {
    this.springSubscribers.forEach((sub) => {
      sub.value = sub.target;
      sub.velocity = 0;
      sub.onUpdate(sub.value);
    });
    this.currentScrollY = this.targetScrollY;
    this.notifyScrollSubscribers();
    this.stop();
  }

  private hasActiveMotion(): boolean {
    if (this.reducedMotion) return false;
    if (this.scrollSubscribers.size > 0 && Math.abs(this.targetScrollY - this.currentScrollY) > 0.25) {
      return true;
    }
    for (const sub of this.springSubscribers.values()) {
      const settled =
        Math.abs(sub.target - sub.value) < 0.0008 && Math.abs(sub.velocity) < 0.0008;
      if (!settled) return true;
    }
    return false;
  }

  private start() {
    if (this.rafId !== null || typeof window === 'undefined' || this.reducedMotion) return;
    if (typeof document !== 'undefined' && document.hidden) return;
    this.lastTime = performance.now();
    this.rafId = window.requestAnimationFrame(this.tick);
  }

  private stop() {
    if (this.rafId !== null && typeof window !== 'undefined') {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private tick = (now: number) => {
    const frameDt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
    this.lastTime = now;
    this.accumulator += frameDt;
    this.elapsed += frameDt;

    // 1. Update damped-spring subscribers
    while (this.accumulator >= FIXED_DT) {
      this.springSubscribers.forEach((sub) => {
        const k = sub.stiffness ?? DEFAULT_K;
        const c = sub.damping ?? DEFAULT_C;
        const accel = -k * (sub.value - sub.target) - c * sub.velocity;
        sub.velocity += accel * FIXED_DT;
        sub.value += sub.velocity * FIXED_DT;
      });
      this.accumulator -= FIXED_DT;
    }

    let anyActive = false;

    this.springSubscribers.forEach((sub) => {
      const settled =
        Math.abs(sub.target - sub.value) < 0.0008 && Math.abs(sub.velocity) < 0.0008;
      if (settled) {
        sub.value = sub.target;
        sub.velocity = 0;
        sub.onUpdate(sub.value);
      } else {
        anyActive = true;
        const microTremor =
          (sub.tremorAmplitude ?? 0) * Math.sin(this.elapsed * 29.0) * Math.min(1, Math.abs(sub.velocity) * 0.4);
        sub.onUpdate(sub.value + microTremor);
      }
    });

    // 2. Update smoothed lerped scroll subscribers
    if (this.scrollSubscribers.size > 0) {
      const diff = this.targetScrollY - this.currentScrollY;
      if (Math.abs(diff) > 0.25) {
        this.currentScrollY += diff * SCROLL_LERP;
        anyActive = true;
        this.notifyScrollSubscribers();
      } else if (this.currentScrollY !== this.targetScrollY) {
        this.currentScrollY = this.targetScrollY;
        this.notifyScrollSubscribers();
      }
    }

    if (anyActive) {
      this.rafId = window.requestAnimationFrame(this.tick);
    } else {
      this.rafId = null;
    }
  };
}

export const benchMotionLoop = new SharedMotionLoop();
