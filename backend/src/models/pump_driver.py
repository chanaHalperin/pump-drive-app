from sqlalchemy import Boolean, Column, Integer, String

from services.db import db


class PumpDriver(db.Model):
    __tablename__ = 'tbl_DriversPumps'
    PumpDriverID = Column(Integer, primary_key=True, autoincrement=True)
    supplierID = Column(Integer, nullable=True)
    email = Column(String(150), nullable=True)
    phone = Column(String(150), nullable=True)
    password = Column(String(255), nullable=True)
    name = Column(String(150), nullable=True)
    disabled = Column(Boolean, default=False)

    orders = db.relationship('Orders', backref='driver')

    def __repr__(self):
        return f'<PumpDriver {self.name}>'

    def to_dict(self):
        return {
                'PumpDriverID': self.PumpDriverID,
                'supplierID': self.supplierID,
                'email': self.email,
                'phone': self.phone,
                'name': self.name,
                'disabled': self.disabled,
                'orders': [o.to_dict() for o in self.orders]  # אם רוצים לכלול את ההזמנות
        }
