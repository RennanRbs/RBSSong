import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { SearchRoutingModule } from './search-routing.module';
import { SharedModule } from '../../shared/shared.module';
import { SearchFormComponent } from './components/search-form/search-form.component';
import { SearchResultsGridComponent } from './components/search-results-grid/search-results-grid.component';
import { SearchPageComponent } from './pages/search-page/search-page.component';

@NgModule({
  declarations: [
    SearchFormComponent,
    SearchResultsGridComponent,
    SearchPageComponent,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SharedModule,
    SearchRoutingModule,
  ],
})
export class SearchModule {}
