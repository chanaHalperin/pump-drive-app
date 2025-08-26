from sqlalchemy.exc import SQLAlchemyError

from models.GPS_coordinates import GPSCoordinates
from services.db import db
from utils.logger import ERROR_LOGGER, INFO_LOGGER


class TrackingService:

    @staticmethod
    def get_all():
        try:
            trackings= db.session.query(GPSCoordinates)
            INFO_LOGGER.info('Retrieved all trackings successfully.')
            return trackings
        except SQLAlchemyError as e:
            ERROR_LOGGER.error(f'Error retrieving trackings: {e}')
            return None

    @staticmethod
    def get_by_id(tracking_id):
        try:
            tracking = db.session.get(GPSCoordinates,tracking_id)
            if tracking:
                INFO_LOGGER.info(
                    f'Retrieved tracking with ID {tracking_id} successfully.')
                return tracking
            else:
                INFO_LOGGER.warning(f'Tracking with ID {tracking_id} not found.')
                return None
        except SQLAlchemyError as e:
            ERROR_LOGGER.error(f'Error retrieving tracking with ID {tracking_id}: {e}')
            return None

    @staticmethod
    def create(tracking_data):
        try:
            new_tracking = GPSCoordinates(**tracking_data)
            db.session.add(new_tracking)
            db.session.commit()
            INFO_LOGGER.info(f'Created new tracking with ID {new_tracking.id}.')
            return new_tracking
        except SQLAlchemyError as e:
            db.session.rollback()
            ERROR_LOGGER.error(f'Error creating tracking: {e}')
            return None

    @staticmethod
    def update(tracking_id, tracking_data):
        try:
            tracking = db.session.get(GPSCoordinates,tracking_id)
            if not tracking:
                INFO_LOGGER.warning(
                    f'Tracking with ID {tracking_id} not found for update.')
                return None

            for key, value in tracking_data.items():
                setattr(tracking, key, value)

            db.session.commit()
            INFO_LOGGER.info(f'Updated tracking with ID {tracking_id} successfully.')
            return tracking
        except SQLAlchemyError as e:
            db.session.rollback()
            ERROR_LOGGER.error(f'Error updating tracking with ID {tracking_id}: {e}')
            return None

    @staticmethod
    def delete(tracking_id):
        try:
            tracking = db.session.get(GPSCoordinates,tracking_id)
            if not tracking:
                INFO_LOGGER.warning(
                    f'Tracking with ID {tracking_id} not found for deletion.')
                return False

            db.session.delete(tracking)
            db.session.commit()
            INFO_LOGGER.info(f'Deleted tracking with ID {tracking_id} successfully.')
            return True
        except SQLAlchemyError as e:
            db.session.rollback()
            ERROR_LOGGER.error(f'Error deleting tracking with ID {tracking_id}: {e}')
            return False
