import { TestBed } from '@angular/core/testing';
import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';
import { ItunesApiService } from './itunes-api.service';
import { environment } from '../../../environments/environment';

describe('ItunesApiService', () => {
  let service: ItunesApiService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ItunesApiService],
    });
    service = TestBed.inject(ItunesApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('search should return results and call correct URL', (done) => {
    const mockResults = [
      {
        trackId: 1,
        trackName: 'Test Song',
        artistName: 'Test Artist',
        collectionId: 10,
        collectionName: 'Test Album',
      },
    ];
    service.search('test', 'song').subscribe((results) => {
      expect(results.length).toBe(1);
      expect(results[0]).toEqual(mockResults[0]);
      done();
    });
    const req = httpMock.expectOne(
      `${environment.itunesApiBaseUrl}/search?term=test&entity=song&limit=50`
    );
    expect(req.request.method).toBe('GET');
    req.flush({ resultCount: 1, results: mockResults });
  });

  it('search with empty term should return empty array without HTTP call', (done) => {
    service.search('  ', 'song').subscribe((results) => {
      expect(results).toEqual([]);
      done();
    });
    httpMock.expectNone(`${environment.itunesApiBaseUrl}/search`);
  });

  it('lookupAlbum should return album and tracks', (done) => {
    const mockAlbum = {
      collectionId: 100,
      collectionName: 'Album',
      artistName: 'Artist',
    };
    const mockTracks = [
      {
        trackId: 1,
        trackName: 'Track 1',
        artistName: 'Artist',
        collectionId: 100,
        collectionName: 'Album',
      },
    ];
    const mockResponse = {
      resultCount: 2,
      results: [mockAlbum, ...mockTracks],
    };
    service.lookupAlbum(100).subscribe(({ album, tracks }) => {
      expect(album).toEqual(mockAlbum);
      expect(tracks.length).toBe(1);
      expect(tracks[0].trackName).toBe('Track 1');
      done();
    });
    const req = httpMock.expectOne(
      `${environment.itunesApiBaseUrl}/lookup?id=100&entity=song`
    );
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });
});
