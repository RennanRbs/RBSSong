import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AsyncPipe } from '@angular/common';
import { FavoritesService } from '../../core/services/favorites.service';
import { ThemeService } from '../../core/services/theme.service';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
})
export class HeaderComponent {
  favoritesCount$ = this.favoritesService.favorites$;
  isDark$ = this.themeService.theme$;

  constructor(
    private readonly favoritesService: FavoritesService,
    private readonly themeService: ThemeService
  ) {}

  get count(): number {
    return this.favoritesService.count;
  }

  get isDark(): boolean {
    return this.themeService.isDark;
  }

  toggleTheme(): void {
    this.themeService.toggle();
  }
}
