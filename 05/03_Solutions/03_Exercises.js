// Suchen mit $elemMatch
use mflix_demo

// Teil A
db.series.drop()
db.series.insertMany([
  { _id: 1, title: "Dark", genres: ["Drama", "Mystery"], episodes: [
    { season: 1, number: 1, rating: 7.8 }, { season: 1, number: 2, rating: 8.1 }, { season: 2, number: 1, rating: 9.2 }] },
  { _id: 2, title: "Breaking Bad", genres: ["Drama", "Crime"], episodes: [
    { season: 1, number: 1, rating: 8.9 }, { season: 5, number: 16, rating: 9.9 }] },
  { _id: 3, title: "Friends", genres: ["Comedy", "Romance"], episodes: [
    { season: 1, number: 1, rating: 8.3 }, { season: 10, number: 18, rating: 9.7 }] }
])

// 1.
db.series.find({ episodes: { $elemMatch: { rating: { $gte: 9.0 } } } })

// 2.
db.series.find({ episodes: { $elemMatch: { season: 1, rating: { $gte: 8.0 } } } })

// 3. Ohne $elemMatch darf jede Bedingung von einer anderen Episode erfüllt werden.
//    Mit $elemMatch muss EINE Episode beide erfüllen. Bei diesen Daten liefern
//    beide Queries nur "Breaking Bad", weil nur diese Serie eine Staffel 5 hat.
db.series.find({ "episodes.season": 5, "episodes.rating": { $gte: 9.0 } })
db.series.find({ episodes: { $elemMatch: { season: 5, rating: { $gte: 9.0 } } } })

// 4.
db.series.find({ genres: "Drama", episodes: { $elemMatch: { rating: { $gt: 9.0 } } } })

// 5.
db.series.find({ title: { $regex: "^B" } })

// 6.
db.series.find({ genres: { $elemMatch: { $regex: "com", $options: "i" } } })

// 7.
db.series.countDocuments({ episodes: { $elemMatch: { rating: { $gte: 9.0, $lte: 10.0 } } } })
