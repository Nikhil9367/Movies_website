import Watchlist from '../models/Watchlist.js'

// Add to watchlist
export const addToWatchlist = async (req, res, next) => {
  try {
    const userId = req.user.id
    const { movieId } = req.body

    // Check if already in watchlist
    const existing = await Watchlist.findOne({ userId, movieId })
    if (existing) {
      return res.status(400).json({ message: 'Movie already in watchlist' })
    }

    const watchlist = new Watchlist({ userId, movieId })
    await watchlist.save()

    res.status(201).json({
      message: 'Added to watchlist',
      watchlist
    })
  } catch (error) {
    next(error)
  }
}

// Remove from watchlist
export const removeFromWatchlist = async (req, res, next) => {
  try {
    const userId = req.user.id
    const { movieId } = req.params

    await Watchlist.deleteOne({ userId, movieId })

    res.status(200).json({
      message: 'Removed from watchlist'
    })
  } catch (error) {
    next(error)
  }
}

// Get watchlist
export const getWatchlist = async (req, res, next) => {
  try {
    const userId = req.user.id

    const watchlist = await Watchlist.find({ userId })
      .populate('movieId', 'title posterUrl rating releaseYear genres')
      .sort({ addedAt: -1 })

    res.status(200).json({
      message: 'Watchlist fetched',
      watchlist
    })
  } catch (error) {
    next(error)
  }
}

// Update watchlist status
export const updateWatchlistStatus = async (req, res, next) => {
  try {
    const userId = req.user.id
    const { movieId } = req.params
    const { status } = req.body

    const watchlist = await Watchlist.findOneAndUpdate(
      { userId, movieId },
      { status },
      { new: true }
    )

    if (!watchlist) {
      return res.status(404).json({ message: 'Watchlist item not found' })
    }

    res.status(200).json({
      message: 'Watchlist status updated',
      watchlist
    })
  } catch (error) {
    next(error)
  }
}
