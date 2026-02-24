import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Track, Album, isTrack } from '../../../../core/models';

@Component({
  selector: 'app-search-results-grid',
  standalone: false,
  templateUrl: './search-results-grid.component.html',
  styleUrls: ['./search-results-grid.component.css'],
})
export class SearchResultsGridComponent {
  @Input() results: (Track | Album)[] = [];
  @Input() loading = false;
  @Input() error: string | null = null;
  @Input() favoriteTrackIds: Set<number> = new Set();
  @Input() playingTrackId: number | null = null;
  @Output() play = new EventEmitter<Track>();
  @Output() favorite = new EventEmitter<Track>();
  @Output() openAlbum = new EventEmitter<number>();

  getTrackId(item: Track | Album): number | null {
    return isTrack(item) ? item.trackId : null;
  }
}
