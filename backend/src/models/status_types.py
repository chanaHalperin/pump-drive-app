from sqlalchemy import Column, Integer, String

from services.db import db


class StatusTypes(db.Model):
    __tablename__ = 'tbls_DriversPumpStatus'
    id = Column(Integer, primary_key=True)
    description = Column(String(250))

    def __repr__(self):
        return f'<StatusType {self.description}>'

    def to_dict(self):
        return {
            'id': self.id,
            'description': self.description
        }
