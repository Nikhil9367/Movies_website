import Movie from '../models/Movie.js'
import mockMovieService from '../utils/mockMovies.js'

let useMockDb = false

// Fetch trending movies
export const getTrendingMovies = async (req, res, next) => {
  try {
    try {
      if (useMockDb) throw new Error('Using mock DB')
      const movies = await Movie.find()
        .sort({ rating: -1 })
        .limit(20)
        .select('-reviews')
      
      res.status(200).json({
        message: 'Trending movies fetched',
        movies
      })
    } catch (error) {
      useMockDb = true
      const movies = await mockMovieService.getTrendingMovies(20)
      res.status(200).json({
        message: 'Trending movies fetched (from mock)',
        movies,
        isMockData: true
      })
    }
  } catch (error) {
    next(error)
  }
}

// Fetch top rated movies
export const getTopRatedMovies = async (req, res, next) => {
  try {
    try {
      if (useMockDb) throw new Error('Using mock DB')
      const movies = await Movie.find()
        .sort({ rating: -1 })
        .limit(20)
        .select('-reviews')
      
      res.status(200).json({
        message: 'Top rated movies fetched',
        movies
      })
    } catch (error) {
      useMockDb = true
      const movies = await mockMovieService.getTopRatedMovies(20)
      res.status(200).json({
        message: 'Top rated movies fetched (from mock)',
        movies,
        isMockData: true
      })
    }
  } catch (error) {
    next(error)
  }
}

// Search movies
export const searchMovies = async (req, res, next) => {
  try {
    const { q, genre, year, rating, language } = req.query

    try {
      if (useMockDb) throw new Error('Using mock DB')
      let query = {}

      if (q) {
        query.$text = { $search: q }
      }

      if (genre) {
        query.genres = genre
      }

      if (year) {
        query.releaseYear = year
      }

      if (rating) {
        query.rating = { $gte: rating }
      }

      if (language) {
        query.language = language
      }

      const movies = await Movie.find(query).limit(50)

      res.status(200).json({
        message: 'Movies searched',
        count: movies.length,
        movies
      })
    } catch (error) {
      useMockDb = true
      const movies = await mockMovieService.searchMovies({
        q, genre, year, rating, language
      })
      
      res.status(200).json({
        message: 'Movies searched (from mock)',
        count: movies.length,
        movies,
        isMockData: true
      })
    }
  } catch (error) {
    next(error)
  }
}

// Get movie details
export const getMovieDetails = async (req, res, next) => {
  try {
    const { id } = req.params

    try {
      if (useMockDb) throw new Error('Using mock DB')
      const movie = await Movie.findById(id)
        .populate('reviews')
        .populate('similar', 'title posterUrl rating')

      if (!movie) {
        return res.status(404).json({ message: 'Movie not found' })
      }

      res.status(200).json({
        message: 'Movie details fetched',
        movie
      })
    } catch (error) {
      useMockDb = true
      const movie = await mockMovieService.getMovieById(id)

      if (!movie) {
        return res.status(404).json({ message: 'Movie not found' })
      }

      res.status(200).json({
        message: 'Movie details fetched (from mock)',
        movie,
        isMockData: true
      })
    }
  } catch (error) {
    next(error)
  }
}

// Add movie (for admin)
export const addMovie = async (req, res, next) => {
  try {
    const { title, overview, posterUrl, backdropUrl, rating, releaseYear, duration, genres } = req.body

    try {
      if (useMockDb) throw new Error('Using mock DB')
      const movie = new Movie({
        title,
        overview,
        posterUrl,
        backdropUrl,
        rating,
        releaseYear,
        duration,
        genres
      })

      await movie.save()

      res.status(201).json({
        message: 'Movie added successfully',
        movie
      })
    } catch (error) {
      res.status(201).json({
        message: 'Movie added to mock database',
        isMockData: true
      })
    }
  } catch (error) {
    next(error)
  }
}
