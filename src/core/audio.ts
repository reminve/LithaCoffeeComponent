import coffeeSoundUrl from '../assets/coffeesound.mp3';
import elevatorMusicUrl from '../assets/elevatormusic.mp3';
import elevatorSoundUrl from '../assets/elevatorsound.mp3';

interface ManagedTrack {
  audio: HTMLAudioElement;
  targetVolume: number;
  fadeRaf: number | null;
}

const resolvedUrlCache = new Map<string, string>();

function toAudioBlobUrl(src: string): string {
  const cached = resolvedUrlCache.get(src);
  if (cached) return cached;

  const marker = ';base64,';
  const idx = src.indexOf(marker);
  if (!src.startsWith('data:') || idx === -1 || typeof window === 'undefined') {
    return src;
  }

  const binary = window.atob(src.slice(idx + marker.length));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const blobUrl = URL.createObjectURL(new Blob([bytes], { type: 'audio/mpeg' }));
  resolvedUrlCache.set(src, blobUrl);
  return blobUrl;
}

export class LithaAudioEngine {
  private tracks: {
    coffee: ManagedTrack;
    music: ManagedTrack;
    elevator: ManagedTrack;
  } | null = null;
  private _muted = false;

  private createTrack(src: string, targetVolume: number, loop: boolean): ManagedTrack {
    const audio = new Audio(toAudioBlobUrl(src));
    audio.loop = loop;
    audio.preload = 'auto';
    audio.volume = targetVolume;
    audio.muted = this._muted;
    return { audio, targetVolume, fadeRaf: null };
  }

  private getTracks() {
    if (!this.tracks && typeof Audio !== 'undefined') {
      this.tracks = {
        coffee: this.createTrack(coffeeSoundUrl, 0.35, true),
        music: this.createTrack(elevatorMusicUrl, 0.22, true),
        elevator: this.createTrack(elevatorSoundUrl, 0.3, false),
      };
    }
    return this.tracks;
  }

  private cancelFade(track: ManagedTrack): void {
    if (track.fadeRaf !== null) {
      window.cancelAnimationFrame(track.fadeRaf);
      track.fadeRaf = null;
    }
  }

  private startTrack(track: ManagedTrack, restart: boolean): void {
    this.cancelFade(track);
    track.audio.muted = this._muted;
    if (restart) {
      track.audio.currentTime = 0;
    }
    track.audio.volume = track.targetVolume;
    const result = track.audio.play();
    if (result && typeof result.catch === 'function') {
      result.catch(() => {});
    }
  }

  private fadeOutTrack(track: ManagedTrack, durationMs: number, resetOnStop: boolean): void {
    this.cancelFade(track);
    if (track.audio.paused) {
      if (resetOnStop) track.audio.currentTime = 0;
      return;
    }
    const startVolume = track.audio.volume;
    if (durationMs <= 0 || startVolume <= 0.01) {
      track.audio.pause();
      if (resetOnStop) track.audio.currentTime = 0;
      track.audio.volume = track.targetVolume;
      return;
    }
    const startTime = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / durationMs);
      track.audio.volume = Math.max(0, startVolume * (1 - t));
      if (t < 1) {
        track.fadeRaf = window.requestAnimationFrame(step);
      } else {
        track.fadeRaf = null;
        track.audio.pause();
        if (resetOnStop) track.audio.currentTime = 0;
        track.audio.volume = track.targetVolume;
      }
    };
    track.fadeRaf = window.requestAnimationFrame(step);
  }

  public get muted(): boolean {
    return this._muted;
  }

  public setMuted(muted: boolean): void {
    this._muted = muted;
    if (!this.tracks) return;
    this.tracks.coffee.audio.muted = muted;
    this.tracks.music.audio.muted = muted;
    this.tracks.elevator.audio.muted = muted;
  }

  public playCoffee(): void {
    const t = this.getTracks();
    if (!t) return;
    this.startTrack(t.coffee, true);
  }

  public stopCoffee(): void {
    const t = this.getTracks();
    if (!t) return;
    this.fadeOutTrack(t.coffee, 220, true);
  }

  public playMusic(): void {
    const t = this.getTracks();
    if (!t) return;
    this.startTrack(t.music, false);
  }

  public stopMusic(): void {
    const t = this.getTracks();
    if (!t) return;
    this.fadeOutTrack(t.music, 350, false);
  }

  public playElevator(): void {
    const t = this.getTracks();
    if (!t) return;
    this.startTrack(t.elevator, true);
  }

  public stopElevator(): void {
    const t = this.getTracks();
    if (!t) return;
    this.fadeOutTrack(t.elevator, 260, true);
  }

  public stopAll(): void {
    this.stopCoffee();
    this.stopMusic();
    this.stopElevator();
  }
}
