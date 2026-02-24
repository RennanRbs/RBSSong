import { Component, Output, EventEmitter, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Subject } from 'rxjs';
import { debounceTime, takeUntil, distinctUntilChanged } from 'rxjs/operators';
import { SearchEntity } from '../../../../core/models';

export interface SearchFormValue {
  term: string;
  entity: SearchEntity;
  sort: 'popularity' | 'date';
}

@Component({
  selector: 'app-search-form',
  standalone: false,
  templateUrl: './search-form.component.html',
  styleUrls: ['./search-form.component.css'],
})
export class SearchFormComponent implements OnDestroy {
  @Output() search = new EventEmitter<SearchFormValue>();

  form: FormGroup;
  private readonly destroy$ = new Subject<void>();

  entities: { label: string; value: SearchEntity }[] = [
    { label: 'Música', value: 'song' },
    { label: 'Álbum', value: 'album' },
    { label: 'Artista', value: 'musicArtist' },
  ];

  sorts = [
    { label: 'Popularidade', value: 'popularity' },
    { label: 'Data', value: 'date' },
  ];

  constructor(private readonly fb: FormBuilder) {
    this.form = this.fb.group({
      term: [''],
      entity: ['song'],
      sort: ['popularity'],
    });

    this.form.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged((a, b) => JSON.stringify(a) === JSON.stringify(b)),
        takeUntil(this.destroy$)
      )
      .subscribe((value) => {
        const term = (value.term || '').trim();
        if (term.length >= 2) {
          this.search.emit(value as SearchFormValue);
        }
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onSubmit(): void {
    const value = this.form.value as SearchFormValue;
    value.term = (value.term || '').trim();
    if (value.term) {
      this.search.emit(value);
    }
  }
}
