import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

import { Song } from '../models/song';

@Injectable({
  providedIn: 'root'
})
export class AudioService {

  audio = new Audio();

  songs: Song[] = [];

  currentIndex = 0;

  currentSong = new BehaviorSubject<Song | null>(null);

  isPlaying = new BehaviorSubject(false);

  currentTime = new BehaviorSubject(0);

  duration = new BehaviorSubject(0);

  constructor() {

    // Update current time while song is playing
    this.audio.addEventListener('timeupdate', () => {

      this.currentTime.next(this.audio.currentTime);

    });

    // Get song duration
    this.audio.addEventListener('loadedmetadata', () => {

      this.duration.next(this.audio.duration);

    });

    // Auto next song when current song ends
    this.audio.addEventListener('ended', () => {

      this.nextSong();

    });

  }

  // Set all songs
  setSongs(songs: Song[]) {

    this.songs = songs;

  }

  // Play selected song
  async playSong(song: Song) {

  try {

    this.audio.pause();

    this.audio.src = song.audio;

    this.audio.load();

    await this.audio.play();

    this.currentSong.next(song);

    this.isPlaying.next(true);

    this.currentIndex = this.songs.findIndex(
      s => s.audio === song.audio
    );

  } catch (error) {

    console.log(error);

  }

}
  // Play current song
  play() {

    this.audio.play();

    this.isPlaying.next(true);

  }

  // Pause song
  pause() {

    this.audio.pause();

    this.isPlaying.next(false);

  }

  // Resume song
  resume() {

    this.audio.play();

    this.isPlaying.next(true);

  }

  // Next song
  nextSong() {

    if (this.currentIndex < this.songs.length - 1) {

      this.currentIndex++;

    } else {

      this.currentIndex = 0;

    }

    this.playSong(this.songs[this.currentIndex]);

  }

  // Previous song
  previousSong() {

    if (this.currentIndex > 0) {

      this.currentIndex--;

    } else {

      this.currentIndex = this.songs.length - 1;

    }

    this.playSong(this.songs[this.currentIndex]);

  }

  // Wrapper for footer controls
  next() {

    this.nextSong();

  }

  // Wrapper for footer controls
  previous() {

    this.previousSong();

  }

  // Seek song progress
  seek(time: number) {

    this.audio.currentTime = time;

  }

}