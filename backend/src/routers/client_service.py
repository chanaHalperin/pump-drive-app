from flask import Blueprint, jsonify, request

from middleware.auth_middleware import auth_required
from services.client import ClientService
from utils.logger import ERROR_LOGGER, INFO_LOGGER


clients_bp = Blueprint('clients', __name__, url_prefix='/api/clients')


@clients_bp.route('/', methods=['GET'])
@auth_required
def get_all_clients():
    clients = ClientService.get_all()
    if clients is None:
        ERROR_LOGGER.error('Failed to retrieve clients')
        return jsonify({'error': 'Failed to retrieve clients'}), 500
    INFO_LOGGER.info('Retrieved all clients successfully')
    return jsonify([c.to_dict() for c in clients]), 200


@clients_bp.route('/<int:client_id>', methods=['GET'])
@auth_required
def get_client(client_id):
    client = ClientService.get_by_id(client_id)
    if not client:
        ERROR_LOGGER.warning(f'Client with ID {client_id} not found')
        return jsonify({'error': 'Client not found'}), 404
    INFO_LOGGER.info(f'Retrieved client with ID {client_id}')
    return jsonify(client.to_dict()), 200


@clients_bp.route('/', methods=['POST'])
@auth_required
def create_client():
    client_data = request.json
    client = ClientService.create(client_data)
    if not client:
        ERROR_LOGGER.error(f'Failed to create client with data: {client_data}')
        return jsonify({'error': 'Failed to create client'}), 400
    INFO_LOGGER.info(f'Created client with ID {client.id}')
    return jsonify(client.to_dict()), 201


@clients_bp.route('/<int:client_id>', methods=['PUT'])
@auth_required
def update_client(client_id):
    client_data = request.json
    client = ClientService.update(client_id, client_data)
    if not client:
        ERROR_LOGGER.warning(f'Client with ID {client_id} not found or update failed')
        return jsonify({'error': 'Client not found or update failed'}), 404
    INFO_LOGGER.info(f'Updated client with ID {client_id}')
    return jsonify(client.to_dict()), 200


@clients_bp.route('/<int:client_id>', methods=['DELETE'])
@auth_required
def delete_client(client_id):
    success = ClientService.delete(client_id)
    if not success:
        ERROR_LOGGER.warning(f'Client with ID {client_id} not found or delete failed')
        return jsonify({'error': 'Client not found or delete failed'}), 404
    INFO_LOGGER.info(f'Deleted client with ID {client_id}')
    return jsonify({'message': 'Client deleted successfully'}), 200
