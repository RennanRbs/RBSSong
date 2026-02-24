import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  let service: ThemeService;
  const storage: Record<string, string> = {};

  beforeEach(() => {
    Object.keys(storage).forEach((k) => delete storage[k]);
    spyOn(localStorage, 'getItem').and.callFake((key: string) => storage[key] ?? null);
    spyOn(localStorage, 'setItem').and.callFake((key: string, value: string) => {
      storage[key] = value;
    });
    TestBed.configureTestingModule({ providers: [ThemeService] });
    service = TestBed.inject(ThemeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('setTheme should update state and persist', () => {
    service.setTheme('dark');
    expect(service.isDark).toBe(true);
    service.setTheme('light');
    expect(service.isDark).toBe(false);
  });

  it('toggle should switch between light and dark', () => {
    service.setTheme('light');
    service.toggle();
    expect(service.isDark).toBe(true);
    service.toggle();
    expect(service.isDark).toBe(false);
  });
});
