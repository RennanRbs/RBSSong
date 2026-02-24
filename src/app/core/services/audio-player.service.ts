import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Track } from '../models';

export interface AudioState {
  track: Track | null;
  playing: boolean;
  currentTime: number;
  duration: number;
}

@Injectable({ providedIn: 'root' })
export class AudioPlayerService {
  private readonly audio = new Audio();
  private readonly stateSubject = new BehaviorSubject<AudioState>({
    track: null,
    playing: false,
    currentTime: 0,
    duration: 0,
  });

  get state$(): Observable<AudioState> {
    return this.stateSubject.asObservable();
  }

  get currentTrack(): Track | null {
    return this.stateSubject.value.track;
  }

  get isPlaying(): boolean {
    return this.stateSubject.value.playing;
  }

  constructor() {
    this.audio.addEventListener('timeupdate', () => this.updateTime());
    this.audio.addEventListener('durationchange', () => this.updateDuration());
    this.audio.addEventListener('ended', () => this.onEnded());
  }

  play(track: Track): void {
    const url = track.previewUrl;
    if (!url) return;
    const current = this.stateSubject.value.track;
    if (current?.trackId === track.trackId) {
      this.audio.play();
      this.stateSubject.next({ ...this.stateSubject.value, playing: true });
      return;
    }
    this.audio.pause();
    this.audio.src = url;
    this.audio.load();
    this.audio.play();
    this.stateSubject.next({
      track,
      playing: true,
      currentTime: 0,
      duration: 0,
    });
  }

  pause(): void {
    this.audio.pause();
    this.stateSubject.next({ ...this.stateSubject.value, playing: false });
  }

  toggle(track: Track): void {
    if (this.stateSubject.value.track?.trackId === track.trackId) {
      if (this.stateSubject.value.playing) {
        this.pause();
      } else {
        this.audio.play();
        this.stateSubject.next({ ...this.stateSubject.value, playing: true });
      }
    } else {
      this.play(track);
    }
  }

  seek(seconds: number): void {
    if (!isNaN(seconds)) {
      this.audio.currentTime = seconds;
      this.stateSubject.next({ ...this.stateSubject.value, currentTime: seconds });
    }
  }

  private updateTime(): void {
    this.stateSubject.next({
      ...this.stateSubject.value,
      currentTime: this.audio.currentTime,
    });
  }

  private updateDuration(): void {
    this.stateSubject.next({
      ...this.stateSubject.value,
      duration: this.audio.duration || 0,
    });
  }

  private onEnded(): void {
    this.stateSubject.next({
      ...this.stateSubject.value,
      playing: false,
      currentTime: 0,
    });
  }
}
