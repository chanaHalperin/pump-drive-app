from sqlalchemy.exc import SQLAlchemyError
from models.pump_driver import PumpDriver
from db import db
from logger.logger_manager import ERROR_LOGGER, INFO_LOGGER

class DriverService:

    @staticmethod
    def get_all():
        try:
            drivers= db.session.query(PumpDriver)
            INFO_LOGGER.info("Retrieved all drivers successfully.")
            return drivers
        except SQLAlchemyError as e:
            ERROR_LOGGER.error(f"Error retrieving drivers: {e}")
            return None 
    
    @staticmethod
    def get_by_id(driver_id):
        try:
            driver = db.session.get(PumpDriver,driver_id)
            if driver:
                INFO_LOGGER.info(f"Retrieved driver with ID {driver_id} successfully.")
                return driver
            else:
                INFO_LOGGER.warning(f"Driver with ID {driver_id} not found.")
                return None
        except SQLAlchemyError as e:
            ERROR_LOGGER.error(f"Error retrieving driver with ID {driver_id}: {e}")
            return None
    
    @staticmethod
    def create(driver_data):
        try:
            new_driver = PumpDriver(**driver_data)
            db.session.add(new_driver)
            db.session.commit()
            INFO_LOGGER.info(f"Created new driver with ID {new_driver.id}.")
            return new_driver
        except SQLAlchemyError as e:
            db.session.rollback()
            ERROR_LOGGER.error(f"Error creating driver: {e}")
            return None
    
    @staticmethod
    def update(driver_id, driver_data):
        try:
            driver = db.session.get(PumpDriver,driver_id)
            if not driver:
                INFO_LOGGER.warning(f"Driver with ID {driver_id} not found for update.")
                return None
            
            for key, value in driver_data.items():
                setattr(driver, key, value)
            
            db.session.commit()
            INFO_LOGGER.info(f"Updated driver with ID {driver_id} successfully.")
            return driver
        except SQLAlchemyError as e:
            db.session.rollback()
            ERROR_LOGGER.error(f"Error updating driver with ID {driver_id}: {e}")
            return None
        
    @staticmethod
    def delete(driver_id):
        try:
            driver = db.session.get(PumpDriver,driver_id)
            if not driver:
                INFO_LOGGER.warning(f"Driver with ID {driver_id} not found for deletion.")
                return False
            
            db.session.delete(driver)
            db.session.commit()
            INFO_LOGGER.info(f"Deleted driver with ID {driver_id} successfully.")
            return True
        except SQLAlchemyError as e:
            db.session.rollback()
            ERROR_LOGGER.error(f"Error deleting driver with ID {driver_id}: {e}")
            return False