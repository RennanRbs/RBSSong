import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Track, Album, isTrack, isAlbum } from '../../../../core/models';

@Component({
  selector: 'app-result-card',
  standalone: false,
  templateUrl: './result-card.component.html',
  styleUrls: ['./result-card.component.css'],
})
export class ResultCardComponent {
  @Input() item!: Track | Album;
  @Input() isFavorite = false;
  @Input() isPlaying = false;
  @Output() play = new EventEmitter<Track>();
  @Output() favorite = new EventEmitter<Track>();
  @Output() openAlbum = new EventEmitter<number>();

  get isTrackItem(): boolean {
    return isTrack(this.item);
  }

  get track(): Track | null {
    return isTrack(this.item) ? this.item : null;
  }

  get album(): Album | null {
    return isAlbum(this.item) ? this.item : null;
  }

  get imageUrl(): string {
    const a = this.item as Track | Album;
    return a.artworkUrl100 || a.artworkUrl60 || '';
  }

  get title(): string {
    return isTrack(this.item) ? this.item.trackName : this.item.collectionName;
  }

  get subtitle(): string {
    return this.item.artistName;
  }

  onPlay(event: Event): void {
    event.stopPropagation();
    if (this.track?.previewUrl) {
      this.play.emit(this.track);
    }
  }

  onFavorite(event: Event): void {
    event.stopPropagation();
    if (this.track) {
      this.favorite.emit(this.track);
    }
  }

  onCardClick(): void {
    if (this.album) {
      this.openAlbum.emit(this.album.collectionId);
    }
  }
}
