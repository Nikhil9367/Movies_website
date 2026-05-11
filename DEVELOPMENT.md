# MovieMind - Development Guide

Guide for developing and extending MovieMind.

## Development Environment Setup

### 1. Install Development Tools

```bash
# Node.js development tools
npm install -g nodemon        # Auto-restart on file changes
npm install -g eslint         # Code linting
npm install -g prettier       # Code formatting

# Python tools
pip install black            # Python formatter
pip install pylint           # Python linter
pip install pytest           # Python testing
```

### 2. VS Code Extensions (Recommended)

- **ES7+ React/Redux/React-Native snippets**
- **Tailwind CSS IntelliSense**
- **Pylance** (Python)
- **MongoDB for VS Code**
- **REST Client** (test APIs)
- **Prettier** (formatter)
- **ESLint** (linter)

### 3. Git Setup

```bash
git config --global user.name "Your Name"
git config --global user.email "your@email.com"
git config --global core.editor "code"  # Set VS Code as default editor
```

---

## Project Structure Best Practices

### Frontend Structure
```
frontend/src/
├── components/
│   ├── Common/              # Reusable components
│   │   ├── Navbar.jsx
│   │   ├── MovieCard.jsx
│   │   └── LoadingSpinner.jsx
│   └── Layout/              # Layout components
│       ├── Header.jsx
│       └── Sidebar.jsx
├── pages/                   # Full page components
│   ├── HomePage.jsx
│   ├── SearchPage.jsx
│   └── ProfilePage.jsx
├── context/                 # State management
│   ├── AuthContext.jsx
│   └── MovieContext.jsx
├── services/                # API calls
│   ├── api.js
│   └── tmdbService.js
├── utils/                   # Utility functions
│   ├── constants.js
│   ├── validators.js
│   └── formatters.js
└── styles/                  # Global styles
    ├── index.css
    └── tailwind.config.js
```

### Backend Structure
```
backend/src/
├── controllers/             # Business logic
│   ├── authController.js
│   ├── movieController.js
│   └── recommendationController.js
├── models/                  # Database schemas
│   ├── User.js
│   ├── Movie.js
│   └── Rating.js
├── routes/                  # API endpoints
│   ├── authRoutes.js
│   ├── movieRoutes.js
│   └── recommendationRoutes.js
├── middleware/              # Express middleware
│   ├── auth.js
│   └── errorHandler.js
├── config/                  # Configuration
│   └── database.js
├── utils/                   # Utilities
│   └── jwt.js
└── server.js                # Entry point
```

---

## Coding Standards

### JavaScript/React

#### Naming Conventions
```javascript
// Components (PascalCase)
const MovieCard = () => {}

// Functions (camelCase)
const fetchMovies = () => {}

// Constants (UPPER_SNAKE_CASE)
const API_BASE_URL = 'http://localhost:5000'

// Private methods (underscore prefix)
const _formatDate = (date) => {}
```

#### Code Style
```javascript
// Use const by default, let when reassignment needed
const user = getUserData()
let count = 0

// Arrow functions preferred
const handleClick = () => {}

// Async/await over .then()
const fetchData = async () => {
  try {
    const response = await axios.get('/api/movies')
    return response.data
  } catch (error) {
    console.error('Error:', error)
  }
}

// Destructuring
const { name, email } = user
const [count, setCount] = useState(0)

// Template literals
const message = `Hello, ${user.name}!`
```

### Python/Flask

#### PEP 8 Style Guide
```python
# Imports
import os
import sys
from flask import Flask, request

# Constants
MAX_RECOMMENDATIONS = 10

# Functions (snake_case)
def get_recommendations(user_id):
    pass

# Classes (PascalCase)
class CollaborativeFilteringEngine:
    def __init__(self):
        pass
```

#### Code Quality
```python
# Use type hints
def recommend(user_id: str, n: int = 10) -> list:
    pass

# Docstrings
def train_model(data: pd.DataFrame) -> bool:
    """
    Train the recommendation model.
    
    Args:
        data: Training data
        
    Returns:
        bool: Training success status
    """
    pass

# Exception handling
try:
    model = train_model(data)
except Exception as e:
    logger.error(f"Training failed: {e}")
```

---

## Git Workflow

### Branch Naming
```
feature/add-recommendations    # New features
bugfix/fix-auth-issue          # Bug fixes
hotfix/production-error        # Production fixes
docs/update-readme             # Documentation
```

### Commit Messages
```
# Good commits
git commit -m "feat: Add collaborative filtering recommendation"
git commit -m "fix: Handle null user data in profile page"
git commit -m "docs: Update API documentation"
git commit -m "style: Format code with prettier"
git commit -m "test: Add unit tests for auth controller"

# Emoji conventions (optional but fun)
🎨 style
✅ test
📝 docs
🐛 bugfix
✨ feature
🚀 deploy
♻️ refactor
```

### Pull Request Process

1. **Create feature branch:**
```bash
git checkout -b feature/your-feature
```

2. **Make changes and commit:**
```bash
git add .
git commit -m "descriptive message"
```

3. **Push and create PR:**
```bash
git push origin feature/your-feature
```

4. **PR Template:**
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change

## Testing Done
- [ ] Unit tests
- [ ] Integration tests
- [ ] Manual testing

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex logic
- [ ] Documentation updated
```

---

## Testing

### Frontend Tests (Jest + React Testing Library)

```javascript
// example.test.jsx
import { render, screen, fireEvent } from '@testing-library/react'
import MovieCard from '../MovieCard'

describe('MovieCard', () => {
  it('renders movie title', () => {
    const movie = { _id: '1', title: 'Inception', rating: 8.8 }
    render(<MovieCard movie={movie} />)
    expect(screen.getByText('Inception')).toBeInTheDocument()
  })

  it('handles click event', () => {
    const handleClick = jest.fn()
    render(<MovieCard movie={movie} onClick={handleClick} />)
    fireEvent.click(screen.getByRole('button'))
    expect(handleClick).toHaveBeenCalled()
  })
})
```

Run tests:
```bash
npm test
```

### Backend Tests (Jest/Mocha)

```javascript
// authController.test.js
const request = require('supertest')
const app = require('../server')

describe('Auth Endpoints', () => {
  it('should signup user', async () => {
    const response = await request(app)
      .post('/api/auth/signup')
      .send({
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123'
      })

    expect(response.status).toBe(201)
    expect(response.body).toHaveProperty('token')
  })
})
```

Run tests:
```bash
npm test
```

### Python Tests (pytest)

```python
# test_recommendations.py
import pytest
from models.collaborative_filtering import CollaborativeFilteringEngine

def test_recommendation_engine():
    engine = CollaborativeFilteringEngine()
    recommendations = engine.recommend('user1', 10)
    assert len(recommendations) <= 10
    assert all(isinstance(r, str) for r in recommendations)
```

Run tests:
```bash
pytest
pytest -v              # Verbose
pytest --cov          # Coverage report
```

---

## Debugging

### Frontend Debugging

```javascript
// 1. Console logs
console.log('Value:', value)
console.table(data)

// 2. Debugger breakpoint
debugger

// 3. React DevTools
// Install extension: https://react-devtools-tutorial.vercel.app/

// 4. Redux DevTools (if using Redux)
window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__
```

### Backend Debugging

```javascript
// VSCode debug configuration (.vscode/launch.json)
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Launch Program",
      "program": "${workspaceFolder}/backend/src/server.js",
      "restart": true,
      "runtimeArgs": ["--nolazy"]
    }
  ]
}
```

### Python Debugging

```python
# Using pdb
import pdb
pdb.set_trace()  # Breakpoint

# VS Code Python debugging
# Click on line number to add breakpoint
# Press F5 to start debugging
```

---

## Performance Optimization

### React Performance

```javascript
// 1. Memoization
import { memo } from 'react'
const MovieCard = memo(({ movie }) => {
  return <div>{movie.title}</div>
})

// 2. useCallback
const handleSearch = useCallback(() => {
  fetchMovies(query)
}, [query])

// 3. useMemo
const sortedMovies = useMemo(() => {
  return movies.sort((a, b) => b.rating - a.rating)
}, [movies])

// 4. Code splitting
const SearchPage = lazy(() => import('./SearchPage'))
<Suspense fallback={<Loading />}>
  <SearchPage />
</Suspense>
```

### Backend Performance

```javascript
// 1. Database indexing
userSchema.index({ email: 1 })
movieSchema.index({ title: 'text', genres: 1 })

// 2. Pagination
app.get('/movies', (req, res) => {
  const page = req.query.page || 1
  const limit = req.query.limit || 20
  const skip = (page - 1) * limit
  Movie.find().skip(skip).limit(limit)
})

// 3. Caching
const cacheMiddleware = (req, res, next) => {
  const key = req.originalUrl
  if (cache.has(key)) {
    return res.json(cache.get(key))
  }
  next()
}
```

### Python Performance

```python
# 1. Use vectorized operations
import numpy as np
scores = np.dot(user_vector, movie_vectors)  # Fast

# 2. Caching
from functools import lru_cache
@lru_cache(maxsize=128)
def calculate_similarity(movie_id):
    return get_similar_movies(movie_id)

# 3. Model caching
import joblib
joblib.dump(model, 'model.pkl')
model = joblib.load('model.pkl')
```

---

## Documentation

### Code Comments

```javascript
// Good comments explain WHY, not WHAT
// Bad: increment count
count++

// Good: increment count to skip processed items
count++

// Bad: get user
const user = getUser()

// Good: get user from session with fallback to default
const user = getUser() || DEFAULT_USER
```

### JSDoc/Docstring Examples

```javascript
/**
 * Fetch movies based on search query
 * @param {string} query - Search query
 * @param {Object} options - Search options
 * @param {number} options.limit - Max results
 * @param {string} options.genre - Filter genre
 * @returns {Promise<Array>} Array of movies
 * @example
 * const movies = await searchMovies('inception', { limit: 10 })
 */
async function searchMovies(query, options = {}) {}
```

---

## Common Tasks

### Add New API Endpoint

1. **Create controller:**
```javascript
// backend/src/controllers/newController.js
export const getNewData = async (req, res, next) => {
  try {
    const data = await NewModel.find()
    res.json({ data })
  } catch (error) {
    next(error)
  }
}
```

2. **Create route:**
```javascript
// backend/src/routes/newRoutes.js
router.get('/', authMiddleware, getNewData)
```

3. **Register route:**
```javascript
// backend/src/server.js
app.use('/api/new', newRoutes)
```

### Add New React Component

1. **Create component file:**
```javascript
// frontend/src/components/NewComponent.jsx
const NewComponent = ({ prop1, prop2 }) => {
  return (
    <div className="component">
      {prop1}
    </div>
  )
}
export default NewComponent
```

2. **Use in parent:**
```javascript
import NewComponent from './NewComponent'

function App() {
  return <NewComponent prop1="value" />
}
```

### Add Database Model

1. **Create schema:**
```javascript
// backend/src/models/NewModel.js
import mongoose from 'mongoose'

const schema = new mongoose.Schema({
  name: String,
  createdAt: { type: Date, default: Date.now }
})

export default mongoose.model('NewModel', schema)
```

2. **Use in controller:**
```javascript
import NewModel from '../models/NewModel'

const data = await NewModel.find()
```

---

## Useful Commands

```bash
# Frontend
npm run dev              # Start dev server
npm run build            # Build for production
npm run lint             # Run ESLint
npm test                 # Run tests

# Backend
npm run dev              # Start with nodemon
npm start                # Start normally
npm test                 # Run tests

# AI Service
python app.py            # Start development
gunicorn app:app         # Production server
python -m pytest         # Run tests

# Git
git status              # Check status
git log --oneline       # View commits
git diff                # See changes
git reset --hard        # Discard changes
git stash              # Temporarily save changes
```

---

## Troubleshooting Development

### Port Already in Use
```bash
# Find process on port
lsof -i :5000

# Kill process
kill -9 <PID>
```

### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Database Issues
```bash
# Check MongoDB connection
mongosh

# View collections
db.getCollectionNames()

# Clear collection
db.collection.deleteMany({})
```

---

**Happy coding! 🚀**
