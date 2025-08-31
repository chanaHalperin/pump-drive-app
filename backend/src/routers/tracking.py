from flask import Blueprint, jsonify, request

from middleware.auth_middleware import auth_required
from services.tracking import TrackingService
from utils.logger import ERROR_LOGGER, INFO_LOGGER


tracking_bp = Blueprint('trackings', __name__, url_prefix='/api/trackings')


@tracking_bp.route('/', methods=['GET'])
@auth_required
def get_all_tracking_info():
    tracking_info = TrackingService.get_all()
    if tracking_info is None:
        ERROR_LOGGER.error('Failed to retrieve tracking information')
        return jsonify({'error': 'Failed to retrieve tracking information'}), 500
    INFO_LOGGER.info('Retrieved all tracking information successfully')
    return jsonify([t.to_dict() for t in tracking_info]), 200


@tracking_bp.route('/<int:tracking_id>', methods=['GET'])
@auth_required
def get_tracking_info(tracking_id):
    tracking_info = TrackingService.get_by_id(tracking_id)
    if not tracking_info:
        ERROR_LOGGER.warning(f'Tracking info with ID {tracking_id} not found')
        return jsonify({'error': 'Tracking information not found'}), 404
    INFO_LOGGER.info(f'Retrieved tracking info with ID {tracking_id}')
    return jsonify(tracking_info.to_dict()), 200


@tracking_bp.route('/', methods=['POST'])
@auth_required
def create_tracking_info():
    tracking_data = request.json
    tracking_info_dict, status_code = TrackingService.create(tracking_data)
    if not status_code == 201:
        ERROR_LOGGER.error(f'Failed to create tracking info with data: {tracking_data}')
        return jsonify({'error': 'Failed to create tracking information'}), status_code
    INFO_LOGGER.info(f"Created tracking info with ID {tracking_info_dict['id']}")
    return jsonify(tracking_info_dict.to_dict()), status_code


@tracking_bp.route('/<int:tracking_id>', methods=['PUT'])
@auth_required
def update_tracking_info(tracking_id):
    tracking_data = request.json
    tracking_info = TrackingService.update(tracking_id, tracking_data)
    if not tracking_info:
        ERROR_LOGGER.warning(f'Tracking info with ID {tracking_id} not found or update failed')  # noqa: E501
        return jsonify({'error': 'Tracking information not found or update failed'}), 404  # noqa: E501
    INFO_LOGGER.info(f'Updated tracking info with ID {tracking_id}')
    return jsonify(tracking_info.to_dict()), 200


@tracking_bp.route('/<int:tracking_id>', methods=['DELETE'])
@auth_required
def delete_tracking_info(tracking_id):
    success = TrackingService.delete(tracking_id)
    if not success:
        ERROR_LOGGER.warning(f'Tracking info with ID {tracking_id} not found or delete failed')  # noqa: E501
        return jsonify({'error': 'Tracking information not found or delete failed'}), 404  # noqa: E501
    INFO_LOGGER.info(f'Deleted tracking info with ID {tracking_id}')
    return jsonify({'message': 'Tracking information deleted successfully'}), 200
