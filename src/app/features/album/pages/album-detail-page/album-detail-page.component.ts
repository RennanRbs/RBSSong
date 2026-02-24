import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Album, Track } from '../../../../core/models';
import { FavoritesService } from '../../../../core/services/favorites.service';
import { AudioPlayerService } from '../../../../core/services/audio-player.service';

@Component({
  selector: 'app-album-detail-page',
  standalone: false,
  templateUrl: './album-detail-page.component.html',
  styleUrls: ['./album-detail-page.component.css'],
})
export class AlbumDetailPageComponent {
  data$: Observable<{ album: Album; tracks: Track[] } | null>;
  favoriteTrackIds = new Set<number>();
  playingTrackId: number | null = null;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly favoritesService: FavoritesService,
    private readonly audioPlayer: AudioPlayerService
  ) {
    this.data$ = this.route.data.pipe(
      map((d) => d['album'] as { album: Album; tracks: Track[] } | null)
    );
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
}
