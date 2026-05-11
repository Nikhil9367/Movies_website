import express from 'express'
import {
  getRecommendations,
  saveRecommendationFeedback
} from '../controllers/recommendationController.js'
import authMiddleware from '../middleware/auth.js'

const router = express.Router()

router.get('/:userId', authMiddleware, getRecommendations)
router.post('/feedback', authMiddleware, saveRecommendationFeedback)

export default router
