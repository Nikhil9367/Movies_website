import bcrypt from 'bcryptjs'

// In-memory mock database for development/testing
const mockUsers = new Map()

export const mockDbService = {
  // User operations
  async findUserByEmail(email) {
    return mockUsers.get(email.toLowerCase()) || null
  },

  async findUserById(id) {
    for (const user of mockUsers.values()) {
      if (user._id === id) return user
    }
    return null
  },

  async createUser(userData) {
    const { name, email, password } = userData
    const lowerEmail = email.toLowerCase()

    if (mockUsers.has(lowerEmail)) {
      throw new Error('Email already registered')
    }

    const hashedPassword = await bcrypt.hash(password, 10)
    const user = {
      _id: `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      name,
      email: lowerEmail,
      password: hashedPassword,
      favoriteGenres: [],
      watchHistory: [],
      ratings: [],
      createdAt: new Date(),
      updatedAt: new Date()
    }

    mockUsers.set(lowerEmail, user)
    return user
  },

  async comparePassword(storedPassword, providedPassword) {
    return await bcrypt.compare(providedPassword, storedPassword)
  },

  async updateUser(userId, updateData) {
    for (const user of mockUsers.values()) {
      if (user._id === userId) {
        const updatedUser = { ...user, ...updateData, updatedAt: new Date() }
        mockUsers.set(user.email, updatedUser)
        return updatedUser
      }
    }
    return null
  },

  // For debugging
  getAllUsers() {
    return Array.from(mockUsers.values())
  },

  clearAll() {
    mockUsers.clear()
  }
}

export default mockDbService
