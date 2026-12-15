// IMDb- und Tomatometer-Bewertung aktualisieren
use sample_mflix

// Analyse
db.movies.find({ title: "The Godfather" }, { _id: 0, title: 1, year: 1, imdb: 1, tomatoes: 1 })

// Aktualisieren
db.movies.findOneAndUpdate(
  { title: "The Godfather" },
  { $set: {
      "imdb.rating": 9.2,
      "imdb.votes": 1565120,
      "tomatoes.viewer.rating": 4.76,
      "tomatoes.viewer.numReviews": 733777,
      "tomatoes.viewer.meter": 98
  } },
  { projection: { _id: 0, imdb: 1, tomatoes: 1 }, returnDocument: "after" }
)
