from sqlalchemy import Column, Integer, String

from services.db import db


class tbl_Pumps(db.Model):
    __tablename__ = 'tbl_Pumps'
    id = Column(Integer, primary_key=True)
    description = Column(String)
    orderby = Column(Integer)

    def to_dict(self):
        return {
            'id': self.id,
            'description': self.description,
            'orderby': self.orderby
        }


class tbl_Concretes(db.Model):
    __tablename__ = 'tbl_Concretes'
    id = Column(Integer, primary_key=True)
    description = Column(String)
    orderby = Column(Integer)

    def to_dict(self):
        return {
            'id': self.id,
            'description': self.description,
            'orderby': self.orderby
        }


class tbl_Castings(db.Model):
    __tablename__ = 'tbl_Castings'
    id = Column(Integer, primary_key=True)
    description = Column(String)
    orderby = Column(Integer)

    def to_dict(self):
        return {
            'id': self.id,
            'description': self.description,
            'orderby': self.orderby
        }


class tbl_FinishConcretes(db.Model):
    __tablename__ = 'tbl_FinishConcretes'
    id = Column(Integer, primary_key=True)
    description = Column(String)
    orderby = Column(Integer)

    def to_dict(self):
        return {
            'id': self.id,
            'description': self.description,
            'orderby': self.orderby
        }
