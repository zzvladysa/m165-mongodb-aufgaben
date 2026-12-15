### Übung 7.02: Array-Update-Operatoren

In dieser Übung üben Sie den Umgang mit den Update-Operatoren für Arrays:
```$push```, ```$pop```, ```$addToSet``` und ```$pull```.

#### Vorbereitung

Erstellen Sie in der Datenbank ```mflix_demo``` die folgende Collection ```shows```.
Die Felder ```genres``` und ```episodes``` sind Arrays.

```javascript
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
```

#### Aufgaben

1. **($inc)** Erhöhen Sie bei der Serie "Dark" das Feld ```seasons``` um 1 und fügen Sie
   gleichzeitig ein neues Feld ```num_reviews``` mit dem Startwert 5 hinzu. Geben Sie das
   aktualisierte Dokument aus.

2. **($push)** Fügen Sie dem ```genres```-Array der Serie "Friends" das Genre "Sitcom" hinzu.

3. **($push mit $each)** Fügen Sie dem ```genres```-Array der Serie "Dark" gleichzeitig die
   Genres "Thriller" und "Sci-Fi" hinzu.

4. **($addToSet)** Fügen Sie dem ```genres```-Array der Serie "Friends" das Genre "Comedy" hinzu.
   Was stellen Sie fest? Fügen Sie danach mit einer einzigen Query die Genres "Drama" und
   "Comedy" hinzu und beobachten Sie, welche Elemente tatsächlich eingefügt werden.

5. **($pop)** Entfernen Sie das **erste** Genre der Serie "Dark". Entfernen Sie anschliessend
   das **letzte** Genre der Serie "Friends".

6. **($pull)** Entfernen Sie aus dem ```genres```-Array der Serie "Breaking Bad" das Genre "Drama".
   Entfernen Sie danach aus dem ```episodes```-Array der Serie "Friends" alle Episoden, deren
   ```rating``` kleiner als 9.0 ist.

7. **($pull mit $regex)** Entfernen Sie aus dem ```genres```-Array aller Serien jene Genres,
   die den Teilstring "com" enthalten (gross-/kleinschreibungsunabhängig). Verwenden Sie
   ```updateMany``` zusammen mit ```$pull``` und ```$regex```.

8. **Kombination** Fügen Sie der Serie "Breaking Bad" mit ```$push``` und ```$each``` zwei neue
    Genres hinzu und entfernen Sie anschliessend mit ```$pull``` und ```$in``` wieder zwei
    Genres in einer einzigen ```updateOne```-Query. Geben Sie das Schlussresultat aller Serien
    aus (```genres``` und ```episodes```).
