import { useState } from 'react'
import SearchBar from '../components/SearchBar'
import MovieList from '../components/MovieList'
import { useMovies } from '../hooks/useMovies'
import { useDebounce } from '../hooks/useDebounce'
import './Home.css'

function Home() {
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebounce(query)
  const { movies, loading, error } = useMovies(debouncedQuery)
  const activeQuery = debouncedQuery.trim()

  return (
    <div className="home">
      <header className="home__topbar">
        <div className="home__topbar-inner">
          <span className="home__brand">
            Es<span className="home__brand-accent">Cine</span>
          </span>
          <nav className="home__nav" aria-label="Navegación principal">
            <span className="home__nav-item home__nav-item--active">Inicio</span>
            <span className="home__nav-item">Explorar</span>
          </nav>
        </div>
      </header>

      <main className="home__main">
        <section className="home__hero">
          <span className="home__badge">
            <span className="home__badge-dot" aria-hidden="true" />
            Archivo global de películas
          </span>
          <h1 className="home__title">Descubre tu próxima película</h1>
          <p className="home__subtitle">
            Explora miles de títulos, clásicos inolvidables y los estrenos más
            aclamados del cine mundial con fichas y metadatos en alta fidelidad.
          </p>
        </section>

        <SearchBar value={query} onChange={(e) => setQuery(e.target.value)} />

        <div className="home__results-header">
          <h2 className="home__results-title">
            {activeQuery ? (
              <>
                Resultados de búsqueda para{' '}
                <span className="home__results-highlight">
                  &lsquo;{activeQuery}&rsquo;
                </span>
              </>
            ) : (
              'Películas populares'
            )}
          </h2>
          {!loading && !error && (
            <p className="home__results-count">
              {movies.length} títulos encontrados en el catálogo
            </p>
          )}
        </div>

        {loading && <p className="home__status">Cargando...</p>}
        {error && (
          <p className="home__status home__status--error" role="alert">
            {error}
          </p>
        )}
        {!loading && !error && movies.length === 0 && (
          <p className="home__status">No se encontraron resultados</p>
        )}
        {!loading && !error && movies.length > 0 && (
          <MovieList movies={movies} />
        )}
      </main>
    </div>
  )
}

export default Home
