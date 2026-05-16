import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Sidebar } from './components/sidebar/sidebar';
import { Header } from './components/header/header';
import { PlayerBar } from './components/player-bar/player-bar';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    Sidebar,
    Header,
    PlayerBar
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}