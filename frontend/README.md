# MovieMind - Frontend

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file**
   ```bash
   cp .env.example .env
   ```
   Update the .env file with your API endpoints and keys

4. **Start development server**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`

5. **Build for production**
   ```bash
   npm run build
   ```

## Project Structure

- `src/components/` - Reusable React components
- `src/pages/` - Page components (Home, Search, etc.)
- `src/context/` - Context API for state management
- `src/services/` - API service functions
- `src/styles/` - Global and component styles
- `src/utils/` - Helper functions

## Features

- ✅ User Authentication (Sign in/Sign up)
- ✅ Movie Search and Filtering
- ✅ Trending Movies Display
- ✅ Movie Details Page
- ✅ Watchlist Management
- ✅ AI Recommendations Dashboard
- ✅ Responsive Design
- ✅ Dark Theme with Glassmorphism

## Technologies Used

- React 18
- Vite
- Tailwind CSS
- Axios
- React Router
- Framer Motion
- Chart.js
