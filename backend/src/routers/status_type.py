from flask import Blueprint, jsonify, request

from middleware.auth_middleware import auth_required
from services.status_type import StatusTypeService
from utils.logger import ERROR_LOGGER, INFO_LOGGER


status_types_bp = Blueprint('status_types', __name__, url_prefix='/api/status-types')


@status_types_bp.route('/', methods=['GET'])
@auth_required
def get_all_status_types():
    status_types = StatusTypeService.get_all()
    if status_types is None:
        ERROR_LOGGER.error('Failed to retrieve status types')
        return jsonify({'error': 'Failed to retrieve status types'}), 500
    INFO_LOGGER.info('Retrieved all status types successfully')
    return jsonify([s.to_dict() for s in status_types]), 200


@status_types_bp.route('/<int:status_type_id>', methods=['GET'])
@auth_required
def get_status_type(status_type_id):
    status_type = StatusTypeService.get_by_id(status_type_id)
    if not status_type:
        ERROR_LOGGER.warning(f'Status type with ID {status_type_id} not found')
        return jsonify({'error': 'Status type not found'}), 404
    INFO_LOGGER.info(f'Retrieved status type with ID {status_type_id}')
    return jsonify(status_type.to_dict()), 200


@status_types_bp.route('/', methods=['POST'])
@auth_required
def create_status_type():
    status_type_data = request.json
    status_type = StatusTypeService.create(status_type_data)
    if not status_type:
        ERROR_LOGGER.error(f'Failed to create status type with data: {status_type_data}')  # noqa: E501
        return jsonify({'error': 'Failed to create status type'}), 400
    INFO_LOGGER.info(f'Created status type with ID {status_type.id}')
    return jsonify(status_type.to_dict()), 201


@status_types_bp.route('/<int:status_type_id>', methods=['PUT'])
@auth_required
def update_status_type(status_type_id):
    status_type_data = request.json
    status_type = StatusTypeService.update(status_type_id, status_type_data)
    if not status_type:
        ERROR_LOGGER.warning(f'Status type with ID {status_type_id} not found or update failed')  # noqa: E501
        return jsonify({'error': 'Status type not found or update failed'}), 404
    INFO_LOGGER.info(f'Updated status type with ID {status_type_id}')
    return jsonify(status_type.to_dict()), 200


@status_types_bp.route('/<int:status_type_id>', methods=['DELETE'])
@auth_required
def delete_status_type(status_type_id):
    success = StatusTypeService.delete(status_type_id)
    if not success:
        ERROR_LOGGER.warning(f'Status type with ID {status_type_id} not found or delete failed')  # noqa: E501
        return jsonify({'error': 'Status type not found or delete failed'}), 404
    INFO_LOGGER.info(f'Deleted status type with ID {status_type_id}')
    return jsonify({'message': 'Status type deleted successfully'}), 200
