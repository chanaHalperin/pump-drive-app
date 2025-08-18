from flask import Blueprint, jsonify, request

from middleware.auth_middleware import auth_required
from services.GPS_Tracking import add_pump_track_row


tracking_bp = Blueprint('tracking', __name__, url_prefix='/pumps')

@tracking_bp.route('/add-pump-track-row', methods=['POST'])
@auth_required
def add_pump_track():
    data, status = add_pump_track_row(request.json)
    return jsonify(data), status
