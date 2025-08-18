import datetime

from flask import jsonify, request

from models import GPS_coordinates, Orders, pump_driver
from services.db import db


def add_pump_track_row():
    data = request.json

    order_id = data.get('orderId')
    driver_id = data.get('driverId')
    lat = data.get('lat')
    lng = data.get('lng')

    if not all([order_id, driver_id, lat, lng]):
        return jsonify({'error': 'Missing parameters'}), 400

    order = Orders.query.get(order_id)
    if not order:
        return jsonify({'error': 'Order not found'}), 400

    driver = pump_driver.query.get(driver_id)
    if not driver:
        return jsonify({'error': 'Driver not found'}), 400

    if order.status != 'On The Way':
        return jsonify({'error': 'Order not "On The Way"'}), 403

    if driver.PumpDriverID != order.driverId:
        return jsonify({'error': 'Driver does not match order driver'}), 403

    try:
        tracking_row = GPS_coordinates(order_id=order_id, driver_id=driver_id, lat=lat, lng=lng, datetime=datetime.datetime.now())  # noqa: E501
        db.session.add(tracking_row)
        db.session.commit()
        return jsonify({'insertedId': tracking_row.id}), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500
