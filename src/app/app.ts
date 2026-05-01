import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BreadCrumbs } from './component/bread-crumbs/bread-crumbs';
import { Footer } from './component/footer/footer';
import { Header } from './component/header/header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, BreadCrumbs, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}
