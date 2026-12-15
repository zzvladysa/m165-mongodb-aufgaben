// Einen schlecht bewerteten Film löschen
use sample_mflix

// Annahme: "niedrig bewertet" = IMDb-Rating unter 4.
// Priorität: wenigste Auszeichnungen, dann meiste Stimmen, dann tiefstes Rating.

// Zuerst prüfen
db.movies.find(
  { "imdb.rating": { $type: "number", $lt: 4 } },
  { _id: 0, title: 1, imdb: 1, "awards.wins": 1 }
).sort({ "awards.wins": 1, "imdb.votes": -1, "imdb.rating": 1 }).limit(5)

// Löscht genau EINEN Film - nur einmal ausführen
db.movies.findOneAndDelete(
  { "imdb.rating": { $type: "number", $lt: 4 } },
  { sort: { "awards.wins": 1, "imdb.votes": -1, "imdb.rating": 1 },
    projection: { _id: 0, title: 1, imdb: 1, awards: 1 } }
)
