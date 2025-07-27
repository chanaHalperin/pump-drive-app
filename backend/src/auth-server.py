from flask import Flask, request, jsonify
import jwt
import bcrypt
import os
from datetime import datetime, timedelta
from functools import wraps

app = Flask(__name__)

SECRET_KEY = os.getenv('JWT_SECRET_KEY', 'dev-key-change-in-production')
TOKEN_EXPIRATION_HOURS = 24

MOCK_USERS = {
    "105": {
        "id": "105",
        "username": "105",
        "password": bcrypt.hashpw("user234".encode('utf-8'), bcrypt.gensalt()),
        "role": "user"
    },
    "admin": {
        "id": 2,
        "username": "admin",
        "password": bcrypt.hashpw("admin123".encode('utf-8'), bcrypt.gensalt()),
        "role": "admin"
    }
}

BLACKLISTED_TOKENS = set()

def verify_password(stored_password, provided_password):
    return bcrypt.checkpw(provided_password.encode('utf-8'), stored_password)

def generate_token(user_data):
    payload = {
        'user_id': user_data['id'],
        'username': user_data['username'],
        'role': user_data['role'],
        'exp': datetime.utcnow() + timedelta(hours=TOKEN_EXPIRATION_HOURS),
        'iat': datetime.utcnow()
    }
    return jwt.encode(payload, SECRET_KEY, algorithm='HS256')

def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = None
        
        if 'Authorization' in request.headers:
            auth_header = request.headers['Authorization']
            try:
                token = auth_header.split(" ")[1]
            except IndexError:
                return jsonify({'message': 'Invalid token format'}), 401
        
        if not token:
            return jsonify({'message': 'Token is missing'}), 401
        
        if token in BLACKLISTED_TOKENS:
            return jsonify({'message': 'Token has been revoked'}), 401
        
        try:
            data = jwt.decode(token, SECRET_KEY, algorithms=['HS256'])
            current_user = {
                'id': data['user_id'],
                'username': data['username'],
                'role': data['role']
            }
        except jwt.ExpiredSignatureError:
            return jsonify({'message': 'Token has expired'}), 401
        except jwt.InvalidTokenError:
            return jsonify({'message': 'Token is invalid'}), 401
        
        return f(current_user, *args, **kwargs)
    
    return decorated

@app.route('/api/login', methods=['POST'])
def login():
    try:
        data = request.get_json()
        
        if not data or not data.get('username') or not data.get('password'):
            return jsonify({'message': 'Username and password are required'}), 400
        
        username = data['username']
        password = data['password']
        
        if username not in MOCK_USERS:
            return jsonify({'message': 'Invalid credentials'}), 401
        
        user = MOCK_USERS[username]
        
        if not verify_password(user['password'], password):
            return jsonify({'message': 'Invalid credentials'}), 401
        
        token = generate_token(user)
        
        return jsonify({
            'message': 'Login successful',
            'token': token,
            'user': {
                'id': user['id'],
                'username': user['username'],
                'role': user['role']
            }
        }), 200
        
    except KeyError as e:
        return jsonify({'message': f'Missing required field: {str(e)}'}), 400
    except jwt.PyJWTError as e:
        return jsonify({'message': 'Token generation failed'}), 500
    except Exception as e:
        return jsonify({'message': 'An error occurred during login'}), 500

@app.route('/api/logout', methods=['POST'])
@token_required
def logout(current_user):
    try:
        auth_header = request.headers.get('Authorization')
        if not auth_header:
            return jsonify({'message': 'Authorization header missing'}), 400
            
        token = auth_header.split(" ")[1]
        BLACKLISTED_TOKENS.add(token)
        
        return jsonify({
            'message': f'User {current_user["username"]} logged out successfully'
        }), 200
        
    except IndexError:
        return jsonify({'message': 'Invalid authorization header format'}), 400
    except AttributeError as e:
        return jsonify({'message': 'Authorization header format error'}), 400
    except Exception as e:
        return jsonify({'message': 'An error occurred during logout'}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)