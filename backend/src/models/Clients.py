from sqlalchemy import Boolean, Column, DateTime, Integer, String

from services.db import db


class Clients(db.Model):
    __tablename__ = 'tbl_Clients'
    Id = Column(Integer, primary_key=True)
    ClientId = Column(String, unique=True)
    ClientName = Column(String)
    Phone1 = Column(String)
    Email = Column(String)
    Status = Column(Integer)
    CreationDate = Column(DateTime)
    Disabled = Column(Boolean)

    orders = db.relationship('Orders', backref='client')

    def to_dict(self):
        return {
            'Id': self.Id,
            'ClientId': self.ClientId,
            'ClientName': self.ClientName,
            'Phone1': self.Phone1,
            'Email': self.Email,
            'Status': self.Status,
            'CreationDate': self.CreationDate.isoformat() if self.CreationDate else None,  # noqa: E501
            'Disabled': self.Disabled
        }

