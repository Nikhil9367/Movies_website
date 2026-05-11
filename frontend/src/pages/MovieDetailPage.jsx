import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import MovieSection from '../components/MovieSection'
import { useMovies } from '../context/MovieContext'
import { ShimmerDetail } from '../components/ShimmerCard'
import {
  Star, Play, Bookmark, BookmarkCheck, Clock, Calendar,
  Globe, ChevronLeft
} from 'lucide-react'
import { FALLBACK_POSTER, FALLBACK_BACKDROP } from '../services/tmdbApi'

const Detail = ({ label, value }) => (
  <div className="stat-card">
    <p className="text-gray-400 text-[11px] uppercase tracking-wider font-semibold mb-1">{label}</p>
    <p className="text-white font-bold text-sm">{value || '—'}</p>
  </div>
)

const MovieDetailPage = () => {
  const { id } = useParams()
  const { getMovieDetails, addToWatchlist, removeFromWatchlist, isInWatchlist } = useMovies()

  const [movie, setMovie] = useState(null)
  const [trailer, setTrailer] = useState(null)
  const [cast, setCast] = useState([])
  const [similar, setSimilar] = useState([])
  const [loading, setLoading] = useState(true)
  const [imgError, setImgError] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')

  const inWatchlist = isInWatchlist(Number(id))

  useEffect(() => {
    window.scrollTo(0, 0)
    loadDetails()
  }, [id])

  const loadDetails = async () => {
    setLoading(true)
    const data = await getMovieDetails(id)
    if (data) {
      setMovie(data)
      // Find best trailer
      const videos = data.videos?.results || []
      const yt = videos.find(v => v.site === 'YouTube' && v.type === 'Trailer')
        || videos.find(v => v.site === 'YouTube' && v.type === 'Teaser')
        || videos.find(v => v.site === 'YouTube')
      setTrailer(yt || null)
      // Cast
      const credits = data.credits || {}
      setCast((credits.cast || []).slice(0, 15))
      // Similar
      setSimilar((data.similar?.results || []).slice(0, 15)) // get enough for scroll
    }
    setLoading(false)
  }

  const handleWatchlist = () => {
    if (!movie) return
    if (inWatchlist) removeFromWatchlist(movie.id)
    else addToWatchlist(movie)
  }

  if (loading) {
    return (
      <div style={{ background: '#0F0F0F', minHeight: '100vh' }}>
        <Navbar />
        <ShimmerDetail />
      </div>
    )
  }

  if (!movie) {
    return (
      <div style={{ background: '#0F0F0F', minHeight: '100vh' }}>
        <Navbar />
        <div className="flex flex-col items-center justify-center h-[80vh] gap-4">
          <div className="text-6xl emoji mb-2">🎬</div>
          <h2 className="text-white text-3xl font-black">Movie Not Found</h2>
          <p className="text-gray-400 mb-6">The movie you're looking for doesn't exist or has been removed.</p>
          <Link to="/" className="btn-primary">← Back to Home</Link>
        </div>
      </div>
    )
  }

  // Use normalized model fields
  const backdropSrc = movie.backdropUrl || FALLBACK_BACKDROP
  const posterSrc = imgError ? FALLBACK_POSTER : (movie.posterUrl || FALLBACK_POSTER)
  const year = movie.releaseYear
  const rating = movie.voteAverage
  const genres = movie.genres || []
  const runtime = movie.runtimeFormatted
  const releaseStatus = movie.status
  const director = movie.credits?.crew?.find(c => c.job === 'Director')

  return (
    <div style={{ background: '#0F0F0F', minHeight: '100vh' }}>
      <Navbar />

      {/* Backdrop */}
      <div className="relative" style={{ height: '60vh', minHeight: '420px', maxHeight: '700px' }}>
        <img
          src={backdropSrc}
          alt={movie.title}
          className="w-full h-full object-cover object-top"
          onError={e => { e.target.src = FALLBACK_BACKDROP }}
        />
        {/* Deep cinematic gradient over backdrop */}
        <div className="absolute inset-0" style={{
          background: `
            linear-gradient(to top, #0F0F0F 0%, rgba(15,15,15,0.7) 30%, transparent 100%),
            linear-gradient(to right, rgba(15,15,15,0.95) 0%, rgba(15,15,15,0.4) 50%, transparent 100%)
          `
        }} />
        <Link to="/" className="absolute top-24 left-6 glass rounded-xl px-3 py-2 flex items-center gap-2 text-sm hover:bg-white/10 transition z-10 text-white">
          <ChevronLeft size={16} /> Back
        </Link>
      </div>

      {/* Main content */}
      <main className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8" style={{ marginTop: '-160px', position: 'relative', zIndex: 10 }}>
        <div className="flex flex-col md:flex-row gap-8 lg:gap-12">
          {/* Poster */}
          <div className="flex-shrink-0 mx-auto md:mx-0 w-[220px] sm:w-[260px]">
            <div className="rounded-2xl overflow-hidden glass-card transition-transform hover:scale-105 duration-300">
              <img
                src={posterSrc}
                alt={movie.title}
                className="w-full h-[330px] sm:h-[390px] object-cover"
                onError={() => setImgError(true)}
              />
            </div>
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0 pt-4 md:pt-16">
            {/* Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-2 leading-tight tracking-tight drop-shadow-lg">
              {movie.title}
            </h1>
            {movie.tagline && (
              <p className="text-gray-300 italic mb-5 text-lg font-light">"{movie.tagline}"</p>
            )}

            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-4 mb-6">
              {rating > 0 && (
                <div className="rating-badge flex items-center gap-1.5 text-xs px-2.5 py-1">
                  <Star size={13} style={{ fill: '#000', stroke: 'none' }} /> {rating}/10
                </div>
              )}
              {year && <span className="text-gray-300 text-sm flex items-center gap-1.5"><Calendar size={14} />{year}</span>}
              {runtime && <span className="text-gray-300 text-sm flex items-center gap-1.5"><Clock size={14} />{runtime}</span>}
              {releaseStatus && (
                <span className="text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide"
                  style={{ background: releaseStatus === 'Released' ? 'rgba(16,185,129,0.15)' : 'rgba(245,158,11,0.15)',
                           color: releaseStatus === 'Released' ? '#34d399' : '#fbbf24',
                           border: `1px solid ${releaseStatus === 'Released' ? 'rgba(52,211,153,0.3)' : 'rgba(251,191,36,0.3)'}` }}>
                  {releaseStatus}
                </span>
              )}
              {movie.originalLanguage && (
                <span className="text-gray-400 text-xs flex items-center gap-1.5 uppercase font-semibold">
                  <Globe size={14} /> {movie.originalLanguage}
                </span>
              )}
            </div>

            {/* Genres */}
            {genres.length > 0 && (
              <div className="flex flex-wrap gap-2.5 mb-8">
                {genres.map(g => (
                  <span key={g.id} className="genre-pill">{g.name}</span>
                ))}
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-wrap gap-4 mb-10">
              {trailer ? (
                <a
                  href={`https://www.youtube.com/watch?v=${trailer.key}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-base px-6 py-3"
                >
                  <Play size={20} style={{ fill: '#fff' }} /> Watch Trailer
                </a>
              ) : (
                <button className="btn-primary opacity-50 cursor-not-allowed text-base px-6 py-3" disabled>
                  <Play size={20} /> No Trailer
                </button>
              )}
              <button
                onClick={handleWatchlist}
                className={`btn-secondary text-base px-6 py-3 ${inWatchlist ? 'border-[#e50914] text-[#ff4d57]' : ''}`}
              >
                {inWatchlist ? <BookmarkCheck size={20} /> : <Bookmark size={20} />}
                {inWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
              </button>
            </div>

            {/* Quick stats grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              <Detail label="Director" value={director?.name} />
              <Detail label="Release Date" value={movie.releaseDate} />
              <Detail label="Vote Count" value={movie.voteCount?.toLocaleString() + ' votes'} />
              <Detail label="Budget" value={movie.budget > 0 ? `$${(movie.budget / 1e6).toFixed(0)}M` : 'N/A'} />
            </div>
          </div>
        </div>

        {/* Custom Tabs */}
        <div className="flex gap-2 mt-8 mb-8 border-b border-white/10 overflow-x-auto scroll-row" style={{ paddingBottom: 0 }}>
          {['overview', 'cast', 'trailer'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-4 text-sm font-bold uppercase tracking-wider transition-all border-b-2 -mb-px whitespace-nowrap ${
                activeTab === tab
                  ? 'border-[#e50914] text-white'
                  : 'border-transparent text-gray-500 hover:text-gray-300'
              }`}
            >
              {tab === 'trailer' ? '🎬 Trailer' : tab === 'cast' ? '👥 Cast' : '📖 Overview'}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="mb-16 min-h-[300px] fade-in">
          {activeTab === 'overview' && (
            <div className="max-w-4xl">
              <p className="text-gray-300 leading-relaxed text-lg mb-8 font-light">
                {movie.overview || 'No overview available.'}
              </p>
              {movie.productionCompanies?.length > 0 && (
                <div className="glass p-5 rounded-xl inline-block min-w-[50%]">
                  <p className="text-gray-400 text-xs uppercase tracking-wider mb-3 font-bold">Production Companies</p>
                  <p className="text-gray-200 text-sm font-medium">{movie.productionCompanies.map(c => c.name).join(' • ')}</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'cast' && (
            <div>
              {cast.length > 0 ? (
                <div className="flex gap-4 overflow-x-auto pb-6 scroll-row">
                  {cast.map(person => (
                    <div key={person.id} className="cast-card">
                      <img
                        src={person.profile_path ? `https://image.tmdb.org/t/p/w185${person.profile_path}` : FALLBACK_POSTER}
                        alt={person.name}
                        className="cast-avatar"
                        onError={e => { e.target.src = FALLBACK_POSTER }}
                      />
                      <p className="text-white text-xs font-bold leading-snug mb-1 truncate px-1">{person.name}</p>
                      <p className="text-gray-400 text-[10px] leading-snug line-clamp-2 px-1">{person.character}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 italic">No cast information available.</p>
              )}
            </div>
          )}

          {activeTab === 'trailer' && (
            <div className="max-w-4xl">
              {trailer ? (
                <div className="trailer-wrapper">
                  <iframe
                    src={`https://www.youtube.com/embed/${trailer.key}?rel=0&autoplay=0`}
                    title={`${movie.title} Trailer`}
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className="empty-state">
                  <div className="emoji">🎬</div>
                  <p className="text-xl font-bold mb-2">No trailer available</p>
                  <p className="text-gray-400">We couldn't find a trailer for this movie.</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Similar Movies */}
        {similar.length > 0 && (
          <div className="border-t border-white/10 pt-12 mb-20">
            <MovieSection
              title="More Like This"
              movies={similar}
              loading={false}
              count={15}
              layout="scroll"
            />
          </div>
        )}
      </main>
    </div>
  )
}

export default MovieDetailPage
