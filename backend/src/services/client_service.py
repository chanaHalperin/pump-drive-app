from sqlalchemy.exc import SQLAlchemyError
from models.Clients import Clients
from db import db
from logger.logger_manager import ERROR_LOGGER, INFO_LOGGER

class ClientService:

    @staticmethod
    def get_all():
        try:
            clients= db.session.query(Clients)
            INFO_LOGGER.info("Retrieved all clients successfully.")
            return clients
        except SQLAlchemyError as e:
            ERROR_LOGGER.error(f"Error retrieving clients: {e}")
            return None 
    
    @staticmethod
    def get_by_id(client_id):
        try:
            client = db.session.get(Clients,client_id)
            if client:
                INFO_LOGGER.info(f"Retrieved client with ID {client_id} successfully.")
                return client
            else:
                INFO_LOGGER.warning(f"Client with ID {client_id} not found.")
                return None
        except SQLAlchemyError as e:
            ERROR_LOGGER.error(f"Error retrieving client with ID {client_id}: {e}")
            return None
    
    @staticmethod
    def create(client_data):
        try:
            new_client = Clients(**client_data)
            db.session.add(new_client)
            db.session.commit()
            INFO_LOGGER.info(f"Created new client with ID {new_client.id}.")
            return new_client
        except SQLAlchemyError as e:
            db.session.rollback()
            ERROR_LOGGER.error(f"Error creating client: {e}")
            return None
    
    @staticmethod
    def update(client_id, client_data):
        try:
            client = db.session.get(Clients,client_id)
            if not client:
                INFO_LOGGER.warning(f"Client with ID {client_id} not found for update.")
                return None
            
            for key, value in client_data.items():
                setattr(client, key, value)
            
            db.session.commit()
            INFO_LOGGER.info(f"Updated client with ID {client_id} successfully.")
            return client
        except SQLAlchemyError as e:
            db.session.rollback()
            ERROR_LOGGER.error(f"Error updating client with ID {client_id}: {e}")
            return None
        
    @staticmethod
    def delete(client_id):
        try:
            client = db.session.get(Clients,client_id)
            if not client:
                INFO_LOGGER.warning(f"Client with ID {client_id} not found for deletion.")
                return False
            
            db.session.delete(client)
            db.session.commit()
            INFO_LOGGER.info(f"Deleted client with ID {client_id} successfully.")
            return True
        except SQLAlchemyError as e:
            db.session.rollback()
            ERROR_LOGGER.error(f"Error deleting client with ID {client_id}: {e}")
            return False