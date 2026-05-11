import mongoose from 'mongoose'

const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  overview: String,
  posterUrl: String,
  backdropUrl: String,
  rating: Number,
  releaseYear: Number,
  duration: Number,
  genres: [String],
  director: String,
  language: String,
  cast: [String],
  trailerUrl: String,
  tmdbId: {
    type: Number,
    unique: true,
    sparse: true
  },
  reviews: [{
    userId: mongoose.Schema.Types.ObjectId,
    rating: Number,
    comment: String,
    date: {
      type: Date,
      default: Date.now
    }
  }],
  similar: [mongoose.Schema.Types.ObjectId],
  createdAt: {
    type: Date,
    default: Date.now
  }
})

// Create index for faster searches
movieSchema.index({ title: 'text', genres: 1, releaseYear: 1 })

export default mongoose.model('Movie', movieSchema)
