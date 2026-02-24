# RBSSong

Music Explorer using the iTunes Search API. Search for songs, albums, and artists; play 30-second previews; save favorites; and view a simple dashboard of your search history.

## Stack

- Angular 15
- PrimeNG
- RxJS
- iTunes Search API

## Run

```bash
npm install
ng serve
```

Open http://localhost:4200/

## Build

```bash
ng build
```

Production build output: `dist/rbssong/`

## Tests

```bash
ng test
```

## Architecture decisions

- **Core / Shared / Features**: The app is split into `core` (singleton services, HTTP interceptor, models), `shared` (reusable components and pipes), and `features` (search, album, favorites, dashboard). This keeps responsibilities clear and allows lazy loading of feature modules.

- **Singleton services**: `AudioPlayerService`, `FavoritesService`, and `ThemeService` are provided in root and hold a single global state. Only one track plays at a time; favorites and theme are shared across the app.

- **Reactive Forms + RxJS**: The search form uses `FormBuilder` and `valueChanges` with `debounceTime(300)` and `distinctUntilChanged` to trigger API calls without flooding the server and to keep the flow reactive.

- **Route resolver**: The album detail route uses a resolver that fetches album and tracks via `ItunesApiService.lookupAlbum()` before the page loads, so the user sees content immediately instead of a loading state.

- **localStorage**: Favorites and theme preference are stored in localStorage with keys `rbssong-favorites` and `rbssong-theme`. This avoids a backend and keeps the demo self-contained.

- **PrimeNG**: Used for icons (PrimeIcons) and base styles. Components use CSS variables so dark mode works with a single body class (`theme-dark`).

- **Lazy loading**: Search, Album, Favorites, and Dashboard are loaded via `loadChildren` so the initial bundle stays smaller and routes load on demand.

- **HTTP interceptor**: A single interceptor logs HTTP errors and rethrows so callers can handle them; it keeps error handling consistent.

- **Environment config**: `environment.ts` / `environment.prod.ts` hold `itunesApiBaseUrl`; production build uses `fileReplacements` in `angular.json` so the same code works in dev and prod.
