// Übung: Filme eines Schauspielers
use sample_mflix

// 1. Anzahl Filme mit Leonardo DiCaprio
db.movies.countDocuments({ cast: "Leonardo DiCaprio" })

// 2. Genres dieser Filme
db.movies.distinct("genres", { cast: "Leonardo DiCaprio" })

// 3. Titel und Erscheinungsjahr
db.movies.find({ cast: "Leonardo DiCaprio" }, { _id: 0, title: 1, year: 1 })

// 4. Anzahl Filme, bei denen er Regie geführt hat
db.movies.countDocuments({ directors: "Leonardo DiCaprio" })
