from sqlalchemy import Column, DateTime, Float, ForeignKey, Integer

from services.db import db


class GPSCoordinates(db.Model):
    __tablename__ = 'tbl_Tracking'
    id = Column(Integer, primary_key=True, autoincrement=True)
    orderId = Column(Integer, ForeignKey('tbl_Orders.Id'))
    driverId = Column(Integer, ForeignKey('tbl_DriversPumps.PumpDriverID'))
    lat = Column(Float)
    lng = Column(Float)
    datetime = Column(DateTime)

    def to_dict(self):
        return {
            'id': self.id,
            'orderId': self.orderId,
            'driverId': self.driverId,
            'lat': self.lat,
            'lng': self.lng,
            'datetime': self.datetime.isoformat() if self.datetime else None
        }
