import User from '../models/User.js'
import { generateToken } from '../utils/jwt.js'
import mockDbService from '../utils/mockDb.js'
import bcrypt from 'bcryptjs'

let useMockDb = false

// Try to use MongoDB, fall back to mock DB if unavailable
const getAuthService = () => {
  return {
    async findUserByEmail(email) {
      try {
        if (useMockDb) throw new Error('Using mock DB')
        return await User.findOne({ email: email.toLowerCase() })
      } catch (error) {
        useMockDb = true
        return mockDbService.findUserByEmail(email)
      }
    },

    async createUser(userData) {
      try {
        if (useMockDb) throw new Error('Using mock DB')
        const user = new User(userData)
        return await user.save()
      } catch (error) {
        useMockDb = true
        return mockDbService.createUser(userData)
      }
    },

    async findUserById(id) {
      try {
        if (useMockDb) throw new Error('Using mock DB')
        return await User.findById(id)
      } catch (error) {
        useMockDb = true
        return mockDbService.findUserById(id)
      }
    },

    async comparePassword(user, password) {
      try {
        if (useMockDb) throw new Error('Using mock DB')
        return await user.comparePassword(password)
      } catch (error) {
        return mockDbService.comparePassword(user.password, password)
      }
    }
  }
}

// Sign up controller
export const signup = async (req, res, next) => {
  try {
    const { name, email, password } = req.body
    const authService = getAuthService()

    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Please provide all required fields' })
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' })
    }

    // Check if user already exists
    const existingUser = await authService.findUserByEmail(email)
    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered' })
    }

    // Create new user
    const user = await authService.createUser({ name, email, password })

    // Generate token
    const token = generateToken(user._id)

    const userResponse = useMockDb ? user : user.toJSON()

    res.status(201).json({
      message: 'User created successfully',
      token,
      user: userResponse
    })
  } catch (error) {
    console.error('Signup error:', error)
    next(error)
  }
}

// Sign in controller
export const signin = async (req, res, next) => {
  try {
    const { email, password } = req.body
    const authService = getAuthService()

    // Validation
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' })
    }

    // Find user
    const user = await authService.findUserByEmail(email)
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' })
    }

    // Compare password
    const isPasswordValid = await authService.comparePassword(user, password)
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid credentials' })
    }

    // Generate token
    const token = generateToken(user._id)

    const userResponse = useMockDb ? user : user.toJSON()

    res.status(200).json({
      message: 'Sign in successful',
      token,
      user: userResponse
    })
  } catch (error) {
    console.error('Signin error:', error)
    next(error)
  }
}

// Verify token controller
export const verifyAuth = async (req, res, next) => {
  try {
    const authService = getAuthService()
    const user = await authService.findUserById(req.user.id)
    if (!user) {
      return res.status(401).json({ message: 'User not found' })
    }

    const userResponse = useMockDb ? user : user.toJSON()

    res.status(200).json({
      message: 'Auth verified',
      user: userResponse
    })
  } catch (error) {
    next(error)
  }
}

// Get current user
export const getCurrentUser = async (req, res, next) => {
  try {
    const authService = getAuthService()
    const user = await authService.findUserById(req.user.id)
    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    const userResponse = useMockDb ? user : user.toJSON()

    res.status(200).json(userResponse)
  } catch (error) {
    next(error)
  }
}

export default { signup, signin, verifyAuth, getCurrentUser }
