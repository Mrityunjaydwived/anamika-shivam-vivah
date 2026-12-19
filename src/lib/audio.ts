import { withBasePath } from "./assets";

// Ganesh Mantra MP3 player (+ OGG fallback) + subtle UI chimes
class RoyalAudioEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private sfxEnabled = true;
  private htmlAudio: HTMLAudioElement | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public async startMantra(audioUrl: string): Promise<boolean> {
    if (typeof window === "undefined") return false;
    if (this.isPlaying && this.htmlAudio && !this.htmlAudio.paused) return true;

    try {
      if (!this.htmlAudio) {
        this.htmlAudio = new Audio(audioUrl);
        this.htmlAudio.loop = true;
        this.htmlAudio.volume = 0.6;
        this.htmlAudio.preload = "auto";
      }
      await this.htmlAudio.play();
      this.isPlaying = true;
      return true;
    } catch (err) {
      const errorName = err instanceof DOMException ? err.name : "";
      // Browser autoplay policy blocked unmuted audio until first user gesture; keep preloaded mp3 instance
      if (errorName === "NotAllowedError" || errorName === "AbortError") {
        this.isPlaying = false;
        return false;
      }

      // Only fall back to OGG when MP3 format/source fails
      if (audioUrl.endsWith(".mp3")) {
        try {
          this.htmlAudio = new Audio(withBasePath("/audio/ganesh-mantra.ogg"));
          this.htmlAudio.loop = true;
          this.htmlAudio.volume = 0.6;
          await this.htmlAudio.play();
          this.isPlaying = true;
          return true;
        } catch {
          this.htmlAudio = null;
        }
      }
      this.isPlaying = false;
      return false;
    }
  }

  public stopMantra() {
    this.isPlaying = false;
    if (this.htmlAudio) {
      this.htmlAudio.pause();
    }
  }

  public playUiSound(type: "bell" | "door" | "petal") {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (type === "bell") {
      [880, 1318.5].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(i === 0 ? 0.06 : 0.03, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.75);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.8);
      });
    } else if (type === "door") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(120, now);
      osc.frequency.exponentialRampToValueAtTime(210, now + 0.65);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.06, now + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.85);
    } else {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.15);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.04, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.25);
    }
  }
}

export const royalAudio = new RoyalAudioEngine();
