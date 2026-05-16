import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { Song } from '../../models/song';

import { FavoriteService } from '../../services/favorite';

import { AudioService } from '../../services/audio.service';

@Component({
  selector: 'app-favorites',
  standalone: true,

  imports: [
    CommonModule
  ],

  templateUrl: './favorites.html',

  styleUrl: './favorites.css'
})

export class Favorites implements OnInit {

  favorites: Song[] = [];

  loading = true;

  constructor(
    private favoriteService: FavoriteService,
    private audioService: AudioService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.loadFavorites();

  }

  loadFavorites() {

    this.favoriteService.getFavorites()
      .subscribe({

        next: (data: Song[]) => {

          this.favorites = data;

          this.loading = false;

          this.cdr.detectChanges();

        },

        error: (err: any) => {

          this.loading = false;

          console.log(err);

        }

      });

  }

  playSong(song: Song) {

    this.audioService.playSong(song);

  }

  removeFavorite(id: string) {

  this.favoriteService
    .removeFavorite(id)
    .subscribe({

      next: () => {

        alert('Removed from favorites');

        this.loadFavorites();

      },

      error: (err: any) => {

        console.log(err);

      }

    });

}

}