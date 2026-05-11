import axios from 'axios'

// ─── Configuration ────────────────────────────────────────────────────────────
const TMDB_BASE_URL = 'https://api.tmdb.org/3'
const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p'
const API_KEY = import.meta.env.VITE_TMDB_API_KEY && import.meta.env.VITE_TMDB_API_KEY !== 'your_tmdb_api_key_here' 
  ? import.meta.env.VITE_TMDB_API_KEY 
  : '15d2ea6d0dc1d476efbca3eba2b9bbfb'

// ─── Axios instance with timeout & retry ─────────────────────────────────────
const tmdb = axios.create({
  baseURL: TMDB_BASE_URL,
  timeout: 10000,           // 10 second timeout
  params: {
    api_key: API_KEY,
    language: 'en-US'
  }
})

// Retry interceptor (up to 2 retries on network errors or 5xx)
tmdb.interceptors.response.use(
  response => response,
  async error => {
    const config = error.config
    if (!config || config.__retryCount >= 2) {
      console.error('TMDB API Error:', error.response?.status, error.message)
      return Promise.reject(error)
    }
    config.__retryCount = (config.__retryCount || 0) + 1
    const backoff = new Promise(resolve => setTimeout(resolve, 1000 * config.__retryCount))
    await backoff
    return tmdb(config)
  }
)

// ─── Image URL Helpers ────────────────────────────────────────────────────────
export const getImageUrl = (path, size = 'w500') => {
  if (!path) return null
  return `${TMDB_IMAGE_BASE}/${size}${path}`
}

export const getPosterUrl  = (path) => getImageUrl(path, 'w500')
export const getBackdropUrl = (path) => getImageUrl(path, 'original')
export const getProfileUrl  = (path) => getImageUrl(path, 'w185')

// ─── Fallback SVG Assets ──────────────────────────────────────────────────────
export const FALLBACK_POSTER = `data:image/svg+xml,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="500" height="750" viewBox="0 0 500 750">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0f0f1a"/>
      <stop offset="100%" stop-color="#1a1a2e"/>
    </linearGradient>
  </defs>
  <rect fill="url(#bg)" width="500" height="750"/>
  <text x="250" y="350" text-anchor="middle" fill="#2a2a4a" font-size="72" font-family="Arial">🎬</text>
  <text x="250" y="420" text-anchor="middle" fill="#3a3a5a" font-size="18" font-family="Arial">No Poster Available</text>
</svg>`)}`

export const FALLBACK_BACKDROP = `data:image/svg+xml,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0f0f0f"/>
      <stop offset="100%" stop-color="#1a1030"/>
    </linearGradient>
  </defs>
  <rect fill="url(#bg)" width="1280" height="720"/>
  <text x="640" y="340" text-anchor="middle" fill="#1a1a3a" font-size="96" font-family="Arial">🎬</text>
  <text x="640" y="430" text-anchor="middle" fill="#2a2a5a" font-size="32" font-family="Arial">MovieMind</text>
</svg>`)}`

// ─── Genre Map ────────────────────────────────────────────────────────────────
const GENRE_MAP = {
  28: 'Action', 12: 'Adventure', 16: 'Animation', 35: 'Comedy',
  80: 'Crime', 99: 'Documentary', 18: 'Drama', 10751: 'Family',
  14: 'Fantasy', 36: 'History', 27: 'Horror', 10402: 'Music',
  9648: 'Mystery', 10749: 'Romance', 878: 'Sci-Fi',
  10770: 'TV Movie', 53: 'Thriller', 10752: 'War', 37: 'Western'
}

export const getGenreNames = (genreIds) => {
  if (!genreIds) return []
  return genreIds.map(id => GENRE_MAP[id]).filter(Boolean)
}

// ─── MovieModel: normalizes raw TMDB data into a clean model ─────────────────
export const normalizeMovie = (raw) => {
  if (!raw) return null
  return {
    id: raw.id,
    title: raw.title || raw.name || 'Untitled',
    originalTitle: raw.original_title || raw.original_name || '',
    overview: raw.overview || '',
    posterPath: raw.poster_path || null,
    backdropPath: raw.backdrop_path || null,
    posterUrl: raw.poster_path ? getPosterUrl(raw.poster_path) : FALLBACK_POSTER,
    backdropUrl: raw.backdrop_path ? getBackdropUrl(raw.backdrop_path) : FALLBACK_BACKDROP,
    voteAverage: raw.vote_average ? Number(raw.vote_average.toFixed(1)) : 0,
    voteCount: raw.vote_count || 0,
    releaseDate: raw.release_date || '',
    releaseYear: raw.release_date?.split('-')[0] || '—',
    genreIds: raw.genre_ids || [],
    genres: raw.genres || [],  // full genre objects from detail endpoint
    genreNames: getGenreNames(raw.genre_ids || []),
    runtime: raw.runtime || null,
    runtimeFormatted: raw.runtime
      ? `${Math.floor(raw.runtime / 60)}h ${raw.runtime % 60}m`
      : null,
    originalLanguage: raw.original_language || '',
    popularity: raw.popularity || 0,
    adult: raw.adult || false,
    tagline: raw.tagline || '',
    status: raw.status || '',
    budget: raw.budget || 0,
    revenue: raw.revenue || 0,
    homepage: raw.homepage || '',
    productionCompanies: raw.production_companies || [],
    // Appended responses (detail endpoint only)
    credits: raw.credits || null,
    videos: raw.videos || null,
    similar: raw.similar || null,
    reviews: raw.reviews || null,
  }
}

export const normalizeMovieList = (results = []) => results.map(normalizeMovie).filter(Boolean)

// ─── API Endpoints ────────────────────────────────────────────────────────────

/** Trending movies (weekly) */
export const fetchTrending = async (page = 1) => {
  const { data } = await tmdb.get('/trending/movie/week', { params: { page } })
  return { ...data, results: normalizeMovieList(data.results) }
}

/** Top Rated movies */
export const fetchTopRated = async (page = 1) => {
  const { data } = await tmdb.get('/movie/top_rated', { params: { page } })
  return { ...data, results: normalizeMovieList(data.results) }
}

/** Upcoming movies */
export const fetchUpcoming = async (page = 1) => {
  const { data } = await tmdb.get('/movie/upcoming', { params: { page } })
  return { ...data, results: normalizeMovieList(data.results) }
}

/** Now Playing movies */
export const fetchNowPlaying = async (page = 1) => {
  const { data } = await tmdb.get('/movie/now_playing', { params: { page } })
  return { ...data, results: normalizeMovieList(data.results) }
}

/** Popular movies */
export const fetchPopular = async (page = 1) => {
  const { data } = await tmdb.get('/movie/popular', { params: { page } })
  return { ...data, results: normalizeMovieList(data.results) }
}

/** Real-time search */
export const searchMovies = async (query, page = 1) => {
  if (!query || query.trim().length === 0) return { results: [], total_results: 0, total_pages: 0 }
  const { data } = await tmdb.get('/search/movie', {
    params: { query: query.trim(), page, include_adult: false }
  })
  return { ...data, results: normalizeMovieList(data.results) }
}

/** Full movie details — includes credits, videos, similar, reviews */
export const fetchMovieDetails = async (movieId) => {
  const { data } = await tmdb.get(`/movie/${movieId}`, {
    params: { append_to_response: 'credits,videos,similar,reviews,release_dates' }
  })
  return normalizeMovie(data)
}

/** Movie credits (cast & crew) */
export const fetchMovieCredits = async (movieId) => {
  const { data } = await tmdb.get(`/movie/${movieId}/credits`)
  return data
}

/** Movie videos (trailers, teasers) */
export const fetchMovieVideos = async (movieId) => {
  const { data } = await tmdb.get(`/movie/${movieId}/videos`)
  return data
}

/** Similar movies */
export const fetchSimilarMovies = async (movieId, page = 1) => {
  const { data } = await tmdb.get(`/movie/${movieId}/similar`, { params: { page } })
  return { ...data, results: normalizeMovieList(data.results) }
}

/** Discover movies with filters */
export const discoverMovies = async (filters = {}) => {
  const params = { page: filters.page || 1 }
  if (filters.genre && filters.genre !== 'all') params.with_genres = filters.genre
  if (filters.year && filters.year !== 'all') params.primary_release_year = filters.year
  if (filters.rating) params['vote_average.gte'] = filters.rating
  if (filters.language && filters.language !== 'all') params.with_original_language = filters.language
  if (filters.sortBy) params.sort_by = filters.sortBy
  const { data } = await tmdb.get('/discover/movie', { params })
  return { ...data, results: normalizeMovieList(data.results) }
}

/** Fetch genre list */
export const fetchGenres = async () => {
  const { data } = await tmdb.get('/genre/movie/list')
  return data.genres
}

export default tmdb
