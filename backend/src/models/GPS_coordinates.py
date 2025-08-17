from sqlalchemy import Column, DateTime, Float, ForeignKey, Integer

<<<<<<< HEAD
from src.services.db import db
=======
from services.db import db
>>>>>>> fbd84040f01730844d2c25589bd39b309ce06410


class GPSCoordinates(db.Model):
    __tablename__ = 'tbl_Tracking'
    id = Column(Integer, primary_key=True)
    orderId = Column(Integer, ForeignKey('tbl_Orders.Id'))
    driverId = Column(Integer, ForeignKey('tbl_DriversPumps.PumpDriverID'))
    lat = Column(Float)
    lng = Column(Float)
    datetime = Column(DateTime)
