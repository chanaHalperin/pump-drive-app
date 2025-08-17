import datetime

import jwt

from utils.config import JWTConfig


def generate_token(user):
    payload = {
        'sub': user['id'],
        'role': user['role'],
        'exp': datetime.datetime.utcnow() +
            datetime.timedelta(hours=JWTConfig.TOKEN_EXPIRATION_HOURS)
    }
    token = jwt.encode(payload, JWTConfig.SECRET_KEY, algorithm='HS256')
    return token

def verify_token(token):
    try:
        payload = jwt.decode(token, JWTConfig.SECRET_KEY, algorithms=['HS256'])
        return {
            'id': payload['sub'],
            'role': payload['role']
        }
    except (jwt.ExpiredSignatureError, jwt.InvalidTokenError):
        return None
