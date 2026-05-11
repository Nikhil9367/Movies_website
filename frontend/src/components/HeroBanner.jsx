import React, { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Play, Info, ChevronLeft, ChevronRight, Star, Calendar } from 'lucide-react'
import { FALLBACK_BACKDROP } from '../services/tmdbApi'

const HeroBanner = ({ movies = [] }) => {
  const [current, setCurrent] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [imgLoaded, setImgLoaded] = useState({})
  const timerRef = useRef(null)

  const featured = movies.slice(0, 8)

  const goTo = (idx) => {
    if (isTransitioning || idx === current) return
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrent(idx)
      setIsTransitioning(false)
    }, 300)
  }

  const next = () => goTo((current + 1) % featured.length)
  const prev = () => goTo((current - 1 + featured.length) % featured.length)

  // Auto-advance
  useEffect(() => {
    if (featured.length < 2) return
    timerRef.current = setInterval(next, 6000)
    return () => clearInterval(timerRef.current)
  }, [current, featured.length])

  if (!featured.length) {
    return <div className="hero-section shimmer" />
  }

  const movie = featured[current]
  const backdropSrc = movie.backdropUrl || FALLBACK_BACKDROP
  const genres = movie.genreNames?.slice(0, 3) || []
  const year = movie.releaseYear || '—'
  const rating = movie.voteAverage

  return (
    <div className="hero-section" style={{ marginBottom: 0 }}>
      {/* Backdrop */}
      {featured.map((m, i) => (
        <div
          key={m.id}
          className="hero-slide"
          style={{ opacity: i === current ? 1 : 0, pointerEvents: i === current ? 'auto' : 'none' }}
        >
          <img
            src={m.backdropUrl || FALLBACK_BACKDROP}
            alt={m.title}
            className="w-full h-full object-cover"
            style={{ opacity: imgLoaded[m.id] ? 1 : 0, transition: 'opacity 0.5s' }}
            onLoad={() => setImgLoaded(prev => ({ ...prev, [m.id]: true }))}
            onError={() => setImgLoaded(prev => ({ ...prev, [m.id]: true }))}
          />
        </div>
      ))}

      {/* Gradient overlay */}
      <div className="hero-gradient" />

      {/* Content */}
      <div
        className="absolute inset-0 flex items-end pb-16 px-8 md:px-16 lg:px-24"
        style={{
          opacity: isTransitioning ? 0 : 1,
          transform: isTransitioning ? 'translateY(10px)' : 'translateY(0)',
          transition: 'opacity 0.35s, transform 0.35s'
        }}
      >
        <div className="max-w-2xl">
          {/* Genres */}
          {genres.length > 0 && (
            <div className="flex gap-2 mb-3 flex-wrap">
              {genres.map(g => (
                <span key={g} className="genre-pill">{g}</span>
              ))}
            </div>
          )}

          {/* Title */}
          <h1 className="text-4xl md:text-6xl font-black text-white mb-3 leading-tight tracking-tight drop-shadow-xl">
            {movie.title}
          </h1>

          {/* Meta */}
          <div className="flex items-center gap-4 mb-4 text-sm drop-shadow-md">
            {rating > 0 && (
              <div className="flex items-center gap-1 rating-badge">
                <Star size={11} style={{ fill: '#000', stroke: 'none' }} />
                {Number(rating).toFixed(1)}
              </div>
            )}
            <span className="flex items-center gap-1 text-gray-300">
              <Calendar size={13} className="opacity-60" /> {year}
            </span>
            {movie.originalLanguage && (
              <span className="text-gray-400 uppercase text-xs font-semibold">
                {movie.originalLanguage}
              </span>
            )}
          </div>

          {/* Overview */}
          <p className="text-gray-300 text-sm md:text-base line-clamp-3 mb-6 max-w-xl leading-relaxed drop-shadow-md">
            {movie.overview || 'No description available.'}
          </p>

          {/* Buttons */}
          <div className="flex gap-3 flex-wrap">
            <Link to={`/movie/${movie.id}`} className="btn-primary">
              <Play size={18} className="fill-white" /> Watch Now
            </Link>
            <Link to={`/movie/${movie.id}`} className="btn-secondary">
              <Info size={18} /> More Info
            </Link>
          </div>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-6 right-8 md:right-16 flex gap-2 items-center">
        <button
          onClick={prev}
          className="w-8 h-8 rounded-full glass flex items-center justify-center hover:bg-white/20 transition"
        >
          <ChevronLeft size={16} />
        </button>
        <div className="flex gap-1.5">
          {featured.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className="transition-all duration-300 rounded-full"
              style={{
                width: i === current ? 24 : 8,
                height: 8,
                background: i === current ? '#e50914' : 'rgba(255,255,255,0.4)'
              }}
            />
          ))}
        </div>
        <button
          onClick={next}
          className="w-8 h-8 rounded-full glass flex items-center justify-center hover:bg-white/20 transition"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  )
}

export default HeroBanner
