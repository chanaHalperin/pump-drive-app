from flask_sqlalchemy import SQLAlchemy
from sqlalchemy import Column, Integer, String, DateTime, Boolean

db = SQLAlchemy()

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
