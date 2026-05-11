import axios from 'axios'
import Recommendation from '../models/Recommendation.js'

// Get AI recommendations for user
export const getRecommendations = async (req, res, next) => {
  try {
    const { userId } = req.params

    // First, try to get recommendations from AI service
    try {
      const aiResponse = await axios.get(
        `${process.env.AI_SERVICE_URL}/api/recommend/${userId}`,
        { timeout: 5000 }
      )

      const recommendations = aiResponse.data.recommendations || []

      // Save recommendations to database
      for (const rec of recommendations) {
        await Recommendation.updateOne(
          { userId, movieId: rec.movieId },
          { ...rec },
          { upsert: true }
        )
      }

      res.status(200).json({
        message: 'AI recommendations fetched',
        recommendations
      })
    } catch (aiError) {
      // If AI service is down, get cached recommendations
      const cachedRecs = await Recommendation.find({ userId })
        .populate('movieId', 'title posterUrl rating genres')
        .sort({ score: -1 })
        .limit(10)

      res.status(200).json({
        message: 'Cached recommendations fetched',
        recommendations: cachedRecs
      })
    }
  } catch (error) {
    next(error)
  }
}

// Save recommendation feedback
export const saveRecommendationFeedback = async (req, res, next) => {
  try {
    const { userId, movieId, useful } = req.body

    // Update recommendation metadata
    await Recommendation.findOneAndUpdate(
      { userId, movieId },
      { useful },
      { new: true }
    )

    res.status(200).json({
      message: 'Feedback saved'
    })
  } catch (error) {
    next(error)
  }
}
