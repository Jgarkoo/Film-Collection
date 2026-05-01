import { Component, OnInit, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { Breadcrumb } from '../../interface/breadcrumb.interface';
import { FilmService } from '../../service/film.service';

@Component({
  selector: 'app-bread-crumbs',
  imports: [RouterLink],
  templateUrl: './bread-crumbs.html',
  styleUrl: './bread-crumbs.scss',
})
export class BreadCrumbs implements OnInit {
  private readonly router = inject(Router);
  private readonly filmService = inject(FilmService);

  readonly breadcrumbs = signal<Breadcrumb[]>([]);

  ngOnInit(): void {
    this.setBreadcrumbs(this.router.url);
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => this.setBreadcrumbs(event.urlAfterRedirects));
  }

  private setBreadcrumbs(url: string): void {
    const cleanUrl = url.split('?')[0] ?? '/';
    const segments = cleanUrl.split('/').filter(Boolean);

    if (segments[0] === 'film') {
      const filmId = Number(segments[1]);
      const film = this.filmService.getFilmById(filmId);

      this.breadcrumbs.set([
        { label: 'Home', url: '/' },
        { label: film?.title ?? 'Film Title' },
      ]);
      return;
    }

    if (segments[0] === 'about') {
      this.breadcrumbs.set([{ label: 'About' }]);
      return;
    }

    if (segments[0] === 'favorites') {
      this.breadcrumbs.set([{ label: 'Home', url: '/' }, { label: 'Favorites' }]);
      return;
    }

    this.breadcrumbs.set([{ label: 'Home' }]);
  }
}
