import bcrypt
from src.services.user_service import get_user_by_username

def authenticate_user(username: str, password: str):
    user = get_user_by_username(username)
    if not user:
        return None

    if bcrypt.checkpw(password.encode("utf-8"), user["password"]):
        return user
    
    return None
