from flask import Blueprint, jsonify, request

from middleware.auth_middleware import auth_required
from services.pump import PumpService
from utils.logger import ERROR_LOGGER, INFO_LOGGER


pumps_bp = Blueprint('pumps', __name__, url_prefix='/api/pumps')


@pumps_bp.route('/', methods=['GET'])
@auth_required
def get_all_pumps():
    pumps = PumpService.get_all()
    if pumps is None:
        ERROR_LOGGER.error('Failed to retrieve pumps')
        return jsonify({'error': 'Failed to retrieve pumps'}), 500
    INFO_LOGGER.info('Retrieved all pumps successfully')
    return jsonify([p.to_dict() for p in pumps]), 200


@pumps_bp.route('/<int:pump_id>', methods=['GET'])
@auth_required
def get_pump(pump_id):
    pump = PumpService.get_by_id(pump_id)
    if not pump:
        ERROR_LOGGER.warning(f'Pump with ID {pump_id} not found')
        return jsonify({'error': 'Pump not found'}), 404
    INFO_LOGGER.info(f'Retrieved pump with ID {pump_id}')
    return jsonify(pump.to_dict()), 200


@pumps_bp.route('/', methods=['POST'])
@auth_required
def create_pump():
    pump_data = request.json
    pump = PumpService.create(pump_data)
    if not pump:
        ERROR_LOGGER.error(f'Failed to create pump with data: {pump_data}')
        return jsonify({'error': 'Failed to create pump'}), 400
    INFO_LOGGER.info(f'Created pump with ID {pump.id}')
    return jsonify(pump.to_dict()), 201


@pumps_bp.route('/<int:pump_id>', methods=['PUT'])
@auth_required
def update_pump(pump_id):
    pump_data = request.json
    pump = PumpService.update(pump_id, pump_data)
    if not pump:
        ERROR_LOGGER.warning(f'Pump with ID {pump_id} not found or update failed')
        return jsonify({'error': 'Pump not found or update failed'}), 404
    INFO_LOGGER.info(f'Updated pump with ID {pump_id}')
    return jsonify(pump.to_dict()), 200


@pumps_bp.route('/<int:pump_id>', methods=['DELETE'])
@auth_required
def delete_pump(pump_id):
    success = PumpService.delete(pump_id)
    if not success:
        ERROR_LOGGER.warning(f'Pump with ID {pump_id} not found or delete failed')
        return jsonify({'error': 'Pump not found or delete failed'}), 404
    INFO_LOGGER.info(f'Deleted pump with ID {pump_id}')
    return jsonify({'message': 'Pump deleted successfully'}), 200
