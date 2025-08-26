from sqlalchemy import Column, DateTime, ForeignKey, Integer

from services.db import db


class Orders(db.Model):
    __tablename__ = 'tbl_Orders'
    Id = Column(Integer, primary_key=True)
    PumpDriverID = Column(Integer, ForeignKey('tbl_DriversPumps.PumpDriverID'))
    ClientId = Column(Integer, ForeignKey('tbl_Clients.Id'))
    ConcreteId = Column(Integer, ForeignKey('tbl_Concretes.id'))
    SupplyDate = Column(DateTime)
    StatusLead = Column(Integer)

    status_changes = db.relationship('StatusHistory', backref='order')
    gps_coordinates = db.relationship('GPSCoordinates', backref='order')
  
    def to_dict(self):
        return {
            'Id': self.Id,
            'PumpDriverID': self.PumpDriverID,
            'ClientId': self.ClientId,
            'ConcreteId': self.ConcreteId,
            'SupplyDate': self.SupplyDate.isoformat() if self.SupplyDate else None,
            'StatusLead': self.StatusLead,
            'status_changes': [s.to_dict() for s in self.status_changes],
            'gps_coordinates': [g.to_dict() for g in self.gps_coordinates]
        }
