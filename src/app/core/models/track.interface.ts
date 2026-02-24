export interface Track {
  trackId: number;
  trackName: string;
  artistName: string;
  collectionId: number;
  collectionName: string;
  artworkUrl60?: string;
  artworkUrl100?: string;
  previewUrl?: string;
  trackTimeMillis?: number;
  releaseDate?: string;
  primaryGenreName?: string;
  kind?: string;
}
