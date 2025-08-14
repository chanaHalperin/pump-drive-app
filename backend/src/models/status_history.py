from sqlalchemy import Column, DateTime, ForeignKey, Integer, String

from services.db import db


class StatusHistory(db.Model):
    __tablename__ = 'tbl_DriversPumpsStatusesTrack'
    id = Column(Integer, primary_key=True)
    orderId = Column(Integer, ForeignKey('tbl_Orders.Id'))
    pumpDriverId = Column(Integer, ForeignKey('tbl_DriversPumps.PumpDriverID'))
    changeDate = Column(DateTime)
    status = Column(Integer, ForeignKey('tbls_DriversPumpStatus.id'))
    sourceId = Column(String(100))
