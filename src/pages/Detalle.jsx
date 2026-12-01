import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getMovieDetail } from '../api/tmdb'
import './Detalle.css'

const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500'

function formatRuntime(minutes) {
  if (!minutes || minutes <= 0) return null
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`
}

function Detalle() {
  const { id } = useParams()
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isCurrent = true

    async function loadDetail() {
      try {
        setLoading(true)
        setError(null)
        const data = await getMovieDetail(id)
        if (isCurrent) {
          setMovie(data)
        }
      } catch (err) {
        if (isCurrent) {
          setError(err.message || 'No se pudo cargar el detalle de la película.')
        }
      } finally {
        if (isCurrent) {
          setLoading(false)
        }
      }
    }

    loadDetail()

    return () => {
      isCurrent = false
    }
  }, [id])

  const posterUrl = movie?.poster_path
    ? `${TMDB_IMAGE_BASE_URL}${movie.poster_path}`
    : null
  const releaseYear = movie?.release_date ? movie.release_date.slice(0, 4) : null
  const runtimeLabel = formatRuntime(movie?.runtime)
  const rating =
    typeof movie?.vote_average === 'number' && movie.vote_average > 0
      ? movie.vote_average.toFixed(1)
      : null

  return (
    <div className="detalle">
      <header className="detalle__topbar">
        <div className="detalle__topbar-inner">
          <Link className="detalle__brand" to="/">
            Es<span className="detalle__brand-accent">Cine</span>
          </Link>
          <nav className="detalle__nav" aria-label="Navegación principal">
            <Link className="detalle__nav-link" to="/">
              Inicio
            </Link>
          </nav>
        </div>
      </header>

      <main className="detalle__main">
        <Link className="detalle__back" to="/">
          <span aria-hidden="true">←</span>
          Volver
        </Link>

        {loading && <p className="detalle__status">Cargando...</p>}

        {error && (
          <p className="detalle__status detalle__status--error" role="alert">
            {error}
          </p>
        )}

        {!loading && !error && movie && (
          <article className="detalle__content">
            <div className="detalle__poster-wrapper">
              {posterUrl ? (
                <img
                  className="detalle__poster"
                  src={posterUrl}
                  alt={`Póster de ${movie.title}`}
                />
              ) : (
                <div
                  className="detalle__placeholder"
                  aria-label="Sin póster disponible"
                >
                  <span>Sin póster</span>
                </div>
              )}
            </div>

            <div className="detalle__info">
              <div>
                <p className="detalle__eyebrow">
                  {movie.tagline || 'Película'}
                </p>
                <h1 className="detalle__title">{movie.title}</h1>
              </div>

              <div className="detalle__meta">
                {rating && (
                  <span className="detalle__rating">
                    <span className="detalle__rating-star" aria-hidden="true">
                      ★
                    </span>
                    {rating} / 10
                  </span>
                )}
                {releaseYear && (
                  <>
                    {rating && (
                      <span className="detalle__separator" aria-hidden="true">
                        •
                      </span>
                    )}
                    <span>{releaseYear}</span>
                  </>
                )}
                {runtimeLabel && (
                  <>
                    <span className="detalle__separator" aria-hidden="true">
                      •
                    </span>
                    <span>{runtimeLabel}</span>
                  </>
                )}
                {movie.genres?.length > 0 && (
                  <div className="detalle__genres">
                    {movie.genres.map((genre) => (
                      <span key={genre.id} className="detalle__genre-pill">
                        {genre.name}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <section className="detalle__synopsis-section">
                <h2 className="detalle__section-title">Sinopsis</h2>
                <p className="detalle__synopsis">
                  {movie.overview || 'Sin sinopsis disponible.'}
                </p>
              </section>
            </div>
          </article>
        )}
      </main>
    </div>
  )
}

export default Detalle
