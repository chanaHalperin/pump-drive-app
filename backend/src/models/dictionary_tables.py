from sqlalchemy import Column, Integer, String

<<<<<<< HEAD
from src.services.db import db
=======
from services.db import db
>>>>>>> fbd84040f01730844d2c25589bd39b309ce06410


class tbl_Pumps(db.Model):
    __tablename__ = 'tbl_Pumps'
    id = Column(Integer, primary_key=True)
    description = Column(String)
    orderby = Column(Integer)

class tbl_Concretes(db.Model):
    __tablename__ = 'tbl_Concretes'
    id = Column(Integer, primary_key=True)
    description = Column(String)
    orderby = Column(Integer)

class tbl_Castings(db.Model):
    __tablename__ = 'tbl_Castings'
    id = Column(Integer, primary_key=True)
    description = Column(String)
    orderby = Column(Integer)

class tbl_FinishConcretes(db.Model):
    __tablename__ = 'tbl_FinishConcretes'
    id = Column(Integer, primary_key=True)
    description = Column(String)
    orderby = Column(Integer)
