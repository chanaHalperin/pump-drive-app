from flask_sqlalchemy import SQLAlchemy
from sqlalchemy import Column, Integer, DateTime, ForeignKey, Float

from src.app import db

class GPSCoordinates(db.Model):
    __tablename__ = 'tbl_Tracking'
    id = Column(Integer, primary_key=True)
    orderId = Column(Integer, ForeignKey('tbl_Orders.Id'))
    driverId = Column(Integer, ForeignKey('tbl_DriversPumps.PumpDriverID'))
    lat = Column(Float)
    lng = Column(Float)
    datetime = Column(DateTime)
