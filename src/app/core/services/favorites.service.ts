import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Track } from '../models';

const STORAGE_KEY = 'rbssong-favorites';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private readonly favoritesSubject = new BehaviorSubject<Track[]>(this.loadFromStorage());

  get favorites$(): Observable<Track[]> {
    return this.favoritesSubject.asObservable();
  }

  get count(): number {
    return this.favoritesSubject.value.length;
  }

  getFavorites(): Track[] {
    return [...this.favoritesSubject.value];
  }

  add(track: Track): void {
    if (this.isFavorite(track.trackId)) return;
    const next = [...this.favoritesSubject.value, track];
    this.favoritesSubject.next(next);
    this.persist(next);
  }

  remove(trackId: number): void {
    const next = this.favoritesSubject.value.filter((t) => t.trackId !== trackId);
    this.favoritesSubject.next(next);
    this.persist(next);
  }

  toggle(track: Track): void {
    if (this.isFavorite(track.trackId)) {
      this.remove(track.trackId);
    } else {
      this.add(track);
    }
  }

  isFavorite(trackId: number): boolean {
    return this.favoritesSubject.value.some((t) => t.trackId === trackId);
  }

  private loadFromStorage(): Track[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as Track[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  private persist(favorites: Track[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch (e) {
      console.warn('RBSSong: could not persist favorites', e);
    }
  }
}
