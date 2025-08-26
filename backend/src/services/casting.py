from sqlalchemy.exc import SQLAlchemyError

from models.dictionary_tables import tbl_Castings
from services.db import db
from utils.logger import ERROR_LOGGER, INFO_LOGGER


class CastingService:

    @staticmethod
    def get_all():
        try:
            castings= db.session.query(tbl_Castings)
            INFO_LOGGER.info('Retrieved all castings successfully.')
            return castings
        except SQLAlchemyError as e:
            ERROR_LOGGER.error(f'Error retrieving castings: {e}')
            return None

    @staticmethod
    def get_by_id(casting_id):
        try:
            casting = db.session.get(tbl_Castings,casting_id)
            if casting:
                INFO_LOGGER.info(
                    f'Retrieved casting with ID {casting_id} successfully.')
                return casting
            else:
                INFO_LOGGER.warning(f'Casting with ID {casting_id} not found.')
                return None
        except SQLAlchemyError as e:
            ERROR_LOGGER.error(f'Error retrieving casting with ID {casting_id}: {e}')
            return None

    @staticmethod
    def create(casting_data):
        try:
            new_casting = tbl_Castings(**casting_data)
            db.session.add(new_casting)
            db.session.commit()
            INFO_LOGGER.info(f'Created new casting with ID {new_casting.id}.')
            return new_casting
        except SQLAlchemyError as e:
            db.session.rollback()
            ERROR_LOGGER.error(f'Error creating casting: {e}')
            return None

    @staticmethod
    def update(casting_id, casting_data):
        try:
            casting = db.session.get(tbl_Castings,casting_id)
            if not casting:
                INFO_LOGGER.warning(
                    f'Casting with ID {casting_id} not found for update.')
                return None

            for key, value in casting_data.items():
                setattr(casting, key, value)

            db.session.commit()
            INFO_LOGGER.info(f'Updated casting with ID {casting_id} successfully.')
            return casting
        except SQLAlchemyError as e:
            db.session.rollback()
            ERROR_LOGGER.error(f'Error updating casting with ID {casting_id}: {e}')
            return None

    @staticmethod
    def delete(casting_id):
        try:
            casting = db.session.get(tbl_Castings,casting_id)
            if not casting:
                INFO_LOGGER.warning(
                    f'Casting with ID {casting_id} not found for deletion.')
                return False

            db.session.delete(casting)
            db.session.commit()
            INFO_LOGGER.info(f'Deleted casting with ID {casting_id} successfully.')
            return True
        except SQLAlchemyError as e:
            db.session.rollback()
            ERROR_LOGGER.error(f'Error deleting casting with ID {casting_id}: {e}')
            return False
