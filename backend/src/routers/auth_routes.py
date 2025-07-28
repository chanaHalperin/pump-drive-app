from flask import Blueprint, request, jsonify
from models.transport_users import TRANSPORT_USERS
from utils.auth_helpers import (
    verify_password,
    generate_token,
    extract_token_from_header,
    verify_token,
    activate_token,
    deactivate_token
)

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/login', methods=['POST'])
def login():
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

        token = generate_token(user)
        activate_token(token)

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
    except Exception:
        return jsonify({'message': 'שגיאה במערכת. נסה שוב מאוחר יותר'}), 500


@auth_bp.route('/logout', methods=['POST'])
def logout():
    try:
        token = extract_token_from_header(request)
        if not token:
            return jsonify({'message': 'לא נמצא אישור גישה'}), 400

        deactivate_token(token)
        return jsonify({'message': 'התנתקת בהצלחה מהמערכת'}), 200

    except Exception:
        return jsonify({'message': 'שגיאה בהתנתקות'}), 500


@auth_bp.route('/verify', methods=['GET'])
def verify_session():
    token = extract_token_from_header(request)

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
