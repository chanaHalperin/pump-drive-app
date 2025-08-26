from sqlalchemy.exc import SQLAlchemyError

from models.dictionary_tables import tbl_FinishConcretes
from services.db import db
from utils.logger import ERROR_LOGGER, INFO_LOGGER


class FinishConcreteService:

    @staticmethod
    def get_all():
        try:
            finish_concretes= db.session.query(tbl_FinishConcretes)
            INFO_LOGGER.info('Retrieved all finish concretes successfully.')
            return finish_concretes
        except SQLAlchemyError as e:
            ERROR_LOGGER.error(f'Error retrieving finish concretes: {e}')
            return None

    @staticmethod
    def get_by_id(finish_concrete_id):
        try:
            finish_concrete = db.session.get(tbl_FinishConcretes,finish_concrete_id)
            if finish_concrete:
                INFO_LOGGER.info(
                    f'Retrieved finis _concrete with ID'
                    f'{finish_concrete_id} successfully.')
                return finish_concrete
            else:
                INFO_LOGGER.warning(
                    f'Finish concrete with ID {finish_concrete_id} not found.')
                return None
        except SQLAlchemyError as e:
            ERROR_LOGGER.error(
                f'Error retrieving finish concrete with ID {finish_concrete_id}: {e}')
            return None

    @staticmethod
    def create(finish_concrete_data):
        try:
            new_finish_concrete = tbl_FinishConcretes(**finish_concrete_data)
            db.session.add(new_finish_concrete)
            db.session.commit()
            INFO_LOGGER.info(
                f'Created new finish concrete with ID {new_finish_concrete.id}.')
            return new_finish_concrete
        except SQLAlchemyError as e:
            db.session.rollback()
            ERROR_LOGGER.error(f'Error creating finish concrete: {e}')
            return None

    @staticmethod
    def update(finish_concrete_id, finish_concrete_data):
        try:
            finish_concrete = db.session.get(tbl_FinishConcretes,finish_concrete_id)
            if not finish_concrete:
                INFO_LOGGER.warning(
                    f'Finish concrete with ID'
                    f'{finish_concrete_id} not found for update.')
                return None

            for key, value in finish_concrete_data.items():
                setattr(finish_concrete, key, value)

            db.session.commit()
            INFO_LOGGER.info(
                f'Updated finish concrete with ID {finish_concrete_id} successfully.')
            return finish_concrete
        except SQLAlchemyError as e:
            db.session.rollback()
            ERROR_LOGGER.error(
                f'Error updating finish concrete with ID {finish_concrete_id}: {e}')
            return None

    @staticmethod
    def delete(finish_concrete_id):
        try:
            finish_concrete = db.session.get(tbl_FinishConcretes,finish_concrete_id)
            if not finish_concrete:
                INFO_LOGGER.warning(
                    f'Finish concrete with ID'
                    f'{finish_concrete_id} not found for deletion.')
                return False

            db.session.delete(finish_concrete)
            db.session.commit()
            INFO_LOGGER.info(
                f'Deleted finish concrete with ID {finish_concrete_id} successfully.')
            return True
        except SQLAlchemyError as e:
            db.session.rollback()
            ERROR_LOGGER.error(
                f'Error deleting finish concrete with ID {finish_concrete_id}: {e}')
            return False
