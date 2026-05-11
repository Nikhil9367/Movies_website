# MovieMind - AI Service

## Setup Instructions

### Prerequisites
- Python 3.8 or higher
- pip or conda

### Installation

1. **Navigate to ai-service directory**
   ```bash
   cd ai-service
   ```

2. **Create virtual environment**
   ```bash
   # On Windows
   python -m venv venv
   venv\Scripts\activate

   # On macOS/Linux
   python3 -m venv venv
   source venv/bin/activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Create .env file**
   ```bash
   cp .env.example .env
   ```
   Update the .env file with your configuration

5. **Generate sample data (optional)**
   ```bash
   python data/sample_data.py
   ```

6. **Start the service**
   ```bash
   python app.py
   ```
   The service will run on `http://localhost:5001`

## API Endpoints

### Health Check
- `GET /health` - Service health status
- `GET /` - Service info and available endpoints

### Recommendations
- `GET /api/recommend/<user_id>` - Get AI recommendations
  - Query params: `n` (count), `type` (collab/content/hybrid)
- `GET /api/similar-movies/<movie_id>` - Get similar movies
  - Query params: `n` (count)

### Data Management
- `POST /api/update-user/<user_id>` - Update user watch history
- `POST /api/train` - Train models with new data

### Statistics
- `GET /api/stats` - Get service statistics

## Recommendation Algorithms

### 1. Collaborative Filtering
Uses user-movie interaction patterns to find similar users and recommend movies they liked.

### 2. Content-Based Filtering
Analyzes movie features (genres, overview, director) to recommend similar movies.

### 3. Hybrid Approach
Combines both algorithms for better accuracy and diversity.

## Technologies Used

- Flask - Web framework
- scikit-learn - Machine learning algorithms
- pandas & numpy - Data processing
- scipy - Scientific computing
- CORS support for cross-origin requests

## Example Usage

```bash
# Get hybrid recommendations for user
curl http://localhost:5001/api/recommend/user123?n=10&type=hybrid

# Get similar movies
curl http://localhost:5001/api/similar-movies/movie456?n=5

# Update user data
curl -X POST http://localhost:5001/api/update-user/user123 \
  -H "Content-Type: application/json" \
  -d '{"watched": [1,2,3], "ratings": {"1": 8, "2": 9}}'
```
