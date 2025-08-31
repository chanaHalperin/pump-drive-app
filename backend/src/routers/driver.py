from flask import Blueprint, jsonify, request

from middleware.auth_middleware import auth_required
from services.driver import DriverService
from utils.logger import ERROR_LOGGER, INFO_LOGGER


drivers_bp = Blueprint('drivers', __name__, url_prefix='/api/drivers')


@drivers_bp.route('/', methods=['GET'])
@auth_required
def get_all_drivers():
    drivers = DriverService.get_all()
    if drivers is None:
        ERROR_LOGGER.error('Failed to retrieve drivers')
        return jsonify({'error': 'Failed to retrieve drivers'}), 500
    INFO_LOGGER.info('Retrieved all drivers successfully')
    return jsonify([d.to_dict() for d in drivers]), 200


@drivers_bp.route('/<int:driver_id>', methods=['GET'])
@auth_required
def get_driver(driver_id):
    driver = DriverService.get_by_id(driver_id)
    if not driver:
        ERROR_LOGGER.warning(f'Driver with ID {driver_id} not found')
        return jsonify({'error': 'Driver not found'}), 404
    INFO_LOGGER.info(f'Retrieved driver with ID {driver_id}')
    return jsonify(driver.to_dict()), 200


@drivers_bp.route('/', methods=['POST'])
@auth_required
def create_driver():
    driver_data = request.json
    driver = DriverService.create(driver_data)
    if not driver:
        ERROR_LOGGER.error(f'Failed to create driver with data: {driver_data}')
        return jsonify({'error': 'Failed to create driver'}), 400
    INFO_LOGGER.info(f'Created driver with ID {driver.id}')
    return jsonify(driver.to_dict()), 201


@drivers_bp.route('/<int:driver_id>', methods=['PUT'])
@auth_required
def update_driver(driver_id):
    driver_data = request.json
    driver = DriverService.update(driver_id, driver_data)
    if not driver:
        ERROR_LOGGER.warning(f'Driver with ID {driver_id} not found or update failed')
        return jsonify({'error': 'Driver not found or update failed'}), 404
    INFO_LOGGER.info(f'Updated driver with ID {driver_id}')
    return jsonify(driver.to_dict()), 200


@drivers_bp.route('/<int:driver_id>', methods=['DELETE'])
@auth_required
def delete_driver(driver_id):
    success = DriverService.delete(driver_id)
    if not success:
        ERROR_LOGGER.warning(f'Driver with ID {driver_id} not found or delete failed')
        return jsonify({'error': 'Driver not found or delete failed'}), 404
    INFO_LOGGER.info(f'Deleted driver with ID {driver_id}')
    return jsonify({'message': 'Driver deleted successfully'}), 200
