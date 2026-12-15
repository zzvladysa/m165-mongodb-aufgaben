// Suche nach verschiedenen Kriterien
use sample_mflix

// 1. Martin und Sinatra zusammen
db.movies.find({ $and: [{ cast: /Martin/ }, { cast: /Sinatra/ }] }, { _id: 0, title: 1, cast: 1 })

// 2. Französisch und Deutsch
db.movies.find({ languages: { $all: ["French", "German"] } }, { _id: 0, title: 1, languages: 1 })

// 3. Ursache: Ein Vergleich mit einem Array verlangt exakt dieselben Elemente
//    in derselben Reihenfolge. $all ignoriert Reihenfolge und weitere Sprachen.
db.movies.countDocuments({ languages: ["Italian", "French"] })
db.movies.countDocuments({ languages: ["French", "Italian"] })
db.movies.countDocuments({ languages: { $all: ["Italian", "French"] } })

// 4. Zuerst den Namen der Schauspielerin suchen, dann nur diesen ausgeben
db.movies.find({ cast: /Martin/ }, { _id: 0, "cast.$": 1 })
db.movies.find({ cast: "Elsa Martinelli" }, { _id: 0, "cast.$": 1 })

// 5. Jerry Lewis: erste drei Schauspieler
db.movies.find({ cast: "Jerry Lewis" }, { _id: 0, title: 1, cast: { $slice: 3 } })
// Mehr als 25000 Sichtungen (numReviews) und ab 1980
db.movies.find(
  { cast: "Jerry Lewis", year: { $gte: 1980 }, "tomatoes.viewer.numReviews": { $gt: 25000 } },
  { _id: 0, title: 1, year: 1, cast: { $slice: 3 }, "tomatoes.viewer": 1 }
)

// 6. Film mit 8 Oscars über einen berühmten Musiker
db.movies.find({ "awards.text": /Won 8 Oscars/ }, { _id: 0, title: 1, year: 1, plot: 1 })

// 7. Anzahl Filme mit Viewer-Tomatometer >= 99
db.movies.countDocuments({ "tomatoes.viewer.meter": { $gte: 99 } })
