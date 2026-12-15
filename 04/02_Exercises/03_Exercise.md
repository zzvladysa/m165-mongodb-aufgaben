### Übung: Suchen mit regulären Ausdrücken ($regex)

Reguläre Ausdrücke (regular expressions) ermöglichen die Suche nach Textmustern.
In MongoDB wird dafür der Operator ```$regex``` verwendet. Mit ```$options``` kann das
Suchverhalten zusätzlich beeinflusst werden, zum Beispiel ```"i"``` für eine Suche, die
Gross- und Kleinschreibung ignoriert.

Wichtige Muster im Überblick:

* ```^Wort``` – der Text **beginnt** mit ```Wort```
* ```Wort$``` – der Text **endet** mit ```Wort```
* ```Wort``` – der Text **enthält** ```Wort``` irgendwo
* ```$options: "i"``` – Gross-/Kleinschreibung wird ignoriert

Beispiel:

```javascript
db.movies.find(
  { title: { $regex: "^The ", $options: "i" } },
  { title: 1, year: 1, _id: 0 }
).limit(5)
```

Führen Sie die folgenden Aufgaben in der ```sample_mflix```-Datenbank aus.
Achten Sie jeweils darauf, nur die verlangten Felder auszugeben (```_id``` kann ausgeblendet werden).

1. Geben Sie alle Filme aus, deren **Titel mit "Star Wars" beginnt**. Beschränken Sie die
   Ausgabe auf ```title``` und ```year```.

2. Suchen Sie alle Filme, deren **Titel auf "Part" endet**. Geben Sie ```title``` und ```year``` aus.

3. Ermitteln Sie die **Anzahl** der Filme, deren ```plot``` den Begriff "spaceship" enthält.
   Die Suche soll **gross-/kleinschreibungsunabhängig** sein.

4. Suchen Sie alle Filme, in denen ein Schauspieler mit dem **Nachnamen "Hanks"** mitgespielt hat.
   Der ```cast``` ist ein Array von Strings. Geben Sie ```title``` und ```cast``` aus.

5. Kombinieren Sie ```$regex``` mit ```$in```: Finden Sie alle Filme, deren Titel entweder mit
   "Star" **oder** mit "Rocky" beginnt.

6. Verwenden Sie ```$regex``` zusammen mit ```$not```: Geben Sie alle Filme aus, deren Titel
   **nicht** das Wort "the" enthält (gross-/kleinschreibungsunabhängig). Hinweis: Nicht jeder
   Titel ist auf Englisch – wundern Sie sich also nicht über das Resultat.
