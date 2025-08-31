from flask import Blueprint, jsonify, request

from middleware.auth_middleware import auth_required
from services.finish_concrete import FinishConcreteService
from utils.logger import ERROR_LOGGER, INFO_LOGGER


FinishConcrete_bp = Blueprint('finish_concrete', __name__, url_prefix='/api/finish-concrete')  # noqa: E501


@FinishConcrete_bp.route('/', methods=['GET'])
@auth_required
def get_all_finish_concrete():
    finish_concrete = FinishConcreteService.get_all()
    if finish_concrete is None:
        ERROR_LOGGER.error('Failed to retrieve finish concrete records')
        return jsonify({'error': 'Failed to retrieve finish concrete'}), 500
    INFO_LOGGER.info('Retrieved all finish concrete records successfully')
    return jsonify([f.to_dict() for f in finish_concrete]), 200


@FinishConcrete_bp.route('/<int:finish_concrete_id>', methods=['GET'])
@auth_required
def get_finish_concrete(finish_concrete_id):
    finish_concrete = FinishConcreteService.get_by_id(finish_concrete_id)
    if not finish_concrete:
        ERROR_LOGGER.warning(f'Finish concrete with ID {finish_concrete_id} not found')
        return jsonify({'error': 'Finish concrete not found'}), 404
    INFO_LOGGER.info(f'Retrieved finish concrete with ID {finish_concrete_id}')
    return jsonify(finish_concrete.to_dict()), 200


@FinishConcrete_bp.route('/', methods=['POST'])
@auth_required
def create_finish_concrete():
    finish_concrete_data = request.json
    finish_concrete = FinishConcreteService.create(finish_concrete_data)
    if not finish_concrete:
        ERROR_LOGGER.error(f'Failed to create finish concrete with data: {finish_concrete_data}')  # noqa: E501
        return jsonify({'error': 'Failed to create finish concrete'}), 400
    INFO_LOGGER.info(f'Created finish concrete with ID {finish_concrete.id}')
    return jsonify(finish_concrete.to_dict()), 201


@FinishConcrete_bp.route('/<int:finish_concrete_id>', methods=['PUT'])
@auth_required
def update_finish_concrete(finish_concrete_id):
    finish_concrete_data = request.json
    finish_concrete = FinishConcreteService.update(finish_concrete_id, finish_concrete_data)  # noqa: E501
    if not finish_concrete:
        ERROR_LOGGER.warning(f'Finish concrete with ID {finish_concrete_id} not found or update failed')  # noqa: E501
        return jsonify({'error': 'Finish concrete not found or update failed'}), 404
    INFO_LOGGER.info(f'Updated finish concrete with ID {finish_concrete_id}')
    return jsonify(finish_concrete.to_dict()), 200


@FinishConcrete_bp.route('/<int:finish_concrete_id>', methods=['DELETE'])
@auth_required
def delete_finish_concrete(finish_concrete_id):
    success = FinishConcreteService.delete(finish_concrete_id)
    if not success:
        ERROR_LOGGER.warning(f'Finish concrete with ID {finish_concrete_id} not found or delete failed')  # noqa: E501
        return jsonify({'error': 'Finish concrete not found or delete failed'}), 404
    INFO_LOGGER.info(f'Deleted finish concrete with ID {finish_concrete_id}')
    return jsonify({'message': 'Finish concrete deleted successfully'}), 200
