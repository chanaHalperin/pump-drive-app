import datetime

from sqlalchemy.exc import SQLAlchemyError

from models.GPS_coordinates import GPSCoordinates
from models.Orders import Orders
from models.pump_driver import PumpDriver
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
            order_id = int(tracking_data.get('OrderId'))
            driver_id = tracking_data.get('DriverId')
            lat = float(tracking_data.get('Lat'))
            lng = float(tracking_data.get('Lng'))
        except (TypeError, ValueError):
            ERROR_LOGGER.error('Error Invalid parameters')
            return {'error': 'Invalid parameters'}, 400

        if not all([order_id, driver_id, lat, lng]):
            ERROR_LOGGER.error('Error Missing parameters')
            return {'error': 'Missing parameters'}, 400

        order = Orders.query.get(order_id)
        if not order:
            ERROR_LOGGER.error('Error Order not found')
            return {'error': 'Order not found'}, 404

        driver = PumpDriver.query.get(driver_id)
        if not driver:
            ERROR_LOGGER.error('Error Driver not found')
            return {'error': 'Driver not found'}, 404

        if order.StatusLead != 2:
            ERROR_LOGGER.error('Error Order not "On The Way"')
            return {'error': 'Order not "On The Way"'}, 403

        if driver.PumpDriverID != order.PumpDriverID:
            ERROR_LOGGER.error('Error Driver does not match order driver')
            return {'error': 'Driver does not match order driver'}, 403

        try:
            new_tracking = GPSCoordinates(
                orderId=order_id,
                driverId=driver_id,
                lat=lat,
                lng=lng,
                datetime=datetime.datetime.now()
            )
            db.session.add(new_tracking)
            db.session.commit()
            INFO_LOGGER.info(f'Created new tracking with ID {new_tracking.id}.')
            return {'id': new_tracking.id}, 201
        except SQLAlchemyError as e:
            db.session.rollback()
            ERROR_LOGGER.error(f'Error creating tracking: {e}')
            return {'error': 'Database error'}, 500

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
