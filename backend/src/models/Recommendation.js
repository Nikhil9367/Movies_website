import mongoose from 'mongoose'

const recommendationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  movieId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Movie',
    required: true
  },
  score: {
    type: Number,
    required: true // Recommendation score from AI
  },
  type: {
    type: String,
    enum: ['content-based', 'collaborative', 'hybrid'],
    default: 'hybrid'
  },
  reason: String, // Why it's recommended
  createdAt: {
    type: Date,
    default: Date.now,
    index: { expires: 86400 } // Auto-delete after 24 hours
  }
})

export default mongoose.model('Recommendation', recommendationSchema)
