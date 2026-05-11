# MovieMind - AI-Powered Movie Recommendation Platform

A full-stack application that uses machine learning and AI to provide personalized movie recommendations. Built with React, Node.js, Express, MongoDB, and Python Flask.

## 🎯 Overview

MovieMind is a modern streaming recommendation platform that leverages multiple AI algorithms to suggest movies tailored to individual user preferences. The platform combines collaborative filtering, content-based filtering, and hybrid recommendation approaches to deliver accurate and diverse movie suggestions.

## ✨ Key Features

### 🔐 Authentication & User Management
- User registration and login with JWT authentication
- Secure password hashing using bcryptjs
- Protected routes and user profiles
- Personal recommendation preferences

### 🎬 Movie Discovery
- Browse trending, top-rated, and popular movies
- Advanced search and filtering by genre, year, rating, language
- Detailed movie pages with cast, trailers, and reviews
- Similar movie recommendations
- Rich movie metadata from TMDB API

### 🤖 AI Recommendations
- **Collaborative Filtering** - Finds users with similar taste
- **Content-Based Filtering** - Analyzes movie features and genres
- **Hybrid Approach** - Combines both algorithms for best results
- Personalized recommendation dashboard
- Real-time recommendation updates

### 💾 User Features
- Watchlist management (want to watch, watching, watched)
- Movie ratings and reviews
- Watch history tracking
- Favorite genres analytics
- User preference learning

### 📊 Dashboard
- Personalized recommendations feed
- Watch history and statistics
- Favorite genres breakdown
- Recommendation accuracy metrics
- Viewing trends analysis
- Performance charts

### 🎨 UI/UX
- Netflix-inspired dark theme
- Glassmorphism design elements
- Smooth animations and transitions
- Fully responsive (mobile, tablet, desktop)
- Loading skeletons and error handling
- Intuitive navigation

## 🏗️ Architecture

```
MovieMind/
├── frontend/                 # React + Vite
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Page components
│   │   ├── context/         # State management (Auth, Movies)
│   │   ├── services/        # API calls
│   │   └── styles/          # Tailwind CSS
│   └── package.json
│
├── backend/                  # Node.js + Express
│   ├── src/
│   │   ├── models/          # MongoDB schemas
│   │   ├── controllers/     # Route logic
│   │   ├── routes/          # API endpoints
│   │   ├── middleware/      # Auth, error handling
│   │   ├── config/          # Database config
│   │   └── utils/           # JWT, helpers
│   └── package.json
│
└── ai-service/              # Python Flask
    ├── models/              # ML algorithms
    │   ├── collaborative_filtering.py
    │   ├── content_based.py
    │   └── hybrid.py
    ├── routes/              # API routes
    ├── data/                # Sample data
    ├── app.py               # Main Flask app
    └── requirements.txt
```

## 🚀 Getting Started

### Prerequisites
- Node.js v16+ 
- Python 3.8+
- MongoDB (local or Atlas)
- TMDB API key (free from https://www.themoviedb.org/settings/api)

### Quick Start

#### 1. Clone & Setup Project
```bash
cd MovieMind
```

#### 2. Setup Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
npm run dev
```

Backend runs on: `http://localhost:5000`

#### 3. Setup AI Service

```bash
cd ai-service
python -m venv venv

# Windows
venv\Scripts\activate
# macOS/Linux
source venv/bin/activate

pip install -r requirements.txt
cp .env.example .env
python app.py
```

AI Service runs on: `http://localhost:5001`

#### 4. Setup Frontend

```bash
cd frontend
npm install
cp .env.example .env
# Edit .env with your API endpoints
npm run dev
```

Frontend runs on: `http://localhost:5173`

## 📚 API Documentation

### Authentication Endpoints
```
POST   /api/auth/signup              - Create new account
POST   /api/auth/signin              - Login user
GET    /api/auth/verify              - Verify JWT token
```

### Movie Endpoints
```
GET    /api/movies/trending          - Get trending movies
GET    /api/movies/top-rated         - Get top-rated movies
GET    /api/movies/search?q=title    - Search movies
GET    /api/movies/:id               - Get movie details
POST   /api/movies/add               - Add new movie (admin)
```

### Recommendation Endpoints
```
GET    /api/recommendations/:userId  - Get AI recommendations
POST   /api/recommendations/feedback - Save recommendation feedback
```

### Watchlist Endpoints
```
POST   /api/watchlist/add            - Add to watchlist
DELETE /api/watchlist/:movieId       - Remove from watchlist
GET    /api/watchlist                - Get user watchlist
PATCH  /api/watchlist/:movieId       - Update status
```

### Rating Endpoints
```
POST   /api/ratings/rate             - Rate a movie
GET    /api/ratings/user             - Get user's ratings
GET    /api/ratings/movie/:movieId   - Get movie ratings
```

### AI Service Endpoints
```
GET    /api/recommend/:userId        - Get recommendations
GET    /api/similar-movies/:movieId  - Get similar movies
POST   /api/update-user/:userId      - Update user profile
POST   /api/train                    - Train models
```

## 🤖 Recommendation Algorithms

### 1. Collaborative Filtering
Analyzes user-movie interactions to find similar users. If users A and B have rated movies similarly, the system recommends movies B liked to user A.

**Advantages:**
- Discovers movies outside user's known preferences
- Scales well with large user base

**Algorithm:**
- Build user-movie rating matrix
- Calculate user similarity using cosine similarity
- Find similar users
- Recommend highly-rated movies from similar users

### 2. Content-Based Filtering
Analyzes movie features (genres, overview, cast, director) to find similar movies.

**Advantages:**
- No cold-start problem for new movies
- Transparent recommendations

**Algorithm:**
- Extract movie features using TF-IDF
- Calculate feature similarity using cosine similarity
- Find movies with high feature similarity to user's rated movies
- Score recommendations based on similarity

### 3. Hybrid Approach
Combines both algorithms with weighted scoring (60% collaborative, 40% content-based).

**Advantages:**
- Best of both worlds
- More accurate and diverse recommendations
- Better handles edge cases

## 🗄️ Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  favoriteGenres: [String],
  watchHistory: [{
    movieId: ObjectId,
    watchedAt: Date
  }],
  ratings: [{
    movieId: ObjectId,
    rating: Number,
    date: Date
  }],
  createdAt: Date,
  updatedAt: Date
}
```

### Movies Collection
```javascript
{
  _id: ObjectId,
  title: String,
  overview: String,
  posterUrl: String,
  backdropUrl: String,
  rating: Number,
  releaseYear: Number,
  duration: Number,
  genres: [String],
  director: String,
  language: String,
  cast: [String],
  reviews: [{
    userId: ObjectId,
    rating: Number,
    comment: String,
    date: Date
  }],
  similar: [ObjectId],
  tmdbId: Number
}
```

### Watchlist Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  movieId: ObjectId (ref: Movie),
  status: String (want-to-watch, watching, watched),
  addedAt: Date
}
```

### Ratings Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  movieId: ObjectId (ref: Movie),
  rating: Number (1-10),
  date: Date
}
```

### Recommendations Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  movieId: ObjectId (ref: Movie),
  score: Number,
  type: String (content-based, collaborative, hybrid),
  reason: String,
  createdAt: Date
}
```

## 🎨 UI/UX Features

### Design System
- **Color Palette:**
  - Primary: `#111827` (Dark gray)
  - Secondary: `#1F2937` (Medium dark)
  - Accent: `#EF4444` (Red)
  - Text: `#F3F4F6` (Light gray)

- **Components:**
  - Glassmorphism cards with backdrop blur
  - Smooth animations with Framer Motion
  - Loading skeletons
  - Responsive grid layouts

### Pages
1. **Home** - Hero banner, trending, top-rated, recommendations
2. **Search** - Advanced search with filters
3. **Movie Detail** - Full movie info, cast, trailer, reviews
4. **Dashboard** - Personalized recommendations, analytics
5. **Watchlist** - Saved movies with status tracking
6. **Profile** - User settings and preferences

## 📦 Tech Stack

### Frontend
- React 18
- Vite (build tool)
- Tailwind CSS
- Axios (HTTP client)
- React Router (navigation)
- Framer Motion (animations)
- Chart.js (charts)
- Lucide React (icons)

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT (authentication)
- bcryptjs (password hashing)
- CORS (cross-origin)
- Dotenv (config)

### AI Service
- Python 3.8+
- Flask (web framework)
- scikit-learn (ML algorithms)
- pandas & numpy (data processing)
- scipy (scientific computing)

## 🔒 Security Features

- JWT token-based authentication
- Password hashing with bcryptjs (10 salt rounds)
- Protected routes with auth middleware
- CORS configuration
- Input validation
- Error handling
- Environment variable protection

## 📝 Environment Variables

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
VITE_AI_SERVICE_URL=http://localhost:5001
VITE_TMDB_API_KEY=your_key_here
```

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/moviemind
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
TMDB_API_KEY=your_key_here
AI_SERVICE_URL=http://localhost:5001
```

### AI Service (.env)
```
AI_SERVICE_PORT=5001
FLASK_ENV=development
BACKEND_API_URL=http://localhost:5000/api
```

## 🚀 Deployment

### Frontend (Vercel)
```bash
npm run build
# Deploy 'dist' folder to Vercel
```

### Backend (Heroku/Railway)
```bash
npm start
# Deploy with Procfile or configure hosting
```

### AI Service (Heroku/Railway)
```bash
gunicorn app:app
# Deploy with Procfile
```

## 📊 Performance Optimization

- Image optimization with lazy loading
- API response caching
- Database indexing on frequently queried fields
- Efficient recommendation algorithm caching
- Pagination for large datasets
- Minification and bundling with Vite

## 🐛 Error Handling

- Try-catch blocks in all async operations
- Comprehensive error messages
- Graceful fallbacks
- Loading states and error boundaries
- Database connection retry logic

## 📖 Learning Resources

- Collaborative Filtering: https://en.wikipedia.org/wiki/Collaborative_filtering
- Content-Based Recommendation: https://en.wikipedia.org/wiki/Content-based_filtering
- Cosine Similarity: https://en.wikipedia.org/wiki/Cosine_similarity
- TF-IDF: https://en.wikipedia.org/wiki/Tf%E2%80%93idf

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 💡 Future Enhancements

- [ ] Voice search functionality
- [ ] AI chatbot for movie suggestions
- [ ] Mood-based recommendations
- [ ] Real-time notifications
- [ ] Admin dashboard
- [ ] Social features (sharing, following)
- [ ] Mobile app (React Native)
- [ ] Advanced analytics
- [ ] A/B testing framework
- [ ] Multi-language support

## 📞 Support

For support or questions:
- Open an issue on GitHub
- Email: support@moviemind.dev

## 🎉 Acknowledgments

- TMDB for movie data API
- scikit-learn for ML algorithms
- React and Vue communities
- Open-source contributors

---

**Made with ❤️ for movie lovers and AI enthusiasts**
