// Filme nach Genre suchen mit Paginierung
use sample_mflix

let findMoviesByGenre = function (genre, pageNumber, pageSize) {
  let movies = db.movies
    // $type: einige Ratings sind leere Strings und würden sonst oben stehen
    .find({ genres: genre, "imdb.rating": { $type: "number" } }, { _id: 0, title: 1 })
    .sort({ "imdb.rating": -1, title: 1 })
    .skip((pageNumber - 1) * pageSize)
    .limit(pageSize)
    .toArray();
  for (let i = 0; i < movies.length; i++) {
    print(movies[i].title);
  }
};

findMoviesByGenre("Action", 1, 5)
findMoviesByGenre("Action", 2, 5)
