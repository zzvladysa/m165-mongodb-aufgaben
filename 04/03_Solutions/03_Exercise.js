// Suchen mit $regex
use sample_mflix

// 1. Titel beginnt mit "Star Wars"
db.movies.find({ title: { $regex: "^Star Wars" } }, { _id: 0, title: 1, year: 1 })

// 2. Titel endet auf "Part"
db.movies.find({ title: { $regex: "Part$" } }, { _id: 0, title: 1, year: 1 })

// 3. Anzahl Filme mit "spaceship" im plot (ohne Gross-/Kleinschreibung)
db.movies.countDocuments({ plot: { $regex: "spaceship", $options: "i" } })

// 4. Schauspieler mit Nachnamen "Hanks"
db.movies.find({ cast: { $regex: " Hanks$" } }, { _id: 0, title: 1, cast: 1 })

// 5. Titel beginnt mit "Star" oder "Rocky" ($in mit regulären Ausdrücken)
db.movies.find({ title: { $in: [/^Star/, /^Rocky/] } }, { _id: 0, title: 1 })

// 6. Titel enthält nicht das Wort "the"
db.movies.find({ title: { $not: { $regex: "\\bthe\\b", $options: "i" } } }, { _id: 0, title: 1 })
