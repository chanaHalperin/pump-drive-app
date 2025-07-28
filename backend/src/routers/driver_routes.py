from flask import Blueprint, jsonify, request
from utils.auth_helpers import extract_token_from_header, verify_token

driver_bp = Blueprint('driver', __name__)

@driver_bp.route('/routes', methods=['GET'])
def get_driver_routes():
    token = extract_token_from_header(request)
    if not token:
        return jsonify({'message': 'נדרש אישור גישה'}), 401

    user_data = verify_token(token)
    if not user_data:
        return jsonify({'message': 'אישור לא תקף'}), 401

    if user_data['role'] != 'driver':
        return jsonify({'message': 'גישה מוגבלת לנהגים בלבד'}), 403

    return jsonify({
        'message': f'נתיבים עבור {user_data["name"]}',
        'truck_id': user_data.get('truck_id'),
        'routes': []
    }), 200
