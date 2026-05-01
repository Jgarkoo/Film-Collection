import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FilmService } from '../../service/film.service';

@Component({
  selector: 'app-favorite-page',
  templateUrl: './favorite-page.html',
  styleUrl: './favorite-page.scss',
})
export class FavoritePage {
  private readonly filmService = inject(FilmService);
  private readonly router = inject(Router);

  readonly favoriteFilms = this.filmService.favoriteFilms;
  readonly loading = this.filmService.loading;

  openFilm(filmId: number | string): void {
    void this.router.navigate(['/film', filmId]);
  }

  removeFavorite(event: MouseEvent, filmId: number | string): void {
    event.stopPropagation();
    this.filmService.removeFavorite(filmId);
  }
}
