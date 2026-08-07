import os
import pymongo

# 📡 100% REAL LIVE CLOUD MONGODB CONNECTION STRING
MONGO_URI = "mongodb+srv://cybershieldadmin:sitesense2026@cluster0.eh1kj89.mongodb.net/?retryWrites=true&w=majority"

print("\n[INFO] SiteSense Engine: Connecting to MongoDB Atlas Cloud Cluster...")

try:
    client = pymongo.MongoClient(MONGO_URI, serverSelectionTimeoutMS=5000)
    client.admin.command('ping')

    db = client['sitesense_db']
    processed_collection = db['processed_websites']
    users_collection = db['users']
    zip_collection = db['zip_uploads']
    print("[SUCCESS] DATABASE HANDSHAKE STATUS: SUCCESSFUL! (Cloud Cluster Connected Live)")

except Exception as e:
    print(f"[ERROR] MongoDB Cloud Core Handshake Failed: {str(e)}")
    processed_collection = None
    users_collection = None
    zip_collection = None
