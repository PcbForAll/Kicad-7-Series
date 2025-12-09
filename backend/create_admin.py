#!/usr/bin/env python3
"""
Create Admin User Script for DV Master

Usage:
    python create_admin.py

This will create an admin user with:
    Email: admin@dvmaster.com
    Password: Admin123!
    Role: admin
"""

from motor.motor_asyncio import AsyncIOMotorClient
from passlib.context import CryptContext
from dotenv import load_dotenv
import os
import asyncio
import uuid
from datetime import datetime, timezone

load_dotenv()

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

async def create_admin():
    mongo_url = os.environ.get('MONGO_URL', 'mongodb://localhost:27017')
    db_name = os.environ.get('DB_NAME', 'dv_master')
    
    client = AsyncIOMotorClient(mongo_url)
    db = client[db_name]
    
    # Check if admin already exists
    existing = await db.users.find_one({"email": "admin@dvmaster.com"})
    if existing:
        print("❌ Admin user already exists!")
        print(f"   Email: admin@dvmaster.com")
        return
    
    # Create admin user
    admin_user = {
        "id": str(uuid.uuid4()),
        "email": "admin@dvmaster.com",
        "full_name": "Admin User",
        "language": "en",
        "role": "admin",
        "hasPaid": True,
        "created_at": datetime.now(timezone.utc).isoformat(),
        "password_hash": pwd_context.hash("Admin123!")
    }
    
    await db.users.insert_one(admin_user)
    
    print("✅ Admin user created successfully!")
    print(f"   Email: admin@dvmaster.com")
    print(f"   Password: Admin123!")
    print(f"   Role: admin")
    print("")
    print("⚠️  Please change the password after first login!")
    
    client.close()

if __name__ == "__main__":
    asyncio.run(create_admin())
