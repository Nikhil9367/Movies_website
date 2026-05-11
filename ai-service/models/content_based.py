"""
Content-Based Filtering Recommendation System
Uses movie features (genres, director, cast) to find similar movies
"""

import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

class ContentBasedRecommender:
    def __init__(self, movies_df):
        """
        Initialize content-based recommender
        movies_df: DataFrame with movie data
        """
        self.movies_df = movies_df
        self.vectorizer = TfidfVectorizer(stop_words='english')
        self.tfidf_matrix = None
        self.cosine_sim = None
        self.train()

    def train(self):
        """Train the recommendation model"""
        try:
            # Combine movie features into a single string
            self.movies_df['features'] = (
                self.movies_df['genres'].fillna('') + ' ' +
                self.movies_df['director'].fillna('') + ' ' +
                self.movies_df['cast'].fillna('')
            )
            
            # Create TF-IDF matrix
            self.tfidf_matrix = self.vectorizer.fit_transform(self.movies_df['features'])
            
            # Calculate cosine similarity
            self.cosine_sim = cosine_similarity(self.tfidf_matrix)
        except Exception as e:
            print(f"Error training content-based model: {e}")

    def recommend(self, movie_id, n_recommendations=5):
        """
        Get recommendations based on a specific movie
        movie_id: ID of the movie
        n_recommendations: Number of recommendations to return
        """
        try:
            idx = self.movies_df[self.movies_df['_id'] == movie_id].index[0]
            sim_scores = list(enumerate(self.cosine_sim[idx]))
            sim_scores = sorted(sim_scores, key=lambda x: x[1], reverse=True)
            sim_scores = sim_scores[1:n_recommendations+1]
            
            movie_indices = [i[0] for i in sim_scores]
            recommendations = self.movies_df.iloc[movie_indices].to_dict('records')
            
            return recommendations
        except Exception as e:
            print(f"Error in content-based recommendation: {e}")
            return []
