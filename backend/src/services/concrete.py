from sqlalchemy.exc import SQLAlchemyError

from models.dictionary_tables import tbl_Concretes
from services.db import db
from utils.logger import ERROR_LOGGER, INFO_LOGGER


class ConcreteService:

    @staticmethod
    def get_all():
        try:
            concretes= db.session.query(tbl_Concretes)
            INFO_LOGGER.info('Retrieved all concretes successfully.')
            return concretes
        except SQLAlchemyError as e:
            ERROR_LOGGER.error(f'Error retrieving concretes: {e}')
            return None

    @staticmethod
    def get_by_id(concrete_id):
        try:
            concrete = db.session.get(tbl_Concretes,concrete_id)
            if concrete:
                INFO_LOGGER.info(
                    f'Retrieved concrete with ID {concrete_id} successfully.')
                return concrete
            else:
                INFO_LOGGER.warning(f'Concrete with ID {concrete_id} not found.')
                return None
        except SQLAlchemyError as e:
            ERROR_LOGGER.error(f'Error retrieving concrete with ID {concrete_id}: {e}')
            return None

    @staticmethod
    def create(concrete_data):
        try:
            new_concrete = tbl_Concretes(**concrete_data)
            db.session.add(new_concrete)
            db.session.commit()
            INFO_LOGGER.info(f'Created new concrete with ID {new_concrete.id}.')
            return new_concrete
        except SQLAlchemyError as e:
            db.session.rollback()
            ERROR_LOGGER.error(f'Error creating concrete: {e}')
            return None

    @staticmethod
    def update(concrete_id, concrete_data):
        try:
            concrete = db.session.get(tbl_Concretes,concrete_id)
            if not concrete:
                INFO_LOGGER.warning(
                    f'Concrete with ID {concrete_id} not found for update.')
                return None

            for key, value in concrete_data.items():
                setattr(concrete, key, value)

            db.session.commit()
            INFO_LOGGER.info(f'Updated concrete with ID {concrete_id} successfully.')
            return concrete
        except SQLAlchemyError as e:
            db.session.rollback()
            ERROR_LOGGER.error(f'Error updating concrete with ID {concrete_id}: {e}')
            return None

    @staticmethod
    def delete(concrete_id):
        try:
            concrete = db.session.get(tbl_Concretes,concrete_id)
            if not concrete:
                INFO_LOGGER.warning(
                    f'Concrete with ID {concrete_id} not found for deletion.')
                return False

            db.session.delete(concrete)
            db.session.commit()
            INFO_LOGGER.info(f'Deleted concrete with ID {concrete_id} successfully.')
            return True
        except SQLAlchemyError as e:
            db.session.rollback()
            ERROR_LOGGER.error(f'Error deleting concrete with ID {concrete_id}: {e}')
            return False
