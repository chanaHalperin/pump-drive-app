import jwt
import datetime
from src.const.jwt_config import SECRET_KEY, TOKEN_EXPIRATION_HOURS

def generate_token(user):
    payload = {
        "sub": user["id"],
        "username": user["username"],
        "role": user["role"],
        "exp": datetime.datetime.utcnow() + datetime.timedelta(hours=TOKEN_EXPIRATION_HOURS)
    }
    token = jwt.encode(payload, SECRET_KEY, algorithm="HS256")
    return token

def verify_token(token):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=["HS256"])
        return {
            "id": payload["sub"],
            "username": payload["username"],
            "role": payload["role"]
        }
    except (jwt.ExpiredSignatureError, jwt.InvalidTokenError):
        return None
