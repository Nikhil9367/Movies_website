import React, { useState, useEffect, useRef, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import MovieCard from '../components/MovieCard'
import { ShimmerRow } from '../components/ShimmerCard'
import * as tmdbApi from '../services/tmdbApi'
import { Search, SlidersHorizontal, X } from 'lucide-react'

const CATEGORIES = [
  { id: 'trending', label: '🔥 Trending', fetch: () => tmdbApi.fetchTrending() },
  { id: 'now_playing', label: '🎬 Now Playing', fetch: () => tmdbApi.fetchNowPlaying() },
  { id: 'top_rated', label: '⭐ Top Rated', fetch: () => tmdbApi.fetchTopRated() },
  { id: 'upcoming', label: '📅 Upcoming', fetch: () => tmdbApi.fetchUpcoming() },
  { id: 'popular', label: '🏆 Popular', fetch: () => tmdbApi.fetchPopular() },
]

const GENRES = [
  { id: '', label: 'All Genres' },
  { id: '28', label: 'Action' }, { id: '35', label: 'Comedy' },
  { id: '18', label: 'Drama' }, { id: '27', label: 'Horror' },
  { id: '878', label: 'Sci-Fi' }, { id: '10749', label: 'Romance' },
  { id: '16', label: 'Animation' }, { id: '53', label: 'Thriller' },
  { id: '12', label: 'Adventure' }, { id: '80', label: 'Crime' },
]

const YEARS = [
  { id: '', label: 'All Years' },
  ...['2026','2025','2024','2023','2022','2021','2020'].map(y => ({ id: y, label: y }))
]

const SearchPage = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const params = new URLSearchParams(location.search)

  const [query, setQuery] = useState(params.get('q') || '')
  const [activeCategory, setActiveCategory] = useState(params.get('category') || 'trending')
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState({ genre: '', year: '', rating: '' })
  const debounceRef = useRef(null)

  // Load category or search
  const loadMovies = useCallback(async (q, cat, pg, f) => {
    setLoading(true)
    try {
      let data
      if (q && q.trim().length > 1) {
        data = await tmdbApi.searchMovies(q, pg)
      } else if (f.genre || f.year || f.rating) {
        data = await tmdbApi.discoverMovies({
          genre: f.genre, year: f.year,
          rating: f.rating || undefined,
          page: pg
        })
      } else {
        const cat_def = CATEGORIES.find(c => c.id === cat)
        data = cat_def ? await cat_def.fetch(pg) : await tmdbApi.fetchTrending(pg)
      }
      if (pg === 1) setMovies(data.results || [])
      else setMovies(prev => [...prev, ...(data.results || [])])
      setTotalPages(data.total_pages || 1)
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }, [])

  // On query change (debounced)
  useEffect(() => {
    clearTimeout(debounceRef.current)
    setPage(1)
    debounceRef.current = setTimeout(() => {
      loadMovies(query, activeCategory, 1, filters)
    }, 400)
    return () => clearTimeout(debounceRef.current)
  }, [query, activeCategory, filters])

  // On page change (load more)
  useEffect(() => {
    if (page > 1) loadMovies(query, activeCategory, page, filters)
  }, [page])

  const handleCategoryClick = (cat) => {
    setQuery('')
    setActiveCategory(cat)
    setPage(1)
    navigate(`/search?category=${cat}`, { replace: true })
  }

  const handleFilterChange = (key, val) => {
    setFilters(prev => ({ ...prev, [key]: val }))
    setPage(1)
  }

  const clearFilters = () => {
    setFilters({ genre: '', year: '', rating: '' })
    setPage(1)
  }

  const hasActiveFilters = filters.genre || filters.year || filters.rating

  return (
    <div style={{ background: '#0F0F0F', minHeight: '100vh' }}>
      <Navbar />

      <main className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        {/* Search bar */}
        <div className="relative mb-6">
          <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={e => { setQuery(e.target.value); setPage(1) }}
            placeholder="Search movies, genres, actors…"
            className="search-input"
          />
          {query && (
            <button onClick={() => { setQuery(''); setPage(1) }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition">
              <X size={18} />
            </button>
          )}
        </div>

        {/* Category pills */}
        {!query && (
          <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scroll-row" style={{ scrollbarWidth: 'none' }}>
            {CATEGORIES.map(c => (
              <button
                key={c.id}
                onClick={() => handleCategoryClick(c.id)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  activeCategory === c.id
                    ? 'bg-[#e50914] text-white shadow-lg shadow-red-900/30'
                    : 'glass text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        )}

        {/* Filter toggle */}
        <div className="flex items-center justify-between mb-5">
          <p className="text-gray-400 text-sm">
            {query
              ? `Search results for "${query}"`
              : CATEGORIES.find(c => c.id === activeCategory)?.label || 'Movies'
            }
            {movies.length > 0 && <span className="text-[#e50914] font-semibold ml-1">({movies.length})</span>}
          </p>
          <div className="flex items-center gap-2">
            {hasActiveFilters && (
              <button onClick={clearFilters} className="text-xs text-gray-400 hover:text-white flex items-center gap-1 transition">
                <X size={12} /> Clear filters
              </button>
            )}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition ${
                showFilters || hasActiveFilters ? 'bg-[#e50914] text-white' : 'glass text-gray-300 hover:text-white'
              }`}
            >
              <SlidersHorizontal size={14} /> Filters {hasActiveFilters ? '●' : ''}
            </button>
          </div>
        </div>

        {/* Filters panel */}
        {showFilters && (
          <div className="glass rounded-2xl p-4 mb-6 grid grid-cols-1 sm:grid-cols-3 gap-4 fade-in">
            <div>
              <label className="text-xs text-gray-400 mb-2 block font-semibold">Genre</label>
              <select
                value={filters.genre}
                onChange={e => handleFilterChange('genre', e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg text-white px-3 py-2 text-sm focus:outline-none focus:border-[#e50914]"
              >
                {GENRES.map(g => <option key={g.id} value={g.id}>{g.label}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs text-gray-400 mb-2 block font-semibold">Year</label>
              <select
                value={filters.year}
                onChange={e => handleFilterChange('year', e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg text-white px-3 py-2 text-sm focus:outline-none focus:border-[#e50914]"
              >
                {YEARS.map(y => <option key={y.id} value={y.id}>{y.label}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs text-gray-400 mb-2 block font-semibold">Min Rating</label>
              <select
                value={filters.rating}
                onChange={e => handleFilterChange('rating', e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg text-white px-3 py-2 text-sm focus:outline-none focus:border-[#e50914]"
              >
                <option value="">Any Rating</option>
                <option value="9">9+</option>
                <option value="8">8+</option>
                <option value="7">7+</option>
                <option value="6">6+</option>
              </select>
            </div>
          </div>
        )}

        {/* Results */}
        {loading && page === 1 ? (
          <ShimmerRow count={12} />
        ) : movies.length > 0 ? (
          <>
            <div className="movies-grid">
              {movies.map((movie, i) => (
                <MovieCard key={`${movie.id}-${i}`} movie={movie} index={i % 12} horizontal={false} />
              ))}
            </div>
            {/* Load more */}
            {page < totalPages && (
              <div className="flex justify-center mt-10">
                <button
                  onClick={() => setPage(p => p + 1)}
                  disabled={loading}
                  className="btn-primary px-10"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Loading…
                    </span>
                  ) : 'Load More'}
                </button>
              </div>
            )}
          </>
        ) : !loading ? (
          <div className="empty-state">
            <div className="emoji">🔍</div>
            <p className="text-lg text-white mb-2">No movies found</p>
            <p className="text-sm">Try adjusting your filters or search query</p>
          </div>
        ) : null}
      </main>
    </div>
  )
}

export default SearchPage
