import { Component } from '@angular/core';
import { SearchHistoryService } from '../../../../core/services/search-history.service';

@Component({
  selector: 'app-dashboard-page',
  standalone: false,
  templateUrl: './dashboard-page.component.html',
  styleUrls: ['./dashboard-page.component.css'],
})
export class DashboardPageComponent {
  history$ = this.searchHistory.history$;
  topArtists = this.searchHistory.getTopArtists(10);

  constructor(private readonly searchHistory: SearchHistoryService) {}
}
