import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Star, Plus, Check, PlayCircle } from 'lucide-react'
import { FALLBACK_POSTER } from '../services/tmdbApi'
import { useMovies } from '../context/MovieContext'

/**
 * MovieCard — supports two layout modes:
 *   horizontal={true}  → fixed-width card for scroll rows  (movie-card-h)
 *   horizontal={false} → full-width card for grid layouts  (movie-card-grid)
 */
const MovieCard = ({ movie, index = 0, horizontal = true }) => {
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useMovies()
  const [imgLoaded, setImgLoaded] = useState(false)
  const [imgError, setImgError]   = useState(false)

  // Use normalized model fields (posterUrl already resolved), fallback gracefully
  const posterSrc = imgError ? FALLBACK_POSTER : (movie.posterUrl || FALLBACK_POSTER)
  const inWatchlist = isInWatchlist(movie.id)

  // Support both normalized model and raw TMDB data
  const rating    = movie.voteAverage ?? movie.vote_average ?? 0
  const year      = movie.releaseYear ?? movie.release_date?.split('-')[0] ?? '—'
  const genres    = movie.genreNames ?? []
  const title     = movie.title ?? 'Untitled'
  const cardClass = `movie-card ${horizontal ? 'movie-card-h' : 'movie-card-grid'}`

  const handleWatchlist = (e) => {
    e.preventDefault()
    e.stopPropagation()
    inWatchlist ? removeFromWatchlist(movie.id) : addToWatchlist(movie)
  }

  return (
    <Link
      to={`/movie/${movie.id}`}
      className={cardClass}
      style={{ animationDelay: `${index * 0.04}s` }}
      aria-label={`View details for ${title}`}
    >
      {/* ── Poster ── */}
      <div className="card-poster">
        {/* Shimmer placeholder */}
        {!imgLoaded && !imgError && (
          <div className="absolute inset-0 shimmer" />
        )}

        <img
          src={posterSrc}
          alt={title}
          className="w-full h-full object-cover"
          style={{ opacity: imgLoaded ? 1 : 0, transition: 'opacity 0.45s ease' }}
          onLoad={() => setImgLoaded(true)}
          onError={() => { setImgError(true); setImgLoaded(true) }}
          loading="lazy"
          decoding="async"
        />

        {/* Glassmorphism rating badge */}
        {rating > 0 && (
          <div className="rating-glass absolute top-2 left-2">
            <Star size={10} style={{ fill: '#f5c518', stroke: 'none' }} />
            {Number(rating).toFixed(1)}
          </div>
        )}

        {/* Watchlist toggle */}
        <button
          onClick={handleWatchlist}
          className="absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200"
          style={{
            background: inWatchlist ? '#e50914' : 'rgba(0,0,0,0.65)',
            border: '1px solid rgba(255,255,255,0.15)',
            backdropFilter: 'blur(8px)',
          }}
          title={inWatchlist ? 'Remove from watchlist' : 'Add to watchlist'}
        >
          {inWatchlist ? <Check size={13} color="#fff" /> : <Plus size={13} color="#fff" />}
        </button>

        {/* Hover overlay */}
        <div className="card-overlay" />

        {/* Hover action bar */}
        <div className="card-actions">
          <div className="flex items-center gap-2 mb-1">
            <PlayCircle size={16} style={{ color: '#e50914', flexShrink: 0 }} />
            <span className="text-white text-xs font-semibold line-clamp-1">{title}</span>
          </div>
          {genres.length > 0 && (
            <p className="text-[10px] text-gray-400 truncate">{genres.slice(0, 2).join(' • ')}</p>
          )}
        </div>
      </div>

      {/* ── Glassmorphism info bar ── */}
      <div className="card-glass-title">
        <h3 className="text-white text-xs font-600 line-clamp-1 leading-snug mb-0.5">{title}</h3>
        <div className="flex items-center gap-2 text-[10px] text-gray-500">
          <span>{year}</span>
          {movie.originalLanguage && (
            <span className="uppercase opacity-70">{movie.originalLanguage}</span>
          )}
        </div>
      </div>
    </Link>
  )
}

export default MovieCard
