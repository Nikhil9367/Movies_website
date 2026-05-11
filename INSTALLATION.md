# MovieMind - Installation Guide

Complete step-by-step guide to install and run MovieMind.

## System Requirements

- **Operating System:** Windows 10+, macOS 10.15+, Ubuntu 18.04+
- **RAM:** 4GB minimum, 8GB recommended
- **Disk Space:** 2GB free space
- **Node.js:** v16.0.0 or higher
- **Python:** 3.8 or higher
- **MongoDB:** 4.4 or higher (local or MongoDB Atlas)

## Prerequisites Installation

### 1. Install Node.js

**Windows:**
- Download from https://nodejs.org/
- Run installer and follow prompts
- Verify: `node --version` and `npm --version`

**macOS:**
```bash
brew install node
```

**Linux (Ubuntu):**
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

### 2. Install Python

**Windows:**
- Download from https://python.org/
- Check "Add Python to PATH" during installation
- Verify: `python --version`

**macOS:**
```bash
brew install python@3.10
```

**Linux:**
```bash
sudo apt-get install python3 python3-pip
```

### 3. Install MongoDB

**Option A: Local MongoDB**

Windows: Download from https://www.mongodb.com/try/download/community

macOS:
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

Linux:
```bash
sudo apt-get install -y mongodb
sudo systemctl start mongodb
```

**Option B: MongoDB Atlas (Cloud)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create cluster
4. Get connection string

## Full Installation Steps

### Step 1: Download/Clone Project

```bash
# Option 1: Extract downloaded ZIP
unzip MovieMind.zip
cd MovieMind

# Option 2: Clone from Git
git clone https://github.com/yourusername/MovieMind.git
cd MovieMind
```

### Step 2: Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env with your settings
# MONGODB_URI=mongodb://localhost:27017/moviemind
# JWT_SECRET=your_secret_key_here
# TMDB_API_KEY=your_tmdb_key

# Start development server
npm run dev
```

**Backend should be running on:** http://localhost:5000

### Step 3: AI Service Setup

```bash
cd ai-service

# Create virtual environment
# Windows
python -m venv venv
venv\Scripts\activate

# macOS/Linux
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create environment file
cp .env.example .env

# Generate sample data (optional)
python data/sample_data.py

# Start service
python app.py
```

**AI Service should be running on:** http://localhost:5001

### Step 4: Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env with your API URLs
# VITE_API_URL=http://localhost:5000/api
# VITE_TMDB_API_KEY=your_tmdb_key

# Start development server
npm run dev
```

**Frontend should be running on:** http://localhost:5173

## Get TMDB API Key

1. Go to https://www.themoviedb.org/settings/api
2. Create account or login
3. Click on "Create" an API key
4. Fill form and accept terms
5. Copy API key
6. Add to `.env` files

## Verify Installation

### Test Backend
```bash
curl http://localhost:5000/health
# Should return: {"message":"Backend server is running"}
```

### Test AI Service
```bash
curl http://localhost:5001/health
# Should return: {"status":"OK","service":"AI Recommendation Engine"}
```

### Test Frontend
Open browser and go to http://localhost:5173
Should see MovieMind login page

## Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:**
- Ensure MongoDB is running
- Check connection string in `.env`
- Try MongoDB Atlas cloud connection

### Port Already in Use

**Backend port 5000 in use:**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :5000
kill -9 <PID>
```

### Python Virtual Environment Issues

```bash
# Clear and reinstall
rm -rf venv
python -m venv venv
source venv/bin/activate  # or venv\Scripts\activate on Windows
pip install -r requirements.txt
```

### Node Modules Issues

```bash
# Clear cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### CORS Errors

In `backend/src/server.js`:
```javascript
CORS({
  origin: 'http://localhost:5173', // Update if frontend port differs
  credentials: true
})
```

## Initial Data Setup

### Seed Sample Movies

1. Backend API for adding movies:
```bash
curl -X POST http://localhost:5000/api/movies/add \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Inception",
    "overview": "A skilled thief...",
    "posterUrl": "https://...",
    "rating": 8.8,
    "releaseYear": 2010,
    "genres": ["Sci-Fi", "Action"]
  }'
```

### Generate AI Model Training Data

```bash
cd ai-service
python data/sample_data.py
```

This creates sample movies and ratings in CSV files.

## Running in Production

### Backend Deployment

```bash
# Build for production
npm run build

# Use process manager
npm install -g pm2
pm2 start src/server.js --name "moviemind-backend"
pm2 save
pm2 startup
```

### Frontend Build

```bash
npm run build
# Deploy 'dist' folder to hosting (Vercel, Netlify, etc.)
```

### AI Service with Gunicorn

```bash
pip install gunicorn
gunicorn app:app --workers 4 --bind 0.0.0.0:5001
```

## Environment Variables Reference

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/moviemind
JWT_SECRET=your_secret_key_change_in_production
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
TMDB_API_KEY=your_tmdb_api_key
AI_SERVICE_URL=http://localhost:5001
FRONTEND_URL=http://localhost:5173
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
VITE_AI_SERVICE_URL=http://localhost:5001
VITE_TMDB_API_KEY=your_tmdb_key
```

### AI Service (.env)
```
AI_SERVICE_PORT=5001
FLASK_ENV=development
BACKEND_API_URL=http://localhost:5000/api
```

## Next Steps

1. **Register** - Create user account
2. **Browse** - Explore movies
3. **Rate** - Give ratings to movies
4. **Get Recommendations** - View AI suggestions
5. **Add to Watchlist** - Save for later

## Support & Issues

- Check logs for errors
- Verify all services running
- Check port availability
- Verify MongoDB connection
- Check API keys

## Additional Resources

- Backend README: `backend/README.md`
- Frontend README: `frontend/README.md`
- AI Service README: `ai-service/README.md`
- Main README: `README.md`

---

**Installation complete! Start enjoying personalized movie recommendations! 🎬🤖**
