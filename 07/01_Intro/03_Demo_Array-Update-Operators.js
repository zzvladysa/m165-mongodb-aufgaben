use mflix_demo;
db.movies.drop();

/*
ARRAY UPDATE OPERATORS

The update operators introduced so far ($set, $inc, $mul, $rename, ...) either replace or
modify single values. MongoDB provides additional operators to work with ARRAY fields:

* $push     - adds one or more elements to an array
* $pop      - removes the first or the last element of an array
* $addToSet - adds an element only if it is not already contained in the array
* $pull     - removes all elements that match a given value or condition

The following demo collection is used for all examples. The languages and cast fields are arrays.
*/
db.movies.insertMany([
  {
    _id: 1, title: "Macbeth", year: 2014, type: "series",
    num_mflix_comments: 1,
    languages: ["English"],
    cast: ["Michael Fassbender", "Marion Cotillard"]
  },
  {
    _id: 2, title: "Inside Out", year: 2015, type: "movie",
    num_mflix_comments: 1,
    languages: ["English"],
    cast: ["Amy Poehler", "Bill Hader"]
  },
])

/*
Push ($push)
The $push operator appends one or more values to an array field.
If the field does not exist yet, $push creates the array and adds the value.
*/
db.movies.updateOne(
  { "title": "Macbeth" },
  { $push: { "languages": "German" } }
)
db.movies.find({}, { title: 1, languages: 1, cast: 1 })

//Multiple values can be added with the $each modifier
db.movies.updateOne(
  { "title": "Macbeth" },
  { $push: { "languages": { $each: ["French", "Spanish"] } } }
)
db.movies.find({}, { title: 1, languages: 1, cast: 1 })

/*
The $push operator also accepts the modifiers $position, $sort and $slice:
* $position - inserts the elements at the given index
* $sort     - sorts the array after the update
* $slice    - limits the array to the given number of elements
The modifiers are combined with $each.
*/
db.movies.updateOne(
  { "title": "Macbeth" },
  { $push: {
      "languages": {
        $each: ["Italian"],
        $position: 0,
        $slice: 4
      }
  } }
)
db.movies.find({}, { title: 1, languages: 1, cast: 1 })

/*
The $sort modifier sorts the array after the update.
The value 1 sorts ascending, -1 sorts descending.
*/
db.movies.updateOne(
  { "title": "Macbeth" },
  { $push: { "languages": { $each: ["Zulu", "Afrikaans"], $sort: 1 } } }
)
db.movies.find({}, { title: 1, languages: 1, cast: 1 })

/*
Pop ($pop)
The $pop operator removes either the first or the last element of an array.
* a value of -1 removes the first element
* a value of  1 removes the last element
*/
//Remove the first element
db.movies.updateOne(
  { "title": "Macbeth" },
  { $pop: { "languages": -1 } }
)
db.movies.find({}, { title: 1, languages: 1, cast: 1 })

//Remove the last element
db.movies.updateOne(
  { "title": "Macbeth" },
  { $pop: { "languages": 1 } }
)
db.movies.find({}, { title: 1, languages: 1, cast: 1 })

/*
AddToSet ($addToSet)
The $addToSet operator adds a value to an array only if the value is not already present.
It therefore prevents duplicates.

In the first example "English" is already contained in the array, so nothing changes.
*/
db.movies.updateOne(
  { "title": "Macbeth" },
  { $addToSet: { "languages": "English" } }
)
db.movies.find({}, { title: 1, languages: 1, cast: 1 })

//The next example adds a value that is not yet present
db.movies.updateOne(
  { "title": "Macbeth" },
  { $addToSet: { "languages": "Spanish" } }
)
db.movies.find({}, { title: 1, languages: 1, cast: 1 })

//Multiple values can be added with the $each modifier. Duplicates are ignored.
db.movies.updateOne(
  { "title": "Macbeth" },
  { $addToSet: { "languages": { $each: ["French", "Latin"] } } }
)
db.movies.find({}, { title: 1, languages: 1, cast: 1 })

/*
Pull ($pull)
The $pull operator removes all elements from an array that match a given value or condition.

First, a simple value is removed.
*/
db.movies.updateOne(
  { "title": "Macbeth" },
  { $pull: { "languages": "German" } }
)
db.movies.find({}, { title: 1, languages: 1, cast: 1 })

/*
$pull also accepts a condition. The following example removes all cast members whose name
starts with "Michael".
*/
db.movies.updateOne(
  { "title": "Macbeth" },
  { $pull: { "cast": { $regex: "^Michael" } } }
)
db.movies.find({}, { title: 1, languages: 1, cast: 1 })

/*
$pull can also be used with a regular expression. The following example removes all
languages whose value is longer than 6 characters.
*/
db.movies.updateOne(
  { "title": "Macbeth" },
  { $pull: { "languages": { $regex: "^.{7,}$" } } }
)
db.movies.find({}, { title: 1, languages: 1, cast: 1 })

/*
Drop the demo database to clean up the environment.
*/
db.dropDatabase()
use sample_mflix
