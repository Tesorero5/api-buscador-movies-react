const BASE_URL = import.meta.env.VITE_URL_BASE_API
const API_KEY = import.meta.env.VITE_API_KEY_API

async function fetchTmdb(endpoint, extraParams = {}) {
  const params = new URLSearchParams({
    api_key: API_KEY,
    language: 'es-MX',
    ...extraParams,
  })

  const response = await fetch(`${BASE_URL}${endpoint}?${params}`)

  if (!response.ok) {
    throw new Error(`Error en la petición a TMDB (${response.status})`)
  }

  return response.json()
}

export async function getPopularMovies() {
  const data = await fetchTmdb('movie/popular')
  return data.results ?? []
}

export async function searchMovies(query) {
  const trimmedQuery = query?.trim()
  if (!trimmedQuery) {
    return []
  }

  const data = await fetchTmdb('search/movie', { query: trimmedQuery })
  return data.results ?? []
}

export function getMovieDetail(id) {
  if (!id) {
    return Promise.reject(new Error('El id de la película es requerido'))
  }

  return fetchTmdb(`movie/${id}`)
}
