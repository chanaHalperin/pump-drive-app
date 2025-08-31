from flask import Blueprint, jsonify, request

from middleware.auth_middleware import auth_required
from services.casting import CastingService
from utils.logger import ERROR_LOGGER, INFO_LOGGER


casting_bp = Blueprint('castings', __name__, url_prefix='/api/castings')


@casting_bp.route('/', methods=['GET'])
@auth_required
def get_all_casting():
    casting = CastingService.get_all()
    if casting is None:
        ERROR_LOGGER.error('Failed to retrieve casting information')
        return jsonify({'error': 'Failed to retrieve casting information'}), 500
    INFO_LOGGER.info('Retrieved all casting records successfully')
    return jsonify([c.to_dict() for c in casting]), 200


@casting_bp.route('/<int:casting_id>', methods=['GET'])
@auth_required
def get_casting(casting_id):
    casting = CastingService.get_by_id(casting_id)
    if not casting:
        ERROR_LOGGER.warning(f'Casting with ID {casting_id} not found')
        return jsonify({'error': 'Casting not found'}), 404
    INFO_LOGGER.info(f'Retrieved casting with ID {casting_id}')
    return jsonify(casting.to_dict()), 200


@casting_bp.route('/', methods=['POST'])
@auth_required
def create_casting():
    casting_data = request.json
    casting = CastingService.create(casting_data)
    if not casting:
        ERROR_LOGGER.error(f'Failed to create casting with data: {casting_data}')
        return jsonify({'error': 'Failed to create casting'}), 400
    INFO_LOGGER.info(f'Created casting with ID {casting.id}')
    return jsonify(casting.to_dict()), 201


@casting_bp.route('/<int:casting_id>', methods=['PUT'])
@auth_required
def update_casting(casting_id):
    casting_data = request.json
    casting = CastingService.update(casting_id, casting_data)
    if not casting:
        ERROR_LOGGER.warning(f'Casting with ID {casting_id} not found or update failed')
        return jsonify({'error': 'Casting not found or update failed'}), 404
    INFO_LOGGER.info(f'Updated casting with ID {casting_id}')
    return jsonify(casting.to_dict()), 200


@casting_bp.route('/<int:casting_id>', methods=['DELETE'])
@auth_required
def delete_casting(casting_id):
    success = CastingService.delete(casting_id)
    if not success:
        ERROR_LOGGER.warning(f'Casting with ID {casting_id} not found or delete failed')
        return jsonify({'error': 'Casting not found or delete failed'}), 404
    INFO_LOGGER.info(f'Deleted casting with ID {casting_id}')
    return jsonify({'message': 'Casting deleted successfully'}), 200
