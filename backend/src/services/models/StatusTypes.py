from flask_sqlalchemy import SQLAlchemy
from sqlalchemy import Column, Integer, String

db = SQLAlchemy()

class StatusTypes(db.Model):
    __tablename__ = 'tbls_DriversPumpStatus'
    id = Column(Integer, primary_key=True)
    description = Column(String(250))
