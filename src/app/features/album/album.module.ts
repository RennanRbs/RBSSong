import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlbumRoutingModule } from './album-routing.module';
import { SharedModule } from '../../shared/shared.module';
import { AlbumHeaderComponent } from './components/album-header/album-header.component';
import { AlbumTracklistComponent } from './components/album-tracklist/album-tracklist.component';
import { AlbumDetailPageComponent } from './pages/album-detail-page/album-detail-page.component';

@NgModule({
  declarations: [
    AlbumHeaderComponent,
    AlbumTracklistComponent,
    AlbumDetailPageComponent,
  ],
  imports: [CommonModule, SharedModule, AlbumRoutingModule],
})
export class AlbumModule {}
