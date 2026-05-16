import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})

export class PlaylistService {

  apiUrl = 'https://soundnode-3.onrender.com/api/playlists';

  constructor(private http: HttpClient) {}



  // GET PLAYLISTS
  getPlaylists() {

    return this.http.get<any[]>(this.apiUrl);

  }



  // CREATE PLAYLIST
  createPlaylist(data: any) {

    return this.http.post(this.apiUrl, data);

  }



  // DELETE PLAYLIST
  deletePlaylist(id: string) {

    return this.http.delete(`${this.apiUrl}/${id}`);

  }



  // ADD SONG TO PLAYLIST
  addSongToPlaylist(
    playlistId: string,
    songId: string
  ) {

    return this.http.put(

      `${this.apiUrl}/${playlistId}/add-song`,

      { songId }

    );

  }

}