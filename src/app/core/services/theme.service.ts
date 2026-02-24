import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

const STORAGE_KEY = 'rbssong-theme';
const CLASS_DARK = 'theme-dark';

export type Theme = 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly themeSubject = new BehaviorSubject<Theme>(this.loadFromStorage());

  get theme$(): Observable<Theme> {
    return this.themeSubject.asObservable();
  }

  get isDark(): boolean {
    return this.themeSubject.value === 'dark';
  }

  constructor() {
    this.apply(this.themeSubject.value);
  }

  setTheme(theme: Theme): void {
    this.themeSubject.next(theme);
    this.apply(theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (e) {
      console.warn('RBSSong: could not persist theme', e);
    }
  }

  toggle(): void {
    const next: Theme = this.isDark ? 'light' : 'dark';
    this.setTheme(next);
  }

  private loadFromStorage(): Theme {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'dark' || stored === 'light') return stored;
      return 'light';
    } catch {
      return 'light';
    }
  }

  private apply(theme: Theme): void {
    if (typeof document === 'undefined') return;
    const body = document.body;
    if (theme === 'dark') {
      body.classList.add(CLASS_DARK);
    } else {
      body.classList.remove(CLASS_DARK);
    }
  }
}
