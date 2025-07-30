from flask import Blueprint, jsonify
from src.middleware.auth_middleware import auth_required

driver_bp = Blueprint("driver", __name__, url_prefix="/driver")

@driver_bp.route("/routes", methods=["GET"])
@auth_required
def get_driver_routes():
    return jsonify({"routes": [], "message": "Protected driver routes"}), 200