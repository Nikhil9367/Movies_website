import express from 'express'
import { signup, signin, verifyAuth } from '../controllers/authController.js'
import authMiddleware from '../middleware/auth.js'

const router = express.Router()

// Public routes
router.post('/signup', signup)
router.post('/signin', signin)

// Protected routes
router.get('/verify', authMiddleware, verifyAuth)

export default router
