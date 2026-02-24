import { Track } from './track.interface';
import { Album } from './album.interface';

export type SearchEntity = 'song' | 'album' | 'musicArtist';

export type SearchResultItem = Track | Album;

export function isTrack(item: SearchResultItem): item is Track {
  return 'trackId' in item && 'trackName' in item;
}

export function isAlbum(item: SearchResultItem): item is Album {
  return 'collectionId' in item && 'collectionName' in item && !('trackName' in item);
}
