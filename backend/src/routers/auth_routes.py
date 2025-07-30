from flask import Blueprint, request, jsonify
from src.services.auth_service import authenticate_user
from src.utils.jwt_helpers import generate_token

auth_bp = Blueprint("auth", __name__, url_prefix="/auth")


@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json()
    if not data or not data.get("username") or not data.get("password"):
        return jsonify({"message": "Username and password required"}), 400

    user = authenticate_user(data["username"].strip(), data["password"])
    if not user:
        return jsonify({"message": "Invalid credentials"}), 401

    token = generate_token(user)

    response = {
        "message": "Login successful",
        "token": token,
        "user": {
            "id": user["id"],
            "name": user["name"],
            "username": user["username"],
            "role": user["role"]
        }
    }

    if user["role"] == "driver":
        response["user"]["truck_id"] = user.get("truck_id")
        response["user"]["license_number"] = user.get("license_number")

    return jsonify(response), 200


@auth_bp.route('/logout', methods=['POST'])
def logout():
    return jsonify({"message": "Logged out successfully"}), 200
