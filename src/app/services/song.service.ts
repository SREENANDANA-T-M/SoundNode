import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { Song } from '../models/song';

@Injectable({
  providedIn: 'root'
})
export class SongService {

  apiUrl = 'https://soundnode-3.onrender.com/api/songs';

  constructor(private http: HttpClient) {}

  getSongs(): Observable<Song[]> {

    return this.http.get<Song[]>(this.apiUrl);

  }

  searchSongs(query: string): Observable<Song[]> {

    return this.http.get<Song[]>(
      `${this.apiUrl}/search/${query}`
    );

  }

}