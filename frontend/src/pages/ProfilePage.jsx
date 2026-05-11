import React from 'react'
import { useAuth } from '../context/AuthContext'
import { useMovies } from '../context/MovieContext'
import Navbar from '../components/Navbar'
import { User, Film, Bookmark, LogOut, Calendar } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import MovieCard from '../components/MovieCard'

const ProfilePage = () => {
  const { user, signout } = useAuth()
  const { watchlist } = useMovies()
  const navigate = useNavigate()

  const handleLogout = () => { signout(); navigate('/signin') }

  const recent = watchlist.slice(-4).reverse()

  return (
    <div style={{ background: '#0F0F0F', minHeight: '100vh' }}>
      <Navbar />

      <main className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        {/* Profile Card */}
        <div className="glass-dark rounded-2xl p-8 mb-8 flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#e50914] to-red-800 flex items-center justify-center text-3xl font-black text-white shadow-xl flex-shrink-0">
            {user?.name?.[0]?.toUpperCase() || 'U'}
          </div>
          <div className="flex-1 text-center sm:text-left">
            <h1 className="text-2xl font-black text-white mb-1">{user?.name || 'Movie Fan'}</h1>
            <p className="text-gray-400 text-sm mb-3">{user?.email}</p>
            <div className="flex flex-wrap gap-3 justify-center sm:justify-start">
              <div className="glass rounded-xl px-4 py-2 flex items-center gap-2">
                <Bookmark size={14} className="text-[#e50914]" />
                <span className="text-sm text-white font-semibold">{watchlist.length} in watchlist</span>
              </div>
              <div className="glass rounded-xl px-4 py-2 flex items-center gap-2">
                <Calendar size={14} className="text-[#e50914]" />
                <span className="text-sm text-white font-semibold">
                  Since {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : '—'}
                </span>
              </div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="btn-secondary text-sm"
          >
            <LogOut size={15} /> Logout
          </button>
        </div>

        {/* Recently Added */}
        {recent.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-5">
              <h2 className="section-title">Recently Added to Watchlist</h2>
              <Link to="/watchlist" className="text-[#e50914] text-sm font-semibold hover:text-red-400 transition">
                View All →
              </Link>
            </div>
            <div className="movies-grid">
              {recent.map((movie, i) => (
                <MovieCard key={movie.id} movie={movie} index={i} horizontal={false} />
              ))}
            </div>
          </div>
        )}

        {recent.length === 0 && (
          <div className="empty-state py-16">
            <div className="emoji"><Film size={48} className="mx-auto opacity-30" /></div>
            <h2 className="text-lg font-bold text-white mt-4 mb-2">No activity yet</h2>
            <p className="text-gray-500 mb-5">Start browsing and saving movies to your watchlist!</p>
            <Link to="/" className="btn-primary">Explore Movies</Link>
          </div>
        )}
      </main>
    </div>
  )
}

export default ProfilePage
