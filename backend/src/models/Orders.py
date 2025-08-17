from sqlalchemy import Column, DateTime, ForeignKey, Integer

<<<<<<< HEAD
from src.services.db import db
=======
from services.db import db
>>>>>>> fbd84040f01730844d2c25589bd39b309ce06410


class Orders(db.Model):
    __tablename__ = 'tbl_Orders'
    Id = Column(Integer, primary_key=True)
    PumpDriverID = Column(Integer, ForeignKey('tbl_DriversPumps.PumpDriverID'))
    ClientId = Column(Integer, ForeignKey('tbl_Clients.Id'))
    ConcreteId = Column(Integer, ForeignKey('tbl_ConcreteItemsToList.Id'))
    SupplyDate = Column(DateTime)
    StatusLead = Column(Integer)

    status_changes = db.relationship('StatusHistory', backref='order')
    gps_coordinates = db.relationship('GPSCoordinates', backref='order')
    clients = db.relationship('Clients', backref='order')
