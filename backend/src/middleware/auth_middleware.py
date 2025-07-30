from flask import request, jsonify
from functools import wraps
from src.utils.jwt_helpers import verify_token

def auth_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        auth_header = request.headers.get("Authorization")
        if not auth_header or not auth_header.startswith("Bearer "):
            return jsonify({"message": "Unauthorized"}), 401
        token = auth_header.split(" ")[1]
        user_data = verify_token(token)
        if not user_data:
            return jsonify({"message": "Invalid or expired token"}), 401
        return f(*args, **kwargs)
    return decorated
