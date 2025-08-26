from sqlalchemy.exc import SQLAlchemyError

from models.status_types import StatusTypes
from services.db import db
from utils.logger import ERROR_LOGGER, INFO_LOGGER


class StatusTypeService:

    @staticmethod
    def get_all():
        try:
            status_types= db.session.query(StatusTypes)
            INFO_LOGGER.info('Retrieved all Status Types successfully.')
            return status_types
        except SQLAlchemyError as e:
            ERROR_LOGGER.error(f'Error retrieving Status Types: {e}')
            return None

    @staticmethod
    def get_by_id(status_types_id):
        try:
            status_types = db.session.get(StatusTypes,status_types_id)
            if status_types:
                INFO_LOGGER.info(
                    f'Retrieved status types with ID {status_types_id} successfully.')
                return status_types
            else:
                INFO_LOGGER.warning(f'Client with ID {status_types_id} not found.')
                return None
        except SQLAlchemyError as e:
            ERROR_LOGGER.error(
                f'Error retrieving status types with ID {status_types_id}: {e}')
            return None

    @staticmethod
    def create(status_types_data):
        try:
            new_status_types = StatusTypes(**status_types_data)
            db.session.add(new_status_types)
            db.session.commit()
            INFO_LOGGER.info(f'Created new status types with ID {new_status_types.id}.')
            return new_status_types
        except SQLAlchemyError as e:
            db.session.rollback()
            ERROR_LOGGER.error(f'Error creating status types: {e}')
            return None

    @staticmethod
    def update(status_types_id, status_types_data):
        try:
            status_types = db.session.get(StatusTypes,status_types_id)
            if not status_types:
                INFO_LOGGER.warning(
                    f'Status types with ID {status_types_id} not found for update.')
                return None

            for key, value in status_types_data.items():
                setattr(status_types, key, value)

            db.session.commit()
            INFO_LOGGER.info(
                f'Updated status types with ID {status_types_id} successfully.')
            return status_types
        except SQLAlchemyError as e:
            db.session.rollback()
            ERROR_LOGGER.error(
                f'Error updating status types with ID {status_types_id}: {e}')
            return None

    @staticmethod
    def delete(status_types_id):
        try:
            status_types = db.session.get(StatusTypes,status_types_id)
            if not status_types:
                INFO_LOGGER.warning(
                    f'Status types with ID {status_types_id} not found for deletion.')
                return False

            db.session.delete(status_types)
            db.session.commit()
            INFO_LOGGER.info(
                f'Deleted status types with ID {status_types_id} successfully.')
            return True
        except SQLAlchemyError as e:
            db.session.rollback()
            ERROR_LOGGER.error(
                f'Error deleting status types with ID {status_types_id}: {e}')
            return False
