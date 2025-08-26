from sqlalchemy.exc import SQLAlchemyError

from models.status_history import StatusHistory
from services.db import db
from utils.logger import ERROR_LOGGER, INFO_LOGGER


class StatusTrackService:

    @staticmethod
    def get_all():
        try:
            StatusTracks= db.session.query(StatusHistory)
            INFO_LOGGER.info('Retrieved all Status Tracks successfully.')
            return StatusTracks
        except SQLAlchemyError as e:
            ERROR_LOGGER.error(f'Error retrieving Status Tracks: {e}')
            return None

    @staticmethod
    def get_by_id(StatusTrack_id):
        try:
            StatusTrack = db.session.get(StatusHistory,StatusTrack_id)
            if StatusTrack:
                INFO_LOGGER.info(
                    f'Retrieved Status Track with ID {StatusTrack_id} successfully.')
                return StatusTrack
            else:
                INFO_LOGGER.warning(f'Status Track with ID {StatusTrack_id} not found.')
                return None
        except SQLAlchemyError as e:
            ERROR_LOGGER.error(
                f'Error retrieving Status Track with ID {StatusTrack_id}: {e}')
            return None

    @staticmethod
    def create(StatusTrack_data):
        try:
            new_StatusTrack = StatusHistory(**StatusTrack_data)
            db.session.add(new_StatusTrack)
            db.session.commit()
            INFO_LOGGER.info(f'Created new Status Track with ID {new_StatusTrack.id}.')
            return new_StatusTrack
        except SQLAlchemyError as e:
            db.session.rollback()
            ERROR_LOGGER.error(f'Error creating Status Track: {e}')
            return None

    @staticmethod
    def update(StatusTrack_id, StatusTrack_data):
        try:
            StatusTrack = db.session.get(StatusHistory,StatusTrack_id)
            if not StatusTrack:
                INFO_LOGGER.warning(
                    f'Status Track with ID {StatusTrack_id} not found for update.')
                return None

            for key, value in StatusTrack_data.items():
                setattr(StatusTrack, key, value)

            db.session.commit()
            INFO_LOGGER.info(
                f'Updated Status Track with ID {StatusTrack_id} successfully.')
            return StatusTrack
        except SQLAlchemyError as e:
            db.session.rollback()
            ERROR_LOGGER.error(
                f'Error updating Status Track with ID {StatusTrack_id}: {e}')
            return None

    @staticmethod
    def delete(StatusTrack_id):
        try:
            StatusTrack = db.session.get(StatusHistory,StatusTrack_id)
            if not StatusTrack:
                INFO_LOGGER.warning(
                    f'Status Track with ID {StatusTrack_id} not found for deletion.')
                return False

            db.session.delete(StatusTrack)
            db.session.commit()
            INFO_LOGGER.info(
                f'Deleted Status Track with ID {StatusTrack_id} successfully.')
            return True
        except SQLAlchemyError as e:
            db.session.rollback()
            ERROR_LOGGER.error(
                f'Error deleting Status Track with ID {StatusTrack_id}: {e}')
            return False
