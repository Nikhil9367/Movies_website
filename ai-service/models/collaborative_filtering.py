"""
Collaborative Filtering Recommendation System
Uses user-movie interactions and ratings to find similar users/movies
"""

import numpy as np
from sklearn.metrics.pairwise import cosine_similarity

class CollaborativeFilteringRecommender:
    def __init__(self, ratings_matrix):
        """
        Initialize collaborative filtering recommender
        ratings_matrix: User-item ratings matrix
        """
        self.ratings_matrix = ratings_matrix
        self.user_similarity = None
        self.train()

    def train(self):
        """Train the collaborative filtering model"""
        try:
            # Handle NaN values by replacing with 0
            ratings_filled = np.nan_to_num(self.ratings_matrix, nan=0)
            
            # Calculate user similarity using cosine similarity
            self.user_similarity = cosine_similarity(ratings_filled)
        except Exception as e:
            print(f"Error training collaborative model: {e}")

    def recommend(self, user_id, n_recommendations=5):
        """
        Get recommendations for a user based on similar users
        user_id: ID of the user
        n_recommendations: Number of recommendations to return
        """
        try:
            if self.user_similarity is None:
                return []

            # Get similar users
            user_idx = user_id % len(self.user_similarity)
            similar_users = list(enumerate(self.user_similarity[user_idx]))
            similar_users = sorted(similar_users, key=lambda x: x[1], reverse=True)
            similar_users = similar_users[1:6]  # Top 5 similar users

            # Get movies rated by similar users that current user hasn't rated
            recommendations = {}
            for idx, similarity in similar_users:
                user_ratings = self.ratings_matrix[idx]
                for movie_idx, rating in enumerate(user_ratings):
                    if rating > 0:  # Only consider rated movies
                        if movie_idx not in recommendations:
                            recommendations[movie_idx] = 0
                        recommendations[movie_idx] += similarity * rating

            # Sort by score and get top recommendations
            sorted_recs = sorted(recommendations.items(), key=lambda x: x[1], reverse=True)
            top_recs = sorted_recs[:n_recommendations]

            return top_recs
        except Exception as e:
            print(f"Error in collaborative recommendation: {e}")
            return []
