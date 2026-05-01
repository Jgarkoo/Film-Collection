import { Location } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DurationPipe } from '../../pipe/duration.pipe';
import { FilmService } from '../../service/film.service';

@Component({
  selector: 'app-details-page',
  imports: [DurationPipe, RouterLink],
  templateUrl: './details-page.html',
  styleUrl: './details-page.scss',
})
export class DetailsPage {
  private readonly route = inject(ActivatedRoute);
  private readonly filmService = inject(FilmService);
  private readonly location = inject(Location);

  readonly loading = this.filmService.loading;
  readonly filmId = computed(() => this.route.snapshot.paramMap.get('id') ?? '');
  readonly film = computed(() => this.filmService.getFilmById(this.filmId()));

  goBack(): void {
    this.location.back();
  }
}
