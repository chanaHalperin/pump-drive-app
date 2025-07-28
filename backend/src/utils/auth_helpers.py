import bcrypt
import jwt
from datetime import datetime, timedelta
from const.jwt_config import SECRET_KEY, TOKEN_EXPIRATION_HOURS

ACTIVE_SESSIONS = set()

def verify_password(stored_password, provided_password):
    return bcrypt.checkpw(provided_password.encode('utf-8'), stored_password)

def generate_token(user_data):
    payload = {
        'user_id': user_data['id'],
        'username': user_data['username'],
        'name': user_data['name'],
        'role': user_data['role'],
        'truck_id': user_data.get('truck_id'),
        'exp': datetime.utcnow() + timedelta(hours=TOKEN_EXPIRATION_HOURS),
        'iat': datetime.utcnow(),
        'company': 'concrete_transport_ltd'
    }
    return jwt.encode(payload, SECRET_KEY, algorithm='HS256')

def extract_token_from_header(request):
    auth_header = request.headers.get('Authorization', '')
    try:
        return auth_header.split(" ")[1]
    except IndexError:
        return None

def verify_token(token):
    if token not in ACTIVE_SESSIONS:
        return None
    try:
        data = jwt.decode(token, SECRET_KEY, algorithms=['HS256'])
        return {
            'id': data['user_id'],
            'username': data['username'],
            'name': data['name'],
            'role': data['role'],
            'truck_id': data.get('truck_id')
        }
    except jwt.ExpiredSignatureError:
        ACTIVE_SESSIONS.discard(token)
        return None
    except jwt.InvalidTokenError:
        return None

def activate_token(token):
    ACTIVE_SESSIONS.add(token)

def deactivate_token(token):
    ACTIVE_SESSIONS.discard(token)
