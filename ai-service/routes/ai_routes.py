"""
AI Service Routes
"""

from flask import Blueprint, request, jsonify
import sys
import os

# Add models to path
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))

from models.collaborative_filtering import CollaborativeFilteringRecommender
from models.content_based import ContentBasedRecommender
from models.hybrid import HybridRecommender

ai_routes = Blueprint('ai', __name__)

# Initialize engines
collab_engine = CollaborativeFilteringRecommender
content_engine = ContentBasedRecommender
hybrid_engine = HybridRecommender(content_engine, collab_engine)

# In-memory storage for user data (replace with database in production)
user_data = {}


@ai_routes.route('/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({
        'status': 'OK',
        'message': 'AI Service is running'
    }), 200


@ai_routes.route('/recommend/<user_id>', methods=['GET'])
def get_recommendations(user_id):
    """
    Get AI recommendations for a user
    Query parameters:
    - n: number of recommendations (default: 10)
    - type: recommendation type (collab, content, hybrid) (default: hybrid)
    """
    try:
        n = request.args.get('n', 10, type=int)
        rec_type = request.args.get('type', 'hybrid')

        # Get user data
        user_info = user_data.get(user_id, {})
        watched_movies = user_info.get('watched', [])
        ratings = user_info.get('ratings', {})

        recommendations = []
        scores = []

        if rec_type == 'collab':
            recommendations = collab_engine.recommend(user_id, n)
        elif rec_type == 'content':
            recommendations = content_engine.get_user_recommendations(watched_movies, ratings, n)
        else:  # hybrid
            recommendations, scores = hybrid_engine.recommend(
                user_id,
                watched_movies,
                ratings,
                n
            )

        result = []
        for i, rec in enumerate(recommendations):
            result.append({
                'movieId': str(rec),
                'score': scores[i] if scores else 0,
                'type': rec_type,
                'reason': hybrid_engine.get_recommendation_details(rec)['reason']
            })

        return jsonify({
            'status': 'success',
            'userId': user_id,
            'recommendations': result,
            'count': len(result)
        }), 200

    except Exception as e:
        return jsonify({
            'status': 'error',
            'message': str(e)
        }), 500


@ai_routes.route('/update-user/<user_id>', methods=['POST'])
def update_user_data(user_id):
    """
    Update user's watch history and ratings
    Request body:
    {
        'watched': [movie_ids],
        'ratings': {movieId: rating}
    }
    """
    try:
        data = request.get_json()

        if user_id not in user_data:
            user_data[user_id] = {'watched': [], 'ratings': {}}

        if 'watched' in data:
            user_data[user_id]['watched'] = data['watched']

        if 'ratings' in data:
            user_data[user_id]['ratings'] = data['ratings']

        return jsonify({
            'status': 'success',
            'message': f'User {user_id} data updated'
        }), 200

    except Exception as e:
        return jsonify({
            'status': 'error',
            'message': str(e)
        }), 500


@ai_routes.route('/train', methods=['POST'])
def train_models():
    """
    Train recommendation models with provided data
    Request body:
    {
        'movies': [...movie data...],
        'ratings': [...rating data...]
    }
    """
    try:
        data = request.get_json()

        # Train models with provided data
        if 'ratings' in data:
            collab_engine.train(data['ratings'])

        if 'movies' in data:
            content_engine.train(data['movies'])

        return jsonify({
            'status': 'success',
            'message': 'Models trained successfully'
        }), 200

    except Exception as e:
        return jsonify({
            'status': 'error',
            'message': str(e)
        }), 500


@ai_routes.route('/similar-movies/<movie_id>', methods=['GET'])
def get_similar_movies(movie_id):
    """
    Get movies similar to a given movie
    Query parameters:
    - n: number of recommendations (default: 10)
    """
    try:
        n = request.args.get('n', 10, type=int)

        similar = content_engine.recommend(movie_id, n)

        return jsonify({
            'status': 'success',
            'movieId': movie_id,
            'similarMovies': [str(m) for m in similar],
            'count': len(similar)
        }), 200

    except Exception as e:
        return jsonify({
            'status': 'error',
            'message': str(e)
        }), 500


@ai_routes.route('/stats', methods=['GET'])
def get_stats():
    """Get AI service statistics"""
    return jsonify({
        'status': 'success',
        'stats': {
            'totalUsers': len(user_data),
            'modelsLoaded': {
                'collaborative': collab_engine.user_movie_matrix is not None,
                'contentBased': content_engine.feature_matrix is not None
            }
        }
    }), 200
