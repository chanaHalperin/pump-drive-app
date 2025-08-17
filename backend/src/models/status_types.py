from sqlalchemy import Column, Integer, String

<<<<<<< HEAD
from src.services.db import db
=======
from services.db import db
>>>>>>> fbd84040f01730844d2c25589bd39b309ce06410


class StatusTypes(db.Model):
    __tablename__ = 'tbls_DriversPumpStatus'
    id = Column(Integer, primary_key=True)
    description = Column(String(250))
