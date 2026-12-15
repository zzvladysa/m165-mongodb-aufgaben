/*
QUERYING ARRAYS WITH $elemMatch
*/
show databases
//Switch to mflix_demo
use mflix_demo

/*
SETUP
The following demo collection is used to explain the $elemMatch operator.
Each movie document contains two arrays:
* cast    - an array of strings (the actors)
* ratings - an array of embedded documents (one document per rating source)
*/
db.movies.drop()
db.movies.insertMany([
  {
    _id: 1,
    title: "The Matrix",
    cast: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss"],
    ratings: [
      { source: "IMDb", score: 8.7 },
      { source: "Rotten Tomatoes", score: 8.8 }
    ]
  },
  {
    _id: 2,
    title: "John Wick",
    cast: ["Keanu Reeves", "Michael Nyqvist"],
    ratings: [
      { source: "IMDb", score: 7.4 },
      { source: "Rotten Tomatoes", score: 7.1 }
    ]
  },
  {
    _id: 3,
    title: "Speed",
    cast: ["Keanu Reeves", "Sandra Bullock"],
    ratings: [
      { source: "IMDb", score: 7.3 },
      { source: "Rotten Tomatoes", score: 9.0 }
    ]
  }
])

/*
Matching an Array by a Single Element
A regular expression can be applied directly to an array field. MongoDB then checks every
element of the array and returns the document if at least one element matches.
*/
db.movies.find(
  { cast: { $regex: "^Keanu" } },
  { title: 1, cast: 1, _id: 0 }
)

/*
$elemMatch on an Array of Strings
The $elemMatch operator matches documents that contain an array field with at least one
element that satisfies all the given criteria. For an array of strings this is useful when
several conditions must apply to the SAME element.
*/
db.movies.find(
  { cast: { $elemMatch: { $regex: "Reeves$", $options: "i" } } },
  { title: 1, cast: 1, _id: 0 }
)

/*
The Problem with Dot Notation on Embedded Arrays
The ratings field is an array of embedded documents. If we query it with dot notation and
two separate conditions, MongoDB checks the conditions independently. They do NOT have to be
satisfied by the same array element.
*/
db.movies.find(
  { "ratings.source": "IMDb", "ratings.score": { $gte: 9 } },
  { title: 1, ratings: 1, _id: 0 }
)
/*
The movie "Speed" is returned even though it has no IMDb rating of 9 or more:
* the condition "ratings.source": "IMDb" is satisfied by the FIRST element
* the condition "ratings.score": { $gte: 9 } is satisfied by the SECOND element
This is often not what we want.
*/

/*
$elemMatch on an Array of Embedded Documents
With $elemMatch all conditions must be satisfied by one and the same array element.
The following query returns no document, because there is no single rating document with
source "IMDb" AND a score of 9 or more.
*/
db.movies.find(
  { ratings: { $elemMatch: { source: "IMDb", score: { $gte: 9 } } } },
  { title: 1, ratings: 1, _id: 0 }
)

/*
Combining $elemMatch with $regex
The operators can be combined. The following query finds movies that have at least one
IMDb rating between 8 and 9 (inclusive).
*/
db.movies.find(
  {
    ratings: {
      $elemMatch: {
        source: { $regex: "^IMDb$", $options: "i" },
        score: { $gte: 8, $lte: 9 }
      }
    }
  },
  { title: 1, ratings: 1, _id: 0 }
)

/*
$elemMatch on the Real sample_mflix Data
The cast field of the sample_mflix collection is an array of strings. To require that ONE
cast member satisfies several conditions, $elemMatch is needed. The following query finds
movies with a cast member whose name lies alphabetically between "M" and "O".
Without $elemMatch, MongoDB would match movies with one cast member greater than "M" and
another cast member less than "O" - which is true for almost every movie.
*/
db.dropDatabase()
use sample_mflix
db.movies.countDocuments(
  { cast: { $elemMatch: { $gte: "M", $lt: "O" } } }
)
db.movies.countDocuments(
  { cast: { $gte: "M", $lt: "O" } }
)
