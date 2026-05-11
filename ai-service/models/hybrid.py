"""
Hybrid Recommendation System
Combines content-based and collaborative filtering for better recommendations
"""

class HybridRecommender:
    def __init__(self, content_based_recommender, collaborative_recommender):
        """
        Initialize hybrid recommender
        content_based_recommender: ContentBasedRecommender instance
        collaborative_recommender: CollaborativeFilteringRecommender instance
        """
        self.content_based = content_based_recommender
        self.collaborative = collaborative_recommender

    def recommend(self, user_id, movie_id, n_recommendations=5):
        """
        Get hybrid recommendations combining both algorithms
        user_id: ID of the user
        movie_id: ID of reference movie (for content-based)
        n_recommendations: Number of recommendations to return
        """
        try:
            # Get content-based recommendations
            content_recs = self.content_based.recommend(movie_id, n_recommendations)
            content_dict = {rec['_id']: rec for rec in content_recs}

            # Get collaborative filtering recommendations
            collab_recs = self.collaborative.recommend(user_id, n_recommendations)
            
            # Combine recommendations with weighted scoring
            combined_scores = {}

            # Add content-based scores (weight: 0.4)
            for idx, rec in enumerate(content_recs):
                score = (1 - idx / len(content_recs)) * 0.4
                combined_scores[rec['_id']] = score

            # Add collaborative filtering scores (weight: 0.6)
            for movie_idx, collab_score in collab_recs:
                if str(movie_idx) not in combined_scores:
                    combined_scores[str(movie_idx)] = 0
                combined_scores[str(movie_idx)] += collab_score * 0.6

            # Sort by combined score
            sorted_recs = sorted(combined_scores.items(), key=lambda x: x[1], reverse=True)

            # Return top recommendations with full movie details
            recommendations = []
            for movie_id, score in sorted_recs[:n_recommendations]:
                if movie_id in content_dict:
                    rec = content_dict[movie_id].copy()
                    rec['recommendation_score'] = float(score)
                    recommendations.append(rec)

            return recommendations
        except Exception as e:
            print(f"Error in hybrid recommendation: {e}")
            return []
