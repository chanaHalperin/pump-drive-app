from flask import Blueprint, jsonify, request

from middleware.auth_middleware import auth_required
from services.tracking import TrackingService


tracking_bp = Blueprint('tracking', __name__, url_prefix='/pumps')

@tracking_bp.route('/add-pump-track-row', methods=['POST'])
@auth_required
def add_pump_track():
    data, status = TrackingService.create(request.json)
    return jsonify(data), status
