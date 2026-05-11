"""
AI Microservice Main Application
"""

from flask import Flask
from flask_cors import CORS
import os
from dotenv import load_dotenv
from routes.ai_routes import ai_routes

# Load environment variables
load_dotenv()

# Create Flask app
app = Flask(__name__)
app.config['JSON_SORT_KEYS'] = False

# Enable CORS
CORS(app, resources={r"/api/*": {"origins": "*"}})

# Register blueprints
app.register_blueprint(ai_routes, url_prefix='/api')

# Health check endpoint
@app.route('/health', methods=['GET'])
def health():
    return {'status': 'OK', 'service': 'AI Recommendation Engine'}, 200

# Root endpoint
@app.route('/', methods=['GET'])
def root():
    return {
        'service': 'MovieMind AI Service',
        'version': '1.0.0',
        'endpoints': {
            '/health': 'Health check',
            '/api/recommend/<user_id>': 'Get recommendations for user',
            '/api/similar-movies/<movie_id>': 'Get similar movies',
            '/api/update-user/<user_id>': 'Update user watch history',
            '/api/train': 'Train recommendation models',
            '/api/stats': 'Get service statistics'
        }
    }, 200


if __name__ == '__main__':
    port = int(os.getenv('AI_SERVICE_PORT', 5001))
    debug = os.getenv('FLASK_ENV') == 'development'

    print(f"🚀 AI Service starting on port {port}...")
    print(f"📍 Environment: {os.getenv('FLASK_ENV', 'production')}")

    app.run(host='0.0.0.0', port=port, debug=debug)
