import { ChangeDetectorRef, Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { PlaylistService } from '../../services/playlist';
import { Playlist } from '../../models/playlist';

@Component({
  selector: 'app-playlists',

  standalone: true,

  imports: [
    CommonModule,
    FormsModule
  ],

  templateUrl: './playlists.html',

  styleUrl: './playlists.css'
})

export class Playlists implements OnInit {

  playlists: any[] = [];

  playlistName = '';

  constructor(
    private playlistService: PlaylistService,
    private cdr: ChangeDetectorRef
  ) {}



  ngOnInit(): void {

    this.loadPlaylists();

  }


loadPlaylists() {

  this.playlistService
    .getPlaylists()
    .subscribe({

      next: (data: Playlist[]) => {

        this.playlists = [...data];

        this.cdr.detectChanges();

      },

      error: (err: any) => {

        console.log(err);

      }

    });

}


 createPlaylist() {

  if (!this.playlistName.trim()) {
    return;
  }

  const data = {
    name: this.playlistName
  };

  this.playlistService.createPlaylist(data)
    .subscribe({

      next: (res: any) => {

        console.log(res);

        this.playlistName = '';

        setTimeout(() => {

          this.loadPlaylists();

        }, 200);

      },

      error: (err: any) => {

        console.log(err);

      }

    });

}



deletePlaylist(id: string) {

  this.playlistService.deletePlaylist(id)
    .subscribe({

      next: (res: any) => {

        console.log(res);

        setTimeout(() => {

          this.loadPlaylists();

        }, 200);

      },

      error: (err: any) => {

        console.log(err);

      }

    });

}
}