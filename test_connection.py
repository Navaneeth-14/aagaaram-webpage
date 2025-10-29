from pymongo import MongoClient

# Paste your connection string here
MONGO_URI = "mongodb+srv://navaneethanjagadeesan_db_user:jkiRsoAmq7t3OHv7@aagaram123.yi8uxcw.mongodb.net/?appName=aagaram123"

try:
    client = MongoClient(MONGO_URI)
    # List all databases to confirm connection
    databases = client.list_database_names()
    print("✅ Connected successfully!")
    print("Available databases:", databases)
except Exception as e:
    print("❌ Connection failed:", e)
