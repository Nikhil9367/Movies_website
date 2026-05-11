import React from 'react'

// ─── Single card shimmer (poster style) ───────────────────────────────────────
const ShimmerCard = ({ horizontal = false }) => (
  <div
    className={`skeleton-card bg-[#1a1a1a] rounded-[12px] overflow-hidden ${
      horizontal ? 'movie-card-h flex-shrink-0' : 'w-full'
    }`}
  >
    {/* Poster area */}
    <div className="shimmer" style={{ height: horizontal ? '260px' : '280px' }} />
    {/* Text lines */}
    <div className="p-3 space-y-2">
      <div className="shimmer rounded h-3.5 w-4/5" />
      <div className="shimmer rounded h-3 w-1/2" />
      <div className="shimmer rounded h-3 w-1/3" />
    </div>
  </div>
)

// ─── Horizontal scroll shimmer row ────────────────────────────────────────────
export const ShimmerScrollRow = ({ count = 8 }) => (
  <div className="flex gap-3.5 overflow-hidden px-1 pb-4">
    {Array.from({ length: count }).map((_, i) => (
      <ShimmerCard key={i} horizontal />
    ))}
  </div>
)

// ─── Grid shimmer row (search/browse pages) ────────────────────────────────
export const ShimmerRow = ({ count = 12 }) => (
  <div className="movies-grid">
    {Array.from({ length: count }).map((_, i) => (
      <ShimmerCard key={i} />
    ))}
  </div>
)

// ─── Full-height hero shimmer ──────────────────────────────────────────────
export const ShimmerHero = () => (
  <div
    className="hero-section shimmer"
    style={{ marginBottom: 0, background: 'linear-gradient(135deg, #141414 0%, #1e1e1e 100%)' }}
  >
    {/* Fake content skeleton */}
    <div className="absolute inset-0 flex items-end pb-16 px-8 md:px-16 lg:px-24">
      <div className="max-w-xl space-y-4 w-full">
        <div className="flex gap-2">
          {[80, 60, 70].map((w, i) => (
            <div key={i} className="shimmer rounded-full h-6" style={{ width: w }} />
          ))}
        </div>
        <div className="shimmer rounded-xl h-16 w-3/4" />
        <div className="shimmer rounded-xl h-10 w-1/2" />
        <div className="space-y-2">
          <div className="shimmer rounded h-4 w-full" />
          <div className="shimmer rounded h-4 w-5/6" />
          <div className="shimmer rounded h-4 w-4/6" />
        </div>
        <div className="flex gap-3 pt-2">
          <div className="shimmer rounded-lg h-12 w-36" />
          <div className="shimmer rounded-lg h-12 w-36" />
        </div>
      </div>
    </div>
  </div>
)

// ─── Detail page shimmer ──────────────────────────────────────────────────────
export const ShimmerDetail = () => (
  <div style={{ background: '#0F0F0F', minHeight: '100vh' }}>
    {/* Backdrop */}
    <div className="shimmer" style={{ height: '55vh', minHeight: '380px' }} />
    {/* Content */}
    <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8" style={{ marginTop: '-120px', position: 'relative', zIndex: 1 }}>
      <div className="flex flex-col md:flex-row gap-8">
        <div className="flex-shrink-0" style={{ width: '200px' }}>
          <div className="shimmer rounded-2xl" style={{ height: '300px' }} />
        </div>
        <div className="flex-1 space-y-4 pt-8">
          <div className="shimmer rounded-xl h-12 w-3/4" />
          <div className="shimmer rounded h-4 w-1/3" />
          <div className="flex gap-2">
            {[70, 80, 65].map((w, i) => <div key={i} className="shimmer rounded-full h-7" style={{ width: w }} />)}
          </div>
          <div className="space-y-2 pt-2">
            {[100, 90, 80].map((w, i) => <div key={i} className="shimmer rounded h-4" style={{ width: `${w}%` }} />)}
          </div>
        </div>
      </div>
    </div>
  </div>
)

export default ShimmerCard
