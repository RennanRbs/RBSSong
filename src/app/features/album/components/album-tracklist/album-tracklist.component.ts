import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Track } from '../../../../core/models';

@Component({
  selector: 'app-album-tracklist',
  standalone: false,
  templateUrl: './album-tracklist.component.html',
  styleUrls: ['./album-tracklist.component.css'],
})
export class AlbumTracklistComponent {
  @Input() tracks: Track[] = [];
  @Input() favoriteTrackIds: Set<number> = new Set();
  @Input() playingTrackId: number | null = null;
  @Output() play = new EventEmitter<Track>();
  @Output() favorite = new EventEmitter<Track>();
}
