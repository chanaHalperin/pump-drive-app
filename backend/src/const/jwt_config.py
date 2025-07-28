import os

SECRET_KEY = os.getenv('JWT_SECRET_KEY', 'concrete-transport-secret-2024')
TOKEN_EXPIRATION_HOURS = 8
