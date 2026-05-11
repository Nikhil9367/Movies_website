# MovieMind - Backend

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file**
   ```bash
   cp .env.example .env
   ```
   Update the .env file with your configuration

4. **Start development server**
   ```bash
   npm run dev
   ```
   The server will run on `http://localhost:5000`

5. **Start production server**
   ```bash
   npm start
   ```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/signin` - User login
- `GET /api/auth/verify` - Verify token (protected)

### Movies
- `GET /api/movies/trending` - Get trending movies (protected)
- `GET /api/movies/top-rated` - Get top rated movies (protected)
- `GET /api/movies/search?q=query` - Search movies (protected)
- `GET /api/movies/:id` - Get movie details (protected)
- `POST /api/movies/add` - Add movie (protected)

### Watchlist
- `POST /api/watchlist/add` - Add to watchlist (protected)
- `DELETE /api/watchlist/:movieId` - Remove from watchlist (protected)
- `GET /api/watchlist` - Get user's watchlist (protected)
- `PATCH /api/watchlist/:movieId` - Update watchlist status (protected)

### Ratings
- `POST /api/ratings/rate` - Rate a movie (protected)
- `GET /api/ratings/user` - Get user's ratings (protected)
- `GET /api/ratings/movie/:movieId` - Get movie ratings (protected)

### Recommendations
- `GET /api/recommendations/:userId` - Get AI recommendations (protected)
- `POST /api/recommendations/feedback` - Save feedback (protected)

## Database Collections

- **users** - User profiles
- **movies** - Movie information
- **watchlists** - User watchlists
- **ratings** - Movie ratings
- **reviews** - Movie reviews
- **recommendations** - AI recommendations

## Technologies Used

- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs for password hashing
- CORS support
