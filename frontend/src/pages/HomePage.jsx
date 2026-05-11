import React, { useEffect } from 'react'
import Navbar from '../components/Navbar'
import HeroBanner from '../components/HeroBanner'
import MovieSection from '../components/MovieSection'
import { useMovies } from '../context/MovieContext'
import { ShimmerHero } from '../components/ShimmerCard'
import { AlertCircle } from 'lucide-react'

const HomePage = () => {
  const { trending, topRated, upcoming, nowPlaying, popular, loading, error, loadInitialData, loaded } = useMovies()

  useEffect(() => {
    if (!loaded) {
      loadInitialData()
    }
  }, [loaded, loadInitialData])

  return (
    <div style={{ background: '#0F0F0F', minHeight: '100vh' }}>
      <Navbar />

      {/* Error state */}
      {error && (
        <div className="flex items-center gap-3 bg-red-900/30 border border-red-500/30 text-red-300 px-6 py-4 mx-4 mt-20 rounded-xl">
          <AlertCircle size={20} />
          <div>
            <p className="font-semibold">Failed to load movies</p>
            <p className="text-sm opacity-80">{error}</p>
          </div>
          <button onClick={loadInitialData} className="ml-auto btn-primary text-sm py-2 px-4">Retry</button>
        </div>
      )}

      {/* Hero Banner Carousel */}
      {loading ? <ShimmerHero /> : <HeroBanner movies={trending} />}

      {/* Main Content */}
      <main className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16" style={{ marginTop: '-60px', position: 'relative', zIndex: 1 }}>

        {/* Trending */}
        <MovieSection
          title="🔥 Trending This Week"
          movies={trending}
          loading={loading}
          viewAllLink="/search?category=trending"
          count={20}
          layout="scroll"
        />

        {/* Now Playing */}
        <MovieSection
          title="🎬 Now Playing"
          movies={nowPlaying}
          loading={loading}
          viewAllLink="/search?category=now_playing"
          count={20}
          layout="scroll"
        />

        {/* Top Rated */}
        <MovieSection
          title="⭐ Top Rated"
          movies={topRated}
          loading={loading}
          viewAllLink="/search?category=top_rated"
          count={20}
          layout="scroll"
        />

        {/* Upcoming */}
        <MovieSection
          title="📅 Upcoming Movies"
          movies={upcoming}
          loading={loading}
          viewAllLink="/search?category=upcoming"
          count={20}
          layout="scroll"
        />

        {/* Popular */}
        <MovieSection
          title="🏆 Popular Right Now"
          movies={popular}
          loading={loading}
          viewAllLink="/search?category=popular"
          count={20}
          layout="scroll"
        />
      </main>
    </div>
  )
}

export default HomePage
