import React, { useRef } from 'react'
import { ChevronRight, ChevronLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import MovieCard from './MovieCard'
import { ShimmerScrollRow, ShimmerRow } from './ShimmerCard'

/**
 * SectionTitle — reusable section header with "View All" link
 */
export const SectionTitle = ({ title, viewAllLink }) => (
  <div className="flex items-center justify-between mb-4 px-1">
    <h2 className="section-title">{title}</h2>
    {viewAllLink && (
      <Link
        to={viewAllLink}
        className="flex items-center gap-1 text-sm font-semibold transition-colors"
        style={{ color: '#e50914' }}
        aria-label={`View all ${title}`}
      >
        View All <ChevronRight size={15} />
      </Link>
    )}
  </div>
)

/**
 * MovieSection — Netflix-style horizontal scroll row for a category.
 * For grid display (search/browse), pass layout="grid".
 */
const MovieSection = ({
  title,
  movies = [],
  loading = false,
  viewAllLink,
  count = 20,
  layout = 'scroll',  // 'scroll' | 'grid'
}) => {
  const scrollRef = useRef(null)

  const scroll = (direction) => {
    if (!scrollRef.current) return
    const amount = direction === 'left' ? -600 : 600
    scrollRef.current.scrollBy({ left: amount, behavior: 'smooth' })
  }

  const displayed = movies.slice(0, count)

  return (
    <section className="mb-14 fade-in" aria-label={title}>
      <SectionTitle title={title} viewAllLink={viewAllLink} />

      {loading ? (
        layout === 'scroll'
          ? <ShimmerScrollRow count={8} />
          : <ShimmerRow count={12} />
      ) : displayed.length > 0 ? (
        layout === 'scroll' ? (
          /* ── Netflix horizontal scroll row ── */
          <div className="scroll-row-wrapper">
            {/* Left nav */}
            <button
              onClick={() => scroll('left')}
              className="scroll-btn scroll-btn-left"
              aria-label="Scroll left"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Scroll container */}
            <div className="scroll-row" ref={scrollRef}>
              {displayed.map((movie, i) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  index={i}
                  horizontal={true}
                />
              ))}
            </div>

            {/* Right nav */}
            <button
              onClick={() => scroll('right')}
              className="scroll-btn scroll-btn-right"
              aria-label="Scroll right"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        ) : (
          /* ── Responsive grid ── */
          <div className="movies-grid">
            {displayed.map((movie, i) => (
              <MovieCard key={movie.id} movie={movie} index={i} horizontal={false} />
            ))}
          </div>
        )
      ) : (
        <p className="text-gray-500 py-8 text-center text-sm">No movies available in this category</p>
      )}
    </section>
  )
}

export default MovieSection
