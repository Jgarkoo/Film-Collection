import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AutoFocusDirective } from '../../auto-focus.directive';
import { FilmService } from '../../service/film.service';

@Component({
  selector: 'app-content',
  imports: [FormsModule, AutoFocusDirective],
  templateUrl: './content.html',
  styleUrl: './content.scss',
})
export class Content {
  private readonly filmService = inject(FilmService);
  private readonly router = inject(Router);

  readonly searchQuery = signal('');
  readonly films = this.filmService.films;
  readonly filteredFilms = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();

    if (!query) {
      return this.films();
    }

    return this.films().filter((film) => film.title.toLowerCase().includes(query));
  });

  updateSearch(query: string): void {
    this.searchQuery.set(query);
  }

  toggleFavorite(event: MouseEvent, filmId: number | string): void {
    event.stopPropagation();
    this.filmService.toggleFavorite(filmId);
  }

  openFilm(filmId: number | string): void {
    void this.router.navigate(['/film', filmId]);
  }
}
