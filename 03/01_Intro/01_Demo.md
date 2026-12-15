### Download-Links
* MongoDB Database Tools (mongorestore, mongodump, ...):
https://www.mongodb.com/try/download/database-tools
* MongoDB Sample Datasets (official overview):
https://www.mongodb.com/docs/manual/sample-data/
* Load Sample Data Into A Local Deployment:
https://www.mongodb.com/docs/manual/sample-data/load-sample-data-local/
* Import Sample Data Into Your Atlas Deployment:
https://www.mongodb.com/docs/atlas/import/load-sample-data/

### Sample-Daten lokal wiederherstellen
```bash
# Offizielles sample_mflix-Archiv herunterladen
curl https://atlas-education.s3.amazonaws.com/sampledata.archive -o sampledata.archive

# In die lokale MongoDB-Instanz wiederherstellen
mongorestore --archive=sampledata.archive --port=27017
```
