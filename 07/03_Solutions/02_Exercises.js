// Array-Update-Operatoren
use mflix_demo

db.shows.drop()
db.shows.insertMany([
  {
    _id: 1,
    title: "Dark",
    seasons: 3,
    genres: ["Drama", "Mystery"],
    episodes: [
      { season: 1, number: 1, rating: 7.8 },
      { season: 1, number: 2, rating: 8.1 },
      { season: 2, number: 1, rating: 9.2 }
    ]
  },
  {
    _id: 2,
    title: "Breaking Bad",
    seasons: 5,
    genres: ["Drama", "Crime"],
    episodes: [
      { season: 1, number: 1, rating: 8.9 },
      { season: 5, number: 16, rating: 9.9 }
    ]
  },
  {
    _id: 3,
    title: "Friends",
    seasons: 10,
    genres: ["Comedy", "Romance"],
    episodes: [
      { season: 1, number: 1, rating: 8.3 },
      { season: 10, number: 18, rating: 9.7 }
    ]
  }
])

// 1. $inc
db.shows.findOneAndUpdate({ title: "Dark" }, { $inc: { seasons: 1, num_reviews: 5 } }, { returnDocument: "after" })

// 2. $push
db.shows.updateOne({ title: "Friends" }, { $push: { genres: "Sitcom" } })

// 3. $push mit $each
db.shows.updateOne({ title: "Dark" }, { $push: { genres: { $each: ["Thriller", "Sci-Fi"] } } })

// 4. $addToSet: "Comedy" existiert bereits, also wird nichts geändert
db.shows.updateOne({ title: "Friends" }, { $addToSet: { genres: "Comedy" } })
// Hier wird nur "Drama" eingefügt
db.shows.updateOne({ title: "Friends" }, { $addToSet: { genres: { $each: ["Drama", "Comedy"] } } })

// 5. $pop: -1 = erstes Element, 1 = letztes Element
db.shows.updateOne({ title: "Dark" }, { $pop: { genres: -1 } })
db.shows.updateOne({ title: "Friends" }, { $pop: { genres: 1 } })

// 6. $pull
db.shows.updateOne({ title: "Breaking Bad" }, { $pull: { genres: "Drama" } })
db.shows.updateOne({ title: "Friends" }, { $pull: { episodes: { rating: { $lt: 9.0 } } } })

// 7. $pull mit $regex
db.shows.updateMany({}, { $pull: { genres: { $regex: "com", $options: "i" } } })

// 8. Kombination
db.shows.updateOne({ title: "Breaking Bad" }, { $push: { genres: { $each: ["Thriller", "Action"] } } })
db.shows.updateOne({ title: "Breaking Bad" }, { $pull: { genres: { $in: ["Crime", "Action"] } } })
db.shows.find({}, { _id: 0, title: 1, genres: 1, episodes: 1 })
