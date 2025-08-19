import datetime

from models import GPS_coordinates, Orders, pump_driver
from services.db import db


def add_pump_track_row(data: dict):
    order_id = data.get('OrderId')
    driver_id = data.get('PumpTruckId')
    lat = data.get('Lat')
    lng = data.get('Lng')


    if not all([order_id, driver_id, lat, lng]):
        return {'error': 'Missing parameters'}, 400

    order = Orders.query.get(order_id)
    if not order:
        return {'error': 'Order not found'}, 400

    driver = pump_driver.query.get(driver_id)
    if not driver:
        return {'error': 'Driver not found'}, 400

    if order.status != 'On The Way':
        return {'error': 'Order not "On The Way"'}, 403

    if driver.PumpDriverID != order.driverId:
        return {'error': 'Driver does not match order driver'}, 403

    try:
        tracking_row = GPS_coordinates(
            order_id=order_id,
            driver_id=driver_id,
            lat=lat,
            lng=lng,
            datetime=datetime.datetime.now()
        )
        db.session.add(tracking_row)
        db.session.commit()
        return {'insertedId': tracking_row.id}, 201
    except Exception as e:
        db.session.rollback()
        return {'error': str(e)}, 500
