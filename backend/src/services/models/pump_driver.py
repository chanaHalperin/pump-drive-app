from flask_sqlalchemy import SQLAlchemy
from sqlalchemy import Column, Integer, String,  Boolean

from src.app import db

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

