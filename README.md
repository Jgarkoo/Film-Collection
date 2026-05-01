# FilmCollection

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.3.

## Development server

To start a local development server, run:

```bash
ng serve
```
To start a mock data file, run:
```bash
json-server --watch films.json
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.


## Description 

Film Collection is an Angular single-page application for browsing a mock film catalog. It includes routing, shared layout components, breadcrumbs, search by title, film details pages, favorite films, a custom autofocus directive, a custom duration pipe, and an Angular service that loads and updates data from `json-server` at `http://localhost:3000/films`.

## Pages

Home page shows all films from the mock API. Users can search films by title, add or remove films from favorites, and open a film details page by clicking a card.

About page contains short information about the project and its purpose.

Details page shows full information for the selected film: poster, title, year, genre, rating, duration, and description. The film id is taken from the route URL.

Favorites page shows only films marked as favorite. Users can open film details from this page or remove a film from favorites.

