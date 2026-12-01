import { useEffect, useState } from 'react'
import { getPopularMovies, searchMovies } from '../api/tmdb'

function getReleaseYear(releaseDate) {
  if (!releaseDate || typeof releaseDate !== 'string') return null
  const year = Number.parseInt(releaseDate.slice(0, 4), 10)
  return Number.isNaN(year) ? null : year
}

function sortByReleaseYearAsc(movies) {
  return [...movies].sort((a, b) => {
    const yearA = getReleaseYear(a.release_date)
    const yearB = getReleaseYear(b.release_date)

    if (yearA === null && yearB === null) return 0
    if (yearA === null) return 1
    if (yearB === null) return -1

    return yearA - yearB
  })
}

export function useMovies(query = '') {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const trimmedQuery = query.trim()

  useEffect(() => {
    let isCurrent = true

    async function loadMovies() {
      try {
        setLoading(true)
        setError(null)
        const results = trimmedQuery
          ? sortByReleaseYearAsc(await searchMovies(trimmedQuery))
          : await getPopularMovies()

        if (isCurrent) {
          setMovies(results)
        }
      } catch (err) {
        if (isCurrent) {
          setError(err.message || 'No se pudieron cargar las películas.')
        }
      } finally {
        if (isCurrent) {
          setLoading(false)
        }
      }
    }

    loadMovies()

    return () => {
      isCurrent = false
    }
  }, [trimmedQuery])

  return { movies, loading, error }
}
