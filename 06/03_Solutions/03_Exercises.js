// Fehlermeldung interpretieren
use mflix_demo

// Vorbereitung, damit ein passendes Dokument existiert
db.users.drop()
db.users.insertOne({ _id: 5, name: "Margaery Baratheon", email: "Margaery.Baratheon@got.es" })

db.users.replaceOne(
  { name: "Margaery Baratheon" },
  { _id: 9, name: "Margaery Baratheon", email: "Margaery.Baratheon@got.es" }
)

// Erklärung: Die Query findet das Dokument mit _id 5 und soll es ersetzen.
// Das neue Dokument hat aber die _id 9. Das Feld _id ist der Primärschlüssel
// und darf nicht geändert werden (immutable). Darum bricht MongoDB mit einem
// Fehler ab und das Dokument bleibt unverändert.
// Lösung: _id im neuen Dokument weglassen.
// Falls kein Dokument passt, erscheint kein Fehler (matchedCount: 0).
