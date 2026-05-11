// Mock movie database for development/testing
const mockMovies = [
  // Hindi Movies
  {
    _id: 'movie_1',
    title: 'Dangal',
    alternativeTitle: 'दंगल',
    description: 'A former wrestler and national champion trains his daughters to be wrestlers in a country where the sport was typically a male-dominated domain.',
    releaseYear: 2016,
    rating: 8.4,
    genres: ['Biography', 'Drama', 'Sport'],
    language: 'Hindi',
    director: 'Nitesh Tiwari',
    cast: ['Aamir Khan', 'Fatima Sana Shaikh', 'Sanya Malhotra'],
    runtime: 161,
    posterUrl: 'https://via.placeholder.com/300x450?text=Dangal',
    releaseDate: '2016-12-23',
    views: 15000000
  },
  {
    _id: 'movie_2',
    title: '3 Idiots',
    alternativeTitle: '3 इडियट्स',
    description: 'Two friends are searching for their old college friend who lost touch years back. This is a story of their reunion with their friend.',
    releaseYear: 2009,
    rating: 8.4,
    genres: ['Comedy', 'Drama'],
    language: 'Hindi',
    director: 'Rajkumar Hirani',
    cast: ['Aamir Khan', 'R. Madhavan', 'Sharman Joshi'],
    runtime: 170,
    posterUrl: 'https://via.placeholder.com/300x450?text=3+Idiots',
    releaseDate: '2009-12-25',
    views: 12000000
  },
  {
    _id: 'movie_3',
    title: 'Lagaan',
    alternativeTitle: 'लगान',
    description: 'In 1890s India, an arrogant British commander wagers a bet against a village that his soldiers cannot compete in a cricket match with the locals.',
    releaseYear: 2001,
    rating: 8.1,
    genres: ['Adventure', 'Drama', 'Sport'],
    language: 'Hindi',
    director: 'Ashutosh Gowariker',
    cast: ['Aamir Khan', 'Gracy Singh', 'Rachel Shelley'],
    runtime: 224,
    posterUrl: 'https://via.placeholder.com/300x450?text=Lagaan',
    releaseDate: '2001-06-15',
    views: 10000000
  },
  {
    _id: 'movie_4',
    title: 'Bollywood Wedding',
    alternativeTitle: 'बॉलीवुड वेडिंग',
    description: 'A romantic comedy about a grand Indian wedding filled with drama, love, and unexpected surprises.',
    releaseYear: 2015,
    rating: 7.2,
    genres: ['Comedy', 'Romance'],
    language: 'Hindi',
    director: 'Mridul Dave',
    cast: ['Imran Khan', 'Nargis Fakhri'],
    runtime: 120,
    posterUrl: 'https://via.placeholder.com/300x450?text=Bollywood+Wedding',
    releaseDate: '2015-08-07',
    views: 8000000
  },
  {
    _id: 'movie_5',
    title: 'Kabali',
    alternativeTitle: 'கபலி',
    description: 'An aged gangster returns from prison to find out that the world has changed drastically while he was inside.',
    releaseYear: 2016,
    rating: 6.8,
    genres: ['Action', 'Crime', 'Drama'],
    language: 'Tamil (with Hindi dubbing)',
    director: 'Pa. Ranjith',
    cast: ['Rajinikanth', 'Radhika Apte'],
    runtime: 154,
    posterUrl: 'https://via.placeholder.com/300x450?text=Kabali',
    releaseDate: '2016-07-22',
    views: 9000000
  },
  {
    _id: 'movie_6',
    title: 'Barfi!',
    alternativeTitle: 'बारिश',
    description: 'Three people, a heartbroken and rich young woman, a deaf and mute man, and a woman from Darjeeling, are brought together by Fate and seek answers to life\'s pertinent questions.',
    releaseYear: 2012,
    rating: 8.0,
    genres: ['Comedy', 'Drama', 'Romance'],
    language: 'Hindi',
    director: 'Anurag Basu',
    cast: ['Ranbir Kapoor', 'Priyanka Chopra', 'Ileana D\'Cruz'],
    runtime: 151,
    posterUrl: 'https://via.placeholder.com/300x450?text=Barfi',
    releaseDate: '2012-09-14',
    views: 11000000
  },
  // English Movies
  {
    _id: 'movie_7',
    title: 'The Shawshank Redemption',
    description: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
    releaseYear: 1994,
    rating: 9.3,
    genres: ['Drama'],
    language: 'English',
    director: 'Frank Darabont',
    cast: ['Tim Robbins', 'Morgan Freeman'],
    runtime: 142,
    posterUrl: 'https://via.placeholder.com/300x450?text=Shawshank+Redemption',
    releaseDate: '1994-09-23',
    views: 20000000
  },
  {
    _id: 'movie_8',
    title: 'The Dark Knight',
    description: 'When the menace known as the Joker emerges from his mysterious past, he wreaks havoc on the people of Gotham. Batman must accept one of the greatest psychological tests.',
    releaseYear: 2008,
    rating: 9.0,
    genres: ['Action', 'Crime', 'Drama'],
    language: 'English',
    director: 'Christopher Nolan',
    cast: ['Christian Bale', 'Heath Ledger', 'Aaron Eckhart'],
    runtime: 152,
    posterUrl: 'https://via.placeholder.com/300x450?text=The+Dark+Knight',
    releaseDate: '2008-07-18',
    views: 18000000
  },
  {
    _id: 'movie_9',
    title: 'Inception',
    description: 'A skilled thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea.',
    releaseYear: 2010,
    rating: 8.8,
    genres: ['Action', 'Sci-Fi', 'Thriller'],
    language: 'English',
    director: 'Christopher Nolan',
    cast: ['Leonardo DiCaprio', 'Marion Cotillard', 'Ellen Page'],
    runtime: 148,
    posterUrl: 'https://via.placeholder.com/300x450?text=Inception',
    releaseDate: '2010-07-16',
    views: 17000000
  },
  {
    _id: 'movie_10',
    title: 'Forrest Gump',
    description: 'The presidencies of Kennedy and Johnson unfold from the perspective of an Alabama man with an IQ of 75.',
    releaseYear: 1994,
    rating: 8.8,
    genres: ['Drama', 'Romance'],
    language: 'English',
    director: 'Robert Zemeckis',
    cast: ['Tom Hanks', 'Sally Field', 'Gary Sinise'],
    runtime: 142,
    posterUrl: 'https://via.placeholder.com/300x450?text=Forrest+Gump',
    releaseDate: '1994-07-06',
    views: 16000000
  },
  {
    _id: 'movie_11',
    title: 'The Matrix',
    description: 'A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.',
    releaseYear: 1999,
    rating: 8.7,
    genres: ['Action', 'Sci-Fi'],
    language: 'English',
    director: 'Lana Wachowski, Lilly Wachowski',
    cast: ['Keanu Reeves', 'Laurence Fishburne', 'Carrie-Anne Moss'],
    runtime: 136,
    posterUrl: 'https://via.placeholder.com/300x450?text=The+Matrix',
    releaseDate: '1999-03-31',
    views: 15000000
  },
  {
    _id: 'movie_12',
    title: 'Pulp Fiction',
    description: 'The lives of two mob hitmen, a boxer, a gangster\'s wife, and a pair of diner bandits intertwine in four tales of violence and redemption.',
    releaseYear: 1994,
    rating: 8.9,
    genres: ['Crime', 'Drama'],
    language: 'English',
    director: 'Quentin Tarantino',
    cast: ['John Travolta', 'Uma Thurman', 'Samuel L. Jackson'],
    runtime: 154,
    posterUrl: 'https://via.placeholder.com/300x450?text=Pulp+Fiction',
    releaseDate: '1994-10-14',
    views: 14000000
  },
  {
    _id: 'movie_13',
    title: 'Avatar',
    description: 'A paraplegic Marine dispatched to the moon Pandora on a unique mission becomes torn between following his orders and protecting the world he feels is his home.',
    releaseYear: 2009,
    rating: 7.9,
    genres: ['Action', 'Adventure', 'Sci-Fi'],
    language: 'English',
    director: 'James Cameron',
    cast: ['Sam Worthington', 'Zoe Saldana', 'Sigourney Weaver'],
    runtime: 162,
    posterUrl: 'https://via.placeholder.com/300x450?text=Avatar',
    releaseDate: '2009-12-18',
    views: 19000000
  }
]

export const mockMovieService = {
  async getTrendingMovies(limit = 20) {
    return mockMovies
      .sort((a, b) => b.views - a.views)
      .slice(0, limit)
  },

  async getTopRatedMovies(limit = 20) {
    return mockMovies
      .sort((a, b) => b.rating - a.rating)
      .slice(0, limit)
  },

  async searchMovies(filters) {
    let results = [...mockMovies]

    if (filters.q) {
      const query = filters.q.toLowerCase()
      results = results.filter(m =>
        m.title.toLowerCase().includes(query) ||
        m.description.toLowerCase().includes(query) ||
        m.director.toLowerCase().includes(query) ||
        m.cast.some(c => c.toLowerCase().includes(query))
      )
    }

    if (filters.genre) {
      results = results.filter(m =>
        m.genres.includes(filters.genre)
      )
    }

    if (filters.language) {
      results = results.filter(m =>
        m.language.toLowerCase().includes(filters.language.toLowerCase())
      )
    }

    if (filters.year) {
      results = results.filter(m =>
        m.releaseYear === parseInt(filters.year)
      )
    }

    if (filters.rating) {
      results = results.filter(m =>
        m.rating >= parseFloat(filters.rating)
      )
    }

    return results.slice(0, 50)
  },

  async getMovieById(id) {
    return mockMovies.find(m => m._id === id)
  },

  async getAllMovies() {
    return mockMovies
  }
}

export default mockMovieService
