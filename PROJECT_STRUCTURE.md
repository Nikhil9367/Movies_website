# Project Structure Overview

```
MovieMind/
│
├── 📄 README.md                    # Main project documentation
├── 📄 INSTALLATION.md              # Setup and installation guide
├── 📄 API_DOCUMENTATION.md         # Complete API reference
├── 📄 DEPLOYMENT.md                # Deployment instructions
├── 📄 DEVELOPMENT.md               # Development guidelines
├── 📄 .gitignore                   # Git ignore file
│
├── 🗂️ frontend/                    # React + Vite Frontend
│   ├── 📄 package.json             # Dependencies
│   ├── 📄 vite.config.js           # Vite configuration
│   ├── 📄 tailwind.config.js       # Tailwind CSS config
│   ├── 📄 postcss.config.js        # PostCSS config
│   ├── 📄 index.html               # HTML template
│   ├── 📄 .env.example             # Environment template
│   ├── 📄 .gitignore               # Git ignore
│   ├── 📄 README.md                # Frontend docs
│   │
│   └── 📂 src/
│       ├── 📄 main.jsx             # React entry point
│       ├── 📄 App.jsx              # Root component
│       │
│       ├── 📂 components/          # Reusable components
│       │   ├── 📄 Navbar.jsx
│       │   ├── 📄 MovieCard.jsx
│       │   ├── 📄 MovieSection.jsx
│       │   ├── 📄 HeroBanner.jsx
│       │   └── 📄 ProtectedRoute.jsx
│       │
│       ├── 📂 pages/               # Page components
│       │   ├── 📄 HomePage.jsx
│       │   ├── 📄 SignInPage.jsx
│       │   ├── 📄 SignUpPage.jsx
│       │   ├── 📄 MovieDetailPage.jsx
│       │   ├── 📄 SearchPage.jsx
│       │   ├── 📄 WatchlistPage.jsx
│       │   ├── 📄 ProfilePage.jsx
│       │   └── 📄 DashboardPage.jsx
│       │
│       ├── 📂 context/             # State management
│       │   ├── 📄 AuthContext.jsx
│       │   └── 📄 MovieContext.jsx
│       │
│       ├── 📂 services/            # API services
│       │   └── 📄 api.js
│       │
│       ├── 📂 styles/              # Global styles
│       │   └── 📄 index.css
│       │
│       └── 📂 utils/               # Utility functions
│           ├── 📄 router.js
│           └── 📄 themes.js
│
├── 🗂️ backend/                     # Node.js + Express Backend
│   ├── 📄 package.json             # Dependencies
│   ├── 📄 .env.example             # Environment template
│   ├── 📄 .gitignore               # Git ignore
│   ├── 📄 README.md                # Backend docs
│   │
│   └── 📂 src/
│       ├── 📄 server.js            # Express app
│       │
│       ├── 📂 models/              # MongoDB schemas
│       │   ├── 📄 User.js
│       │   ├── 📄 Movie.js
│       │   ├── 📄 Watchlist.js
│       │   ├── 📄 Rating.js
│       │   ├── 📄 Review.js
│       │   └── 📄 Recommendation.js
│       │
│       ├── 📂 controllers/         # Route handlers
│       │   ├── 📄 authController.js
│       │   ├── 📄 movieController.js
│       │   ├── 📄 watchlistController.js
│       │   ├── 📄 ratingController.js
│       │   └── 📄 recommendationController.js
│       │
│       ├── 📂 routes/              # API routes
│       │   ├── 📄 authRoutes.js
│       │   ├── 📄 movieRoutes.js
│       │   ├── 📄 watchlistRoutes.js
│       │   ├── 📄 ratingRoutes.js
│       │   └── 📄 recommendationRoutes.js
│       │
│       ├── 📂 middleware/          # Express middleware
│       │   ├── 📄 auth.js          # JWT verification
│       │   └── 📄 errorHandler.js  # Error handling
│       │
│       ├── 📂 config/              # Configuration
│       │   └── 📄 database.js      # MongoDB connection
│       │
│       └── 📂 utils/               # Utility functions
│           └── 📄 jwt.js           # JWT helpers
│
└── 🗂️ ai-service/                  # Python Flask AI Service
    ├── 📄 requirements.txt         # Python dependencies
    ├── 📄 app.py                   # Flask application
    ├── 📄 .env.example             # Environment template
    ├── 📄 .gitignore               # Git ignore
    ├── 📄 README.md                # AI Service docs
    │
    ├── 📂 models/                  # ML models
    │   ├── 📄 collaborative_filtering.py
    │   ├── 📄 content_based.py
    │   └── 📄 hybrid.py
    │
    ├── 📂 routes/                  # API routes
    │   └── 📄 ai_routes.py
    │
    ├── 📂 data/                    # Data and datasets
    │   ├── 📄 sample_data.py
    │   ├── 📄 sample_movies.csv    # Generated
    │   └── 📄 sample_ratings.csv   # Generated
    │
    └── 📂 utils/                   # Utilities
        └── 📄 helpers.py           # Helper functions
```

## File Descriptions

### Frontend (React + Vite)
- **Components:** Reusable UI components (Navbar, MovieCard, etc.)
- **Pages:** Full-page components (Home, Search, Detail, etc.)
- **Context:** Global state management (Auth, Movies)
- **Services:** API communication with backend
- **Styles:** Tailwind CSS configuration and global styles

### Backend (Node.js + Express)
- **Models:** MongoDB data schemas and validations
- **Controllers:** Business logic for each route
- **Routes:** API endpoint definitions
- **Middleware:** Authentication, error handling, logging
- **Config:** Database and external service connections
- **Utils:** Helper functions (JWT, validation, etc.)

### AI Service (Python Flask)
- **Models:** Machine learning algorithms (CF, CB, Hybrid)
- **Routes:** API endpoints for recommendations
- **Data:** Sample datasets for training and testing
- **Utils:** Helper functions for ML operations

## Key Features in Each File

### Frontend Key Components
- `Navbar.jsx` - Navigation and search
- `MovieCard.jsx` - Movie display cards
- `HomePage.jsx` - Landing page with hero
- `DashboardPage.jsx` - AI recommendations & analytics

### Backend Key Files
- `authController.js` - Sign up/login logic
- `movieController.js` - Movie CRUD operations
- `recommendationController.js` - Recommendation logic
- `auth.js` - JWT middleware
- `database.js` - MongoDB connection

### AI Service Key Files
- `collaborative_filtering.py` - User-based recommendations
- `content_based.py` - Movie similarity recommendations
- `hybrid.py` - Combined recommendations
- `ai_routes.py` - Flask endpoints

## Technologies by Directory

| Directory | Technologies |
|-----------|--------------|
| frontend | React, Vite, Tailwind CSS, Axios, React Router |
| backend | Node.js, Express, MongoDB, Mongoose, JWT |
| ai-service | Python, Flask, scikit-learn, pandas, numpy |

## Dependencies Breakdown

### Frontend (key packages)
- react & react-dom - UI framework
- react-router-dom - Routing
- axios - HTTP client
- tailwindcss - Styling
- framer-motion - Animations
- chart.js - Charts
- lucide-react - Icons

### Backend (key packages)
- express - Web framework
- mongoose - MongoDB ODM
- jsonwebtoken - JWT auth
- bcryptjs - Password hashing
- cors - Cross-origin support
- dotenv - Environment config

### AI Service (key packages)
- flask - Web framework
- scikit-learn - ML algorithms
- pandas - Data manipulation
- numpy - Numerical computing
- flask-cors - Cross-origin support

## Getting Started Quick Reference

1. **Setup**: Follow INSTALLATION.md
2. **Develop**: Read DEVELOPMENT.md
3. **Deploy**: Follow DEPLOYMENT.md
4. **API Reference**: See API_DOCUMENTATION.md

---

**This structure ensures clean separation of concerns and scalability! 🏗️**
