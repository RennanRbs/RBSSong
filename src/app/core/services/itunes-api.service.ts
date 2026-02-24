import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import {
  ItunesSearchResponse,
  Track,
  Album,
  SearchEntity,
} from '../models';

@Injectable({ providedIn: 'root' })
export class ItunesApiService {
  private readonly baseUrl = environment.itunesApiBaseUrl;

  constructor(private readonly http: HttpClient) {}

  search(term: string, entity: SearchEntity): Observable<(Track | Album)[]> {
    if (!term?.trim()) {
      return new Observable((observer) => {
        observer.next([]);
        observer.complete();
      });
    }
    const params = new HttpParams()
      .set('term', term.trim())
      .set('entity', entity)
      .set('limit', '50');
    return this.http
      .get<ItunesSearchResponse<Track | Album>>(`${this.baseUrl}/search`, {
        params,
      })
      .pipe(map((res) => res.results || []));
  }

  lookupAlbum(collectionId: number): Observable<{ album: Album; tracks: Track[] }> {
    const params = new HttpParams()
      .set('id', collectionId.toString())
      .set('entity', 'song');
    return this.http
      .get<ItunesSearchResponse<Album | Track>>(`${this.baseUrl}/lookup`, {
        params,
      })
      .pipe(
        map((res) => {
          const results = res.results || [];
          const album = results.find(
            (r) => 'collectionName' in r && !('trackName' in r)
          ) as Album | undefined;
          const tracks = results.filter((r) => 'trackName' in r) as Track[];
          if (!album) {
            throw new Error('Album not found');
          }
          return { album, tracks };
        })
      );
  }
}
