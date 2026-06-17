import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeroBloc } from './herobloc/herobloc';
import { HeroBlocFigma } from './herobloc-figma/herobloc-figma';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeroBloc, HeroBlocFigma],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('agentappgit');
}
