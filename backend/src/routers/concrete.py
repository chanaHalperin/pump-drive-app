from flask import Blueprint, jsonify, request

from middleware.auth_middleware import auth_required
from services.concrete import ConcreteService
from utils.logger import ERROR_LOGGER, INFO_LOGGER


concretes_bp = Blueprint('concretes', __name__, url_prefix='/api/concretes')


@concretes_bp.route('/', methods=['GET'])
@auth_required
def get_all_concrete():
    concrete = ConcreteService.get_all()
    if concrete is None:
        ERROR_LOGGER.error('Failed to retrieve concrete information')
        return jsonify({'error': 'Failed to retrieve concrete information'}), 500
    INFO_LOGGER.info('Retrieved all concrete records successfully')
    return jsonify([c.to_dict() for c in concrete]), 200


@concretes_bp.route('/<int:concrete_id>', methods=['GET'])
@auth_required
def get_concrete(concrete_id):
    concrete = ConcreteService.get_by_id(concrete_id)
    if not concrete:
        ERROR_LOGGER.warning(f'Concrete with ID {concrete_id} not found')
        return jsonify({'error': 'Concrete not found'}), 404
    INFO_LOGGER.info(f'Retrieved concrete with ID {concrete_id}')
    return jsonify(concrete.to_dict()), 200


@concretes_bp.route('/', methods=['POST'])
@auth_required
def create_concrete():
    concrete_data = request.json
    concrete = ConcreteService.create(concrete_data)
    if not concrete:
        ERROR_LOGGER.error(f'Failed to create concrete with data: {concrete_data}')
        return jsonify({'error': 'Failed to create concrete'}), 400
    INFO_LOGGER.info(f'Created concrete with ID {concrete.id}')
    return jsonify(concrete.to_dict()), 201


@concretes_bp.route('/<int:concrete_id>', methods=['PUT'])
@auth_required
def update_concrete(concrete_id):
    concrete_data = request.json
    concrete = ConcreteService.update(concrete_id, concrete_data)
    if not concrete:
        ERROR_LOGGER.warning(f'Concrete with ID {concrete_id} not found or update failed')  # noqa: E501
        return jsonify({'error': 'Concrete not found or update failed'}), 404
    INFO_LOGGER.info(f'Updated concrete with ID {concrete_id}')
    return jsonify(concrete.to_dict()), 200


@concretes_bp.route('/<int:concrete_id>', methods=['DELETE'])
@auth_required
def delete_concrete(concrete_id):
    success = ConcreteService.delete(concrete_id)
    if not success:
        ERROR_LOGGER.warning(f'Concrete with ID {concrete_id} not found or delete failed')  # noqa: E501
        return jsonify({'error': 'Concrete not found or delete failed'}), 404
    INFO_LOGGER.info(f'Deleted concrete with ID {concrete_id}')
    return jsonify({'message': 'Concrete deleted successfully'}), 200
