import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { SearchEntity } from '../models';

const STORAGE_KEY = 'rbssong-search-history';
const MAX_ENTRIES = 50;

export interface SearchHistoryEntry {
  term: string;
  entity: SearchEntity;
  timestamp: number;
  artistName?: string;
}

@Injectable({ providedIn: 'root' })
export class SearchHistoryService {
  private readonly historySubject = new BehaviorSubject<SearchHistoryEntry[]>(
    this.loadFromStorage()
  );

  get history$(): Observable<SearchHistoryEntry[]> {
    return this.historySubject.asObservable();
  }

  getHistory(): SearchHistoryEntry[] {
    return [...this.historySubject.value];
  }

  add(term: string, entity: SearchEntity, artistName?: string): void {
    const trimmed = term?.trim();
    if (!trimmed) return;
    const entry: SearchHistoryEntry = {
      term: trimmed,
      entity,
      timestamp: Date.now(),
      artistName,
    };
    const next = [entry, ...this.historySubject.value.filter(
      (e) => !(e.term === trimmed && e.entity === entity)
    )].slice(0, MAX_ENTRIES);
    this.historySubject.next(next);
    this.persist(next);
  }

  getTopArtists(limit: number = 10): { name: string; count: number }[] {
    const entries = this.historySubject.value;
    const byArtist: Record<string, number> = {};
    entries.forEach((e) => {
      const name = e.artistName || e.term;
      if (name) byArtist[name] = (byArtist[name] || 0) + 1;
    });
    return Object.entries(byArtist)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, limit);
  }

  private loadFromStorage(): SearchHistoryEntry[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as SearchHistoryEntry[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  private persist(history: SearchHistoryEntry[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch (e) {
      console.warn('RBSSong: could not persist search history', e);
    }
  }
}
