import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SkeletonCardComponent } from './components/skeleton-card/skeleton-card.component';
import { ErrorMessageComponent } from './components/error-message/error-message.component';
import { AudioProgressBarComponent } from './components/audio-progress-bar/audio-progress-bar.component';
import { AudioPlayerBarComponent } from './components/audio-player-bar/audio-player-bar.component';
import { ResultCardComponent } from './components/result-card/result-card.component';
import { DurationFormatPipe } from './pipes/duration-format.pipe';

@NgModule({
  declarations: [
    SkeletonCardComponent,
    ErrorMessageComponent,
    AudioProgressBarComponent,
    AudioPlayerBarComponent,
    ResultCardComponent,
    DurationFormatPipe,
  ],
  imports: [CommonModule],
  exports: [
    SkeletonCardComponent,
    ErrorMessageComponent,
    AudioProgressBarComponent,
    AudioPlayerBarComponent,
    ResultCardComponent,
    DurationFormatPipe,
  ],
})
export class SharedModule {}
