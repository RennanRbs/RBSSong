import { ResolveFn } from '@angular/router';
import { inject } from '@angular/core';
import { catchError, of } from 'rxjs';
import { ItunesApiService } from '../../../core/services/itunes-api.service';
import { Album, Track } from '../../../core/models';

export const albumResolver: ResolveFn<{ album: Album; tracks: Track[] } | null> = (route) => {
  const id = route.paramMap.get('id') ?? route.parent?.paramMap.get('id');
  const collectionId = id ? +id : 0;
  if (!collectionId) return of(null);
  const api = inject(ItunesApiService);
  return api.lookupAlbum(collectionId).pipe(
    catchError(() => of(null))
  );
};
