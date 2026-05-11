import express from 'express'
import {
  getTrendingMovies,
  getTopRatedMovies,
  searchMovies,
  getMovieDetails,
  addMovie
} from '../controllers/movieController.js'
import authMiddleware from '../middleware/auth.js'

const router = express.Router()

// Public routes
router.get('/trending', authMiddleware, getTrendingMovies)
router.get('/top-rated', authMiddleware, getTopRatedMovies)
router.get('/search', authMiddleware, searchMovies)
router.get('/:id', authMiddleware, getMovieDetails)

// Admin routes
router.post('/add', authMiddleware, addMovie)

export default router
