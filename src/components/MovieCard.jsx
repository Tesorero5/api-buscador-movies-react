import { Link } from 'react-router-dom'
import './MovieCard.css'

const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500'

function MovieCard({ id, poster, poster_path, title, year, synopsis }) {
  const rawPoster = poster ?? poster_path
  const posterUrl = rawPoster
    ? rawPoster.startsWith('http')
      ? rawPoster
      : `${TMDB_IMAGE_BASE_URL}${rawPoster}`
    : null

  const cardContent = (
    <>
      <div className="movie-card__poster-wrapper">
        {posterUrl ? (
          <img
            className="movie-card__poster"
            src={posterUrl}
            alt={`Póster de ${title}`}
          />
        ) : (
          <div className="movie-card__placeholder" aria-label="Sin póster disponible">
            <svg
              className="movie-card__placeholder-icon"
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" />
              <line x1="7" y1="2" x2="7" y2="22" />
              <line x1="17" y1="2" x2="17" y2="22" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <line x1="2" y1="7" x2="7" y2="7" />
              <line x1="2" y1="17" x2="7" y2="17" />
              <line x1="17" y1="17" x2="22" y2="17" />
              <line x1="17" y1="7" x2="22" y2="7" />
            </svg>
            <span>Sin póster</span>
          </div>
        )}
      </div>

      <div className="movie-card__body">
        <div className="movie-card__header">
          <h2 className="movie-card__title">{title}</h2>
          {year && <span className="movie-card__year">{year}</span>}
        </div>
        <p className="movie-card__synopsis">{synopsis}</p>
      </div>
    </>
  )

  return (
    <article className="movie-card">
      {id != null ? (
        <Link className="movie-card__link" to={`/pelicula/${id}`}>
          {cardContent}
        </Link>
      ) : (
        <div className="movie-card__link">{cardContent}</div>
      )}
    </article>
  )
}

export default MovieCard
