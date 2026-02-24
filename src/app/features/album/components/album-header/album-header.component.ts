import { Component, Input } from '@angular/core';
import { Album } from '../../../../core/models';

@Component({
  selector: 'app-album-header',
  standalone: false,
  templateUrl: './album-header.component.html',
  styleUrls: ['./album-header.component.css'],
})
export class AlbumHeaderComponent {
  @Input() album!: Album;
}
