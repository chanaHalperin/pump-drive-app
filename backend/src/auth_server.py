from flask import Flask, request, jsonify
import jwt
import bcrypt
import os
from datetime import datetime, timedelta
from functools import wraps

app = Flask(__name__)

SECRET_KEY = os.getenv('JWT_SECRET_KEY', 'concrete-transport-secret-2024')
TOKEN_EXPIRATION_HOURS = 8

TRANSPORT_USERS = {
    "driver001": {
        "id": "driver001",
        "name": "יוסי כהן",
        "username": "driver001",
        "password": bcrypt.hashpw("yossi2024".encode('utf-8'), bcrypt.gensalt()),
        "role": "driver",
        "license_number": "DRV-2024-001",
        "truck_id": "TRK-101",
        "is_active": True
    },
    "dispatcher": {
        "id": "dispatcher001", 
        "name": "שרה לוי",
        "username": "dispatcher",
        "password": bcrypt.hashpw("sarah2024".encode('utf-8'), bcrypt.gensalt()),
        "role": "dispatcher",
        "department": "logistics",
        "is_active": True
    },
    "manager": {
        "id": "manager001",
        "name": "דוד אברהם", 
        "username": "manager",
        "password": bcrypt.hashpw("david2024".encode('utf-8'), bcrypt.gensalt()),
        "role": "manager",
        "department": "operations",
        "permissions": ["view_all", "approve_routes", "manage_drivers"],
        "is_active": True
    }
}

ACTIVE_SESSIONS = set()

def verify_password(stored_password, provided_password):
    return bcrypt.checkpw(provided_password.encode('utf-8'), stored_password)

def generate_transport_token(user_data):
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

def driver_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = extract_token_from_header()
        if not token:
            return jsonify({'message': 'נדרש אישור גישה'}), 401
            
        user_data = verify_token(token)
        if not user_data:
            return jsonify({'message': 'אישור גישה לא תקף'}), 401
            
        if user_data['role'] != 'driver':
            return jsonify({'message': 'גישה מוגבלת לנהגים בלבד'}), 403
            
        return f(user_data, *args, **kwargs)
    return decorated

def extract_token_from_header():
    if 'Authorization' not in request.headers:
        return None
        
    auth_header = request.headers['Authorization']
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

@app.route('/api/transport/login', methods=['POST'])
def transport_login():
    try:
        login_data = request.get_json()
        
        if not login_data or not login_data.get('username') or not login_data.get('password'):
            return jsonify({'message': 'נדרש שם משתמש וסיסמה'}), 400
        
        username = login_data['username'].strip()
        password = login_data['password']
        
        if username not in TRANSPORT_USERS:
            return jsonify({'message': 'פרטי התחברות שגויים'}), 401
        
        user = TRANSPORT_USERS[username]
        
        if not user.get('is_active', True):
            return jsonify({'message': 'חשבון המשתמש חסום. פנה למנהל המערכת'}), 403
        
        if not verify_password(user['password'], password):
            return jsonify({'message': 'פרטי התחברות שגויים'}), 401
        
        token = generate_transport_token(user)
        ACTIVE_SESSIONS.add(token)
        
        response_data = {
            'message': f'ברוך הבא, {user["name"]}',
            'token': token,
            'user': {
                'id': user['id'],
                'name': user['name'],
                'username': user['username'],
                'role': user['role']
            }
        }
        
        if user['role'] == 'driver':
            response_data['user']['truck_id'] = user.get('truck_id')
            response_data['user']['license_number'] = user.get('license_number')
        
        return jsonify(response_data), 200
        
    except ValueError:
        return jsonify({'message': 'פורמט נתונים שגוי'}), 400
    except jwt.PyJWTError:
        return jsonify({'message': 'שגיאה ביצירת אישור גישה'}), 500
    except Exception as e:
        return jsonify({'message': 'שגיאה במערכת. נסה שוב מאוחר יותר'}), 500

@app.route('/api/transport/logout', methods=['POST'])
def transport_logout():
    try:
        token = extract_token_from_header()
        
        if not token:
            return jsonify({'message': 'לא נמצא אישור גישה'}), 400
        
        ACTIVE_SESSIONS.discard(token)
        
        return jsonify({'message': 'התנתקת בהצלחה מהמערכת'}), 200
        
    except Exception as e:
        return jsonify({'message': 'שגיאה בהתנתקות'}), 500

@app.route('/api/transport/verify', methods=['GET'])
def verify_session():
    token = extract_token_from_header()
    
    if not token:
        return jsonify({'valid': False, 'message': 'אין אישור גישה'}), 401
    
    user_data = verify_token(token)
    
    if not user_data:
        return jsonify({'valid': False, 'message': 'אישור גישה לא תקף'}), 401
    
    return jsonify({
        'valid': True,
        'user': user_data,
        'message': 'סשן פעיל'
    }), 200

@app.route('/api/transport/driver/routes', methods=['GET'])
@driver_required
def get_driver_routes(current_driver):
    return jsonify({
        'message': f'נתיבים עבור {current_driver["name"]}',
        'truck_id': current_driver['truck_id'],
        'routes': []  # כאן יהיו הנתיבים מהDB
    }), 200

if __name__ == '__main__':
    app.run(debug=True, port=5000, host='0.0.0.0')