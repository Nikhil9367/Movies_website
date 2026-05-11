import express from 'express'
import {
  rateMovie,
  getUserRatings,
  getMovieRatings
} from '../controllers/ratingController.js'
import authMiddleware from '../middleware/auth.js'

const router = express.Router()

router.post('/rate', authMiddleware, rateMovie)
router.get('/user', authMiddleware, getUserRatings)
router.get('/movie/:movieId', authMiddleware, getMovieRatings)

export default router
