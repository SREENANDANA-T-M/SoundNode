import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { Song } from '../../models/song';

import { Playlist } from '../../models/playlist';

import { AudioService } from '../../services/audio.service';

import { SongService } from '../../services/song.service';

import { FavoriteService } from '../../services/favorite';

import { PlaylistService } from '../../services/playlist';

@Component({
  selector: 'app-home',

  standalone: true,

  imports: [
    CommonModule,
    FormsModule
  ],

  templateUrl: './home.html',

  styleUrl: './home.css'
})

export class Home implements OnInit {

  songs: Song[] = [];

  playlists: Playlist[] = [];

  selectedSong!: Song;

  showPlaylistPopup = false;

  constructor(
    private audioService: AudioService,
    private songService: SongService,
    private favoriteService: FavoriteService,
    private playlistService: PlaylistService,
    private cdr: ChangeDetectorRef
  ) { }



  ngOnInit(): void {

    this.loadSongs();

    this.loadPlaylists();

  }



  // LOAD SONGS
  loadSongs() {

    this.songService
      .getSongs()
      .subscribe({

        next: (data: Song[]) => {

          this.songs = data;

          this.audioService.setSongs(this.songs);

          this.cdr.detectChanges();

        },

        error: (err: any) => {

          console.log(err);

        }

      });

  }



  // LOAD PLAYLISTS
  loadPlaylists() {

    this.playlistService
      .getPlaylists()
      .subscribe({

        next: (data: Playlist[]) => {

          this.playlists = data;

        },

        error: (err: any) => {

          console.log(err);

        }

      });

  }



  // PLAY SONG
  playSong(song: Song) {

    this.audioService.playSong(song);

  }



  // ADD TO FAVORITES
  addToFavorites(song: Song) {

    this.favoriteService
      .addFavorite(song)
      .subscribe({

        next: () => {

          alert('Added to favorites ❤️');

        },

        error: (err: any) => {

          if (
            err.error.message ===
            'Song already in favorites'
          ) {

            alert('Already in favorites ❤️');

          } else {

            console.log(err);

          }

        }

      });

  }



  // OPEN PLAYLIST POPUP
  openPlaylistPopup(
    song: Song,
    event: Event
  ) {

    event.stopPropagation();

    this.selectedSong = song;

    this.showPlaylistPopup = true;

  }



  // CLOSE POPUP
  closePopup() {

    this.showPlaylistPopup = false;

  }



  // ADD SONG TO PLAYLIST
  confirmAddToPlaylist(
  playlistId: string
) {

  this.playlistService
    .addSongToPlaylist(
      playlistId,
      this.selectedSong._id!
    )
    .subscribe({

      next: () => {

        alert('Added to playlist 🎵');

        // RESET EVERYTHING
        this.selectedSong = {} as Song;

        this.showPlaylistPopup = false;

      },

      error: (err: any) => {

        console.log(err);

      }

    });

}

}