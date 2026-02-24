import { TestBed } from '@angular/core/testing';
import { AudioPlayerService } from './audio-player.service';
import { Track } from '../models';

describe('AudioPlayerService', () => {
  let service: AudioPlayerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AudioPlayerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should have null currentTrack initially', () => {
    expect(service.currentTrack).toBeNull();
  });

  it('should not be playing initially', () => {
    expect(service.isPlaying).toBe(false);
  });

  it('pause should set playing to false', () => {
    service.pause();
    expect(service.isPlaying).toBe(false);
  });
});
