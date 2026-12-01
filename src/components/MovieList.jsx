import MovieCard from './MovieCard'
import './MovieList.css'

function MovieList({ movies = [] }) {
  if (movies.length === 0) {
    return null
  }

  return (
    <section className="movie-list" aria-label="Lista de películas">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id ?? movie.title}
          id={movie.id}
          poster={movie.poster ?? movie.poster_path ?? null}
          title={movie.title}
          year={movie.year ?? (movie.release_date ? movie.release_date.slice(0, 4) : '')}
          synopsis={movie.synopsis ?? movie.overview ?? ''}
        />
      ))}
    </section>
  )
}

export default MovieList
