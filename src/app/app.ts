import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeroBloc } from './herobloc/herobloc';
import { HeroBlocFigma } from './herobloc-figma/herobloc-figma';
import { Navbar } from './navbar/navbar';
import { Footer } from './footer/footer';
import { Form } from './form/form';
import { HeroNewsletter } from './hero-newsletter/hero-newsletter';
import { Graph } from './graph/graph';
import { Table } from './table/table';
import { Number } from './number/number';
import { Carousel } from './carousel/carousel';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeroBloc, HeroBlocFigma, Navbar, Footer, Form, HeroNewsletter, Graph, Table, Number, Carousel],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('agentappgit');
}
