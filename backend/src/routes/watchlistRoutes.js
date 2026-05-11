import express from 'express'
import {
  addToWatchlist,
  removeFromWatchlist,
  getWatchlist,
  updateWatchlistStatus
} from '../controllers/watchlistController.js'
import authMiddleware from '../middleware/auth.js'

const router = express.Router()

router.post('/add', authMiddleware, addToWatchlist)
router.delete('/:movieId', authMiddleware, removeFromWatchlist)
router.get('/', authMiddleware, getWatchlist)
router.patch('/:movieId', authMiddleware, updateWatchlistStatus)

export default router
