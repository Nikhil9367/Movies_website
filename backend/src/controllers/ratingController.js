import Rating from '../models/Rating.js'

// Rate a movie
export const rateMovie = async (req, res, next) => {
  try {
    const userId = req.user.id
    const { movieId, rating } = req.body

    if (rating < 1 || rating > 10) {
      return res.status(400).json({ message: 'Rating must be between 1 and 10' })
    }

    // Update or create rating
    const userRating = await Rating.findOneAndUpdate(
      { userId, movieId },
      { rating },
      { upsert: true, new: true }
    )

    res.status(200).json({
      message: 'Movie rated successfully',
      rating: userRating
    })
  } catch (error) {
    next(error)
  }
}

// Get user ratings
export const getUserRatings = async (req, res, next) => {
  try {
    const userId = req.user.id

    const ratings = await Rating.find({ userId })
      .populate('movieId', 'title posterUrl')
      .sort({ date: -1 })

    res.status(200).json({
      message: 'User ratings fetched',
      ratings
    })
  } catch (error) {
    next(error)
  }
}

// Get movie ratings
export const getMovieRatings = async (req, res, next) => {
  try {
    const { movieId } = req.params

    const ratings = await Rating.find({ movieId })
      .populate('userId', 'name')
      .sort({ date: -1 })

    const averageRating = ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length

    res.status(200).json({
      message: 'Movie ratings fetched',
      averageRating,
      count: ratings.length,
      ratings
    })
  } catch (error) {
    next(error)
  }
}
