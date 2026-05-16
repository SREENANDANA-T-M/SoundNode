import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { Song } from '../../models/song';

import { SongService } from '../../services/song.service';

import { AudioService } from '../../services/audio.service';

@Component({
  selector: 'app-search',
  standalone: true,

  imports: [
    CommonModule,
    FormsModule
  ],

  templateUrl: './search.html',

  styleUrl: './search.css'
})
export class Search {

  query = '';

  songs: Song[] = [];

  constructor(
    private songService: SongService,
    private audioService: AudioService
  ) {}

  searchSongs() {

    if (!this.query.trim()) return;

    this.songService.searchSongs(this.query)
      .subscribe({

        next: (data: Song[]) => {

          this.songs = data;

        },

        error: (err: any) => {

          console.log(err);

        }

      });

  }

  playSong(song: Song) {

    this.audioService.playSong(song);

  }

}