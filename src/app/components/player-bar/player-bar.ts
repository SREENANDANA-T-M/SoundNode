import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AudioService } from '../../services/audio.service';
import { Song } from '../../models/song';

@Component({
  selector: 'app-player-bar',
  standalone: true,

  imports: [
    CommonModule
  ],

  templateUrl: './player-bar.html',
  styleUrl: './player-bar.css'
})
export class PlayerBar implements OnInit {

  currentSong: Song | null = null;

  isPlaying = false;

  currentTime = 0;

  duration = 0;

  constructor(
    private audioService: AudioService
  ) {}

  ngOnInit(): void {

    this.audioService.currentSong.subscribe(song => {

      this.currentSong = song;

    });

    this.audioService.isPlaying.subscribe(state => {

      this.isPlaying = state;

    });

    this.audioService.currentTime.subscribe(time => {

      this.currentTime = time;

    });

    this.audioService.duration.subscribe(duration => {

      this.duration = duration;

    });

  }

  playPause() {

    if (this.isPlaying) {

      this.audioService.pause();

    } else {

      this.audioService.resume();

    }

  }

  next() {

    this.audioService.next();

  }

  previous() {

    this.audioService.previous();

  }

  seek(event: any) {

    this.audioService.seek(
      event.target.value
    );

  }

}