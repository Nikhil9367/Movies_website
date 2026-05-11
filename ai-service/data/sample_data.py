"""
Sample movie dataset for AI recommendations
In production, this would be fetched from MongoDB
"""

SAMPLE_MOVIES = [
    {
        "_id": "1",
        "title": "The Shawshank Redemption",
        "genres": "Drama Prison",
        "director": "Frank Darabont",
        "cast": "Tim Robbins Morgan Freeman",
        "rating": 9.3,
        "releaseYear": 1994
    },
    {
        "_id": "2",
        "title": "The Dark Knight",
        "genres": "Action Crime Drama",
        "director": "Christopher Nolan",
        "cast": "Christian Bale Heath Ledger",
        "rating": 9.0,
        "releaseYear": 2008
    },
    {
        "_id": "3",
        "title": "Inception",
        "genres": "Action Sci-Fi Thriller",
        "director": "Christopher Nolan",
        "cast": "Leonardo DiCaprio Tom Hardy",
        "rating": 8.8,
        "releaseYear": 2010
    },
    {
        "_id": "4",
        "title": "Pulp Fiction",
        "genres": "Crime Drama",
        "director": "Quentin Tarantino",
        "cast": "John Travolta Samuel Jackson",
        "rating": 8.9,
        "releaseYear": 1994
    },
    {
        "_id": "5",
        "title": "Forrest Gump",
        "genres": "Drama Romance Comedy",
        "director": "Robert Zemeckis",
        "cast": "Tom Hanks Gary Sinise",
        "rating": 8.8,
        "releaseYear": 1994
    },
    {
        "_id": "6",
        "title": "The Matrix",
        "genres": "Action Sci-Fi",
        "director": "Wachowski Sisters",
        "cast": "Keanu Reeves Laurence Fishburne",
        "rating": 8.7,
        "releaseYear": 1999
    },
    {
        "_id": "7",
        "title": "Interstellar",
        "genres": "Adventure Sci-Fi Drama",
        "director": "Christopher Nolan",
        "cast": "Matthew McConaughey Anne Hathaway",
        "rating": 8.6,
        "releaseYear": 2014
    },
    {
        "_id": "8",
        "title": "The Avengers",
        "genres": "Action Adventure Sci-Fi",
        "director": "Joss Whedon",
        "cast": "Robert Downey Jr Chris Evans",
        "rating": 8.0,
        "releaseYear": 2012
    },
    {
        "_id": "9",
        "title": "Titanic",
        "genres": "Drama Romance",
        "director": "James Cameron",
        "cast": "Leonardo DiCaprio Kate Winslet",
        "rating": 7.8,
        "releaseYear": 1997
    },
    {
        "_id": "10",
        "title": "Avatar",
        "genres": "Action Adventure Sci-Fi",
        "director": "James Cameron",
        "cast": "Sam Worthington Zoe Saldana",
        "rating": 7.8,
        "releaseYear": 2009
    }
]

# Sample user ratings (user_id -> {movie_id: rating})
SAMPLE_RATINGS = {
    "user1": {"1": 9, "2": 8, "3": 8, "4": 7, "5": 9},
    "user2": {"2": 9, "3": 9, "6": 8, "7": 8, "8": 7},
    "user3": {"1": 8, "4": 9, "5": 8, "9": 7},
    "user4": {"3": 9, "7": 9, "8": 8, "10": 8},
    "user5": {"1": 9, "2": 8, "3": 8, "4": 9, "5": 9}
}
