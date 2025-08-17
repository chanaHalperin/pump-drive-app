from sqlalchemy.exc import SQLAlchemyError
from models.dictionary_tables import tbl_Pumps
from db import db
from logger.logger_manager import ERROR_LOGGER, INFO_LOGGER

class PumpService:

    @staticmethod
    def get_all():
        try:
            pumps= db.session.query(tbl_Pumps)
            INFO_LOGGER.info("Retrieved all pumps successfully.")
            return pumps
        except SQLAlchemyError as e:
            ERROR_LOGGER.error(f"Error retrieving pumps: {e}")
            return None 
    
    @staticmethod
    def get_by_id(pump_id):
        try:
            pump = db.session.get(tbl_Pumps,pump_id)
            if pump:
                INFO_LOGGER.info(f"Retrieved pump with ID {pump_id} successfully.")
                return pump
            else:
                INFO_LOGGER.warning(f"Pump with ID {pump_id} not found.")
                return None
        except SQLAlchemyError as e:
            ERROR_LOGGER.error(f"Error retrieving pump with ID {pump_id}: {e}")
            return None
    
    @staticmethod
    def create(pump_data):
        try:
            new_pump = tbl_Pumps(**pump_data)
            db.session.add(new_pump)
            db.session.commit()
            INFO_LOGGER.info(f"Created new pump with ID {new_pump.id}.")
            return new_pump
        except SQLAlchemyError as e:
            db.session.rollback()
            ERROR_LOGGER.error(f"Error creating pump: {e}")
            return None
    
    @staticmethod
    def update(pump_id, pump_data):
        try:
            pump = db.session.get(tbl_Pumps,pump_id)
            if not pump:
                INFO_LOGGER.warning(f"Pump with ID {pump_id} not found for update.")
                return None
            
            for key, value in pump_data.items():
                setattr(pump, key, value)
            
            db.session.commit()
            INFO_LOGGER.info(f"Updated pump with ID {pump_id} successfully.")
            return pump
        except SQLAlchemyError as e:
            db.session.rollback()
            ERROR_LOGGER.error(f"Error updating pump with ID {pump_id}: {e}")
            return None
        
    @staticmethod
    def delete(pump_id):
        try:
            pump = db.session.get(tbl_Pumps,pump_id)
            if not pump:
                INFO_LOGGER.warning(f"Pump with ID {pump_id} not found for deletion.")
                return False
            
            db.session.delete(pump)
            db.session.commit()
            INFO_LOGGER.info(f"Deleted pump with ID {pump_id} successfully.")
            return True
        except SQLAlchemyError as e:
            db.session.rollback()
            ERROR_LOGGER.error(f"Error deleting pump with ID {pump_id}: {e}")
            return False