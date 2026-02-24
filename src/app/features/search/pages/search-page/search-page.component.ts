import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ItunesApiService } from '../../../../core/services/itunes-api.service';
import { FavoritesService } from '../../../../core/services/favorites.service';
import { AudioPlayerService } from '../../../../core/services/audio-player.service';
import { SearchHistoryService } from '../../../../core/services/search-history.service';
import { Track, Album, SearchEntity } from '../../../../core/models';
import { SearchFormValue } from '../../components/search-form/search-form.component';

@Component({
  selector: 'app-search-page',
  standalone: false,
  templateUrl: './search-page.component.html',
  styleUrls: ['./search-page.component.css'],
})
export class SearchPageComponent implements OnInit {
  results: (Track | Album)[] = [];
  loading = false;
  error: string | null = null;
  favoriteTrackIds = new Set<number>();
  playingTrackId: number | null = null;

  constructor(
    private readonly itunesApi: ItunesApiService,
    private readonly favoritesService: FavoritesService,
    private readonly audioPlayer: AudioPlayerService,
    private readonly searchHistory: SearchHistoryService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.favoritesService.favorites$.subscribe((favs) => {
      this.favoriteTrackIds = new Set(favs.map((t) => t.trackId));
    });
    this.audioPlayer.state$.subscribe((state) => {
      this.playingTrackId = state.track?.trackId ?? null;
    });
  }

  onSearch(value: SearchFormValue): void {
    this.error = null;
    this.loading = true;
    this.itunesApi.search(value.term, value.entity).subscribe({
      next: (res) => {
        let list = res;
        if (value.sort === 'date') {
          list = [...list].sort((a, b) => {
            const da = (a as any).releaseDate || '';
            const db = (b as any).releaseDate || '';
            return db.localeCompare(da);
          });
        } else {
          list = [...list].sort((a, b) => {
            const ta = (a as any).trackCount ?? (a as any).trackNumber ?? 0;
            const tb = (b as any).trackCount ?? (b as any).trackNumber ?? 0;
            return tb - ta;
          });
        }
        this.results = list;
        const firstArtist = list[0] && (list[0] as any).artistName;
        this.searchHistory.add(value.term, value.entity, firstArtist);
        this.loading = false;
      },
      error: (err) => {
        this.error = err?.message || 'Falha ao buscar. Tente novamente.';
        this.loading = false;
      },
    });
  }

  onPlay(track: Track): void {
    this.audioPlayer.toggle(track);
  }

  onFavorite(track: Track): void {
    this.favoritesService.toggle(track);
  }

  onOpenAlbum(collectionId: number): void {
    this.router.navigate(['/album', collectionId]);
  }
}
