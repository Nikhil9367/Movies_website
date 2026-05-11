import React, { createContext, useContext, useState, useCallback, useEffect } from 'react'
import * as tmdbApi from '../services/tmdbApi'

// ─── State Shape ──────────────────────────────────────────────────────────────
// loading: boolean (initial load)
// error: string | null
// Each section has its own loaded state to allow partial failures

const MovieContext = createContext()

export const MovieProvider = ({ children }) => {
  const [trending,    setTrending]    = useState([])
  const [topRated,    setTopRated]    = useState([])
  const [upcoming,    setUpcoming]    = useState([])
  const [nowPlaying,  setNowPlaying]  = useState([])
  const [popular,     setPopular]     = useState([])
  const [genres,      setGenres]      = useState([])
  const [searchResults, setSearchResults] = useState([])

  // Global loading / error states (for initial fetch)
  const [loading,  setLoading]  = useState(false)
  const [error,    setError]    = useState(null)
  const [loaded,   setLoaded]   = useState(false) // prevent double-fetch

  // Watchlist — persisted to localStorage
  const [watchlist, setWatchlist] = useState(() => {
    try { return JSON.parse(localStorage.getItem('moviemind_watchlist') || '[]') }
    catch { return [] }
  })

  useEffect(() => {
    localStorage.setItem('moviemind_watchlist', JSON.stringify(watchlist))
  }, [watchlist])

  // ── Load all initial data (Trending, Top Rated, Upcoming, Now Playing, Popular)
  const loadInitialData = useCallback(async () => {
    if (loading) return
    setLoading(true)
    setError(null)
    try {
      const [trendingRes, topRatedRes, upcomingRes, nowPlayingRes, popularRes, genreRes] =
        await Promise.allSettled([
          tmdbApi.fetchTrending(),
          tmdbApi.fetchTopRated(),
          tmdbApi.fetchUpcoming(),
          tmdbApi.fetchNowPlaying(),
          tmdbApi.fetchPopular(),
          tmdbApi.fetchGenres(),
        ])

      if (trendingRes.status   === 'fulfilled') setTrending(trendingRes.value.results || [])
      if (topRatedRes.status   === 'fulfilled') setTopRated(topRatedRes.value.results || [])
      if (upcomingRes.status   === 'fulfilled') setUpcoming(upcomingRes.value.results || [])
      if (nowPlayingRes.status === 'fulfilled') setNowPlaying(nowPlayingRes.value.results || [])
      if (popularRes.status    === 'fulfilled') setPopular(popularRes.value.results || [])
      if (genreRes.status      === 'fulfilled') setGenres(genreRes.value || [])

      // If all failed, surface error
      const allFailed = [trendingRes, topRatedRes, upcomingRes, nowPlayingRes, popularRes]
        .every(r => r.status === 'rejected')
      if (allFailed) {
        const firstError = trendingRes.reason
        if (firstError?.code === 'ECONNABORTED') {
          setError('Connection timed out. Please check your internet connection and retry.')
        } else if (firstError?.response?.status === 401) {
          setError('Invalid TMDB API key. Please check your .env configuration.')
        } else {
          setError('Failed to load movies. Please try again.')
        }
      }
      setLoaded(true)
    } catch (err) {
      console.error('Critical error loading data:', err)
      setError('An unexpected error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [loading])

  // ── Real-time search
  const handleSearch = useCallback(async (query) => {
    if (!query || query.trim().length < 2) {
      setSearchResults([])
      return []
    }
    try {
      const data = await tmdbApi.searchMovies(query)
      const results = data.results || []
      setSearchResults(results)
      return results
    } catch (err) {
      console.error('Search error:', err)
      return []
    }
  }, [])

  // ── Movie details (with credits, videos, similar via append_to_response)
  const getMovieDetails = useCallback(async (movieId) => {
    try {
      const data = await tmdbApi.fetchMovieDetails(movieId)
      return data
    } catch (err) {
      console.error('Error fetching movie details:', err)
      return null
    }
  }, [])

  // ── Watchlist management
  const addToWatchlist = useCallback((movie) => {
    setWatchlist(prev => {
      if (prev.find(m => m.id === movie.id)) return prev
      return [...prev, {
        id:           movie.id,
        title:        movie.title,
        posterPath:   movie.posterPath,
        posterUrl:    movie.posterUrl,
        voteAverage:  movie.voteAverage,
        releaseDate:  movie.releaseDate,
        releaseYear:  movie.releaseYear,
        overview:     movie.overview,
        backdropPath: movie.backdropPath,
        addedAt:      new Date().toISOString(),
      }]
    })
  }, [])

  const removeFromWatchlist = useCallback((movieId) => {
    setWatchlist(prev => prev.filter(m => m.id !== movieId))
  }, [])

  const isInWatchlist = useCallback((movieId) => {
    return watchlist.some(m => m.id === movieId)
  }, [watchlist])

  return (
    <MovieContext.Provider value={{
      // Data
      trending, topRated, upcoming, nowPlaying, popular,
      searchResults, genres, watchlist,
      // State
      loading, error, loaded,
      // Actions
      loadInitialData, handleSearch,
      getMovieDetails,
      addToWatchlist, removeFromWatchlist, isInWatchlist,
    }}>
      {children}
    </MovieContext.Provider>
  )
}

export const useMovies = () => useContext(MovieContext)
