import React, { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Search, Home, Bookmark, Film, TrendingUp, LogOut, User, X, Menu } from 'lucide-react'
import { useMovies } from '../context/MovieContext'
import { getPosterUrl, FALLBACK_POSTER } from '../services/tmdbApi'

const Navbar = () => {
  const { user, signout } = useAuth()
  const { handleSearch } = useMovies()
  const navigate = useNavigate()

  const [scrolled, setScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [mobileMenu, setMobileMenu] = useState(false)
  const searchRef = useRef(null)
  const debounceRef = useRef(null)

  // Scroll effect
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Debounced search suggestions
  useEffect(() => {
    clearTimeout(debounceRef.current)
    if (searchQuery.length < 2) { setSuggestions([]); return }
    debounceRef.current = setTimeout(async () => {
      const results = await handleSearch(searchQuery)
      setSuggestions(results.slice(0, 6))
    }, 350)
    return () => clearTimeout(debounceRef.current)
  }, [searchQuery])

  // Close on outside click
  useEffect(() => {
    const handler = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSuggestions([])
        setSearchOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    if (searchQuery.trim().length > 0) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
      setSearchOpen(false)
      setSuggestions([])
      setSearchQuery('')
    }
  }

  const handleLogout = () => { signout(); navigate('/signin') }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled ? 'navbar-scrolled' : 'navbar-blur'
      }`}
    >
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0 group">
            <div className="w-9 h-9 rounded-lg bg-[#e50914] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              <Film size={18} className="text-white" />
            </div>
            <span className="text-xl font-black text-white hidden sm:block tracking-tight">
              Movie<span className="text-[#e50914]">Mind</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1 ml-6">
            {[
              { to: '/', label: 'Home', icon: <Home size={15} /> },
              { to: '/search', label: 'Discover', icon: <TrendingUp size={15} /> },
              { to: '/watchlist', label: 'Watchlist', icon: <Bookmark size={15} /> },
            ].map(({ to, label, icon }) => (
              <Link
                key={to}
                to={to}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-gray-300 hover:text-white hover:bg-white/10 transition-all"
              >
                {icon} {label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2 ml-auto" ref={searchRef}>
            {/* Search */}
            {searchOpen ? (
              <form
                onSubmit={handleSearchSubmit}
                className="relative"
                style={{ width: '260px' }}
              >
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  autoFocus
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search movies..."
                  className="w-full bg-white/10 border border-white/20 rounded-lg text-white text-sm pl-9 pr-8 py-2 focus:outline-none focus:border-[#e50914]"
                />
                <button
                  type="button"
                  onClick={() => { setSearchOpen(false); setSearchQuery(''); setSuggestions([]) }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                >
                  <X size={14} />
                </button>

                {/* Suggestions dropdown */}
                {suggestions.length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-1 glass-dark rounded-xl overflow-hidden shadow-2xl z-50">
                    {suggestions.map(movie => (
                      <Link
                        key={movie.id}
                        to={`/movie/${movie.id}`}
                        onClick={() => { setSearchOpen(false); setSearchQuery(''); setSuggestions([]) }}
                        className="flex items-center gap-3 px-3 py-2.5 hover:bg-white/10 transition"
                      >
                        <img
                          src={movie.poster_path ? getPosterUrl(movie.poster_path) : FALLBACK_POSTER}
                          alt={movie.title}
                          className="w-8 h-12 object-cover rounded"
                          onError={e => { e.target.src = FALLBACK_POSTER }}
                        />
                        <div>
                          <p className="text-white text-sm font-medium truncate max-w-[170px]">{movie.title}</p>
                          <p className="text-gray-400 text-xs">{movie.release_date?.split('-')[0] || '—'}</p>
                        </div>
                      </Link>
                    ))}
                    <button
                      onClick={handleSearchSubmit}
                      className="w-full text-left px-3 py-2 text-[#e50914] text-sm hover:bg-white/5 border-t border-white/10"
                    >
                      See all results for "{searchQuery}" →
                    </button>
                  </div>
                )}
              </form>
            ) : (
              <button
                onClick={() => setSearchOpen(true)}
                className="w-9 h-9 flex items-center justify-center rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition"
              >
                <Search size={18} />
              </button>
            )}

            {/* User dropdown */}
            <div className="relative group hidden md:block">
              <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-white/10 transition">
                <div className="w-7 h-7 rounded-full bg-[#e50914] flex items-center justify-center text-white text-xs font-bold">
                  {user?.name?.[0]?.toUpperCase() || 'U'}
                </div>
                <span className="text-sm text-gray-200 font-medium">{user?.name?.split(' ')[0]}</span>
              </button>
              <div className="absolute right-0 mt-1 w-44 glass-dark rounded-xl shadow-2xl overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <Link to="/profile" className="flex items-center gap-2 px-4 py-3 text-sm hover:bg-white/10 transition">
                  <User size={14} /> Profile
                </Link>
                <Link to="/watchlist" className="flex items-center gap-2 px-4 py-3 text-sm hover:bg-white/10 transition">
                  <Bookmark size={14} /> Watchlist
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2 px-4 py-3 text-sm text-[#e50914] hover:bg-white/10 transition border-t border-white/10"
                >
                  <LogOut size={14} /> Logout
                </button>
              </div>
            </div>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg hover:bg-white/10 transition"
            >
              {mobileMenu ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenu && (
          <div className="md:hidden glass-dark rounded-xl mb-2 overflow-hidden">
            {[
              { to: '/', label: 'Home', icon: <Home size={15} /> },
              { to: '/search', label: 'Discover', icon: <TrendingUp size={15} /> },
              { to: '/watchlist', label: 'Watchlist', icon: <Bookmark size={15} /> },
              { to: '/profile', label: 'Profile', icon: <User size={15} /> },
            ].map(({ to, label, icon }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setMobileMenu(false)}
                className="flex items-center gap-3 px-4 py-3 text-sm text-gray-200 hover:bg-white/10 transition border-b border-white/05"
              >
                {icon} {label}
              </Link>
            ))}
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 text-sm text-[#e50914] hover:bg-white/10 transition"
            >
              <LogOut size={15} /> Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
