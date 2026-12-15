// Dramen oder Kriminalfilme von DiCaprio und Scorsese
use sample_mflix

db.movies.find(
  { cast: "Leonardo DiCaprio", directors: "Martin Scorsese", genres: { $in: ["Drama", "Crime"] } },
  { _id: 0, title: 1, year: 1 }
)
