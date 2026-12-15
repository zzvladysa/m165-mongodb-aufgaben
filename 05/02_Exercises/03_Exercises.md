### Übung 5.03: Suchen mit $elemMatch

Der Operator ```$elemMatch``` wird verwendet, wenn ein Array-Feld mit **mehreren Bedingungen**
durchsucht werden soll und diese Bedingungen vom **selben Array-Element** erfüllt werden müssen.
Das ist besonders bei Arrays mit eingebetteten Dokumenten wichtig.

Beispiel – ohne ```$elemMatch``` prüft MongoDB die Bedingungen unabhängig voneinander und kann
so Treffer liefern, bei denen die Bedingungen auf **verschiedene** Array-Elemente zutreffen:

```javascript
// Die Bedingungen müssen NICHT vom selben ratings-Element erfüllt werden
db.movies.find({ "ratings.source": "IMDb", "ratings.score": { $gte: 9 } })

// Die Bedingungen müssen vom SELBEN ratings-Element erfüllt werden
db.movies.find({ ratings: { $elemMatch: { source: "IMDb", score: { $gte: 9 } } } })
```

#### Teil A – Vorbereitung

Erstellen Sie in der Datenbank ```mflix_demo``` eine Collection ```series``` mit folgenden
Dokumenten. Jede Serie besitzt ein Array ```episodes``` mit eingebetteten Dokumenten.

```javascript
db.series.drop()
db.series.insertMany([
  {
    _id: 1, title: "Dark",
    genres: ["Drama", "Mystery"],
    episodes: [
      { season: 1, number: 1, rating: 7.8 },
      { season: 1, number: 2, rating: 8.1 },
      { season: 2, number: 1, rating: 9.2 }
    ]
  },
  {
    _id: 2, title: "Breaking Bad",
    genres: ["Drama", "Crime"],
    episodes: [
      { season: 1, number: 1, rating: 8.9 },
      { season: 5, number: 16, rating: 9.9 }
    ]
  },
  {
    _id: 3, title: "Friends",
    genres: ["Comedy", "Romance"],
    episodes: [
      { season: 1, number: 1, rating: 8.3 },
      { season: 10, number: 18, rating: 9.7 }
    ]
  }
])
```

#### Teil B – Aufgaben mit $elemMatch

1. Geben Sie alle Serien aus, die **mindestens eine Episode mit einer Bewertung von 9.0 oder höher**
   besitzen. Verwenden Sie ```$elemMatch```.

2. Finden Sie alle Serien, die in **Staffel 1 eine Episode mit einer Bewertung von mindestens 8.0**
   haben. Auch hier müssen beide Bedingungen vom selben ```episodes```-Element erfüllt werden.

3. Vergleichen Sie das Resultat der folgenden beiden Queries und erklären Sie den Unterschied
   in eigenen Worten:
   ```javascript
   db.series.find({ "episodes.season": 5, "episodes.rating": { $gte: 9.0 } })
   db.series.find({ episodes: { $elemMatch: { season: 5, rating: { $gte: 9.0 } } } })
   ```

4. Geben Sie alle Serien aus, die zum Genre "Drama" gehören **und** mindestens eine Episode mit
   einer Bewertung von über 9.0 haben. Kombinieren Sie eine normale Bedingung mit ```$elemMatch```.

#### Teil C – Aufgaben mit $regex und $elemMatch

5. Suchen Sie alle Serien, deren ```title``` mit "B" beginnt. Verwenden Sie ```$regex```.

6. Finden Sie alle Serien, in deren ```genres```-Array ein Genre vorkommt, das den Teilstring
   "com" enthält (gross-/kleinschreibungsunabhängig). Verwenden Sie ```$elemMatch``` zusammen
   mit ```$regex``` und ```$options```.

7. Ermitteln Sie die Anzahl der Serien, die eine Episode haben, deren Bewertung zwischen 9.0 und
   10.0 liegt. Geben Sie nur die Anzahl aus.
