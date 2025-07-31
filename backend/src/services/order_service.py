from sqlalchemy.exc import SQLAlchemyError
from models.Orders import Orders
from db import db
from logger.logger_manager import ERROR_LOGGER, INFO_LOGGER

class OrderService:

    @staticmethod
    def get_all():
        try:
            orders= db.session.query(Orders)
            INFO_LOGGER.info("Retrieved all orders successfully.")
            return orders
        except SQLAlchemyError as e:
            ERROR_LOGGER.error(f"Error retrieving orders: {e}")
            return None 
    
    @staticmethod
    def get_by_id(order_id):
        try:
            order = db.session.get(Orders,order_id)
            if order:
                INFO_LOGGER.info(f"Retrieved order with ID {order_id} successfully.")
                return order
            else:
                INFO_LOGGER.warning(f"Order with ID {order_id} not found.")
                return None
        except SQLAlchemyError as e:
            ERROR_LOGGER.error(f"Error retrieving order with ID {order_id}: {e}")
            return None
    
    @staticmethod
    def create(order_data):
        try:
            new_order = Orders(**order_data)
            db.session.add(new_order)
            db.session.commit()
            INFO_LOGGER.info(f"Created new order with ID {new_order.id}.")
            return new_order
        except SQLAlchemyError as e:
            db.session.rollback()
            ERROR_LOGGER.error(f"Error creating order: {e}")
            return None
    
    @staticmethod
    def update(order_id, order_data):
        try:
            order = db.session.get(Orders,order_id)
            if not order:
                order.warning(f"Order with ID {order_id} not found for update.")
                return None
            
            for key, value in order_data.items():
                setattr(order, key, value)
            
            db.session.commit()
            INFO_LOGGER.info(f"Updated order with ID {order_id} successfully.")
            return order
        except SQLAlchemyError as e:
            db.session.rollback()
            ERROR_LOGGER.error(f"Error updating order with ID {order_id}: {e}")
            return None
        
    @staticmethod
    def delete(order_id):
        try:
            order = db.session.get(Orders,order_id)
            if not order:
                INFO_LOGGER.warning(f"Order with ID {order_id} not found for deletion.")
                return False
            
            db.session.delete(order)
            db.session.commit()
            INFO_LOGGER.info(f"Deleted order with ID {order_id} successfully.")
            return True
        except SQLAlchemyError as e:
            db.session.rollback()
            ERROR_LOGGER.error(f"Error deleting order with ID {order_id}: {e}")
            return False