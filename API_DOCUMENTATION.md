# MovieMind - API Documentation

Complete API reference for MovieMind microservices.

## Base URLs

- **Backend API:** `http://localhost:5000/api`
- **AI Service:** `http://localhost:5001/api`

## Authentication

All protected endpoints require JWT token in Authorization header:

```
Authorization: Bearer <token>
```

## Response Format

### Success Response
```json
{
  "message": "Operation successful",
  "data": { /* response data */ }
}
```

### Error Response
```json
{
  "message": "Error description",
  "error": "error_code"
}
```

---

## AUTH ENDPOINTS

### Sign Up
**POST** `/auth/signup`

Register new user account.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Response (201):**
```json
{
  "message": "User created successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### Sign In
**POST** `/auth/signin`

Authenticate user.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Response (200):**
```json
{
  "message": "Sign in successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### Verify Token
**GET** `/auth/verify`

Verify JWT token validity. **Protected**

**Response (200):**
```json
{
  "message": "Token verified",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe"
  }
}
```

---

## MOVIES ENDPOINTS

### Get Trending Movies
**GET** `/movies/trending`

Fetch trending movies. **Protected**

**Query Parameters:**
- `limit` (optional): Number of movies (default: 20)

**Response (200):**
```json
{
  "message": "Trending movies fetched",
  "movies": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "title": "Inception",
      "rating": 8.8,
      "releaseYear": 2010,
      "genres": ["Sci-Fi", "Action"],
      "posterUrl": "https://..."
    }
  ]
}
```

### Get Top Rated Movies
**GET** `/movies/top-rated`

Fetch top-rated movies. **Protected**

**Response (200):**
```json
{
  "message": "Top rated movies fetched",
  "movies": [/* array of movies */]
}
```

### Search Movies
**GET** `/movies/search`

Search movies with filters. **Protected**

**Query Parameters:**
- `q` (required): Search query
- `genre` (optional): Genre filter
- `year` (optional): Release year
- `rating` (optional): Minimum rating (1-10)
- `language` (optional): Language code

**Example:** `/movies/search?q=inception&genre=Sci-Fi&year=2010`

**Response (200):**
```json
{
  "message": "Movies searched",
  "count": 5,
  "movies": [/* array of movies */]
}
```

### Get Movie Details
**GET** `/movies/:id`

Fetch complete movie information. **Protected**

**Response (200):**
```json
{
  "message": "Movie details fetched",
  "movie": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Inception",
    "overview": "A skilled thief...",
    "rating": 8.8,
    "releaseYear": 2010,
    "duration": 148,
    "genres": ["Sci-Fi", "Action", "Thriller"],
    "director": "Christopher Nolan",
    "cast": ["Leonardo DiCaprio", "Marion Cotillard"],
    "posterUrl": "https://...",
    "backdropUrl": "https://...",
    "trailerUrl": "https://...",
    "reviews": [
      {
        "userId": "507f1f77bcf86cd799439011",
        "rating": 9,
        "comment": "Amazing film!",
        "date": "2024-05-11"
      }
    ],
    "similar": ["507f1f77bcf86cd799439012", "507f1f77bcf86cd799439013"]
  }
}
```

---

## WATCHLIST ENDPOINTS

### Add to Watchlist
**POST** `/watchlist/add`

Add movie to watchlist. **Protected**

**Request Body:**
```json
{
  "movieId": "507f1f77bcf86cd799439011"
}
```

**Response (201):**
```json
{
  "message": "Added to watchlist",
  "watchlist": {
    "_id": "507f1f77bcf86cd799439020",
    "userId": "507f1f77bcf86cd799439010",
    "movieId": "507f1f77bcf86cd799439011",
    "status": "want-to-watch",
    "addedAt": "2024-05-11T10:00:00Z"
  }
}
```

### Remove from Watchlist
**DELETE** `/watchlist/:movieId`

Remove movie from watchlist. **Protected**

**Response (200):**
```json
{
  "message": "Removed from watchlist"
}
```

### Get Watchlist
**GET** `/watchlist`

Fetch user's watchlist. **Protected**

**Query Parameters:**
- `status` (optional): Filter by status (want-to-watch, watching, watched)

**Response (200):**
```json
{
  "message": "Watchlist fetched",
  "watchlist": [
    {
      "_id": "507f1f77bcf86cd799439020",
      "userId": "507f1f77bcf86cd799439010",
      "movieId": {
        "_id": "507f1f77bcf86cd799439011",
        "title": "Inception",
        "posterUrl": "https://...",
        "rating": 8.8
      },
      "status": "want-to-watch",
      "addedAt": "2024-05-11T10:00:00Z"
    }
  ]
}
```

### Update Watchlist Status
**PATCH** `/watchlist/:movieId`

Update movie status in watchlist. **Protected**

**Request Body:**
```json
{
  "status": "watched"
}
```

**Status Options:** `want-to-watch`, `watching`, `watched`

**Response (200):**
```json
{
  "message": "Watchlist status updated",
  "watchlist": {
    "_id": "507f1f77bcf86cd799439020",
    "status": "watched"
  }
}
```

---

## RATINGS ENDPOINTS

### Rate Movie
**POST** `/ratings/rate`

Submit movie rating. **Protected**

**Request Body:**
```json
{
  "movieId": "507f1f77bcf86cd799439011",
  "rating": 8
}
```

**Rating Range:** 1-10

**Response (200):**
```json
{
  "message": "Movie rated successfully",
  "rating": {
    "_id": "507f1f77bcf86cd799439030",
    "userId": "507f1f77bcf86cd799439010",
    "movieId": "507f1f77bcf86cd799439011",
    "rating": 8,
    "date": "2024-05-11T10:00:00Z"
  }
}
```

### Get User Ratings
**GET** `/ratings/user`

Fetch user's movie ratings. **Protected**

**Response (200):**
```json
{
  "message": "User ratings fetched",
  "ratings": [
    {
      "_id": "507f1f77bcf86cd799439030",
      "userId": "507f1f77bcf86cd799439010",
      "movieId": {
        "_id": "507f1f77bcf86cd799439011",
        "title": "Inception",
        "posterUrl": "https://..."
      },
      "rating": 8,
      "date": "2024-05-11T10:00:00Z"
    }
  ]
}
```

### Get Movie Ratings
**GET** `/ratings/movie/:movieId`

Fetch all ratings for a movie. **Protected**

**Response (200):**
```json
{
  "message": "Movie ratings fetched",
  "averageRating": 8.5,
  "count": 142,
  "ratings": [
    {
      "_id": "507f1f77bcf86cd799439030",
      "userId": {
        "_id": "507f1f77bcf86cd799439010",
        "name": "John Doe"
      },
      "rating": 8,
      "date": "2024-05-11T10:00:00Z"
    }
  ]
}
```

---

## RECOMMENDATIONS ENDPOINTS

### Get AI Recommendations
**GET** `/recommendations/:userId`

Get personalized AI recommendations. **Protected**

**Query Parameters:**
- `n` (optional): Number of recommendations (default: 10)
- `type` (optional): Recommendation type (hybrid, collab, content)

**Response (200):**
```json
{
  "message": "AI recommendations fetched",
  "recommendations": [
    {
      "movieId": "507f1f77bcf86cd799439012",
      "score": 0.92,
      "type": "hybrid",
      "reason": "Based on your watch history and preferences"
    }
  ]
}
```

### Save Recommendation Feedback
**POST** `/recommendations/feedback`

Submit feedback on recommendations. **Protected**

**Request Body:**
```json
{
  "userId": "507f1f77bcf86cd799439010",
  "movieId": "507f1f77bcf86cd799439012",
  "useful": true
}
```

**Response (200):**
```json
{
  "message": "Feedback saved"
}
```

---

## AI SERVICE ENDPOINTS

### Get Similar Movies
**GET** `/api/similar-movies/:movieId`

Get movies similar to a given movie.

**Query Parameters:**
- `n` (optional): Number of recommendations (default: 10)

**Response (200):**
```json
{
  "status": "success",
  "movieId": "507f1f77bcf86cd799439011",
  "similarMovies": [
    "507f1f77bcf86cd799439012",
    "507f1f77bcf86cd799439013"
  ],
  "count": 2
}
```

### Update User Data
**POST** `/api/update-user/:userId`

Update user watch history for AI training.

**Request Body:**
```json
{
  "watched": ["movie1", "movie2", "movie3"],
  "ratings": {
    "movie1": 9,
    "movie2": 7,
    "movie3": 8
  }
}
```

**Response (200):**
```json
{
  "status": "success",
  "message": "User data updated"
}
```

### Train Models
**POST** `/api/train`

Train recommendation models with new data.

**Request Body:**
```json
{
  "movies": [/* movie data */],
  "ratings": [/* ratings data */]
}
```

**Response (200):**
```json
{
  "status": "success",
  "message": "Models trained successfully"
}
```

### Service Statistics
**GET** `/api/stats`

Get AI service statistics.

**Response (200):**
```json
{
  "status": "success",
  "stats": {
    "totalUsers": 150,
    "modelsLoaded": {
      "collaborative": true,
      "contentBased": true
    }
  }
}
```

---

## ERROR CODES

| Code | Message | Solution |
|------|---------|----------|
| 400 | Bad Request | Check request parameters |
| 401 | Unauthorized | Provide valid JWT token |
| 403 | Forbidden | Access denied |
| 404 | Not Found | Resource doesn't exist |
| 409 | Conflict | Duplicate entry |
| 500 | Server Error | Contact support |

---

## Rate Limiting

- **Default:** 100 requests per minute per IP
- **Authentication:** 50 requests per minute per user

## Pagination

For endpoints returning large datasets:

**Query Parameters:**
- `page` (default: 1)
- `limit` (default: 20, max: 100)

**Response:**
```json
{
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 500
  }
}
```

---

## Webhooks (Future)

Planned webhook support:
- `movie.added` - New movie added
- `user.recommendation` - Recommendation generated
- `movie.reviewed` - New review submitted

---

**Last Updated:** May 2024
