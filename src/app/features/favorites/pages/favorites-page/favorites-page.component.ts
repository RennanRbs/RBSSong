import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { FavoritesService } from '../../../../core/services/favorites.service';
import { AudioPlayerService } from '../../../../core/services/audio-player.service';
import { Track } from '../../../../core/models';

@Component({
  selector: 'app-favorites-page',
  standalone: false,
  templateUrl: './favorites-page.component.html',
  styleUrls: ['./favorites-page.component.css'],
})
export class FavoritesPageComponent {
  favorites$: Observable<Track[]> = this.favoritesService.favorites$.pipe(
    map((list) => [...list])
  );
  favoriteTrackIds = new Set<number>();
  playingTrackId: number | null = null;

  constructor(
    private readonly favoritesService: FavoritesService,
    private readonly audioPlayer: AudioPlayerService,
    private readonly router: Router
  ) {
    this.favoritesService.favorites$.subscribe((favs) => {
      this.favoriteTrackIds = new Set(favs.map((t) => t.trackId));
    });
    this.audioPlayer.state$.subscribe((state) => {
      this.playingTrackId = state.track?.trackId ?? null;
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
