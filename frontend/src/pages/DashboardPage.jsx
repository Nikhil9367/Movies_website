import React from 'react'
import Navbar from '../components/Navbar'
import MovieCard from '../components/MovieCard'
import { useAuth } from '../context/AuthContext'
import { useMovies } from '../context/MovieContext'
import { TrendingUp, BarChart3, Target, Film, Bookmark } from 'lucide-react'
import { Link } from 'react-router-dom'

const StatCard = ({ icon: Icon, label, value, subtext }) => (
  <div className="glass-dark rounded-2xl p-6 border border-white/5 hover:border-[#e50914]/30 transition-all duration-300 group">
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-gray-400 text-sm font-semibold uppercase tracking-wider">{label}</h3>
      <div className="w-10 h-10 rounded-xl bg-[#e50914]/10 flex items-center justify-center group-hover:scale-110 transition-transform">
        <Icon size={18} className="text-[#e50914]" />
      </div>
    </div>
    <p className="text-4xl font-black text-white mb-1">{value}</p>
    <p className="text-xs text-gray-500 font-medium">{subtext}</p>
  </div>
)

const DashboardPage = () => {
  const { user } = useAuth()
  const { watchlist, trending } = useMovies()

  const stats = [
    {
      icon: Film,
      label: 'Movies Explored',
      value: '128',
      subtext: 'Top 5% of active users'
    },
    {
      icon: Bookmark,
      label: 'Watchlist Items',
      value: watchlist.length.toString(),
      subtext: 'Saved for later'
    },
    {
      icon: Target,
      label: 'Avg. Match Rate',
      value: '94%',
      subtext: 'Based on your taste'
    }
  ]

  return (
    <div style={{ background: '#0F0F0F', minHeight: '100vh' }}>
      <Navbar />

      <main className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        {/* Welcome Section */}
        <div className="mb-10 fade-in">
          <h1 className="text-4xl md:text-5xl font-black text-white mb-2 tracking-tight">
            Welcome back, <span className="text-[#e50914]">{user?.name?.split(' ')[0] || 'User'}</span> 👋
          </h1>
          <p className="text-gray-400 text-lg">
            Your personal movie insights and AI-powered recommendations.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 slide-up">
          {stats.map((stat, idx) => (
            <StatCard key={idx} {...stat} />
          ))}
        </div>

        {/* Action Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <div className="glass-dark rounded-3xl p-8 border border-white/5 relative overflow-hidden group">
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-white mb-3">AI Discovery</h3>
              <p className="text-gray-400 mb-6 max-w-sm">
                Our neural engine has analyzed your watchlist to find movies you'll love.
              </p>
              <Link to="/search?category=popular" className="btn-primary">
                Refresh Recommendations
              </Link>
            </div>
            <TrendingUp size={120} className="absolute -bottom-4 -right-4 text-[#e50914]/5 group-hover:text-[#e50914]/10 transition-colors" />
          </div>

          <div className="glass-dark rounded-3xl p-8 border border-white/5 relative overflow-hidden group">
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-white mb-3">Watchlist Progress</h3>
              <p className="text-gray-400 mb-6 max-w-sm">
                You have {watchlist.length} movies waiting. Time for a movie marathon?
              </p>
              <Link to="/watchlist" className="btn-secondary">
                Go to Watchlist
              </Link>
            </div>
            <Bookmark size={120} className="absolute -bottom-4 -right-4 text-[#e50914]/5 group-hover:text-[#e50914]/10 transition-colors" />
          </div>
        </div>

        {/* Trending for you */}
        <section className="fade-in">
          <div className="flex items-center justify-between mb-6">
            <h2 className="section-title">Recommended for You</h2>
            <Link to="/search" className="text-[#e50914] text-sm font-semibold hover:text-red-400 transition">
              Explore More →
            </Link>
          </div>
          <div className="movies-grid">
            {trending.slice(0, 5).map((movie, i) => (
              <MovieCard key={movie.id} movie={movie} index={i} />
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default DashboardPage
