import mongoose from 'mongoose'

// Connect to MongoDB
export const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/moviemind'
    
    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    })

    console.log('✅ MongoDB connected successfully')
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message)
    console.log('\n📋 To set up MongoDB:')
    console.log('   Option 1: Use MongoDB Atlas (Cloud - Free)')
    console.log('   - Go to https://www.mongodb.com/cloud/atlas')
    console.log('   - Create free account and cluster')
    console.log('   - Get connection string and update MONGODB_URI in .env')
    console.log('\n   Option 2: Install MongoDB Community locally')
    console.log('   - Download from https://www.mongodb.com/try/download/community')
    console.log('   - Run "mongod" in a terminal')
    // Don't exit - keep server running for other operations
    console.log('\n⚠️  Running without database. Some features will not work.')
  }
}

export default connectDB
