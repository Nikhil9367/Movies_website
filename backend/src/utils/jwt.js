import jwt from 'jsonwebtoken'

// Generate JWT token
export const generateToken = (userId) => {
  return jwt.sign(
    { id: userId },
    process.env.JWT_SECRET || 'secret',
    { expiresIn: process.env.JWT_EXPIRE || '7d' }
  )
}

// Verify JWT token
export const verifyToken = (token) => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET || 'secret')
  } catch (error) {
    return null
  }
}

// Hash comparison helper
export const comparePasswords = async (plainPassword, hashedPassword) => {
  const bcrypt = (await import('bcryptjs')).default
  return await bcrypt.compare(plainPassword, hashedPassword)
}
