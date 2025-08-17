from sqlalchemy import Boolean, Column, Integer, String

<<<<<<< HEAD
from src.services.db import db
=======
from services.db import db
>>>>>>> fbd84040f01730844d2c25589bd39b309ce06410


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

