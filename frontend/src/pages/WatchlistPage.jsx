import React from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import MovieCard from '../components/MovieCard'
import { useMovies } from '../context/MovieContext'
import { Bookmark, Trash2, Film } from 'lucide-react'

const WatchlistPage = () => {
  const { watchlist, removeFromWatchlist } = useMovies()

  return (
    <div style={{ background: '#0F0F0F', minHeight: '100vh' }}>
      <Navbar />

      <main className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-[#e50914]/20 flex items-center justify-center">
            <Bookmark size={20} className="text-[#e50914]" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white">My Watchlist</h1>
            <p className="text-gray-400 text-sm">{watchlist.length} movie{watchlist.length !== 1 ? 's' : ''} saved</p>
          </div>
        </div>

        {watchlist.length === 0 ? (
          <div className="empty-state py-24">
            <div className="emoji"><Film /></div>
            <h2 className="text-xl font-bold text-white mb-2 mt-4">Your watchlist is empty</h2>
            <p className="text-gray-500 mb-6">Start adding movies you want to watch later</p>
            <Link to="/" className="btn-primary">Browse Movies</Link>
          </div>
        ) : (
          <div className="movies-grid">
            {watchlist.map((movie, i) => (
              <div key={movie.id} className="relative group">
                <MovieCard movie={movie} index={i} horizontal={false} />
                <button
                  onClick={() => removeFromWatchlist(movie.id)}
                  title="Remove from watchlist"
                  className="absolute top-2 left-2 w-7 h-7 rounded-full bg-black/70 flex items-center justify-center text-gray-300 hover:text-[#e50914] hover:bg-black/90 transition opacity-0 group-hover:opacity-100"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default WatchlistPage
