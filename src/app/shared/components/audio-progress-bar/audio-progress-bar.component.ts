import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-audio-progress-bar',
  standalone: false,
  templateUrl: './audio-progress-bar.component.html',
  styleUrls: ['./audio-progress-bar.component.css'],
})
export class AudioProgressBarComponent {
  @Input() currentTime = 0;
  @Input() duration = 0;
  @Output() seek = new EventEmitter<number>();

  get progressPercent(): number {
    if (this.duration <= 0) return 0;
    return Math.min(100, (this.currentTime / this.duration) * 100);
  }

  onSeek(event: MouseEvent): void {
    const el = event.currentTarget as HTMLElement;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const pct = rect.width > 0 ? x / rect.width : 0;
    this.seek.emit(pct * this.duration);
  }
}
