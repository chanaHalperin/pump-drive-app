import os
from dotenv import load_dotenv
from typing import Optional

load_dotenv()

class Config:
    SQLALCHEMY_DATABASE_URI = 'your_database_uri_here'  
    SQLALCHEMY_TRACK_MODIFICATIONS = False

