import { TestBed } from '@angular/core/testing';
import { FavoritesService } from './favorites.service';
import { Track } from '../models';

describe('FavoritesService', () => {
  let service: FavoritesService;
  const storage: Record<string, string> = {};

  beforeEach(() => {
    Object.keys(storage).forEach((k) => delete storage[k]);
    spyOn(localStorage, 'getItem').and.callFake((key: string) => storage[key] ?? null);
    spyOn(localStorage, 'setItem').and.callFake((key: string, value: string) => {
      storage[key] = value;
    });
    TestBed.configureTestingModule({ providers: [FavoritesService] });
    service = TestBed.inject(FavoritesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should add and remove track', () => {
    const track: Track = {
      trackId: 1,
      trackName: 'Song',
      artistName: 'Artist',
      collectionId: 10,
      collectionName: 'Album',
    };
    expect(service.count).toBe(0);
    service.add(track);
    expect(service.count).toBe(1);
    expect(service.isFavorite(1)).toBe(true);
    service.remove(1);
    expect(service.count).toBe(0);
    expect(service.isFavorite(1)).toBe(false);
  });

  it('toggle should add when not favorite and remove when favorite', () => {
    const track: Track = {
      trackId: 2,
      trackName: 'T',
      artistName: 'A',
      collectionId: 1,
      collectionName: 'C',
    };
    service.toggle(track);
    expect(service.isFavorite(2)).toBe(true);
    service.toggle(track);
    expect(service.isFavorite(2)).toBe(false);
  });

  it('add same track twice should not duplicate', () => {
    const track: Track = {
      trackId: 3,
      trackName: 'T',
      artistName: 'A',
      collectionId: 1,
      collectionName: 'C',
    };
    service.add(track);
    service.add(track);
    expect(service.count).toBe(1);
  });
});
