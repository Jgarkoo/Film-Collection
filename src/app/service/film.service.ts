import { HttpClient } from '@angular/common/http';
import { computed, Injectable, signal } from '@angular/core';
import { catchError, of } from 'rxjs';
import { Film } from '../interface/film.interface';

@Injectable({
  providedIn: 'root',
})
export class FilmService {
  private readonly apiUrl = 'http://localhost:3000/films';

  private readonly filmsState = signal<Film[]>([]);
  private readonly loadingState = signal(true);

  readonly films = this.filmsState.asReadonly();
  readonly favoriteFilms = computed(() => this.filmsState().filter((film) => film.isFavorite));
  readonly loading = this.loadingState.asReadonly();

  constructor(private readonly http: HttpClient) {
    this.loadFilms();
  }

  getFilmById(id: number | string): Film | undefined {
    return this.filmsState().find((film) => String(film.id) === String(id));
  }

  toggleFavorite(id: number | string): void {
    const film = this.getFilmById(id);

    if (!film) {
      return;
    }

    this.setFavorite(id, !film.isFavorite);
  }

  removeFavorite(id: number | string): void {
    this.setFavorite(id, false);
  }

  private setFavorite(id: number | string, isFavorite: boolean): void {
    const film = this.getFilmById(id);

    if (!film) {
      return;
    }

    const updatedFilm = { ...film, isFavorite };

    this.filmsState.update((films) =>
      films.map((film) =>
        String(film.id) === String(id) ? updatedFilm : film,
      ),
    );

    this.http.patch<Film>(`${this.apiUrl}/${id}`, { isFavorite })
      .pipe(catchError(() => of(null)))
      .subscribe();
  }

  private loadFilms(): void {
    this.http.get<Film[]>(this.apiUrl)
      .pipe(catchError(() => of([])))
      .subscribe((films) => {
        this.filmsState.set(films);
        this.loadingState.set(false);
      });
  }
}
