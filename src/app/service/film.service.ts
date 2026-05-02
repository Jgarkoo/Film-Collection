import { computed, Injectable, signal } from '@angular/core';
import { Film } from '../interface/film.interface';

@Injectable({
  providedIn: 'root',
})
export class FilmService {
  private readonly apiUrl = 'http://localhost:3000/films';
  private readonly posterUrls: Record<string, string> = {
    '1': '/img/interstellar.jpg',
    '2': '/img/inception.jpg',
    '3': '/img/The_Shawshank_Redemption.jpg',
    '4': '/img/The_Dark_Knight.jpg',
    '5': '/img/Forrest_Gump.jpg',
    '6': '/img/The_Matrix.jpg',
    '7': '/img/Fight_Club.jpg',
    '8': '/img/The_Lord.jpg',
    '9': '/img/Schindlers_List.jpg',
    '10': '/img/Pulp_Fiction.jpg',
    '11': '/img/The_Green_Mile.jpg',
    '12': '/img/Gladiator.jpg',
  };

  private readonly filmsState = signal<Film[]>([]);
  private readonly loadingState = signal(true);

  readonly films = this.filmsState.asReadonly();
  readonly favoriteFilms = computed(() => this.filmsState().filter((film) => film.isFavorite));
  readonly loading = this.loadingState.asReadonly();

  constructor() {
    void this.loadFilms();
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

    void this.updateFavorite(id, isFavorite);
  }

  private async loadFilms(): Promise<void> {
    try {
      const response = await fetch(this.apiUrl);
      const films = response.ok ? await response.json() as Film[] : [];

      this.filmsState.set(films.map((film) => this.withPosterUrl(film)));
    } catch {
      this.filmsState.set([]);
    } finally {
      this.loadingState.set(false);
    }
  }

  private async updateFavorite(id: number | string, isFavorite: boolean): Promise<void> {
    try {
      await fetch(`${this.apiUrl}/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ isFavorite }),
      });
    } catch {
      return;
    }
  }

  private withPosterUrl(film: Film): Film {
    return {
      ...film,
      posterUrl: this.posterUrls[String(film.id)] ?? film.posterUrl,
    };
  }
}
