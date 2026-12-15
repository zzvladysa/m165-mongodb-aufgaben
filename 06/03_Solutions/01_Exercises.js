// Löschen mehrerer Dokumente
// 1. Zuerst im Terminal (im Repository-Ordner) wiederherstellen:
//    mongorestore --uri="<CONNECTION-STRING>" --db=mflix_labs 06/02_Exercises/mflix_labs
use mflix_labs

// 2. Weder Staffel 1-8 noch Part 1-6 (8 Filme)
db.movies.deleteMany({ $nor: [{ title: /^Staffel [1-8]:/ }, { title: /Part_[1-6]$/ }] })

// 3. Staffel 10 (10 Filme im Original). Nach Schritt 2 sind es nur noch 6,
//    weil Part 7-10 der Staffel 10 schon gelöscht wurden.
db.movies.deleteMany({ title: /^Staffel 10:/ })

// 4. Staffel 3 und 6 (20 Filme)
db.movies.deleteMany({ title: /^Staffel [36]:/ })

// 5. Part 2 und 4 (14 Filme)
db.movies.deleteMany({ title: /Part_[24]$/ })
