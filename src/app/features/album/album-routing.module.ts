import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AlbumDetailPageComponent } from './pages/album-detail-page/album-detail-page.component';
import { albumResolver } from './resolvers/album.resolver';

const routes: Routes = [
  {
    path: '',
    component: AlbumDetailPageComponent,
    resolve: { album: albumResolver },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AlbumRoutingModule {}
