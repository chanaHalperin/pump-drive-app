import datetime

from models.GPS_coordinates import GPSCoordinates
from models.Orders import Orders
from models.pump_driver import PumpDriver
from services.db import db


def add_pump_track_row(data: dict):
    order_id = int(data.get('OrderId'))
    driver_id = data.get('DriverId')
    lat = float(data.get('Lat'))
    lng = float(data.get('Lng'))


    if not all([order_id, driver_id, lat, lng]):
        return {'error': 'Missing parameters'}, 400

    order = Orders.query.get(order_id)
    if not order:
        return {'error': 'Order not found'}, 400

    driver = PumpDriver.query.get(driver_id)
    if not driver:
        return {'error': 'Driver not found'}, 400

    if order.StatusLead != 2:
        return {'error': 'Order not "On The Way"'}, 403

    if driver.PumpDriverID != order.PumpDriverID:
        return {'error': 'Driver does not match order driver'}, 403

    try:
        tracking_row = GPSCoordinates(
            orderId=order_id,
            driverId=driver_id,
            lat=lat,
            lng=lng,
            datetime=datetime.datetime.now()
        )
        db.session.add(tracking_row)
        db.session.commit()
        return {'insertedId': tracking_row.id}, 201
    except Exception as e:
        db.session.rollback()
        print('DB error:', str(e))
        return {'error': str(e)}, 500
