from flask import Blueprint, jsonify, request

from middleware.auth_middleware import auth_required
from services.status_track import StatusTrackService
from utils.logger import ERROR_LOGGER, INFO_LOGGER


status_track_bp = Blueprint('status_tracks', __name__, url_prefix='/api/status-tracks')


@status_track_bp.route('/', methods=['GET'])
@auth_required
def get_all_status_tracks():
    status_tracks = StatusTrackService.get_all()
    if status_tracks is None:
        ERROR_LOGGER.error('Failed to retrieve status tracks')
        return jsonify({'error': 'Failed to retrieve status tracks'}), 500
    INFO_LOGGER.info('Retrieved all status tracks successfully')
    return jsonify([s.to_dict() for s in status_tracks]), 200


@status_track_bp.route('/<int:status_track_id>', methods=['GET'])
@auth_required
def get_status_track(status_track_id):
    status_track = StatusTrackService.get_by_id(status_track_id)
    if not status_track:
        ERROR_LOGGER.warning(f'Status track with ID {status_track_id} not found')
        return jsonify({'error': 'Status track not found'}), 404
    INFO_LOGGER.info(f'Retrieved status track with ID {status_track_id}')
    return jsonify(status_track.to_dict()), 200


@status_track_bp.route('/', methods=['POST'])
@auth_required
def create_status_track():
    status_track_data = request.json
    status_track = StatusTrackService.create(status_track_data)
    if not status_track:
        ERROR_LOGGER.error(f'Failed to create status track with data: {status_track_data}')  # noqa: E501
        return jsonify({'error': 'Failed to create status track'}), 400
    INFO_LOGGER.info(f'Created status track with ID {status_track.id}')
    return jsonify(status_track.to_dict()), 201


@status_track_bp.route('/<int:status_track_id>', methods=['PUT'])
@auth_required
def update_status_track(status_track_id):
    status_track_data = request.json
    status_track = StatusTrackService.update(status_track_id, status_track_data)
    if not status_track:
        ERROR_LOGGER.warning(f'Status track with ID {status_track_id} not found or update failed')  # noqa: E501
        return jsonify({'error': 'Status track not found or update failed'}), 404
    INFO_LOGGER.info(f'Updated status track with ID {status_track_id}')
    return jsonify(status_track.to_dict()), 200


@status_track_bp.route('/<int:status_track_id>', methods=['DELETE'])
@auth_required
def delete_status_track(status_track_id):
    success = StatusTrackService.delete(status_track_id)
    if not success:
        ERROR_LOGGER.warning(f'Status track with ID {status_track_id} not found or delete failed')  # noqa: E501
        return jsonify({'error': 'Status track not found or delete failed'}), 404
    INFO_LOGGER.info(f'Deleted status track with ID {status_track_id}')
    return jsonify({'message': 'Status track deleted successfully'}), 200
