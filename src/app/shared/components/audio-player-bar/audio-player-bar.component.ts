import { Component } from '@angular/core';
import { AudioPlayerService } from '../../../core/services/audio-player.service';

@Component({
  selector: 'app-audio-player-bar',
  standalone: false,
  templateUrl: './audio-player-bar.component.html',
  styleUrls: ['./audio-player-bar.component.css'],
})
export class AudioPlayerBarComponent {
  state$ = this.audioPlayer.state$;

  constructor(public readonly audioPlayer: AudioPlayerService) {}

  togglePlay(): void {
    const track = this.audioPlayer.currentTrack;
    if (track) this.audioPlayer.toggle(track);
  }

  onSeek(seconds: number): void {
    this.audioPlayer.seek(seconds);
  }
}
