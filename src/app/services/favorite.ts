import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { Song } from '../models/song';

@Injectable({
  providedIn: 'root'
})

export class FavoriteService {

  apiUrl = 'http://localhost:5000/api/favorites';

  constructor(
    private http: HttpClient
  ) {}



  getFavorites(): Observable<Song[]> {

    return this.http.get<Song[]>(this.apiUrl);

  }



  addFavorite(song: Song) {

    return this.http.post(this.apiUrl, song);

  }



 removeFavorite(id: string): Observable<any> {

  return this.http.delete(
    `${this.apiUrl}/${id}`
  );

}

}